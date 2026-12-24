import {configureMotion,motionPoster} from './motion.js'

export function previewSource(src,placement=true){
 if(src.startsWith('https:'))return src
 if(location.protocol!=='file:')return document.documentElement?.hasAttribute('data-source-preview')&&src.startsWith('display/')?'assets/'+src:src
 const local=placement&&src.startsWith('display/html5-ads/')
 return (local?'assets/':'https://lazarsto.com/')+src
}

export function fitBanner(width,height,availableWidth,availableHeight){
 if(![width,height,availableWidth,availableHeight].every(n=>Number.isFinite(n)&&n>0))return 0
 return Math.min(1,availableWidth/width,availableHeight/height)
}

export function inlineViewer(all,visible,reduced,resize){
 let active
 const align=item=>item.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
 const projectPath=(item,option)=>'#project/'+item.id+(option?'/'+option.value.split('/').at(-2):'')
 function close(restore=true){
  if(!active)return
  const {item,card,panel,viewer,events,observer}=active
  active=null
  events.abort()
  observer?.disconnect()
  viewer.replaceChildren()
  panel.hidden=true
  card.hidden=false
  card.setAttribute('aria-expanded','false')
  item.classList.remove('expanded')
  if(location.hash?.startsWith('#project/'))history.replaceState(history.state,'','#showcase')
  if(restore){
   resize()
   card.focus({preventScroll:true})
   align(item)
  }
 }
 function open(item){
  close(false)
  const card=item.querySelector('.card'),panel=item.querySelector('.inline-case')
  const viewer=panel.querySelector('.viewer'),start=panel.querySelector('.start')
  const sizes=panel.querySelector('select'),feed=panel.querySelector('.feed')
  const meter=panel.querySelector('.frame-size'),position=panel.querySelector('.position')
  const events=new AbortController()
  const state=active={item,card,panel,viewer,events}
  function listen(el,fn,event='click'){el?.addEventListener(event,fn,{signal:events.signal})}
  const list=visible().filter(row=>row.dataset.category!=='Weborama')
  if(position)position.textContent=String(list.indexOf(item)+1).padStart(2,'0')+' / '+list.length
  card.hidden=false
  card.setAttribute('aria-expanded','true')
  item.classList.add('expanded')
  panel.hidden=false
  const watch=panel.querySelector('.watch-youtube')
  if(watch){
   listen(document,event=>{
    if(event.disposition==='report'||event.effectiveDirective!=='frame-src'||!event.blockedURI?.startsWith('https://www.youtube-nocookie.com'))return
    if(viewer.firstElementChild?.tagName==='IFRAME')motionPoster(viewer,card,watch)
   },'securitypolicyviolation')
  }
  const optionNow=()=>sizes?.selectedOptions[0]
  const link=()=>projectPath(item,optionNow())
  const syncUrl=()=>{
   if(item.id&&location.hash!==link())history.replaceState(history.state,'',link())
  }
  function artwork(){
   if(viewer.dataset.artwork){
    const img=document.createElement('img')
    img.alt=card.querySelector('img').alt
    img.width=Number(viewer.dataset.width)
    img.height=Number(viewer.dataset.height)
    img.src=viewer.dataset.artwork
    viewer.replaceChildren(img)
    return
   }
   viewer.replaceChildren(card.querySelector('.art').cloneNode(true))
   const img=viewer.querySelector('img')
   if(img)img.loading='eager'
   if(meter)meter.textContent=''
  }
  const steering=[...panel.querySelectorAll('[data-steer]')]
  const playable=item.id==='unive-game'
  const ready=value=>{for(const button of steering)button.disabled=!value}
  if(playable){
   ready(false)
   listen(window,event=>{
    if(event.source!==viewer.firstElementChild?.contentWindow||event.data?.type!=='drive-ready')return
    ready(event.data.active===true)
   },'message')
   for(const button of steering)listen(button,()=>{
    viewer.firstElementChild?.contentWindow?.postMessage({type:'drive',direction:Number(button.dataset.steer)},location.protocol==='file:'?'*':location.origin)
   })
  }
  let feedMode=false
  function load(){
   state.observer?.disconnect()
   ready(false)
   const option=feedMode?null:optionNow()
   const src=previewSource(option?.value||start.dataset.src,Boolean(option))
   const frame=document.createElement('iframe')
   frame.title=panel.querySelector('h3').innerText+' preview'
   if(watch){
    configureMotion(frame)
    frame.addEventListener('error',()=>{
     if(viewer.firstElementChild===frame)motionPoster(viewer,card,watch)
    },{once:true})
   }else frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation'+(feedMode&&item.id==='p01'?' allow-downloads':''))
   if(option){
    const [w,h]=option.dataset.size.split('x').map(Number)
    frame.width=w
    frame.height=h
    frame.setAttribute('scrolling','no')
    frame.style.visibility='hidden'
   }
   frame.allowFullscreen=true
   frame.src=src
   viewer.replaceChildren(frame)
   if(option){
    const [w,h]=option.dataset.size.split('x').map(Number)
    frame.style.width=w+'px'
    frame.style.height=h+'px'
    const fit=()=>{
     const rect=viewer.getBoundingClientRect?.()
     const scale=fitBanner(w,h,rect?.width??viewer.clientWidth,rect?.height??viewer.clientHeight)
     if(!scale)return
     frame.style.visibility='visible'
     frame.style.transform='translate(-50%,-50%) scale('+scale+')'
     if(meter)meter.textContent=w+' × '+h+' px  /  '+Math.round(scale*100)+'%'
    }
    state.observer=new ResizeObserver(fit)
    state.observer.observe(viewer)
    fit()
   }else if(meter)meter.textContent=feedMode?'Feed controls':''
   if(feed)feed.textContent=feedMode?'Back to banner':'Explore feed'
   start.textContent=watch?'Reload video ↻':'Replay ↻'
   syncUrl()
  }
  if(feed)feed.textContent='Explore feed'
  // YouTube waits for the user to press play, even in reduced-motion mode.
  if(!start||(reduced.matches&&!watch)){
   artwork()
   if(start)start.textContent='Load preview ▶'
   syncUrl()
  }else load()
  listen(start,load)
  // Preserve the user's scroll position while switching placements.
  listen(sizes,()=>{feedMode=false;load()},'change')
  listen(feed,()=>{feedMode=!feedMode;load()})
  listen(panel.querySelector('.close-case'),()=>close())
  function copyAction(button,label,value){
   if(!button)return
   button.textContent=label
   let reset
   listen(button,async()=>{
    const url=value()
    try{
     await navigator.clipboard.writeText(url)
     if(events.signal.aborted)return
     button.textContent='Link copied'
     clearTimeout(reset)
     reset=setTimeout(()=>{if(!events.signal.aborted)button.textContent=label},1800)
    }catch{button.textContent=url}
   })
  }
  const copy=panel.querySelector('.copy-source')
  copyAction(copy,'Copy original link',()=>copy.dataset.url)
  const share=panel.querySelector('.share-case')
  if(share)share.hidden=location.protocol==='file:'
  copyAction(share,'Copy project link',()=>new URL(link(),location.href).href)
  for(const step of panel.querySelectorAll('[data-step]')){
   step.hidden=list.length<2
   listen(step,()=>open(list[(list.indexOf(item)+Number(step.dataset.step)+list.length)%list.length]))
  }
  resize()
  panel.querySelector('.close-case').focus({preventScroll:true})
  align(item)
 }
 for(const item of all.filter(row=>row.dataset.category!=='Weborama'))item.querySelector('.card').onclick=()=>{
  if(active?.item===item)return close()
  const sizes=item.querySelector('select')
  if(sizes&&!location.hash?.startsWith('#project/'+item.id+'/')){
   const query=document.querySelector('#search').value.toLowerCase().replace(/\s*[×x]\s*(?=\d)/g,'x')
   const tokens=query.split(/\s+/).filter(Boolean)
   const selected=[...sizes.options].findIndex(v=>tokens.some(t=>v.label.toLowerCase().replace(/\s*×\s*/g,'x').includes(t)))
   if(selected>=0)sizes.selectedIndex=selected
   else if(!location.hash?.startsWith('#project/'+item.id)&&!item.dataset.opened){
    const preferred=[...sizes.options].findIndex(v=>v.dataset.size==='300x250')
    if(preferred>=0)sizes.selectedIndex=preferred
   }
   item.dataset.opened='yes'
  }
  open(item)
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&active)close()})
 return close
}
