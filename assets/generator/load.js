const section=document.getElementById('cg-tools')
function openEditor(){
  section.open=true
  section.scrollIntoView({block:'start'})
}
for(const link of document.querySelectorAll('a[href="#cg-tools"]')){
  link.addEventListener('click',openEditor)
}
if(location.hash==='#cg-tools')openEditor()
const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  observer.disconnect()
  import('./editor.js').catch(()=>{
    document.getElementById('cg-status').textContent='Could not load the editor. Refresh the page.'
  })
},{rootMargin:'350px'})
observer.observe(section.querySelector('.cg-grid'))
