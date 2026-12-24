import {geometry} from './geometry.js'
import {poster} from './poster.js'

const names=['Knot','Orbit','Wave']
// One draw call. The fluted surface keeps its own occlusion as it turns
// through a stationary key light and a soft studio highlight.
const vertexShader=`
 attribute float occlusion;
 varying vec3 col;
 void main(){
  vec3 n=normalize(normalMatrix*normal);
  float light=max(0.,dot(n,vec3(-.51,.72,.47)));
  float shine=pow(max(0.,dot(n,vec3(-.32,.45,.832))),12.);
  float f=occlusion*(.62+.54*light+.25*n.z+.12*n.y);
  col=vec3(min(1.,1.52*f)+.08*shine,
           .295*f+.27*shine*occlusion+.045*light,
           .041*f+.21*shine*occlusion);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const fragmentShader='varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}'

export function sculpture(reduced){
 const host=document.querySelector('#object'),play=document.querySelector('#play')
 let id=0,view,paused=false,visible=false,frame,last=0,elapsed=0,tiltX=0,tiltY=0
 let initialized=false,loading=false,gesture,transition,timer
 const draw=()=>{if(host.clientWidth&&host.clientHeight)view?view.render():poster(geometry(id),host)}
 function change(delta){
  id=(id+delta+names.length)%names.length
  document.querySelector('#figure').textContent='Fig. 0'+(id+1)+' / '+names[id]
  view?.update(geometry(id))
  draw()
  transition?.cancel()
  if(!reduced.matches&&!paused){
   transition=host.animate([
    {transform:'scale(.88) rotate('+(-delta*8)+'deg)',opacity:.45},
    {transform:'none',opacity:1}
   ],{duration:520,easing:'cubic-bezier(.22,1,.36,1)'})
  }
 }
 document.querySelector('#next').onclick=()=>change(1)
 document.querySelector('#previous').onclick=()=>change(-1)
 play.closest('.controls').addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   change(e.key==='ArrowLeft'?-1:1)
  }
 })
 function tick(now){
  const dt=Math.min(60,now-last)
  if(dt>=1000/60-.8){
   elapsed+=dt*.001
   last=now
   view.animate(elapsed,tiltX,tiltY,1-Math.exp(-dt*.0036))
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame)
  play.hidden=!view||reduced.matches
  if(reduced.matches||paused)transition?.cancel()
  if(!visible||document.hidden||!host.clientWidth||!host.clientHeight)return
  if(initialized&&!view&&!host.children.length)draw()
  if(!initialized){
   // Avoid fetching or allocating a GPU context for a still illustration.
   if(reduced.matches||navigator.connection?.saveData){
    if(!host.children.length)draw()
    return
   }
   if(!loading)init()
  }
  if(view&&!paused&&!reduced.matches)frame=requestAnimationFrame(tick)
 }
 play.onclick=()=>{
  paused=!paused
  play.setAttribute('aria-label',paused?'Play motion':'Pause motion')
  play.querySelector('path').setAttribute('d',paused?'M3 1L15 8L3 15Z':'M3 2h3v12H3zm7 0h3v12h-3z')
  sync()
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(host)
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',sync)
 host.onpointerdown=e=>{
  if(e.isPrimary&&e.button===0){
   gesture={x:e.clientX,y:e.clientY}
   host.setPointerCapture(e.pointerId)
  }
 }
 host.onpointermove=e=>{
  if(!view||paused||reduced.matches||!e.isPrimary)return
  const rect=host.getBoundingClientRect()
  tiltX=Math.min(.5,Math.max(-.5,(e.clientY-rect.top)/rect.height-.5))
  tiltY=Math.min(.5,Math.max(-.5,(e.clientX-rect.left)/rect.width-.5))
 }
 host.onpointerup=e=>{
  if(!gesture||!e.isPrimary)return
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
  gesture=null
  if(Math.abs(dx)>Math.max(44,Math.abs(dy)*1.5))change(dx<0?1:-1)
 }
 host.onpointercancel=()=>{gesture=null;tiltX=tiltY=0}
 host.onpointerleave=()=>{tiltX=tiltY=0}
 function fallback(){
  initialized=true
  view=undefined
  sync()
  draw()
 }
 async function init(){
  loading=true
  timer=setTimeout(()=>{if(!host.children.length)draw()},300)
  try{
   const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js')
   if(!visible||document.hidden||reduced.matches||!host.clientWidth||!host.clientHeight){sync();return}
   const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
   const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,10)
   camera.position.z=4
   const mesh=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({
    side:T.DoubleSide,vertexShader,fragmentShader
   }))
   scene.add(mesh)
   const render=()=>renderer.render(scene,camera)
   view={render,update({positions,indices,normals,ambient}){
    mesh.geometry.dispose()
    const g=mesh.geometry=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(positions,3))
    g.setAttribute('normal',new T.BufferAttribute(normals,3))
    g.setAttribute('occlusion',new T.BufferAttribute(ambient,1))
    g.setIndex(new T.BufferAttribute(indices,1))
   },animate(t,x,y,alpha){
    mesh.rotation.x+=(.15*Math.sin(t*.75)+.62*x-mesh.rotation.x)*alpha
    mesh.rotation.y+=(.24*Math.sin(t*.56)+.75*y-mesh.rotation.y)*alpha
    mesh.rotation.z=.1*Math.sin(t*.42)
    render()
   }}
   view.update(geometry(id))
   function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    const ratio=Math.min(devicePixelRatio,2,1440/Math.max(w,h))
    renderer.setDrawingBufferSize(w,h,ratio)
    camera.right=Math.max(1,w/h)*1.04;camera.left=-camera.right
    camera.top=Math.max(1,h/w)*1.04;camera.bottom=-camera.top
    camera.updateProjectionMatrix()
    render()
   }
   resize()
   const observer=new ResizeObserver(resize)
   observer.observe(host)
   renderer.domElement.addEventListener('webglcontextlost',()=>{
    observer.disconnect()
    renderer.dispose()
    fallback()
   },{once:true})
   host.replaceChildren(renderer.domElement)
   initialized=true
   sync()
  }catch(err){
   console.warn('Static sculpture active',err)
   if(!host.children.length||view)fallback()
   else initialized=true
  }finally{clearTimeout(timer);loading=false}
 }
}

