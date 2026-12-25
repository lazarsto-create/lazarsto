import {sampleAds} from './sample.js'
import {navigation} from './navigation.js'
import {showcase} from './showcase.js'
import {sculpture} from './scene.js'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
navigation()
sampleAds()
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',hour:'2-digit',minute:'2-digit'})
function time(){document.querySelector('time').textContent=clock.format(new Date())}
time()
setInterval(time,15000)
let scroll
let animateGrid
showcase(reduced,()=>{scroll?.refresh();animateGrid?.()},()=>scroll?.refresh())
sculpture(reduced)
if(!reduced.matches&&!navigator.connection?.saveData)Promise.all([import('https://cdn.jsdelivr.net/npm/gsap@3.13.0/index.js'),import('https://cdn.jsdelivr.net/npm/gsap@3.13.0/ScrollTrigger.js')]).then(([{gsap},{ScrollTrigger}])=>{
 scroll=ScrollTrigger
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  if(!location.hash&&!window.scrollY&&performance.now()<750){
   gsap.timeline({defaults:{ease:'power3.out'}})
    .from('h1 span',{y:32,opacity:0,stagger:.09,duration:.85})
    .from('.intro p,.actions',{y:20,opacity:0,duration:.58,stagger:.08},.22)
  }
  for(const section of document.querySelectorAll('.block')){
   if(section.getBoundingClientRect().top<innerHeight*.9||location.hash)continue
   gsap.from(section.querySelectorAll('h2,.filters,.lead,.mail'),{y:36,opacity:0,duration:.75,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:section,start:'top 92%',once:true}})
  }
  animateGrid=()=>{
   const cards=[...document.querySelectorAll('article:not([hidden]) .card')].slice(0,8)
   if(cards.length)gsap.fromTo(cards,{y:18,opacity:.65},{y:0,opacity:1,stagger:.035,duration:.38,overwrite:true,clearProps:'transform,opacity'})
  }
  ScrollTrigger.create({trigger:'.grid',start:'top 92%',once:true,onEnter:animateGrid})
  gsap.to('.stage',{yPercent:8,rotation:9,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}})
  return ()=>{animateGrid=undefined}
 })
}).catch(e=>console.warn('Using static transitions',e))

const clip=document.querySelector('.device video')
const toggleVideo=document.querySelector('.video-toggle')
const copyEmail=document.querySelector('.copy-email')
copyEmail.onclick=async()=>{
 const email=document.querySelector('.mail').textContent
 try{await navigator.clipboard.writeText(email);copyEmail.textContent='Copied ✓'}
 catch{const selection=getSelection();selection.selectAllChildren(document.querySelector('.mail'));copyEmail.textContent='Email selected'}
 setTimeout(()=>{copyEmail.textContent='Copy email'},2200)
}
function playClip(){
 if(!clip.hasAttribute('src'))clip.src=clip.dataset.video
 return clip.play()
}
let manualPause=false
let inView=false
function syncClip(){
 if(!inView||document.hidden||reduced.matches||navigator.connection?.saveData||manualPause)clip.pause()
 else playClip().catch(()=>{})
}
toggleVideo.onclick=()=>{
 manualPause=!clip.paused
 if(manualPause)clip.pause()
 else playClip().catch(()=>{toggleVideo.textContent='Retry video'})
}
clip.onplaying=()=>{toggleVideo.textContent='Pause video'}
clip.onpause=()=>{toggleVideo.textContent='Play video'}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncClip()},{threshold:.15}).observe(clip)
reduced.addEventListener('change',syncClip)
document.addEventListener('visibilitychange',syncClip)

function campaignLab(){
 const editor=document.querySelector('#editor')
 const [title,cta,palette]=editor.querySelectorAll('input,select')
 const stage=document.querySelector('#variants')
 for(const size of ['300 × 250','160 × 600','728 × 90']){
  const card=document.createElement('div')
  card.innerHTML='<span>WAVE / FM</span><strong></strong><em></em>'
  card.setAttribute('aria-label',size)
  card.setAttribute('role','group')
  stage.append(card)
 }
 function render(){
  stage.classList.toggle("long-copy", title.value.length>16)
  stage.style.setProperty('--tone',palette.value)
  for(const card of stage.children){
   card.querySelector('strong').textContent=title.value
   card.querySelector('em').textContent=cta.value
  }
 }
 editor.oninput=render
 editor.querySelector('button').onclick=()=>{
  title.value=title.defaultValue
  cta.value=cta.defaultValue
  palette.selectedIndex=0
  render()
 }
 render()
}
campaignLab()
