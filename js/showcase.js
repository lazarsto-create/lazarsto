import {inlineViewer} from './inline.js'

const normalizeQuery=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 .replace(/\s*[×x]\s*(?=\d)/g,'x').replace(/[-_.]+/g,' ').trim()

export function matchesProject(item,filter,query){
 const searchable=normalizeQuery(item.search+' '+item.category)
 return (filter==='All'||item.category===filter)&&normalizeQuery(query).split(/\s+/).every(term=>searchable.includes(term))
}

function galleryLayout(grid){
 const controls=document.createElement('div')
 controls.className='layout-switch'
 controls.setAttribute('role','group')
 controls.setAttribute('aria-label','Gallery layout')
 controls.innerHTML='<button aria-pressed="true">Grid</button><button aria-pressed="false">Index</button>'
 document.querySelector('.count').append(controls)
 const [tiles,index]=controls.children
 function setLayout(compact){
  grid.classList.toggle('compact',compact)
  tiles.setAttribute('aria-pressed',!compact)
  index.setAttribute('aria-pressed',compact)
 }
 return {tiles,index,setLayout}
}

export function showcase(reduced,refresh,resize){
 const grid=document.querySelector('.grid')
 const all=[...grid.querySelectorAll('article')]
 const buttons=[...document.querySelectorAll('.filters button')]
 const search=document.querySelector('#search'),reset=document.querySelector('#reset')
 const total=document.querySelector('#total')
 const {tiles,index,setLayout}=galleryLayout(grid)
 let filter='All',visible=all
 const close=inlineViewer(all,()=>visible,reduced,resize)
 document.addEventListener('sampleopen',()=>{close(false);resize()})
 function changeLayout(compact){
  setLayout(compact)
  resize()
 }
 tiles.onclick=()=>changeLayout(false)
 index.onclick=()=>changeLayout(true)
 function update(){
  close(false)
  const matches=all.filter(item=>matchesProject(item.dataset,'All',search.value))
  visible=matches.filter(item=>filter==='All'||filter===item.dataset.category)
  const ids=new Set(visible)
  for(const item of all)item.hidden=!ids.has(item)
  for(const b of buttons){
   const key=b.textContent
   b.setAttribute('aria-pressed',key===filter)
   b.dataset.count=key==='All'?matches.length:matches.filter(i=>i.dataset.category===key).length
   b.setAttribute('aria-label',key+' ('+b.dataset.count+')')
  }
  reset.hidden=!search.value&&filter==='All'
  total.textContent=visible.length?visible.length+' of '+all.length+' projects':'No projects match these filters.'
  refresh()
 }
 for(const b of buttons)b.onclick=()=>{
  const sticky=document.querySelector('.tools').getBoundingClientRect().top
  filter=b.textContent
  update()
  if(total.getBoundingClientRect().top<sticky)document.querySelector('#showcase').scrollIntoView({block:'start'})
 }
 search.oninput=update
 reset.onclick=()=>{search.value='';filter='All';update();search.focus()}
 for(const link of document.querySelectorAll('[data-filter]'))link.onclick=()=>{
  search.value='';filter=link.dataset.filter;update()
 }
 update()

 // Hash links work from the hero, a shared URL or browser history.
 function openHash(){
  const match=location.hash.match(/^#project\/([\w-]+)(?:\/([\w-]+))?$/)
  if(!match){
   // A layout refresh interrupts native smooth scrolling to the new anchor.
   if(grid.querySelector('.expanded'))close(false)
   return
  }
  const item=all.find(row=>row.id===match[1])
  if(!item)return
  if(search.value||filter!=='All'){search.value='';filter='All';update()}
  const sizes=item.querySelector('select')
  if(sizes){
   const options=[...sizes.options]
   const selected=options.findIndex(v=>v.value.split('/').at(-2)===match[2]||v.dataset.size===match[2])
   const preferred=item.dataset.category==='DCO'?(options.some(v=>v.dataset.size==='300x600')?'300x600':options.some(v=>v.dataset.size==='300x250')?'300x250':options[0]?.dataset.size):null
   sizes.selectedIndex=selected>=0?selected:Math.max(0,options.findIndex(v=>v.dataset.size===preferred))
  }
  if(item.dataset.category==='Weborama'){
   close(false)
   item.querySelector('.card').focus({preventScroll:true})
   item.scrollIntoView({block:'center'})
   return
  }
  item.querySelector('.card').click()
 }
 window.addEventListener('hashchange',openHash)
 document.addEventListener('click',e=>{
  const anchor=e.target.closest('a[href^="#project/"]')
  if(anchor&&anchor.hash===location.hash){e.preventDefault();openHash()}
 })
 if(location.hash.startsWith('#project/'))openHash()
}
