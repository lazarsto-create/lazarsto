import {photos} from './demo.js'
export const display=(document.documentElement.hasAttribute('data-source-preview')?'assets/':'')+'display/html5-ads/'
export const ikea=display+'Ikea/'
export async function get(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('Unable to load '+url)
  return response
}
export function data(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(blob)
  })
}
// Re-encode decoded images so exports never depend on the original host.
export async function raster(blob){
  if(!/^image\/(jpeg|webp|png)$/.test(blob.type)||blob.size>8000000)throw Error('Use JPG, PNG or WebP up to 8 MB.')
  const bitmap=await createImageBitmap(blob)
  const canvas=document.createElement('canvas')
  const scale=Math.min(1,720/Math.max(bitmap.width,bitmap.height))
  canvas.width=Math.max(1,Math.round(bitmap.width*scale))
  canvas.height=Math.max(1,Math.round(bitmap.height*scale))
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/webp',.92)
}
export async function photo(name,files){
  const filename=name.split(/[?#]/)[0].split(/[\\/]/).at(-1)
  if(files.has(filename))return raster(files.get(filename))
  if(Object.hasOwn(photos,name))name=photos[name]
  if(Object.values(photos).includes(name))return raster(await (await get(ikea+'csv/'+name)).blob())
  if(/^ikea-Tables-[0-4]\.jpg$/.test(name))return raster(await (await get(ikea+'csv/'+name)).blob())
  if(/^https:\/\//i.test(name))return raster(await (await get(name)).blob())
  throw Error('Missing local file')
}
