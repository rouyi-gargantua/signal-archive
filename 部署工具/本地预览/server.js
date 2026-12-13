// Loopback-only preview for the static GitHub Pages build. No production credentials.
'use strict'
const http = require('node:http')
const {DatabaseSync} = require('node:sqlite')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {check, validateChange} = require('./cloud/verify')
const port = Number(process.env.ARCHIVE_PORT || 8765)
const host = '127.0.0.1:' + port
const dbPath = process.env.ARCHIVE_DB ||
  path.join(os.homedir(),'Library/Application Support/SignalArchive/subscriptions.sqlite3')
process.umask(0o077)
fs.mkdirSync(path.dirname(dbPath),{recursive:true,mode:0o700})
const db = new DatabaseSync(dbPath)
db.exec('CREATE TABLE IF NOT EXISTS shelf (id TEXT PRIMARY KEY, rev INTEGER NOT NULL, saved TEXT NOT NULL)')
const lookup = db.prepare('SELECT rev,saved FROM shelf WHERE id=?')
const put = db.prepare('INSERT INTO shelf VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET rev=excluded.rev,saved=excluded.saved')
const root=path.resolve(__dirname,'../../signal-archive')
const paths = {
  '/':'index.html','/data.js':'data.js',
  ...Object.fromEntries(['paper.css','book.js','topics.js','connection.js','ink.js','subscriptions.js','signal-poster.webp'].map(name=>['/assets/'+name,'assets/'+name]))
}
const mime={'.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.webp':'image/webp'}
const csp = "default-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; script-src 'self'"
function handle(input) {
  const cmd = check(input,'local')
  const row = lookup.get(cmd.key)
  validateChange(cmd,row)
  const saved = new Set(row ? JSON.parse(row.saved) : [])
  let rev = row ? row.rev : 0
  if (cmd.op !== 'state') {
    if (cmd.op === 'remove') saved.delete(cmd.article)
    else if (cmd.article) saved.add(cmd.article)
    put.run(cmd.key,++rev,JSON.stringify([...saved]))
  }
  return {saved:[...saved],rev}
}
http.createServer(async(req,res)=>{
  const reply=(status,data,kind)=>{
    res.writeHead(status,{'Content-Type':kind||'application/json; charset=utf-8',
      'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
      'Content-Security-Policy':csp})
    res.end(kind ? data : JSON.stringify(data))
  }
  if (req.headers.host !== host) return reply(403,{})
  const url=req.url.split('?')[0]
  if (req.method==='GET' && Object.hasOwn(paths,url)){
    if (url==='/assets/connection.js') return reply(200,"const connection=Object.freeze({})",mime['.js'])
    const file=paths[url]
    try { return reply(200,fs.readFileSync(path.join(root,file)),mime[path.extname(file)]) }
    catch {return reply(404,{})}
  }
  if (req.method === 'GET' && req.url === '/ready') return reply(200,{service:'signal-pages-v2'})
  if (req.method !== 'POST' || req.url !== '/api/shelf') return reply(404,{})
  if (req.headers.origin !== 'http://'+host || req.headers['content-type'] !== 'application/json') return reply(403,{})
  try {
    let body=''
    for await (const part of req) {
      body+=part
      if (body.length>2048) return reply(413,{})
    }
    reply(200,handle(JSON.parse(body)))
  } catch(e) { reply(400,{error:e.publicMessage || '未能同步订阅，请稍后再试。'}) }
}).listen(port,'127.0.0.1',()=>{
  console.log('信号库预览已启动   http://'+host+'/    按 Ctrl+C 停止')
  if (process.argv.includes('--open')) require('node:child_process').spawn('/usr/bin/open',['http://'+host+'/'])
})
