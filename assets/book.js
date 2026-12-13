const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)]
const entries=window.ENTRIES, media=matchMedia('(prefers-reduced-motion: reduce)')
const svg=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
function escapeHTML(value){
  return String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function sourceLink(value, label="阅读原文", title=""){
  try{
    const url = new URL(String(value));
    if(!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported source URL');
    const name=title ? label+' · '+title : label
    return `<a class="source-link" href="${escapeHTML(url.href)}" aria-label="${escapeHTML(name)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} →</a>`;
  }catch{
    return '<span class="source-unavailable">原文链接暂不可用</span>';
  }
}

function highlightedText(value, phrases=[]){
  const text = String(value ?? '');
  const marks = phrases.map(phrase=>({phrase:String(phrase),start:text.indexOf(String(phrase))}))
    .filter(m=>m.phrase && m.start>=0).sort((a,b)=>a.start-b.start || b.phrase.length-a.phrase.length);
  let cursor=0, output='';
  for(const mark of marks){
    if(mark.start<cursor) continue;
    output+=escapeHTML(text.slice(cursor,mark.start));
    output+=`<strong>${escapeHTML(mark.phrase)}</strong>`;
    cursor=mark.start+mark.phrase.length;
  }
  return output+escapeHTML(text.slice(cursor));
}

function dateVal(d){
  const m = String(d).match(/^(\d{4})(?:-(\d{2}))?$/);
  if(!m) return 0;
  return parseInt(m[1])*100 + (m[2] ? parseInt(m[2]) : 12);
}

const latestBatchIds = new Set(window.LATEST_BATCH?.ids || []);
function isNew(e){
  return latestBatchIds.has(e.id);
}


function renderBodyParagraph(p, highlights){
  const [heading, ...lines] = p.split('\n')
  const items = lines.map(s=>s.trim()).filter(Boolean)
  if(!heading || heading.length>20 || !items.length) return '<p>'+highlightedText(p, highlights)+'</p>'
  const head = '<h4 class="body-subhead">'+escapeHTML(heading.trim())+'</h4>'
  if(items.length===1) {
    const text=items[0].replace(/^(?:[-•]|1\.)\s+/, '')
    return head+'<p>'+highlightedText(text,highlights)+'</p>'
  }
  const list = items.every((s,i)=>s.startsWith((i+1)+'. ')) ? 'ol' : 'ul'
  const body = items.map(s=>{
    const text = s.replace(list==='ol'?/^\d+\.\s+/:/^[-•]\s+/, '')
    return '<li>'+highlightedText(text,highlights)+'</li>'
  }).join('')
  return head+'<'+list+'>'+body+'</'+list+'>'
}

const $all=(css,root=document)=>[...root.querySelectorAll(css)]
const esc=escapeHTML
const archive=$('archive')
const topOf=(node)=>node.getBoundingClientRect().top+scrollY
const scrollMode=()=>media.matches?'instant':'smooth'
const jump=(el,offset=0)=>window.scrollTo({top:Math.max(0,topOf(el)-offset),behavior:scrollMode()})
let track='',turning=false,saved=new Set(),bookmarkOnly=false,page=1
let accountName=''
let results=[],expanded=new Set()
if('scrollRestoration' in history)history.scrollRestoration='manual'
const perPage=8
const byId=new Map(entries.map(e=>[e.id,e]))
const subjects=topics.map(t=>({...t,articles:t.ids.map(id=>byId.get(id)).filter(Boolean)}))
$('threads').innerHTML='<button data-track="">全部</button>'+subjects.map(t=>
 '<button data-track="'+esc(t.title)+'" title="'+esc(t.desc)+' · '+t.articles.length+' 篇">'+esc(t.title)+'</button>').join('')
const simpleSort=(a,b)=>Number(isNew(b))-Number(isNew(a))||dateVal(b.date)-dateVal(a.date)
const normalizeSearch=s=>s.normalize('NFKC').toLowerCase().replace(/[「」]/g,'')
const index=entries.map(e=>normalizeSearch([e.title,e.title_en,e.org,...e.tags,e.abstract,e.date,e.added,...e.body,e.limits].join(' ')))
const reader=$('reading')
function toReader(){
 const wide=matchMedia('(min-width:741px)').matches
 jump(wide?reader.querySelector('header'):reader,wide?28:16)
}
let restoreTimer
function openBook(target){
 if(turning)clearTimeout(restoreTimer)
 const next=target==='全部'?'':target
 const reset=next||track||bookmarkOnly||page!==1||expanded.size||$('query').value
 bookmarkOnly=false;track=next;hideSearch()
 if(reset)render(true)
 const dest=track?reader:archive
 turning=true
 const cover=$('front')
 cover.classList.add('turning')
 const finish=()=>{turning=false;cover.classList.remove('turning');resume()}
 clearTimeout(restoreTimer)
 dest.focus({preventScroll:true})
 requestAnimationFrame(()=>{
  if(track)toReader();else jump(dest)
  restoreTimer=setTimeout(finish,media.matches?0:920)
 })
}
all('.return').forEach(b=>b.onclick=()=>{
 clearTimeout(restoreTimer);turning=false;cancel();$('front').classList.remove('turning');resume()
 jump($('front'));$('enter').focus({preventScroll:true})
})
$('index').onclick=()=>{archive.focus({preventScroll:true});jump(archive)}
all('[data-track]').forEach(b=>b.onclick=()=>{
 track=b.dataset.track;bookmarkOnly=false;hideSearch();render(true)
})
function showSaved(){
 bookmarkOnly=!bookmarkOnly;track='';hideSearch();render(true)
}
function hideSearch(){
 $('search').hidden=true
 $('find').setAttribute('aria-expanded','false')
 $('query').value=''
}
function dismiss(){
 hideSearch();render(true);$('find').focus({preventScroll:true})
}
$('find').onclick=()=>{
 if(!$('search').hidden){dismiss();return}
 $('search').hidden=false
 $('find').setAttribute('aria-expanded','true')
 $('query').focus({preventScroll:true})
}
$('dismiss').onclick=dismiss
$('query').oninput=()=>render(true)
$('query').onkeydown=e=>{if(e.key==='Escape')dismiss()}
function updateSaved(){
 $('savedCount').textContent=saved.size?saved.size:''
 $('saved').setAttribute('aria-pressed',bookmarkOnly)
 $('identity').hidden=!accountName||!bookmarkOnly
 $('readerName').textContent=accountName
 all('[data-do="save"]').forEach(b=>{
  const on=saved.has(entries[b.closest('article').dataset.i].id)
  b.setAttribute('aria-pressed',on)
  b.setAttribute('aria-label',on?'移除书签':'添加书签')
  b.title=on?'从订阅中移除':'加入订阅'
 })
}
function sig(e){
 const v=e.signal
 const context=['','留作记录','适用条件有限','提供新视角','同类任务可复用','可跨场景检验'][v]
 return '<span class="meter" role="img" title="'+context+'。SIG 衡量可迁移价值，不代表证据可信度。" aria-label="信号 '+v+' 分，满分五分，'+context+'"><span>'+[1,2,3,4,5].map(n=>'<i class="'+(n<=v?'on':'')+'"></i>').join('')+'</span>SIG·'+v+'/5</span>'
}
function sectionLabel(t){
 if(!t)return ''
 return '<section class="series"><h2>'+esc(t.q)+'</h2><p>'+esc(t.note)+' <button id="ask" aria-expanded="false" aria-controls="prompt">再想一步</button></p><p id="prompt" hidden>'+esc(t.ask)+'</p></section>'
}
function pagination(pages,position){
 if(pages<2)return ''
 const go=(value,label,aria)=>'<button class="no" data-page="'+value+'" aria-label="'+aria+'" '+(value<1||value>pages?' disabled':'')+(value===page?' aria-current="page"':'')+'>'+label+'</button>'
 let out=go(page-1,'←','上一页'),prev=0
 for(let i=1;i<=pages;i++){
  if(i!==1&&i!==pages&&Math.abs(i-page)>1)continue
  if(i>prev+1)out+='<span>…</span>'
  out+=go(i,i,'第 '+i+' 页');prev=i
 }
 return '<nav class="pagination" aria-label="'+position+'翻页">'+out+go(page+1,'→','下一页')+'</nav>'
}
function reviewContent(e,i){
 return '<div class="body">'+e.body.map(p=>renderBodyParagraph(p,e.highlights||[])).join('')+'</div>'+
   (e.limits?'<p class="limits">'+esc(e.limits)+'</p>':'')+
   (e.related_sources?.length?'<div class="more">'+e.related_sources.map(s=>sourceLink(s.url,s.label)).join('')+'</div>':'')+
   '<div class="tags">'+e.tags.map(esc).join('　·　')+'</div>'+
   '<div class="row">'+sourceLink(e.url,'阅读原文',e.title)+'<button class="fold" data-do="close" aria-describedby="title-'+i+'">收起摘评 ↑</button></div>'
}
function card(e){
 let i=entries.indexOf(e),on=saved.has(e.id),opened=expanded.has(e.id)
 const quote=e.highlights?.[0]||''
 const original=sourceLink(e.url,'阅读原文',e.title)
 const description=' aria-describedby="title-'+i+'"'
 return '<article class="leaf '+(opened?'open':'')+'" data-i="'+i+'">'+
   '<div class="overview"><div class="top"><div class="names"><h3 id="title-'+i+'">'+
   '<button class="card-toggle" aria-expanded="'+opened+'" aria-controls="review-'+i+'">'+
   '<span class="title">'+(isNew(e)?'<span class="new">新增</span>':'')+esc(e.title)+'</span></button></h3>'+
   (e.title_en?'<span class="english" lang="en">'+esc(e.title_en)+'</span>':'')+'</div>'+sig(e)+'</div>'+
   '<span class="meta"><span>'+esc(e.org)+'</span><span>发表 '+esc(e.date)+'</span>'+(e.added?'<span>收录 '+esc(e.added)+'</span>':'')+'</span>'+
   '<span class="abstract">'+esc(e.abstract)+'</span>'+
   (quote?'<span class="quotation">「'+esc(quote)+'」</span>':'')+
   '</div>'+
   '<div class="row">'+original+'<button class="saved" data-do="save"'+description+' aria-label="'+(on?'移除书签':'添加书签')+'" aria-pressed="'+on+'">'+svg('mark')+'</button><button class="fold" data-do="toggle"'+description+' aria-expanded="'+opened+'" aria-controls="review-'+i+'"><span>'+(opened?'收起':'展开摘评')+'</span>'+svg('down')+'</button></div>'+
   '<section class="review" id="review-'+i+'" '+(opened?'':'hidden')+'>'+
   (opened?reviewContent(e,i):'')+
   '</section></article>'
}
function render(reset=false){
 if(reset){page=1;expanded.clear()}
 const t=subjects.find(t=>t.title===track)
 const words=normalizeSearch($('query').value).trim().split(/\s+/).filter(Boolean)
 results=(t?t.articles:entries).filter(e=>
   (!bookmarkOnly||saved.has(e.id))&&words.every(w=>index[entries.indexOf(e)].includes(w)))
 if(!t)results.sort(simpleSort)
 const pages=Math.max(1,Math.ceil(results.length/perPage))
 page=Math.max(1,Math.min(page,pages))
 const subset=results.slice((page-1)*perPage,page*perPage)
 all('[data-track]').forEach(b=>b.setAttribute('aria-pressed',!bookmarkOnly&&b.dataset.track===track))
 $('note').hidden=!t||!!words.length
 $('note').innerHTML=sectionLabel(t)
 if(t)$('ask').onclick=()=>{
  $('prompt').hidden=!$('prompt').hidden
  $('ask').setAttribute('aria-expanded',!$('prompt').hidden)
 }
 const group=words.length?'检索结果':bookmarkOnly?'我的订阅':t?t.desc:'全部收录'
 $('count').textContent=group+' · '+results.length+' 篇'
 $('topPages').innerHTML=pagination(pages,'书目上方')
 $('pages').innerHTML=pagination(pages,'书目下方')
 $('entries').innerHTML=subset.map(card).join('')||
 '<div class="empty">'+(bookmarkOnly&&!saved.size?'还没有订阅。点击篇目旁的书签即可保存。':'没有找到匹配的篇目。')+'<br><button id="clearAll">查看全部篇目</button></div>'
 if($('clearAll'))$('clearAll').onclick=()=>{
  const first=$('threads').querySelector('button')
  first.click();first.focus()
 }
 updateSaved()
}
function toggleArticle(node,e,closing){
 let show=!node.classList.contains('open')
 const review=node.querySelector('.review')
 if(show&&!review.hasChildNodes())review.innerHTML=reviewContent(e,node.dataset.i)
 if(show)expanded.add(e.id);else expanded.delete(e.id)
 node.classList.toggle('open',show)
 review.hidden=!show
 $all('[aria-controls]',node).forEach(b=>b.setAttribute('aria-expanded',show))
 node.querySelector('.fold span').textContent=show?'收起':'展开摘评'
 if(closing){node.querySelector('.card-toggle').focus({preventScroll:true});jump(node,25)}
 else if(show&&node.getBoundingClientRect().top>innerHeight*.29)jump(node,28)
}
archive.addEventListener('click',ev=>{
 let b=ev.target.closest('button')
 if(!b && window.getSelection()?.isCollapsed){
  b=ev.target.closest('.overview')?.querySelector('.card-toggle')
 }
 if(!b)return
 if(b.dataset.page){
  page=Number(b.dataset.page);expanded.clear();render()
  $('topPages').querySelector('[aria-current]')?.focus({preventScroll:true})
  toReader();return
 }
 const node=b.closest('article')
 if(!node)return
 const e=entries[Number(node.dataset.i)]
 switch(b.dataset.do){
  case 'save':changeBookmark(e.id);break
  default:toggleArticle(node,e,b.dataset.do==='close')
 }
})
