const el=id=>document.getElementById(id)
const board=el('board')
const wifi='<svg aria-hidden="true"><use href="#wifi"/></svg>'
const icons=[
 ['Streaming','<rect x="3" y="6" width="26" height="18" rx="3"/><path d="M12 28h8M14 11l6 4-6 4z"/>'],
 ['Gaming','<path d="M9 8h14q4 0 5 5l2 10q-1 6-6 2l-4-5h-8l-4 5q-5 4-6-2l2-10q1-5 5-5ZM8 14h6m-3-3v6m10-2h.2m3-3h.2"/>'],
 ['Video','<rect x="8" y="2" width="16" height="28" rx="3"/><path d="M14 25h4m-4-15 6 4-6 4z"/>'],
 ['Laptop','<rect x="5" y="6" width="22" height="16" rx="2"/><path d="M2 26h28M13 14h6m-3-3v6"/>']
]
for(const [i,[x,y]] of [[66,190],[173,190],[174,111],[65,111]].entries()){
 const b=document.createElement('span')
 b.className='beacon';b.innerHTML=wifi;b.style.cssText='left:'+x+'px;top:'+y+'px;animation-delay:'+(0.7+i*.37)+'s'
 el('art').append(b)
}
const col=i=>i%4,row=i=>Math.floor(i/4)
const adjacent=(a,b)=>Math.abs(col(a)-col(b))+Math.abs(row(a)-row(b))===1
const xy=i=>(32+64*col(i))+','+(32+64*row(i))
const cells=Array.from({length:16},(_,i)=>i)
const rooms=[0,3,12,15]
const starts=[9,6,10,5]
let round=-1,route=[],blocked,timer,pointer=null,locked=false
let buttons=[]
function connected(path){return rooms.filter(n=>path.includes(n)).length}
function neighbors(path){
 return cells.filter(n=>n!==blocked&&!path.includes(n)&&adjacent(path.at(-1),n))
}
// Search the small floor plan for a valid continuation, including after a detour.
function solve(path){
 if(connected(path)===4)return path
 for(const next of neighbors(path)){
  const result=solve([...path,next])
  if(result)return result
 }
}
function message(s){el('guide').textContent=s}
function render(){
 const count=connected(route),last=route.at(-1)
 el('score').textContent=count+' / 4'
 el('wire').setAttribute('points',route.map(xy).join(' '))
 const choices=neighbors(route)
 buttons.forEach((b,i)=>{
  b.classList.toggle('lit',route.includes(i))
  b.classList.toggle('next',choices.includes(i))
  b.classList.toggle('head',last===i)
  b.classList.remove('tip')
  b.setAttribute('aria-pressed',String(route.includes(i)))
 })
 rooms.forEach((n,i)=>el('rooms').children[i].classList.toggle('on',route.includes(n)))
 el('undo').disabled=route.length<2||locked
 if(count===4)return
 if(route.length===1)message('Trek vanaf het wifi-icoon één lijn langs alle vier de apparaten.')
 else if(!solve(route))message('Geen route meer? Ga een stap terug of tik op Hint.')
 else message('Volg de stippen. Kruis je lijn niet.')
}
function finish(won=false){
 clearTimeout(timer);pointer=null;locked=true
 document.body.dataset.state='end'
 el('play').hidden=true;el('offer').hidden=false
 el('start').hidden=true;el('finish').hidden=false
 el('tag').textContent='Wifi Garantie'
 el('headline').innerHTML=won?'Gelukt!<br><em>Overal wifi.</em>':'Wifi die werkt.<br><em>Gegarandeerd.</em>'
 if(won)for(let i=0;i<25;i++){
  const c=document.createElement('i');c.className='confetti'
  c.style.cssText='left:'+Math.random()*290+'px;background:'+['#fff','#ffdc4a','#01125d'][i%3]+';--dx:'+(90-Math.random()*180)+'px;animation-delay:'+Math.random()*.38+'s'
  document.body.append(c);setTimeout(()=>c.remove(),1900)
 }
}
function move(n,drag=false){
 if(locked||n===route.at(-1))return
 const index=route.indexOf(n)
 if(index>=0&&(!drag||index===route.length-2))route.length=index+1
 else if(neighbors(route).includes(n))route.push(n)
 else{if(!drag)message('Tik naast het laatste punt of sleep vanaf het lichtgevende punt.');return}
 clearTimeout(timer)
 if(connected(route)===4){
  locked=true;pointer=null
  message('Alle kamers zijn verbonden!')
  timer=setTimeout(()=>finish(true),950)
 }
 render()
}
function start(){
 clearTimeout(timer);round++;locked=false;pointer=null
 document.body.dataset.state='play'
 el('offer').hidden=true;el('play').hidden=false;el('tag').textContent='Wifi Challenge'
 route=[starts[round%4]]
 blocked=starts[(round+1)%4]
 el('nodes').replaceChildren()
 buttons=cells.map(i=>{
  const b=document.createElement('button'),r=rooms.indexOf(i)
  let label='Punt'
  if(r>=0){
   const [name,icon]=icons[r];label=name;b.className='device'
   b.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg>'
  }else if(i===route[0]){b.className='router';b.innerHTML=wifi;label='Wifi, start'}
  else if(i===blocked){b.className='blocked';b.disabled=true;b.textContent='×';label='Geblokkeerd'}
  b.setAttribute('aria-label',label+', rij '+(row(i)+1)+', kolom '+(col(i)+1))
  b.onclick=()=>move(i)
  el('nodes').append(b);return b
 })
 render()
 timer=setTimeout(()=>finish(),15000)
}
function at(e){
 const r=board.getBoundingClientRect()
 const x=(e.clientX-r.left)*4/r.width,y=(e.clientY-r.top)*4/r.height
 if(x<0||y<0||x>=4||y>=4)return -1
 return Math.floor(x)+Math.floor(y)*4
}
board.onpointerdown=e=>{
 if(locked||pointer!==null||e.button!==0)return
 const n=at(e)
 if(n!==route.at(-1)&&!neighbors(route).includes(n))return
 pointer=e.pointerId;board.setPointerCapture(pointer)
 move(n)
}
board.onpointermove=e=>{
 if(pointer!==e.pointerId||locked)return
 const n=at(e)
 if(n<0)return
 const prev=route.at(-1)
 if(row(prev)===row(n)||col(prev)===col(n)){
  const delta=Math.sign(n-prev)*(row(prev)===row(n)?1:4)
  for(let i=prev;i!==n&&!locked;){
   i+=delta;move(i,true);if(route.at(-1)!==i)break
  }
 }
}
board.onlostpointercapture=board.onpointercancel=board.onpointerup=()=>{pointer=null}
board.onkeydown=e=>{
 const diff={ArrowDown:4,ArrowUp:-4,ArrowLeft:-1,ArrowRight:1}[e.key]
 if(!diff||locked)return
 e.preventDefault()
 const n=route.at(-1)+diff
 if(buttons[n]&&adjacent(route.at(-1),n)){move(n);buttons[route.at(-1)].focus()}
}
el('hint').onclick=()=>{
 if(locked)return
 const path=route.slice()
 while(path.length>1&&!solve(path))path.pop()
 const solution=solve(path)
 render();buttons[path.length<route.length?path.at(-1):solution[path.length]].classList.add('tip')
 message(path.length<route.length?'Tik op het gele punt om terug te gaan.':'Tik op het gele punt.')
}
el('undo').onclick=()=>{if(route.length>1)move(route.at(-2))}
el('start').onclick=el('again').onclick=start
el('skip').onclick=()=>finish()
timer=setTimeout(start,4000)
