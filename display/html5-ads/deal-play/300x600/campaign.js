const find = id => document.getElementById(id)
const products = [
  {name:'Galaxy S26', image:'Galaxy-S26', path:'_samsung-galaxy-s26-256-gb-black-dual-sim-3033289.html'},
  {name:'JBL Charge 6', image:'JBL-Charge-6', path:'_jbl-charge-6-bluetooth-lautsprecher-schwarz-wasserfest-2981824.html'},
  {name:'Samsung 55″ TV', image:'GU55M70HAUXZG', path:'_samsung-gu55m70h-mini-led-m70h-4k-samsung-vision-ai-smart-tv-55-zoll-138-cm-uhd-4k-smart-tv-3047279.html'}
]
const shop = 'https://www.mediamarkt.de/de/'
const cutoff = Date.parse('2026-12-31T20:00:00+01:00')
function expireCampaign(){
  const remaining = cutoff-Date.now()
  if(remaining>0){
    setTimeout(expireCampaign, Math.min(remaining+10,2147483647))
    return
  }
  document.title = 'MediaMarkt · Technik Challenge · Spielkonzept'
  document.querySelector('h1').innerHTML = '<span>Technik</span><span>Challenge</span>'
  find('expiry').textContent = 'Drei Produkte. Drei Chancen.'
  find('cta').textContent = 'Zu MediaMarkt ↗'
  find('cta').href = shop
}
expireCampaign()
document.addEventListener('visibilitychange',()=>{
  if(Date.now()>=cutoff)expireCampaign()
})
function photo(product){
  return '../../MediaMarkt-TV/images/'+product.image+'.webp'
}
for(let i=0;i<9;i++){
  const product = products[i%3]
  const item = document.createElement('div')
  item.className = 'item'
  const img = new Image()
  img.src = photo(product)
  img.alt = ''
  item.append(img)
  find('reel').append(item)
}
find('result').append(document.querySelector('.lineup').cloneNode(true))
window.finishReelGame = (points,best)=>{
  document.body.classList.add('finished')
  find('message').textContent = ['Fast geschafft!','Gut gespielt!','Stark!','Perfekt!'][points]
  find('score').textContent = points+' von 3'
  const product = products[best]
  find('product').hidden = !product
  find('winner').hidden = !product
  find('best').textContent = product?'Dein bester Treffer':'Versuch es noch einmal!'
  if(product){
    find('winner').src = photo(product)
    find('winner').alt = product.name
    find('product').textContent = product.name+' ansehen ↗'
    find('product').href = shop+'product/'+product.path
  }else{
    find('product').removeAttribute('href')
  }
}
function fallingGold(){
  if(!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const ctx = find('ribbons').getContext('2d')
  if(!ctx)return
  ctx.scale(2,2)
  // Project a curled strip of foil, shading its front and back as it turns.
  const foil = ctx.createLinearGradient(0,0,0,24)
  const colors = ['#8f460a','#ffbc36','#fff8cf','#ffce56','#b75b08','#ffe695','#fffbe2','#c16b12']
  colors.forEach((color,i)=>foil.addColorStop(i/(colors.length-1),color))
  const strips = [
    {x:27, delay:0, duration:3.2, scale:1, spin:3.8},
    {x:269, delay:.26, duration:3.35, scale:1.25, spin:-3.3},
    {x:55, delay:.76, duration:2.65, scale:.6, spin:-4.6},
    {x:249, delay:1.15, duration:2.55, scale:.55, spin:4.3},
    {x:15, delay:1.62, duration:2.95, scale:1.1, spin:-3.7},
    {x:289, delay:2.13, duration:2.6, scale:.85, spin:4.1}
  ]
  const clock = {time:0}
  return gsap.to(clock,{time:4,duration:4,ease:'none',onUpdate(){
    ctx.clearRect(0,0,300,600)
    for(const strip of strips){
      const age = clock.time-strip.delay
      if(age<0 || age>strip.duration)continue
      const phase = age*strip.spin
      const fall = age/strip.duration
      ctx.save()
      ctx.translate(strip.x+14*Math.sin(phase),-70+750*fall*(.78+.22*fall))
      ctx.rotate(.36*Math.sin(phase*.7))
      ctx.scale(strip.scale,strip.scale)
      for(let turn=-1;turn<=1;turn++){
        ctx.save()
        ctx.translate(0,turn*24)
        ctx.fillStyle = foil
        ctx.beginPath()
        for(const side of [1,-1]){
          for(let i=0;i<=36;i++){
            const t = side===1?i/36:1-i/36
            const angle = t*2*Math.PI+phase
            ctx.lineTo(12*Math.sin(angle)+side*1.7*Math.cos(angle),24*t+side*4)
          }
        }
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
    }
  }})
}
const ribbonAnimation = fallingGold()
function begin(){
  ribbonAnimation?.kill()
  clearTimeout(introTimer)
  const focused = document.activeElement===find('start')
  find('intro').hidden = true
  window.startReelGame()
  if(focused)find('hit').focus({preventScroll:true})
}
const introTimer = setTimeout(begin,4000)
find('start').onclick = begin
