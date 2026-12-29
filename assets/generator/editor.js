import {parseFeed,products,columns} from './feed.js'
import {display,ikea,get,data,raster,photo} from './assets.js'
import {ad,sizes} from './template.js'
import {archive,save} from './package.js'

const $=key=>document.getElementById('cg-'+key)
const defaults={brand:'IKEA',cta:'Shop now',primary:'#0058a3',accent:'#ffdb00',font:'Arial',fit:'contain',focus:'center',delay:'2'}
const sampleURL=new URL('./sample.csv',import.meta.url)
const files=new Map()
let feed,items=[],theme,library,sample,logo,header,version=0,active='Pair',valid=false,busy=false
const initial=()=>matchMedia('(max-width:540px)').matches?1:0
const selected=()=>[...$('export').querySelectorAll(':checked')].map(input=>input.value)
function status(message){
  $('status').textContent=message
  $('download').disabled=!valid||busy||!selected().length
}
function clear(message){
  valid=false
  items=[]
  $('edit').hidden=true
  $('stage').replaceChildren()
  $('count').textContent=''
  status(message)
}
const observer=new ResizeObserver(entries=>{
  for(const {target,contentRect} of entries){
    const frame=target.firstChild
    const scale=Math.min(1,contentRect.width/frame.width)
    frame.style.transform='scale('+scale+')'
    target.style.height=frame.height*scale+'px'
  }
})
function render(){
  observer.disconnect()
  $('stage').replaceChildren()
  if(!items.length)return
  const list=active==='Pair'?sizes.slice(0,2):[active]
  for(const size of list){
    const [w,h]=size.split('x')
    const box=document.createElement('div')
    box.style.maxWidth=w+'px'
    const frame=document.createElement('iframe')
    frame.width=w
    frame.height=h
    frame.title='Live ad '+size
    frame.sandbox='allow-scripts allow-popups allow-popups-to-escape-sandbox'
    frame.srcdoc=ad(size,items,theme,new URL(display+'gsap.min.js',location.href).href)
    box.append(frame)
    $('stage').append(box)
    observer.observe(box)
  }
  $('count').textContent=items.length+' product'+(items.length===1?'':'s')+' · '+list.join(' + ')
}
for(const size of ['Pair',...sizes]){
  const button=document.createElement('button')
  button.textContent=size==='Pair'?'Compare':size.replace('x','×')
  button.setAttribute('aria-pressed',size===active)
  button.onclick=()=>{
    active=size
    for(const b of $('tabs').children)b.setAttribute('aria-pressed',b===button)
    render()
  }
  $('tabs').append(button)
  if(size==='Pair')continue
  const label=document.createElement('label')
  const input=document.createElement('input')
  input.type='checkbox'
  input.checked=true
  input.value=size
  input.onchange=()=>status($('status').textContent)
  label.append(input,button.textContent)
  $('export').append(label)
}
$('replay').onclick=render

function mapColumns(){
  $('map').replaceChildren()
  for(const key of Object.keys(columns)){
    const label=document.createElement('label')
    const select=document.createElement('select')
    select.add(new Option(key==='Description'?'Optional':'Choose…','-1'))
    feed.names.forEach((name,i)=>select.add(new Option(name,i)))
    select.value=feed.mapping[key]
    select.onchange=()=>{feed.mapping[key]=Number(select.value);loadProducts()}
    label.append(key,select)
    $('map').append(label)
  }
}

async function loadProducts(){
  if(!feed)return
  const token=++version
  clear('Checking images…')
  try{
    const all=products(feed)
    const offset=Number($('batch').value)
    const batch=all.slice(offset,offset+5)
    const missing=[]
    await Promise.all(batch.map(async(p,i)=>{
      try{p.Image=await photo(p.Image,files)}
      catch{
        missing.push((offset+i+1)+' ('+p.Image.slice(0,60)+')')
        p.Image='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="90"><rect width="100%" height="100%" fill="#eee"/><text x="12" y="50" font-family="Arial" font-size="14">Image unavailable</text></svg>')
      }
    }))
    if(token!==version)return
    items=batch
    $('edit').hidden=false
    $('row').replaceChildren(...items.map((p,i)=>new Option((i+1)+' · '+p.Product,i)))
    populate()
    valid=!missing.length
    render()
    status(valid?'Ready · '+items.length+' of '+all.length+' products. Generic HTML5 export.':'Missing or blocked image for product '+missing.join(', ')+'. Check CORS or choose matching local images.')
  }catch(error){
    if(token!==version)return
    $('columns').open=true
    clear(error.message)
  }
}

const fields={name:'Product',price:'Price',copy:'Description'}
function populate(){
  for(const [id,key] of Object.entries(fields))$(id).value=items[$('row').value][key]
}
$('row').onchange=populate
$('batch').onchange=loadProducts
for(const [id,key] of Object.entries(fields)){
  $(id).onchange=()=>{
    const index=Number($('row').value)
    const value=$(id).value.trim()
    if(!value&&key!=='Description'){populate();return}
    if(feed.mapping[key]<0){
      feed.mapping[key]=feed.names.length
      feed.names.push('Edited description')
      for(const row of feed.rows)row.push('')
      mapColumns()
    }
    feed.rows[Number($('batch').value)+index][feed.mapping[key]]=value
    items[index][key]=value
    $('row').selectedOptions[0].text=(index+1)+' · '+items[index].Product
    render()
  }
}

function start(text,demo){
  theme=demo?{...defaults,logo,header}:{...defaults,brand:'Your brand',primary:'#20211f',accent:'#ff6325'}
  for(const key of Object.keys(defaults))$(key).value=theme[key]
  for(const key of ['images','logo','file'])$(key).value=''
  files.clear()
  feed=null
  $('map').replaceChildren()
  $('columns').open=false
  try{
    feed=parseFeed(text)
    $('groups').hidden=feed.rows.length<=5
    $('batch').replaceChildren()
    for(let i=0;i<feed.rows.length;i+=5)
      $('batch').add(new Option((i+1)+' – '+Math.min(i+5,feed.rows.length)+' of '+feed.rows.length,i))
    mapColumns()
    loadProducts()
  }catch(error){clear(error.message)}
}
function reset(){
  version++
  $('edit').open=false
  $('source').textContent='IKEA · Portfolio demo'
  for(const input of $('export').querySelectorAll('input'))input.checked=true
  $('tabs').children[initial()].click()
  start(sample,true)
}
$('upload').onclick=()=>$('file').click()
$('file').onchange=async()=>{
  const file=$('file').files[0]
  if(!file)return
  const token=++version
  $('source').textContent=file.name
  clear('Reading CSV…')
  $('groups').hidden=true
  feed=null
  $('map').replaceChildren()
  try{
    if(file.size>2000000)throw Error('Choose a CSV smaller than 2 MB.')
    const text=await file.text()
    if(token===version)start(text,text.trim()===sample.trim())
  }catch(error){if(token===version)clear(error.message)}
  $('file').value=''
}
$('images').onchange=()=>{
  for(const file of $('images').files)files.set(file.name,file)
  loadProducts()
}
$('logo').onchange=async()=>{
  const current=theme
  const file=$('logo').files[0]
  if(!file)return
  try{
    const image=await raster(file)
    if(theme!==current||file!==$('logo').files[0])return
    theme.logo=image
    theme.header=''
    render()
  }catch{status('Logo unchanged. Use a valid JPG, PNG or WebP up to 8 MB.')}
}
let timeout
for(const key of Object.keys(defaults)){
  $(key).oninput=()=>{
    theme[key]=$(key).value
    if(key==='brand'||key==='primary')theme.header=''
    if(key==='brand'&&theme.logo===logo)theme.logo=''
    clearTimeout(timeout)
    timeout=setTimeout(render,180)
  }
}
$('download').onclick=async()=>{
  if(!valid||busy)return
  busy=true
  const token=version
  const previous=$('status').textContent
  status('Packaging ads…')
  try{
    await archive(selected(),items,{...theme},library)
    if(token===version)status(previous)
  }catch{if(token===version)status('ZIP creation failed. Reload and retry.')}
  finally{busy=false;status($('status').textContent)}
}
$('sample').onclick=()=>save(new Blob([sample],{type:'text/csv'}),'sample.csv')
$('reset').onclick=reset
const panel=document.querySelectorAll('.cg-panel input,.cg-panel button:not(#cg-download),.cg-panel select')
panel.forEach(el=>el.disabled=true)
try{
  ;[sample,logo,header,library]=await Promise.all([
    get(sampleURL).then(r=>r.text()),
    get(ikea+'ads/300x600/ikea.svg').then(r=>r.blob()).then(data),
    get(ikea+'header_images/table.jpg').then(r=>r.blob()).then(data),
    get(display+'gsap.min.js').then(r=>r.arrayBuffer()).then(buffer=>new Uint8Array(buffer))
  ])
  panel.forEach(el=>el.disabled=false)
  reset()
}catch(error){clear('Generator unavailable. Open the HTTP preview and refresh. '+error.message)}
