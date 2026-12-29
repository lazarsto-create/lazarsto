import {ad} from './template.js'

export function save(blob,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

export async function archive(sizes,items,theme,library){
  await import('./fflate.js')
  const {zipSync,strToU8}=window.fflate
  const files={}
  for(const size of sizes){
    files[size+'/index.html']=strToU8(ad(size,items,theme,'gsap.min.js'))
    files[size+'/gsap.min.js']=library
  }
  files['campaign.json']=strToU8(JSON.stringify({sizes,products:items.length,brand:theme.brand},null,2))
  save(new Blob([zipSync(files,{level:1})],{type:'application/zip'}),'campaign.zip')
}
