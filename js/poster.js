// Orthographic depth buffer, drawn once if WebGL is unavailable.
export function poster({positions,colors,indices},host){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const s=canvas.width=canvas.height=Math.max(1,Math.min(1120,Math.ceil(Math.min(host.clientWidth,host.clientHeight||host.clientWidth)*1.75)))
 const image=ctx.createImageData(s,s),depth=new Float32Array(s*s).fill(-Infinity)
 const p=positions.map((v,i)=>i%3===2?v:(1+(i%3===0?v:-v)/1.04)*s/2)
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3
  const x=p[a],y=p[a+1],u=p[b]-x,v=p[b+1]-y,m=p[c]-x,n=p[c+1]-y
  const det=u*n-v*m
  if(!det)continue
  const left=Math.ceil(Math.min(x,p[b],p[c])),right=Math.max(x,p[b],p[c])
  const top=Math.ceil(Math.min(y,p[b+1],p[c+1])),bottom=Math.max(y,p[b+1],p[c+1])
  for(let j=top;j<=bottom;j++)for(let k=left;k<=right;k++){
   const f=((k-x)*n-(j-y)*m)/det,g=((j-y)*u-(k-x)*v)/det,h=1-f-g
   if(f<0||g<0||h<0)continue
   const z=h*p[a+2]+f*p[b+2]+g*p[c+2],pixel=j*s+k
   if(z<=depth[pixel])continue
   depth[pixel]=z
   for(let l=0;l<3;l++)image.data[4*pixel+l]=255*(h*colors[a+l]+f*colors[b+l]+g*colors[c+l])
   image.data[4*pixel+3]=255
  }
 }
 ctx.putImageData(image,0,0)
 canvas.style.objectFit='contain'
 host.replaceChildren(canvas)
}

