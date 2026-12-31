import {previewSource} from './inline.js'
export function sampleAds(){
 const trigger=document.querySelector('#try-ads')
 const panel=document.querySelector('#demo')
 const stage=document.querySelector('.stage')
 const servicesEnabled=!stage.hidden
 const controls=document.querySelector('.controls')
 const tabs=[...panel.querySelectorAll('[data-file]')]
 const holder=panel.querySelector('.demo-frame')
 const full=panel.querySelector('#see-case')
 const exit=panel.querySelector('.demo-close')
 let current=tabs[0]
 function fit(){
  if(!holder.firstChild)return
  holder.firstChild.style.transform='scale('+Math.min(1,holder.getBoundingClientRect().width/300)+')'
 }
 function render(tab){
  current=tab
  for(const item of tabs)item.setAttribute('aria-pressed',String(item===tab))
  const frame=document.createElement('iframe')
  frame.setAttribute('scrolling','no')
  frame.width=300
  frame.height=250
  frame.title=tab.textContent+' 300 by 250 banner'
  frame.setAttribute('sandbox','allow-scripts allow-same-origin')
  frame.src=previewSource(tab.dataset.file)
  full.href='#project/'+tab.dataset.case+'/300x250'
  holder.replaceChildren(frame)
  fit()
 }
 function toggle(show,restore=false){
  trigger.setAttribute('aria-expanded',String(show))
  if(servicesEnabled)stage.hidden=controls.hidden=show
  panel.hidden=!show
  if(show){
   document.dispatchEvent(new Event('sampleopen'))
   render(current)
   current.focus({preventScroll:true})
   if(panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'center'})
  }else{
   holder.replaceChildren()
   if(restore)trigger.focus()
  }
 }
 trigger.onclick=()=>toggle(panel.hidden)
 exit.onclick=()=>toggle(false,true)
 panel.querySelector('#replay-ad').onclick=()=>render(current)
 for(const tab of tabs)tab.onclick=()=>render(tab)
 new ResizeObserver(fit).observe(holder)
 document.addEventListener('keydown',event=>{
  if(!panel.hidden&&!event.defaultPrevented&&event.key==='Escape')toggle(false,true)
 })
 document.addEventListener('click',event=>{
  if(!panel.hidden&&event.target.closest('a[href^="#"],.grid .card'))toggle(false)
 })
 window.addEventListener('hashchange',()=>{if(!panel.hidden)toggle(false)})
}
