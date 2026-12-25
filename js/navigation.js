export function navigation(){
 const menu=document.querySelector('#menu')
 const nav=document.querySelector('#mainNav')
 const work=nav.querySelector('details')
 function toggle(value){
  nav.classList.toggle('shown',value)
  menu.setAttribute('aria-expanded',String(value))
  if(!value)work.open=false
 }
 menu.onclick=()=>toggle(!nav.classList.contains('shown'))
 nav.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
 function outside(e){if(!nav.contains(e.target)&&!menu.contains(e.target))toggle(false)}
 document.addEventListener('pointerdown',outside)
 document.addEventListener('focusin',outside)
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  if(work.open){
   work.open=false
   work.querySelector('summary').focus()
  }else if(nav.classList.contains('shown')){
   toggle(false)
   menu.focus()
  }else return
  e.preventDefault()
 })
 matchMedia('(max-width:1050px)').addEventListener('change',()=>toggle(false))

 const sections=[...nav.querySelectorAll('a[href^="#"]')].map(link=>[link,document.querySelector(link.hash).closest('section')])
 function observeSections(){
  const top=Math.ceil(document.querySelector('header').getBoundingClientRect().height)
  const margin=Math.max(0,innerHeight-top-96)
  const marker=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const link=entry.target.id==='work'?work.querySelector('summary'):sections.find(([,section])=>section===entry.target)[0]
    if(entry.isIntersecting)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
   }
  },{rootMargin:'-'+top+'px 0px -'+margin+'px 0px'})
  for(const [,section] of sections)marker.observe(section)
  return marker
 }
 let marker=observeSections(),timer
 window.addEventListener('resize',()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>{marker.disconnect();marker=observeSections()},180)
 })
}
