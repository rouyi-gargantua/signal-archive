// Back4App Cloud Code. Never ship this file as web content.
'use strict'
const {check,validateChange} = require('./verify')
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
