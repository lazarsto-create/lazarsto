export const sizes=['300x250','300x600','160x600','728x90','970x250']

// This function is serialized into each ad. Keep it independent of the editor.
function run(items,theme){
  const $=id=>document.getElementById(id)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const ink=hex=>{
    const [r,g,b]=hex.slice(1).match(/../g).map(n=>parseInt(n,16))
    return (r*299+g*587+b*114)>148000?'#141414':'white'
  }
  const brand=$('brand'),panel=$('panel'),cta=$('cta')
  document.body.style.fontFamily=theme.font+', sans-serif'
  brand.style.backgroundColor=theme.primary
  brand.style.color=ink(theme.primary)
  if(theme.header)brand.style.backgroundImage='url('+theme.header+')'
  if(theme.logo){
    const logo=new Image()
    logo.src=theme.logo
    logo.alt=theme.brand
    brand.append(logo)
  }else brand.textContent=theme.brand
  if(theme.category){
    const label=document.createElement('span')
    label.textContent=theme.category
    brand.append(label)
  }
  cta.textContent=theme.cta
  cta.style.background=theme.accent
  cta.style.color=ink(theme.accent)
  const img=$('photo')
  img.style.objectFit=theme.fit
  img.style.objectPosition=theme.focus
  let index=0,timer,start
  function shrink(el){
    el.style.fontSize=''
    let size=parseFloat(getComputedStyle(el).fontSize)
    while(size>10&&(el.scrollHeight>el.clientHeight+4||el.scrollWidth>el.clientWidth+1))
      el.style.fontSize=--size+'px'
  }
  function show(next,dir){
    index=(next+items.length)%items.length
    const product=items[index]
    img.src=product.Image
    img.alt=product.Product
    $('name').textContent=product.Product
    $('desc').textContent=product.Description
    $('price').textContent=product.Price
    $('visit').href=product.Link
    $('visit').title=[product.Product,product.Description,product.Price].join(' · ')
    $('number').textContent=(index+1)+' / '+items.length
    for(const el of [brand,$('name'),$('desc'),$('price'),cta])shrink(el)
    if(!reduced)gsap.fromTo(panel,{xPercent:dir*100},{xPercent:0,duration:.6,ease:'power2.out',overwrite:true})
  }
  function stop(){clearTimeout(timer)}
  function advance(dir){stop();show(index+dir,dir)}
  $('prev').onclick=()=>advance(-1)
  $('next').onclick=()=>advance(1)
  if(items.length===1)$('nav').hidden=true
  document.onkeydown=e=>{
    if(e.key==='ArrowRight')advance(1)
    if(e.key==='ArrowLeft')advance(-1)
  }
  document.onfocusin=stop
  $('visit').ondragstart=()=>false
  $('visit').onpointerdown=e=>{start=e.clientX;stop();$('visit').setPointerCapture(e.pointerId)}
  let dragged=false
  $('visit').onpointerup=e=>{
    const dx=e.clientX-start
    dragged=Math.abs(dx)>32
    if(dragged)advance(dx<0?1:-1)
  }
  $('visit').onclick=e=>{if(dragged&&e.detail)e.preventDefault();dragged=false}
  function play(){
    if(!reduced&&theme.delay>0&&index+1<items.length)
      timer=setTimeout(()=>{show(index+1,1);play()},theme.delay*1000)
  }
  show(0,1)
  play()
}

const styles=`
*{box-sizing:border-box}
body{margin:0;background:#fff;overflow:hidden;color:#111}
#visit{color:inherit;text-decoration:none;display:grid;grid-template-rows:24% 1fr;height:100vh;touch-action:pan-y}
#visit:focus-visible{outline:3px solid #ff500e;outline-offset:-4px}
#brand{display:grid;place-items:center;font-weight:900;font-size:24px;overflow:hidden;overflow-wrap:anywhere;background-size:cover;background-position:center;text-align:center}
#brand img{width:86px;max-width:85%;height:38px;object-fit:contain}
#brand:has(span){display:flex;justify-content:center;gap:14px;font-size:16px;letter-spacing:-.04em}
#panel{display:grid;grid-template-columns:47% 1fr;min-height:0;align-items:center;padding:8px 10px 34px;gap:8px}
#photo{width:100%;height:100%;min-height:0;max-height:100%;overflow:hidden}
#copy{min-width:0;display:flex;flex-direction:column;gap:5px}
#name,#desc,#price,#cta{overflow:hidden;overflow-wrap:anywhere;line-height:1.12;text-overflow:ellipsis}
#name,#desc{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
#name{font-size:19px;font-weight:900;max-height:42px}
#desc{font-size:12px;max-height:27px;color:#444}
#price{font-weight:900;font-size:21px;max-height:24px;white-space:nowrap}
#cta{font-size:13px;font-weight:bold;text-align:center;padding:8px 3px;border-radius:30px;max-height:32px;white-space:nowrap}
#nav:not([hidden]){position:absolute;bottom:2px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:9px;background:white;border-radius:30px}
button{border:0;background:transparent;font:22px Arial;cursor:pointer;width:32px;height:32px}
#number{font:11px monospace;white-space:nowrap}
@media(min-height:500px){
 #visit{grid-template-rows:32% 1fr}
 #brand{align-items:start;padding-top:16px}
 #brand:has(span){flex-direction:column;align-items:center;padding:10px;gap:24px;font-size:24px}
 #panel{grid-template-columns:1fr;grid-template-rows:50% 1fr;padding:4px 12px 43px;text-align:center}
 #copy{align-items:center}
 #copy>*{width:100%}
 #cta{max-width:170px}
 #name{font-size:23px}
 #price{font-size:24px;max-height:28px}
}
@media(min-width:600px){
 #visit{grid-template-rows:1fr;grid-template-columns:29% 1fr}
 #panel{padding:10px 74px 10px 12px;grid-template-columns:44% 1fr;gap:22px}
 #nav:not([hidden]){left:auto;right:14px;top:50%;bottom:auto;transform:translateY(-50%);flex-direction:column}
 #name{font-size:32px;max-height:72px}
 #desc{font-size:16px;max-height:36px}
 #price{font-size:32px;max-height:36px}
 #cta{max-width:160px}
}
@media(max-height:100px){
 #visit{grid-template-columns:18% 1fr}
 #panel{grid-template-columns:96px 1fr;padding:4px 103px 4px 8px;gap:10px}
 #copy{display:grid;grid-template-columns:1fr 112px;align-items:center}
 #name{font-size:18px;max-height:40px}
 #desc{font-size:12px;max-height:27px}
 #price{grid-area:1/2;font-size:19px;max-height:22px}
 #cta{grid-area:2/2}
 #nav:not([hidden]){flex-direction:row;right:3px;gap:0}
}
`

export function ad(size,items,theme,gsapURL){
  const [width,height]=size.split('x')
  const payload=JSON.stringify([items,theme]).replaceAll('<','\\u003c')
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="ad.size" content="width=${width},height=${height}">
<title>Product carousel · ${size}</title><style>html{container-type:size;width:${width}px;height:${height}px;overflow:hidden}body{position:relative;width:100%;height:100%}${styles.replaceAll('@media','@container').replace('100vh','100%')}</style>
<body><a id="visit" target="_blank" rel="noopener noreferrer">
<div id="brand"></div><div id="panel"><img id="photo" alt="">
<div id="copy"><div id="name"></div><div id="desc"></div><div id="price"></div><div id="cta"></div></div></div></a>
<div id="nav"><button id="prev" aria-label="Previous product">‹</button><span id="number" aria-live="polite"></span><button id="next" aria-label="Next product">›</button></div>
<script src="${gsapURL}"></script><script>(${run})(...${payload})</script></body></html>`
}
