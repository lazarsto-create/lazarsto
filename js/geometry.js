// A closed curve swept with a fluted profile. Bake ambient occlusion once;
// the GPU can then relight the rotating sculpture without shadow maps.
const {sin,cos,PI,hypot}=Math, tau=PI*2
const unit=a=>{const length=hypot(...a);return a.map(n=>n/length)}
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const paths=[
 t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.17*sin(3*t)],
 t=>[2.85*cos(t),1.68*sin(2*t),1.12*sin(t)],
 t=>[2.42*cos(t),2.42*sin(t),1.38*cos(3*t)]
]
function center(id,t){
 const [x,y,z]=paths[id](t), a=[.37,.62,-.4][id],b=[-.18,.14,.77][id]
 const v=y*cos(b)-z*sin(b)
 return [x*cos(a)-v*sin(a),x*sin(a)+v*cos(a),y*sin(b)+z*cos(b)]
}
const profiles=[.87,.975,1,.994,.96,.87]
const ribLight=[.36,.82,1,.96,.69,.42]
const meshCache=new Map()
export function geometry(id){
 if(meshCache.has(id))return meshCache.get(id)
 const ribs=[168,124,108][id], sides=56, radius=[.84,.88,1.07][id]
 const rows=ribs*profiles.length, count=rows*sides
 const positions=new Float32Array(count*3),colors=new Float32Array(count*3)
 const normals=new Float32Array(count*3),ambient=new Float32Array(count)
 const indices=new Uint16Array(count*6)
 const samples=Array.from({length:48},(_,j)=>center(id,tau*j/48))
 const min=[Infinity,Infinity,Infinity],max=min.map(v=>-v)
 const ring=Array.from({length:sides},(_,j)=>[cos(tau*j/sides),sin(tau*j/sides)])
 // Occlusion varies at the scale of entire folds, not individual grooves.
 const occlusion=new Float32Array(sides)
 for(let i=0;i<rows;i++){
  const t=tau*i/rows,c=center(id,t),d=center(id,t+.001)
  const axis=unit(d.map((v,j)=>v-c[j]))
  const a=unit(cross(axis,[0,0,1])),b=cross(axis,a)
  const k=i%profiles.length,r=profiles[k]*radius
  for(let j=0;j<sides;j++){
   const u=ring[j][0],v=ring[j][1],n=i*sides+j,h=n*3
   const x=a[0]*u+b[0]*v,y=a[1]*u+b[1]*v,z=a[2]*u+b[2]*v
   normals[h]=x;normals[h+1]=y;normals[h+2]=z
   positions[h]=c[0]+r*x;positions[h+1]=c[1]+r*y;positions[h+2]=c[2]+r*z
   for(let l=0;l<3;l++){
    min[l]=Math.min(min[l],positions[h+l]);max[l]=Math.max(max[l],positions[h+l])
   }
   if(k===0){
    let ao=0
    const px=c[0]+radius*x,py=c[1]+radius*y,pz=c[2]+radius*z
    for(const q of samples){
     const dx=q[0]-px,dy=q[1]-py,dz=q[2]-pz,l=dx*dx+dy*dy+dz*dz
     ao+=Math.max(0,dx*x+dy*y+dz*z)/(l*l+.6)
    }
    occlusion[j]=Math.exp(-.52*ao)
   }
   // Match the neutral light pose in the software poster.
   const light=Math.max(0,-.51*x+.72*y+.47*z)
   const shine=Math.pow(Math.max(0,-.32*x+.45*y+.832*z),12)
   const shade=ambient[n]=occlusion[j]*ribLight[k]
   const f=shade*(.62+.54*light+.25*z+.12*y)
   colors[h]=Math.min(1,1.52*f)+.08*shine
   colors[h+1]=.295*f+.27*shine*shade+.045*light
   colors[h+2]=.041*f+.21*shine*shade
   const next=i*sides+(j+1)%sides,p=n*6
   indices[p]=n;indices[p+1]=next;indices[p+2]=(n+sides)%count
   indices[p+3]=next;indices[p+4]=(next+sides)%count;indices[p+5]=indices[p+2]
  }
 }
 const scale=1.92/Math.max(max[0]-min[0],max[1]-min[1])
 for(let i=0;i<positions.length;i++)positions[i]=(positions[i]-(max[i%3]+min[i%3])/2)*scale
 const mesh={positions,colors,indices,normals,ambient}
 meshCache.set(id,mesh)
 return mesh
}
