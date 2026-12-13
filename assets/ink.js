// Keep the positions of the flying characters independent of the paper texture.
let seed=404371912
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
// Encode off the animation path, then apply all four tiles in a single style change.
function tile(canvas){
 return new Promise(resolve=>canvas.toBlob(blob=>{
  if(!blob)return resolve(null)
  const reader=new FileReader()
  reader.onload=()=>resolve('url('+reader.result+')')
  reader.onerror=()=>resolve(null)
  reader.readAsDataURL(blob)
 }))
}
function texture(){
 let paperSeed=60337
 const rand=()=> (paperSeed=paperSeed*16807%2147483647)/2147483647
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true})
 const size=192
 cv.width=cv.height=size
 const data=ctx.createImageData(size,size)
 for(let i=0;i<data.data.length;i+=4){
  let v=Math.floor(rand()*80+72)
  data.data[i]=v+12;data.data[i+1]=v;data.data[i+2]=v-22;data.data[i+3]=rand()**2*44
 }
 ctx.putImageData(data,0,0)
 for(let i=0;i<260;i++){
   let x=rand()*size,y=rand()*size,l=rand()**3*10+.25,a=rand()*Math.PI
   ctx.strokeStyle='#654421';ctx.lineWidth=.15+rand()*.5;ctx.globalAlpha=rand()*.32
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a)*l*.6+rand(),y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);ctx.stroke()
 }
 for(let i=0;i<41;i++){
   ctx.fillStyle='#512f0c';ctx.globalAlpha=.1+rand()*.42;ctx.beginPath();ctx.ellipse(rand()*size,rand()*size,.2+rand()**4*1.25,.13+rand()*.46,rand()*Math.PI,0,Math.PI*2);ctx.fill()
 }
 const fibre=tile(cv)
 cv.width=192;cv.height=158
 for(let size of [9,16,27,56,93,141,192]){
   let patch=document.createElement('canvas')
   patch.width=size;patch.height=Math.ceil(size*.82)
   let g=patch.getContext('2d'),d=g.createImageData(patch.width,patch.height)
   for(let i=0;i<d.data.length;i+=4){
    d.data[i]=122;d.data[i+1]=83;d.data[i+2]=25;d.data[i+3]=rand()**3*40
   }
   g.putImageData(d,0,0)
   ctx.drawImage(patch,0,0,cv.width,cv.height)
 }
 return [fibre,tile(cv)]
}
const base=$('under').getContext('2d'),c=$('over').getContext('2d')
const scene=document.querySelector('.scene'),tree=$('tree'),red='#a6380b',black='#463a28',points=all('.point')
let live=!media.matches,visible=true,clock=live?0:6,last=0,frame=0,active=-1,hover=-1,focusStart=0,timer=null
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-clamp(x))**3
const letters=Array.from(entries.map(e=>e.title).join('').replace(/[\s：，、？]/g,'')+'01+={}〈〉01').filter(Boolean)
let glyphs=Array.from({length:100},(_,i)=>({pos:rand(),offset:rand()*2-1,size:8+rand()*6,g:letters[Math.floor(rand()*letters.length)],speed:.039+rand()*.055,alpha:.12+rand()*.52}))
const waves=Array.from({length:18},(_,i)=>({amp:(i-9)*5,phase:rand()*6}))
const dust=Array.from({length:680},()=>[rand(),rand()-.5,rand()*1.2])
let mouse=null
function dot(g,x,y,r,color,alpha=1){g.globalAlpha=alpha;g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,6.29);g.fill()}
function line(g,x,y,u,v,col,alpha,w=.9){g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}

let routes=[],warm=[0,0,0]
const tips=[[416,197],[439,214],[421,287]]
const outlets=[110,230,350],brown='#544330',cinder='#5d5342',russet='#a25d33'
function bez(points,t){
 let s=1-t
 return [0,1].map(j=>points[0][j]*s*s*s+3*points[1][j]*s*s*t+3*points[2][j]*s*t*t+points[3][j]*t*t*t)
}
const grainNo=()=>rand()+rand()+rand()-1.5
function path(fn,n,r){
 const ph=rand()*6,h=rand()*8
 return Array.from({length:n+1},(_,i)=>{
  const t=i/n,[x,y]=fn(t)
  let noise=r*(.2+Math.sin(t*Math.PI)*.8)
  return [x+grainNo()*noise,y+noise*(Math.sin(i*.34+h)+Math.cos(i*.123+ph)*1.5+grainNo())]
 })
}
function nib(g,pts,w,opacity,hue,fade=0){
 let ph=rand()*7
 for(let j=1;j<pts.length;j++){
  let [x,y]=pts[j-1],[xx,yy]=pts[j],t=j/pts.length
  let pressure=(1-.24*Math.sin(.32*j+ph)+.29*grainNo())*(1-t*fade)
  let alpha=opacity*(.5+.5*rand())*(.76+Math.sin(j*.12)*.16)
  if(rand()>.04)line(g,x,y,xx,yy,hue,alpha,w*pressure)
  if(w>.56){
    line(g,x,y+.18,xx,yy-.1,hue,alpha*.16,w*pressure*2)
    if(rand()>.32)dot(g,xx+grainNo()*2,yy+grainNo()*2,.18+rand()*.35,hue,opacity*rand()*.68)
  }
 }
}
function scriptPath(g,k){
 const end=outlets[k],s=tips[k]
 let p=[s,[493,s[1]-2],[540,end+4],[655,end]]
 let main=path(t=>bez(p,t),235,.2)
 let words=['当个体走向群体','把经验留给下一次','答对就算懂了吗'][k]
 for(let i=0;i<330;i++){
  let t=rand(),[x,y]=bez(p,t),offset=grainNo()*(25-15*t)
  dot(g,x,y+offset,.21+rand()*.68,brown,.06+.27*rand())
 }
 for(let k=0;k<3;k++){
  let a=p.map(([x,y],i)=>[x,y+(i===1||i===2?grainNo()*35:0)])
  nib(g,path(t=>bez(a,t),120,.42),.38,.23,cinder,.2)
 }
 let type=Array.from(words,(char,i)=>{
  const t=.54+.444*(i+.34)/words.length,[x,y]=bez(p,t),[u,v]=bez(p,t+.01)
  return {char,t,x,y:y+grainNo()*1.2,angle:Math.atan2(v-y,u-x)*.75,size:11.5+rand()*1.15}
 })
 return {main,p,type}
}
function preparePaper(){
 seed=17009
 routes=outlets.map((y,k)=>{
  let node=document.createElement('canvas')
  const y0=[65,156,228][k]
  node.width=855;node.height=540
  let g=node.getContext('2d');g.scale(3,3);g.translate(-390,-y0)
  g.lineCap='round'
  const branch=scriptPath(g,k)
  for(let i=0;i<40;i++)dot(g,657+grainNo()*2.9,y+grainNo()*2.2,rand()*.63,cinder,.2+.25*rand())
  const ends=Array.from(points[k].dataset.topic,char=>{
   const span=document.createElement('span');span.textContent=char;return span
  })
  points[k].replaceChildren(...ends)
  return {node,y0,ends,...branch}
 })
}
function measureWords(){
 const area=scene.getBoundingClientRect(),scale=780/area.width
 const density=Math.min(2,Math.max(1,devicePixelRatio/scale))
 for(const ctx of [base,c]){
  const w=Math.round(780*density),h=Math.round(460*density)
  if(ctx.canvas.width!==w||ctx.canvas.height!==h){
   ctx.canvas.width=w;ctx.canvas.height=h
  }
  ctx.setTransform(w/780,0,0,h/460,0,0)
 }
 routes.forEach(route=>{
  route.targets=route.ends.map(span=>{
   const b=span.getBoundingClientRect()
   return {x:(b.left+b.width/2-area.left)*scale,y:(b.top+b.height/2-area.top)*scale,
           size:parseFloat(getComputedStyle(span).fontSize)*scale}
  })
 })
}
function printGlyph(char,x,y,size,angle,color,opacity){
 if(opacity<.005)return
 c.save();c.translate(x,y);c.rotate(angle);c.textAlign='center';c.textBaseline='middle'
 c.font=size+'px "Songti SC",STSong,"Noto Serif CJK SC",serif'
 c.fillStyle=color;c.globalAlpha=clamp(opacity);c.fillText(char,0,0);c.restore()
}
// The trail, the small printed sentence and the arriving glyphs all use the same curve.
function drawInk(dt){
 const idx=active>=0?active:hover
 routes.forEach(({node,main,p,type,y0,ends,targets},k)=>{
  const first=live?(clock-1.29-k*.38)/2.46:2
  const cycle=(clock-6-k*2.85)%9
  const reading=active===k
  const phase=reading?dt/.62:clock>=6+k*2.85?cycle/2.68:first
  const isStill=!live
  const visibleEnd=isStill||active>=0||first>=1.21
  const pass=isStill?2:phase
  warm[k]+=(Number(k===idx)-warm[k])*.11
  const tone=warm[k],strength=idx<0||idx===k?1:.62
  c.save()
  if(!visibleEnd){
   const cut=bez(p,clamp(first+.05))[0]
   c.beginPath();c.rect(390,0,cut-390,460);c.clip()
  }
  c.globalAlpha=strength*clamp(first*3+.15)
  c.drawImage(node,390,y0,285,180)
  c.restore()
  // Ink travels through each letter in sequence and fades back into the page.
  for(let i=1;i<main.length;i++){
   const u=i/(main.length-1),density=clamp(1-Math.abs(u-pass+.028)/.139)
   if(!density&&!tone)continue
   line(c,...main[i-1],...main[i],reading?russet:cinder,(.54*density*density+.10*tone)*strength,.88+tone*.12)
   if(density>.75&&i%3===0)dot(c,...main[i],.9,cinder,.4*density)
  }
  for(const glyph of type){
   const {char,t,x,y,size,angle}=glyph
   // When the pair passes, print the sentence in its wake, one character at a time.
   const settle=visibleEnd?1:ease((first-t-.044)/.091)
   if(!settle)continue
   const hit=clamp(1-Math.abs(t-pass+(visibleEnd?0:.095))/.085)
   const pos=settle===1?[x,y]:bez(p,t-.028*(1-settle))
   printGlyph(char,...pos,size*(1+.085*hit),angle,hit>.24?black:brown,strength*settle*(.55+.09*t+.39*hit+.13*tone))
  }
  ends.forEach((span,i)=>{
   const end=targets[i]
   // Keep the second character in front so the word reads in order throughout.
   const step=i*.062,arrival=pass-i*.052
   const bridge=clamp((first-.944)/.195)
   const landed=ease((first-1.086-i*.012)/.064)
   const hit=clamp(1-Math.abs(arrival-1.065)/.11)
   const opacity=visibleEnd?1:landed
   if(span.style.opacity!==String(opacity))span.style.opacity=String(opacity)
   if(visibleEnd){
    span.style.color=hit&&!reading?'rgb('+[97-44*hit,83-39*hit,67-36*hit].join(',')+')':''
    span.style.transform=hit?'translateY('+(-1.6*hit)+'px)':''
    return
   }
   span.style.color='';span.style.transform=''
   if(first<=0||landed===1)return
   const u=Math.min(first,.944)+step
   const [x,y]=bez(p,u),[x1,y1]=bez(p,u+.002)
   const angle=Math.atan2(y1-y,x1-x)*.76*(1-bridge)
   const xx=x+(end.x-x)*bridge,yy=y+(end.y-y)*bridge
   printGlyph(span.textContent,xx,yy,13+bridge*(end.size-13),angle,black,
              clamp(first*6)*(1-landed)*strength*.83)
  })
 })
}
function draw(){
 if(!routes[0]?.targets)return
 const dt=clock-focusStart
 base.clearRect(0,0,780,460);c.clearRect(0,0,780,460)
 const pulse=active>=0?clamp(dt/.72):0
 let grow=!live?1:ease((clock-.56)/2.65)
 let speed=clock*.95
 for(let {amp,phase} of waves){
   base.beginPath()
   for(let x=29;x<=286;x+=2){
    let u=x/286,y=248+Math.sin(phase+u*6-speed)*amp*(1-u)*1.9+Math.sin(phase+u*19-speed*.7)*7*(1-u)
    base.lineTo(x,y)
   }
   base.strokeStyle='#7e6b50';base.lineWidth=.55;base.globalAlpha=.24;base.stroke()
 }
 for(let [p,d,r] of dust){
  let x=18+p*300,y=248+d*(140*(1-p)+18)*(.4+.7*Math.sin(p*8+clock*.8)**2)
  dot(base,x,y,r*.69,black,.58*p)
 }
 for(let a of glyphs){
  const u=(a.pos+clock*a.speed)%1
  let x=34+u*273,y=248+a.offset*(1-u)*160+Math.sin(u*8+a.offset*4-speed)*23*(1-u)
  if(mouse){let d=Math.hypot(mouse[0]-x,mouse[1]-y);if(d<72){x+=(mouse[0]-x)*(1-d/72)*.65;y+=(mouse[1]-y)*(1-d/72)*.65}}
  if(active>=0){x+=(355-x)*pulse;y+=(270-y)*pulse}
  base.font=a.size+'px "Songti SC",serif'
  base.globalAlpha=a.alpha*clamp(u*6)*clamp((1-u)*4)*(1-pulse)
  base.fillStyle=active>=0?red:black;base.fillText(a.g,x,y)
 }
 // Trace the forked paths in poster coordinates, from the root up.
 const veins=[
 [[387,313],[381,302],[372,280],[380,265],[393,257],[396,244],[410,232],[416,217],[416,186]],
 [[393,257],[391,243],[386,231],[374,213],[361,203],[360,184],[333,182]],
 [[396,244],[416,232],[426,219],[433,216],[451,208]],
 [[383,300],[400,277],[416,268],[433,256],[443,237]],
 [[375,284],[359,279],[346,262],[338,250],[319,249]],
 [[388,308],[397,293],[411,293],[427,290],[439,296]]
 ]
 veins.forEach((path,k)=>{
  let progress=(clock-.68-k*.143)/1.23
  if(active>=0)progress=(dt-k*.042)*2.5
  if(progress<0||progress>1.25)return
  let m=clamp(progress)*(path.length-1)
  for(let i=0;i<m;i++){
   let a=path[i],b=path[i+1],f=clamp(m-i),x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f
   line(c,...a,x,y,red,clamp((1.25-progress)*3)*.65,1.2)
   if(i===Math.floor(m))dot(c,x,y,1.3,red,.55)
  }
 })
 let z=clock%9
 if(z<2.6){
  let x=199+z*125
  const stripe=c.createLinearGradient(x-40,0,x,0)
  stripe.addColorStop(0,'#ba4b0d00');stripe.addColorStop(1,'#b94a0b18')
  c.globalAlpha=1;c.fillStyle=stripe;c.fillRect(x-40,169,40,145)
  line(c,x,169,x,314,red,.32*Math.sin(z*1.2))
 }
 // Fine registration corners around the extraction window of the original poster.
 for(let x of [306,457])for(let y of [169,314]){
  line(c,x,y,x+(x===306?12:-12),y,red,.9,1.2)
  line(c,x,y,x,y+(y===169?12:-12),red,.9,1.2)
 }
 if(live&&clock<3.3){
  for(let k=0;k<45;k++){
   let u=clamp((clock-.05-k*.019)/1.45)
   let x=25+u*370,y=248+Math.sin(k*122)*(1-u)*115+u*60
   c.font='12px "Songti SC"';c.fillStyle=k%3?black:red;c.globalAlpha=.7*Math.sin(u*Math.PI);c.fillText(letters[k*7],x,y)
  }
 }
 drawInk(dt)
 tree.style.clipPath='inset('+(73-grow*41)+'% 22% 26% 38%)'
}
function tick(now){
 frame=0
 if(!live||!visible||document.hidden||turning){last=0;return}
 if(now-last>=32){
   clock+=last?Math.min(.08,(now-last)/1000):0;last=now;draw()
 }
 frame=requestAnimationFrame(tick)
}
function resume(){if(live&&visible&&!frame&&!document.hidden){last=0;frame=requestAnimationFrame(tick)}}
function state(){
 $('motion').innerHTML=svg(live?'pause':'play')
 $('motion').title=live?'暂停动效':'播放动效'
 $('motion').setAttribute('aria-label',$('motion').title)
 if(live)resume();else{draw()}
}
function cancel(){
 clearTimeout(timer);active=-1;scene.classList.remove('engaged');points.forEach(b=>b.classList.remove('selected'))
}
$('motion').onclick=()=>{live=!live;state()}
$('replay').onclick=()=>{cancel();clock=0;live=true;state();draw()}
scene.addEventListener('pointermove',e=>{let b=scene.getBoundingClientRect();mouse=[(e.clientX-b.left)*780/b.width,(e.clientY-b.top)*460/b.height]})
scene.addEventListener('pointerleave',()=>mouse=null)
points.forEach((b,i)=>{b.onpointerenter=()=>hover=i;b.onpointerleave=()=>hover=-1})
document.addEventListener('visibilitychange',resume)
document.addEventListener('keydown',e=>{if(e.key==='Escape')cancel()})
new IntersectionObserver(list=>{visible=list[0].isIntersecting;resume()}).observe(scene)
media.addEventListener('change',()=>{live=!media.matches;state()})
function chooseTopic(i){
 cancel()
 if(!live||!visible||media.matches){openBook(points[i].dataset.topic);return}
 active=i;clock=Math.max(clock,5.4);focusStart=clock;scene.classList.add('engaged');points[i].classList.add('selected')
 timer=setTimeout(()=>{cancel();openBook(points[i].dataset.topic)},810)
}
points.forEach((b,i)=>{b.onclick=()=>chooseTopic(i);b.onfocus=()=>hover=i;b.onblur=()=>hover=-1})
$('front').addEventListener('click',e=>{
 if(e.target.closest('.controls,.point'))return
 cancel();openBook('全部')
})
preparePaper()
new ResizeObserver(()=>{
 measureWords()
 draw()
}).observe(scene)
state()

// Independent opacity variation inside the printed areas keeps letter edges sharp.
function letterpress(){
 const sample=document.createElement('canvas')
 const size=160
 sample.width=sample.height=size
 const g=sample.getContext('2d',{willReadFrequently:true})
 let q=4917
 const next=()=>(q=q*16807%2147483647)/2147483647
 const paper=g.createImageData(size,size)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const pull=.036*Math.sin(x*.12+y*.03)+.042*Math.sin(y*.21-x*.063)
   let a=.91+pull-.23*next()**4
   if(next()<.017)a*=.42
   paper.data[4*(y*size+x)+3]=255*a
 }
 g.putImageData(paper,0,0)
 for(let i=0;i<64;i++){
   g.clearRect(next()*size,next()*size,.1+next()*.44,.12+next()*.37)
 }
 const imprint=tile(sample)
 g.globalCompositeOperation='destination-over'
 g.fillStyle='rgba(0,0,0,.60)'
 g.fillRect(0,0,384,384)
 return [imprint,tile(sample)]
}
// Wait for the first paint. The illustration and controls work without the grain.
requestAnimationFrame(()=>setTimeout(async()=>{
 const paper=texture()
 await new Promise(resolve=>requestAnimationFrame(resolve))
 const tiles=await Promise.all([...paper,...letterpress()])
 const keys=['--fibre','--mist','--imprint','--textured-type']
 tiles.forEach((url,i)=>{
  if(url)document.documentElement.style.setProperty(keys[i],url)
 })
},0))
