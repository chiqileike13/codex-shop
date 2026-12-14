// A depth-buffered CPU renderer for exactly the same Three.js meshes.
// World Y is up; this scene's orthographic camera looks along -Z.
import {Matrix3} from 'three'
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:true})
 canvas.dataset.engine='cpu'
 let ratio=1,buffer,depth,W,H
 const normal=new Matrix3(),stores=new WeakMap()
 function mesh(obj,unit){
   const g=obj.geometry,xyz=g.attributes.position.array,n=g.attributes.normal.array,idx=g.index?.array
   const M=obj.matrixWorld.elements,N=normal.getNormalMatrix(obj.matrixWorld).elements
   let v=stores.get(g)
   if(!v){v=new Float32Array(xyz.length*2);stores.set(g,v)}
   const mat=obj.material,c=mat.color,lit=!mat.isMeshBasicMaterial
   const srgb=x=>255*(x<=.00313?x*12.92:1.055*x**(1/2.4)-.055)
   const R=srgb(c.r),G=srgb(c.g),B=srgb(c.b)
   for(let i=0,k=0;i<xyz.length;i+=3,k+=6){
     let x=xyz[i],y=xyz[i+1],z=xyz[i+2]
     v[k]=W/2+(x*M[0]+y*M[4]+z*M[8]+M[12])*unit
     v[k+1]=H/2-(x*M[1]+y*M[5]+z*M[9]+M[13])*unit
     v[k+2]=x*M[2]+y*M[6]+z*M[10]+M[14]
     x=n[i];y=n[i+1];z=n[i+2]
     let a=x*N[0]+y*N[3]+z*N[6],b=x*N[1]+y*N[4]+z*N[7],d=x*N[2]+y*N[5]+z*N[8]
     const f=1/Math.sqrt(a*a+b*b+d*d||1);a*=f;b*=f;d*=f
     const key=Math.max(0,-a*.54+b*.69+d*.48)
     const rim=Math.max(0,a*.86+b*.3-d*.34)
     const edge=Math.max(0,-a*.91-b*.18-d*.29)
     const shine=Math.max(0,-a*.31+b*.44+d*.842)**32*76
     const light=lit ? .52+.15*b+.49*key+.22*rim:1
     v[k+3]=R*light+(lit?shine+edge*92:0)
     v[k+4]=G*light+(lit?shine+rim*28+edge*36:0)
     v[k+5]=B*light+(lit?shine+rim*75+16:0)
   }
   const count=idx?idx.length:xyz.length/3,out=buffer.data
   for(let i=0;i<count;i+=3){
     const A=6*(idx?idx[i]:i),B=6*(idx?idx[i+1]:i+1),C=6*(idx?idx[i+2]:i+2)
     const x=v[A],y=v[A+1],bx=v[B]-x,by=v[B+1]-y,cx=v[C]-x,cy=v[C+1]-y
     const det=bx*cy-by*cx
     if(det>=-.00001)continue
     const left=Math.max(0,Math.ceil(Math.min(x,v[B],v[C]))),right=Math.min(W-1,Math.floor(Math.max(x,v[B],v[C])))
     const top=Math.max(0,Math.ceil(Math.min(y,v[B+1],v[C+1]))),bottom=Math.min(H-1,Math.floor(Math.max(y,v[B+1],v[C+1])))
     const du=cy/det,dv=-by/det
     for(let j=top;j<=bottom;j++){
       let u=((left-x)*cy-(j-y)*cx)/det,w=((j-y)*bx-(left-x)*by)/det,p=j*W+left
       for(let l=left;l<=right;l++,u+=du,w+=dv,p++){
         const t=1-u-w
         if(u<-.00005||w<-.00005||t<-.00005)continue
         const z=t*v[A+2]+u*v[B+2]+w*v[C+2]
         if(z<=depth[p])continue
         depth[p]=z
         const k=p*4
         out[k]=t*v[A+3]+u*v[B+3]+w*v[C+3];out[k+1]=t*v[A+4]+u*v[B+4]+w*v[C+4]
         out[k+2]=t*v[A+5]+u*v[B+5]+w*v[C+5];out[k+3]=255
       }
     }
   }
 }
 return {getPixelRatio:()=>ratio,setPixelRatio:r=>ratio=r,setSize(w,h){
   W=canvas.width=Math.max(1,Math.floor(w*ratio));H=canvas.height=Math.max(1,Math.floor(h*ratio))
   buffer=ctx.createImageData(W,H);depth=new Float32Array(W*H)
 },render(scene,camera){
   scene.updateMatrixWorld(true);buffer.data.fill(0);depth.fill(-Infinity)
   const unit=H/(camera.top-camera.bottom)
   scene.traverseVisible(obj=>{if(obj.isMesh)mesh(obj,unit)})
   ctx.putImageData(buffer,0,0)
 },dispose(){buffer=depth=null}}
}
