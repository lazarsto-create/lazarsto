import {previewSource,fitBanner} from '../../js/inline.js'

const get=selector=>document.querySelector('#generator .ikea-'+selector)
const stage=get('live'), result=get('result'), replay=get('replay')
const root=previewSource('display/html5-ads/Ikea/')
const mmRoot=previewSource('display/html5-ads/MediaMarkt-TV/')
const beautyRoot=previewSource('display/html5-ads/Sephora/')
const brand=get('brand'),choices=[...get('choices').children]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let size='300x600',feed='Tables',frame
const count=get('count'),cta=get('cta'),media=get('media')
const [image,video]=media.querySelectorAll('select')
let timer
count.onchange=play
cta.oninput=()=>{
  clearTimeout(timer)
  timer=setTimeout(play,350)
}
let lastImage=image.value
const ikeaOptions=[...image.options],ikeaClips=[...video.options]
let activeGroup='ikea'
const selections=new Map()
function updateHeaders(group){
  if(group===activeGroup)return
  selections.set(activeGroup,{lastImage,clip:video.value})
  activeGroup=group
  if(group==='ikea'){
    image.replaceChildren(...ikeaOptions)
    video.replaceChildren(...ikeaClips)
  }else{
    const labels={
      tv:['Sunset','Blue hour','Smart TV video'],
      audio:['Red wave','Blue wave','Audio video'],
      phone:['Coral','Aurora','Smartphone video'],
      scent:['Amber','Iris','Petals video'],
      makeup:['Crimson','Berry','Colour sweep video'],
      skin:['Azure','Lagoon','Dewdrops video']
    }[group]
    image.replaceChildren(new Option(labels[0],group+'-1.jpg'),new Option(labels[1],group+'-2.jpg'),new Option('None',''))
    video.replaceChildren(new Option('None',''),new Option(labels[2],group+'.mp4'))
  }
  const saved=selections.get(group)
  lastImage=saved?.lastImage??image.options[0].value
  video.value=saved?.clip??''
  image.value=video.value?'':lastImage
}
image.onchange=()=>{
  lastImage=image.value
  video.value=''
  play()
}
video.onchange=()=>{
  image.value=video.value?'':lastImage
  play()
}
function fit(){
  if(!frame)return
  const [w,h]=size.split('x').map(Number)
  const scale=fitBanner(w,h,stage.clientWidth,stage.clientHeight)
  frame.style.transform='translate(-50%,-50%) scale('+scale+')'
  result.textContent=w+' × '+h+' px · '+Math.round(scale*100)+'%'
}
new ResizeObserver(fit).observe(stage)
function play(){
  observer.disconnect()
  clearTimeout(timer)
  const mm=brand.value==='MEDIAMARKT'
  const beauty=brand.value==='SEPHORA'
  get('concept').hidden=!beauty
  updateHeaders(({'Smart-TVs':'tv',Audio:'audio',Smartphones:'phone',Fragrances:'scent',Makeup:'makeup',Skincare:'skin'})[feed]||'ikea')
  media.hidden=size==='300x250'||size==='728x90'
  get('hint').hidden=!media.hidden
  document.querySelector('#ikea-title').firstChild.textContent=beauty?'Sephora ':mm?'MediaMarkt ':'IKEA '
  const params=new URLSearchParams({feed:(beauty?'Sephora-DE-':mm?'MediaMarkt-DE-':'ikea-')+feed+'.csv',products:count.value,cta:cta.value.trim()||'Shop Now',
    header:media.hidden?'':image.value,video:media.hidden?'':video.value})
  const [w,h]=size.split('x')
  stage.style.setProperty('--height',Number(h)+32+'px')
  frame=document.createElement('iframe')
  frame.title=brand.value+' · '+feed+' · '+size
  frame.width=w
  frame.height=h
  frame.sandbox='allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox'
  frame.src=(beauty?beautyRoot:mm?mmRoot:root)+'ads/'+size+'/index.html?'+params
  stage.replaceChildren(frame)
  replay.textContent='↻ Replay'
  fit()
}
function select(button){
  for(const item of button.parentElement.children)item.setAttribute('aria-pressed',item===button)
  play()
}
brand.onchange=()=>{
  for(const button of choices)button.hidden=(button.dataset.brand||'IKEA')!==brand.value
  choices.find(button=>!button.hidden).click()
}
for(const button of choices){
  const thumb=new Image()
  thumb.alt=''
  thumb.loading='lazy'
  thumb.src=button.dataset.brand==='SEPHORA'?button.dataset.thumb:
    button.dataset.photo?mmRoot+'images/'+button.dataset.photo+'.webp':root+'csv/ikea-'+button.dataset.feed+'-0.jpg'
  button.prepend(thumb)
  button.onclick=()=>{feed=button.dataset.feed;select(button)}
}
for(const format of ['300x600','300x250','160x600','728x90','970x250']){
  const button=document.createElement('button')
  button.textContent=format.replace('x',' × ')
  button.setAttribute('aria-pressed',format===size)
  button.onclick=()=>{size=format;select(button)}
  get('sizes').append(button)
}
replay.onclick=play
const observer=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting)play()
})
if(reduced.matches){
  replay.textContent='▷ Play preview'
  const start=document.createElement('button')
  start.textContent='▷ Play IKEA ad'
  start.onclick=()=>{
    play()
    replay.focus({preventScroll:true})
  }
  get('poster').append(start)
}else observer.observe(stage)
