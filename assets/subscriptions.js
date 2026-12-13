const cloudEnabled=!!(connection.B4A_APP_ID && connection.B4A_JS_KEY)
const storageHint=cloudEnabled?'书签保存在 Back4App（美国）。订阅码只在本机使用。':'本次预览的书签保存在本机，与线上订阅分开。'
const shelfScope=cloudEnabled?'back4app':'local'
const alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const login=$('login'), form=$('account')
let device=null,version=0,receiptCode='',pendingArticle=null,mode='',sending=false,noticeTimer,epoch=0
const dbName='signal-archive.v1.'+(connection.B4A_APP_ID||'local')
let shelfChannel
try{if(typeof BroadcastChannel==='function')shelfChannel=new BroadcastChannel(dbName)}catch{}

function notice(text){
 clearTimeout(noticeTimer)
 $('storageMessage').textContent=text
 $('storageMessage').hidden=false
 noticeTimer=setTimeout(()=>{$('storageMessage').hidden=true},4200)
}
function newCode(){
 return Array.from(crypto.getRandomValues(new Uint8Array(28)),n=>alphabet[n&31]).join('').match(/.{4}/g).join('-')
}
async function makeDevice(value){
 const plain=value.normalize('NFKC').toUpperCase().replace(/[\s‐‑–—-]/g,'')
 if(plain.length!==28||[...plain].some(c=>!alphabet.includes(c)))throw Error('请填入完整的 7 组订阅码。')
 try{
  const seed=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('signal-archive/v1/'+plain))
  // RFC 8410 PKCS#8 Ed25519 private key from the local random recovery seed.
  const pkcs8=new Uint8Array([48,46,2,1,0,48,5,6,3,43,101,112,4,34,4,32,...new Uint8Array(seed)])
  const tmp=await crypto.subtle.importKey('pkcs8',pkcs8,'Ed25519',true,['sign'])
  const {x:key}=await crypto.subtle.exportKey('jwk',tmp)
  const signer=await crypto.subtle.importKey('pkcs8',pkcs8,'Ed25519',false,['sign'])
  pkcs8.fill(0)
  return {key,signer}
 }catch{throw Error('此浏览器暂不支持订阅签名，请使用新版浏览器和安全连接。')}
}
// Save a non-exportable signing key, never the displayed code, to the device.
async function localDevice(value){
 const write=value!==undefined
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(dbName,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('keys')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('keys',write?'readwrite':'readonly')
   const store=tx.objectStore('keys')
   const op=write?(value?store.put(value,'current'):store.delete('current')):store.get('current')
   tx.oncomplete=()=>{db.close();resolve(write?value:op.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function callShelf(who,op,article=null,rev=0){
 if(!cloudEnabled&&location.hostname!=='127.0.0.1')throw Error('当前页面尚未连接订阅服务，请打开本地预览。')
 const key=who.key,time=Date.now()
 const msg=JSON.stringify(['signal/v1',shelfScope,key,op,article,rev,time])
 const bytes=await crypto.subtle.sign('Ed25519',who.signer,new TextEncoder().encode(msg))
 const sig=btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
 const headers={'Content-Type':'application/json'}
 if(cloudEnabled){
  headers['X-Parse-Application-Id']=connection.B4A_APP_ID
  headers['X-Parse-JavaScript-Key']=connection.B4A_JS_KEY
 }
 const url=cloudEnabled?'https://parseapi.back4app.com/functions/signalShelf':'/api/shelf'
 const cancel=new AbortController(),timer=setTimeout(()=>cancel.abort(),10000)
 let data
 try{
  const res=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
   headers,signal:cancel.signal,body:JSON.stringify({key,op,article,rev,time,sig})})
  const payload=await res.json()
  data=cloudEnabled?payload.result:payload
 }catch{throw Error('暂时连不上订阅服务，请稍后再试。')}
 finally{clearTimeout(timer)}
 if(data?.error)throw Error(data.error)
 if(!Number.isInteger(data?.rev)||!Array.isArray(data.saved))throw Error('订阅服务未返回有效数据，请稍后再试。')
 return data
}
function setShelf(who,state){
 const oldName=device?.key,oldSize=saved.size
 device=who
 accountName=who?(cloudEnabled?'订阅已连接':'本机订阅'):''
 version=state?.rev||0
 const changed=oldName!==who?.key||oldSize!==(state?.saved.length||0)||state?.saved.some(id=>!saved.has(id))
 saved=new Set((state?.saved||[]).filter(id=>byId.has(id)))
 $('recall').hidden=!receiptCode
 if(bookmarkOnly&&changed){
  if(!who)bookmarkOnly=false
  render(true)
 }else updateSaved()
}
async function syncShelf(){
 if(sending||login.open)return
 const n=++epoch
 try{
  const who=await localDevice()
  if(n!==epoch)return
  if(who?.key!==device?.key){receiptCode='';setShelf(null)}
  if(!who)return
  if(!device)device=who
  const state=await callShelf(who,'state')
  if(n===epoch)setShelf(who,state)
 }catch(e){if(n===epoch)notice('订阅暂未同步，仍可阅读和检索。')}
}
async function busy(action){
 if(sending)return
 sending=true;epoch++
 const buttons=[...form.elements,$('saved'),$('logout'),$('recall'),...all('[data-do=save]')]
 buttons.forEach(b=>b.disabled=true)
 $('loginError').hidden=true
 try{await action()}
 catch(e){
  if(login.open){$('loginError').textContent=e.message;$('loginError').hidden=false}
  else notice(e.message)
 }finally{
  sending=false;buttons.forEach(b=>b.disabled=false)
  if(login.open&&mode==='restore')$('code').focus()
 }
}
function present(next){
 mode=next
 const slip=next==='receipt',exit=next==='exit'
 $('receipt').hidden=!slip
 $('slip').textContent=slip?receiptCode:''
 $('copyCode').textContent='复制订阅码'
 $('codeLabel').hidden=next!=='restore'
 $('code').value=''
 $('loginError').hidden=true
 $('switchMode').hidden=slip
 if(next==='start'){
  $('loginTitle').textContent='保存这篇文章'
  $('loginHint').textContent='新建订阅会生成一串订阅码。已有订阅码，可以直接把这篇加入原来的书签。'
  $('submitLogin').textContent='新建订阅'
  $('switchMode').textContent='我有订阅码'
  $('privacy').textContent=storageHint
 }else if(slip){
  $('loginTitle').textContent=pendingArticle?'已加入订阅':'你的订阅码'
  $('loginHint').textContent='请复制保存。换设备或清除浏览器数据后，用这串码找回书签。'
  $('submitLogin').textContent='我已保存'
  $('privacy').textContent='持码人可以查看和修改书签，请勿分享。刷新后无法再查看原码。'
 }else if(exit){
  $('loginTitle').textContent='退出此设备？'
  $('loginHint').textContent='书签会保留。下次需要输入原订阅码，请先确认已保存。'
  $('submitLogin').textContent='确认退出'
  $('switchMode').textContent='取消'
  $('privacy').textContent='其他设备不受影响。'
 }else{
  $('loginTitle').textContent='恢复订阅'
  $('loginHint').textContent=pendingArticle?'填入原订阅码，这篇文章也会加入原来的书签。':'填入订阅码，取回保存的篇目。'
  $('submitLogin').textContent='恢复订阅'
  $('switchMode').textContent=pendingArticle?'返回':'新建订阅'
  $('privacy').textContent=storageHint
 }
 if(!login.open)login.showModal()
 if(!sending&&next==='restore')$('code').focus()
}
function closeShelf(){
 $('code').value='';$('slip').textContent='';pendingArticle=null
 login.close()
}
async function attach(who,state,code){
 try{await localDevice(who)}
 catch{throw Error('此浏览器无法记住设备，请允许网站存储后再试。')}
 receiptCode=code;setShelf(who,state)
 shelfChannel?.postMessage('sync')
}
async function createShelf(){
 const code=newCode(),who=await makeDevice(code)
 const created=await callShelf(who,'create',pendingArticle)
 await attach(who,created,code)
 if(!pendingArticle&&!bookmarkOnly)showSaved()
 present('receipt')
}
async function restoreShelf(){
 const who=await makeDevice($('code').value)
 let state=await callShelf(who,'state')
 const article=pendingArticle
 if(article&&!state.saved.includes(article))state=await callShelf(who,'add',article,state.rev)
 await attach(who,state,'')
 closeShelf()
 if(!article&&!bookmarkOnly)showSaved()
 notice(article?'已恢复订阅并保存这篇文章':'已恢复订阅')
}
$('copyCode').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(receiptCode)
  $('copyCode').textContent='已复制'
 }catch{
  const sel=getSelection(),range=document.createRange()
  range.selectNodeContents($('slip'));sel.removeAllRanges();sel.addRange(range)
  $('copyCode').textContent='已选中，请手动复制'
 }
}
$('closeLogin').onclick=closeShelf
login.oncancel=e=>{e.preventDefault();if(!sending)closeShelf()}
$('switchMode').onclick=()=>{
 if(mode==='start')present('restore')
 else if(mode==='exit')closeShelf()
 else if(mode==='restore'&&pendingArticle)present('start')
 else if(mode==='restore')busy(createShelf)
}
form.onsubmit=ev=>{
 ev.preventDefault()
 if(mode==='receipt'){closeShelf();return}
 busy(async()=>{
  if(mode==='start'){await createShelf();return}
  if(mode==='restore'){await restoreShelf();return}
  if(mode!=='exit')return
  await localDevice(null)
  receiptCode='';hideSearch();setShelf(null);closeShelf();render(true)
  shelfChannel?.postMessage('sync')
  notice('已退出此设备')
 })
}
async function changeBookmark(id){
 await ready
 if(sending)return
 if(!device){pendingArticle=id;present('start');return}
 await busy(async()=>{
  if(!version)setShelf(device,await callShelf(device,'state'))
  const on=!saved.has(id)
  try{
   const res=await callShelf(device,on?'add':'remove',id,version)
   setShelf(device,res)
   shelfChannel?.postMessage('sync')
   notice(on?'已保存到订阅':'已从订阅移除')
  }catch(e){
   const who=device
   try{setShelf(who,await callShelf(who,'state'))}catch{}
   throw e
  }
 })
}
$('saved').onclick=async()=>{
 await ready
 if(sending)return
 if(!device){pendingArticle=null;present('restore');return}
 if(!version){
  await busy(async()=>{setShelf(device,await callShelf(device,'state'));showSaved()})
  return
 }
 showSaved()
 if(bookmarkOnly)syncShelf()
}
$('recall').onclick=()=>{pendingArticle=null;present('receipt')}
$('logout').onclick=()=>present('exit')
render()
const ready=syncShelf()
if(shelfChannel)shelfChannel.onmessage=syncShelf
window.addEventListener('focus',syncShelf)
window.addEventListener('pageshow',e=>{if(e.persisted)syncShelf()})
