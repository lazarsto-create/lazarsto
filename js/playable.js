import {fitBanner,previewSource} from './inline.js'

export function playableAds(){
 const section=document.querySelector('#playable')
 const stage=section.querySelector('.ikea-live')
 const formats=section.querySelectorAll('[data-file]')
 const brand=section.querySelector('select')
 const titles=section.querySelectorAll('h2 b')
 const deal=brand.querySelector('[value=deal-play]')
 const cutoff=Date.parse('2026-12-31T20:00:00+01:00')
 function refreshOffer(){
  if(Date.now()<cutoff)return
  deal.textContent='MediaMarkt / Technik Challenge'
  if(deal.selected){
   titles[1].textContent='Technik Challenge'
   const live=stage.querySelector('iframe')
   if(live)live.title=deal.text+' 300x600'
  }
 }
 refreshOffer()
 if(Date.now()<cutoff)setTimeout(refreshOffer,cutoff-Date.now()+20)
 document.addEventListener('visibilitychange',refreshOffer)
 function selectCampaign(){
  const index=brand.selectedIndex
  refreshOffer()
  const parts=brand.options[index].text.split(' / ')
  titles.forEach((title,i)=>title.textContent=parts[i])
  section.querySelectorAll('[data-campaign]').forEach((panel,i)=>panel.hidden=i!==index)
  for(const button of formats)button.hidden=!button.dataset.file.includes('/'+brand.value+'/')
  play(section.querySelector('[data-file]:not([hidden])'))
 }
 brand.onchange=()=>{
  selectCampaign()
  history.replaceState(history.state,'',brand.selectedIndex?'#'+brand.value:'#playable')
 }
 const controls=section.querySelector('.steering')
 const result=section.querySelector('.ikea-result')
 let frame
 function fit(){
  if(!frame)return
  const scale=fitBanner(+frame.width,+frame.height,stage.clientWidth,stage.clientHeight)
  frame.style.transform='translate(-50%,-50%) scale('+scale+')'
 }
 function play(button){
  observer.disconnect()
  for(const item of formats)item.setAttribute('aria-pressed',item===button)
  controls.hidden=true
  const [w,h]=button.textContent.split('x')
  stage.style.setProperty('--height',h+'px')
  result.textContent=w+' × '+h
  frame=document.createElement('iframe')
  frame.width=w
  frame.height=h
  frame.title=brand.options[brand.selectedIndex].text+' '+button.textContent
  frame.src=previewSource(button.dataset.file)
  stage.replaceChildren(frame)
  fit()
 }
 function restart(){play(section.querySelector('[aria-pressed=true]'))}
 for(const button of formats)button.onclick=()=>play(button)
 section.querySelector('[data-restart]').onclick=restart
 window.addEventListener('message',event=>{
  if(event.source===frame?.contentWindow&&event.data?.type==='drive-ready')
   controls.hidden=!event.data.active
 })
 Array.from(controls.children).forEach((button,index)=>{
  button.onclick=()=>frame.contentWindow.postMessage({type:'drive',direction:index?1:-1},
   location.protocol==='file:'?'*':location.origin)
 })
 new ResizeObserver(fit).observe(stage)
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)&&!frame)restart()
 })
 stage.style.setProperty('--height','600px')
 observer.observe(stage)
 function deepLink(){
  const key=location.hash.slice(1)
  if(!['sound-match','deal-play','playable'].includes(key))return
  brand.value=key==='playable'?'unive-game':key
  selectCampaign()
 }
 window.addEventListener('hashchange',deepLink)
 deepLink()
}
