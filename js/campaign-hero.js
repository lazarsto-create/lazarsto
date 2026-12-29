export function campaignHero(reduced){
 const stage=document.querySelector('.stage'),set=stage.querySelector('.ad-set')
 const root=(document.documentElement.hasAttribute('data-source-preview')?'assets/':'')+'display/html5-ads/'
 const tabs=[...stage.querySelectorAll('button')]
 const notes=[
  'I build HTML5 templates for Google Studio. One feed update can change products and prices across hundreds of ads.',
  'I set budgets, target audiences and manage placements. I shift spend toward the ads that perform best.',
  'I design and animate video ads for YouTube, Instagram and the web.',
  'I design newsletters, segment audiences and schedule email campaigns in Klaviyo and similar platforms.',
  'I build playable ads and interactive rich media. In Sound Match, shoppers pair speakers and choose a favorite.',
  'I use AI to explore visual directions, then refine images and video for each campaign.',
  'I design editorial illustrations, article covers and social graphics that make complex ideas easy to understand.',
  'I build tools for creative teams. I helped develop Grid8 to turn one template and a product feed into 100+ ad variations.'
 ]
 const play=document.querySelector('#play'),figure=document.querySelector('#figure')
 let index=0,paused=reduced.matches,visible=true
 function sync(){
  const stopped=paused||!visible||document.hidden||stage.hidden
  set.classList.toggle('stopped',stopped)
  for(const video of set.querySelectorAll('video')){
   if(stopped)video.pause()
   else video.play().catch(()=>{})
  }
  play.hidden=false
  play.setAttribute('aria-label',paused?'Play services':'Pause services')
  play.querySelector('path').setAttribute('d',paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3zm7 0h3v12h-3z')
 }
 function dco(){
  const dir=root+'Ikea/'
  set.style.setProperty('--art','url("'+new URL(dir+'header_images/table.jpg',document.baseURI).href+'")')
  const rows=[['SANDSBERG','Dining table','€42.49',1],['LACK','Coffee table','€21.24',3]]
  return '<div class="hero-feed">products.csv → 3 formats<span>SANDSBERG · €42.49</span><span>LACK · €21.24</span></div>'+['tower','square','wide'].map(format=>
   '<div class="creative '+format+'"><div class="mark"><img alt="" src="'+dir+'ads/300x600/ikea.svg"></div><div class="ad-art">Room to gather.</div>'+
   rows.map(([name,desc,price,id])=>'<div class="variant"><img class="pack" alt="" src="'+dir+'csv/ikea-Tables-'+id+'.jpg"><div class="copy"><b>'+name+'</b>'+desc+'</div><div class="cost">'+price+'</div></div>').join('')+
   '<div class="shop">Shop now</div></div>').join('')
 }
 function management(){
  return '<div class="sheet"><small>CAMPAIGN PLAN · EXAMPLE</small><b>Audio launch</b>Daily budget <strong>€150</strong><div class="meter"></div>Audience <strong>Music fans</strong><hr>Market <strong>Germany</strong><hr>Placements <strong>Video + Display</strong><div class="split-bar"></div>Video 60% · Display 40%</div>'
 }
 function motion(){
  const src=root.replace('html5-ads/','video-ads/hero-motion.mp4')
  return '<div class="hero-reel"><video muted loop playsinline poster="assets/images/hero-motion.jpg" src="'+src+'"></video><div class="mono">No Limits · Motion reel</div></div>'
 }
 function email(){
  return '<div class="mailshot"><small>SEPHORA</small><div>In full bloom.</div><img alt="" src="assets/images/hero-jadore.jpg"><b>Dior J’adore</b><span>Discover the fragrance →</span></div><div class="send-plan">Klaviyo · Example<b>Fragrance fans</b>Scheduled · Fri 09:00</div>'
 }
 function playable(){
  return '<div class="sheet pairs"><b>Sound Match</b>'+[0,1,2,1,2,0].map(i=>'<span><img alt="" src="'+root+'MediaMarkt-TV/images/'+['JBL-Flip-7','Marshall-Acton-III','JBL-Charge-6'][i]+'.webp"></span>').join('')+'</div>'
 }
 function ai(){
  return ['Warm light','Soft violet','Clean lines'].map((label,i)=>'<div class="cut"><img alt="" src="'+root+'Sephora/headers/'+['scent-1','scent-2','skin-1'][i]+'.jpg"><small>'+label+'</small></div>').join('')
 }
 function editorial(){
  return '<div class="mailshot cover"><small>DESIGN · 01</small><b>Small<br>spaces.</b><img alt="" src="'+root+'Ikea/header_images/table1.jpg"></div><div class="send-plan">THE HOME EDIT<b>Big ideas.</b>Editorial / Social</div>'
 }
 function tools(){
  return '<div class="sheet tools-demo"><small>GRID8 · CREATIVE AUTOMATION</small><b>1 template + feed</b><div>'+Array.from({length:18},(_,i)=>'<span style="animation-delay:'+i*.15+'s">G8</span>').join('')+'</div><b>100+ variations</b></div>'
 }
 const scenes=[dco,management,motion,email,playable,ai,editorial,tools]
 function show(n){
  index=(n+tabs.length)%tabs.length
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===index))
  stage.querySelector('.service-note span').textContent=notes[index]
  stage.querySelector('.service-note a').hidden=index!==2
  figure.textContent='Service 0'+(index+1)+' / 0'+tabs.length
  set.innerHTML='<div class="sequence">'+scenes[index]()+'</div>'
  sync()
  if(paused)for(const a of set.getAnimations({subtree:true}))a.currentTime=3200
 }
 set.addEventListener('animationend',event=>{if(event.animationName==='campaignCycle')show(index+1)})
 tabs.forEach((tab,i)=>tab.onclick=()=>show(i))
 document.querySelector('#previous').onclick=()=>show(index-1)
 document.querySelector('#next').onclick=()=>show(index+1)
 play.onclick=()=>{paused=!paused;sync()}
 reduced.addEventListener('change',()=>{paused=reduced.matches;show(index)})
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(stage)
 stage.onpointermove=e=>{
  if(paused||e.pointerType!=='mouse')return
  const r=stage.getBoundingClientRect()
  set.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*12+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*10+'deg)'
 }
 stage.onpointerleave=()=>set.style.transform=''
 show(0)
}
