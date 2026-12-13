// Back4App Cloud Code. Never ship this file as web content.
'use strict'
// Shared by the local service and the Back4App Cloud Code function.
const crypto = require('crypto')

const spki = Buffer.from('302a300506032b6570032100', 'hex')
function fail(message) { throw Object.assign(new Error(message), {publicMessage: message}) }
function check(input, scope) {
  if (!input || typeof input !== 'object') fail('请求格式有误。')
  const {key, op, article, rev, time, sig} = input
  if (typeof key !== 'string' || !/^[a-zA-Z0-9_-]{43}$/.test(key) ||
      typeof sig !== 'string' || !/^[a-zA-Z0-9_-]{86}$/.test(sig) ||
      !['create','state','add','remove'].includes(op) ||
      !Number.isSafeInteger(rev) || rev < 0 ||
      (op === 'create' && rev !== 0) ||
      (op === 'state' && article !== null) ||
      (article !== null && !(typeof article === 'string' && /^[a-z0-9][a-z0-9-]{0,95}$/.test(article))) ||
      (['add','remove'].includes(op) && !article)) fail('订阅请求有误，请刷新后重试。')
  if (!Number.isSafeInteger(time) || Math.abs(time - Date.now()) > 120000)
    fail('请检查设备时间，随后重试。')
  const raw = Buffer.from(key,'base64url')
  if (raw.toString('base64url') !== key) fail('签名无效。')
  const message = JSON.stringify(['signal/v1',scope,key,op,article,rev,time])
  const options = {key:Buffer.concat([spki,raw]),format:'der',type:'spki'}
  if (!crypto.verify(null, Buffer.from(message), options, Buffer.from(sig,'base64url')))
    fail('签名无效。')
  return {key,op,article,rev}
}
function validateChange(cmd, current) {
  if (cmd.op === 'add' && Array.isArray(current?.saved) && current.saved.length >= 2000)
    fail('订阅已满，请先移除不再需要的书签。')
  if (cmd.op === 'create' && current) fail('该订阅已存在，请重新生成。')
  if (cmd.op !== 'create' && !current) fail('这里没有找到这份订阅，请检查订阅码。')
  if (cmd.op !== 'state' && current && cmd.rev !== current.rev)
    fail('书签有更新，请刷新后再试。')
}
const table = 'SignalShelf'
const admin = {useMasterKey:true}
function internal(req) {
  if (!req.master) throw new Parse.Error(119,'禁止直接访问。')
}
Parse.Cloud.beforeFind(table,internal)
Parse.Cloud.beforeSave(table,internal)
Parse.Cloud.beforeDelete(table,internal)

// Only the first signed request on a cold worker needs to check the schema.
// Do not overwrite existing tables or change permissions on other classes.
let schemaReady
async function ensureSchema() {
  const schema = new Parse.Schema(table)
  let info
  try { info = await schema.get() }
  catch {
    const locked = {find:{},count:{},get:{},create:{},update:{},delete:{},addField:{}}
    schema.addString('publicKey').addNumber('revision').addArray('articles')
    schema.addIndex('shelf_key',{publicKey:1}).setCLP(locked)
    try { await schema.save() } catch (e) {
      // A concurrent worker may have completed setup first.
      if (!await new Parse.Schema(table).get()) throw e
    }
    info = await new Parse.Schema(table).get()
  }
  const fields = info.fields
  const rules = info.classLevelPermissions || {}
  if (fields.publicKey?.type !== 'String' || fields.revision?.type !== 'Number' ||
      fields.articles?.type !== 'Array' ||
      ['find','count','get','create','update','delete','addField'].some(op =>
        !rules[op] || Object.keys(rules[op]).length > 0)) throw Error('shelf schema')
}

function view(row) {
  return row && {rev:row.get('revision'),saved:row.get('articles') || []}
}
Parse.Cloud.define('signalShelf',async req => {
  try {
    const cmd = check(req.params,'back4app')
    if (!schemaReady) schemaReady = ensureSchema().catch(e => { schemaReady=null; throw e })
    await schemaReady
    const query = new Parse.Query(table)
    query.equalTo('publicKey',cmd.key)
    let row = await query.first(admin)
    validateChange(cmd,view(row))
    if (cmd.op === 'state') return view(row)
    if (!row) {
      row = new Parse.Object(table)
      row.setACL(new Parse.ACL())
      row.set('publicKey',cmd.key)
      row.set('revision',1)
      row.set('articles',cmd.article ? [cmd.article] : [])
    } else {
      if (cmd.op === 'add') row.addUnique('articles',cmd.article)
      else row.remove('articles',cmd.article)
      row.increment('revision')
    }
    await row.save(null,admin)
    return view(await row.fetch(admin))
  } catch (e) {
    if (!e.publicMessage) console.error('SignalShelf storage', e.code || e.name)
    return {error:e.publicMessage || '订阅服务暂时不可用，请稍后再试。'}
  }
},{rateLimit:{requestTimeWindow:60000,requestCount:60,errorResponseMessage:'操作频繁，请稍后再试。'}})
