// A depth-buffered CPU renderer for exactly the same Three.js meshes.
// World Y is up; this scene's orthographic camera looks along -Z.
import {Matrix3} from 'three'
// Orthographic studio lighting for the software rasterizer. Tables are shared by
// all models, so the hot loop only interpolates normals and samples the finish.
const clamp=x=>Math.min(255,Math.max(0,x))
const gaussian=(x,w)=>Math.exp(-x*x/(w*w))
const finishNames=['ABS','alloy','graphite','rubber','optical','cell','brass','board','emitter','sensor','ink','reflector','silicone']
const maps=new Map()
function environment(name){
 if(maps.has(name))return maps.get(name)
 const tex=new Uint32Array(256*256)
 for(let py=0;py<256;py++)for(let px=0;px<256;px++){
  let x=px/127.5-1,y=py/127.5-1,z=Math.sqrt(Math.max(0,1-x*x-y*y))
  const diff=Math.max(0,.55*z-.56*x+.62*y)
  const a=Math.max(0,-.65*x+.68*y+.32*z)
  const b=Math.max(0,x*.93+y*.24-.16*z)
  const key=gaussian(x+.47+.16*y,.29)*gaussian(y-.24,.95)
  const soft=gaussian(x+.18,.54)*gaussian(y-.60,.33)
  const strip=gaussian(x-.81+y*.09,.085)*gaussian(y-.08,.87)
  const edge=(1-z)**3
  const sky=gaussian(y-.82,.18)
  const glint=gaussian(x+.42+.09*y,.055)*gaussian(y-.16,.73)
  const gloss=key*29+soft*25+strip*78+sky*36+edge*21+glint*21
  // A broad diffuser, two narrow strip boxes for reflective trim.
  const box=(a,w,k)=>1/(1+Math.exp((Math.abs(a)-w)/k))
  const panel=box(x+.39+.18*y,.105,.018)*box(y-.16,.52,.04)
  const rimBox=box(x-.77+.13*y,.048,.012)*box(y-.12,.78,.06)
  
  const lip=gaussian(x+.91,.04)*gaussian(y,.59)
  let R,G,B
  if(name==='ABS'||name==='silicone'){
    // White injection-moulded ABS. Wide diffuse key and soft dielectric lobe.
    const wrap=.54*z-.62*x+.58*y
    const diffuse=Math.sqrt(Math.max(0,(wrap+.61)/1.61))
    const body=186+diffuse*58+y*9+7*b-6*edge
    const sheen=6*key+soft*4+gaussian(x-.86+y*.09,.21)*gaussian(y,.85)*11+lip*3
    const L=name==='silicone'?132+diffuse*51+6*y:Math.min(252,body+sheen)
    R=L-1+diffuse;G=L;B=L+2-2*diffuse
  }else if(name==='alloy'||name==='reflector'){
    const v=x*.78+y*.69
    const L=26+panel*84+rimBox*148+lip*109+diff*49+gloss*1.21+gaussian(v+.52,.088)*113+gaussian(v-.43,.15)*105+gaussian(y+.67,.048)*105+gaussian(v+.74,.02)*75
    R=L*.95;G=L;B=L*1.07+9
  }else if(name==='graphite'||name==='rubber'||name==='ink'){
    const f=name==='graphite'?1:name==='ink'?.23:.44
    const L=(20+diff*23+panel*11+rimBox*30+lip*19+gloss*.32+glint*5+edge*27)*f
    R=L;G=L+2;B=L+6+strip*11
  }else if(name==='optical'){
    const radius=Math.sqrt(x*x+y*y)
    const blue=gaussian(radius-.65,.14),teal=gaussian(radius-.40,.052)
    const band=gaussian(x*.53+y-.42,.092)*gaussian(x+.3,.32)
    const second=gaussian(x*.62+y+.53,.045)*gaussian(x-.21,.33)
    const spot=gaussian(x+.22,.061)*gaussian(y-.25,.058)
    R=4+blue*12+band*105+second*112+spot*215
    G=7+blue*54+band*185+teal*38+second*54+spot*238
    B=15+blue*96+band*216+teal*35+second*174+spot*253
  }else if(name==='cell'){
    const L=4+diff*6+soft*18+key*8+sky*25+strip*28
    R=L;G=L+8;B=L+20
  }else if(name==='brass'||name==='emitter'){
    const L=name==='brass'?108+diff*99+gloss:194+diff*42+gloss
    R=L+19;G=L*.87;B=L*.49
  }else if(name==='sensor'){R=34+soft*39;G=62+gloss;B=84+gloss}
  else {R=8+gloss*.2;G=36+diff*24;B=38+gloss*.22}
  tex[py*256+px]=(255<<24)|(clamp(B)<<16)|(clamp(G)<<8)|clamp(R)
 }
 maps.set(name,tex);return tex
}


export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:true})
 canvas.dataset.engine='cpu'
 const superSurface=document.createElement('canvas'),superCtx=superSurface.getContext('2d')

 let ratio=1,buffer,depth,W,H,pixels,nx,ny,finished
 const stamp=document.createElement('canvas');stamp.width=320;stamp.height=64
 const brush=stamp.getContext('2d');brush.fillStyle='white';brush.font='bold 56px Arial';brush.textAlign='center';brush.fillText('ANBIUX',160,53)
 const logo=brush.getImageData(0,0,320,64).data
 const normal=new Matrix3(),stores=new WeakMap()
 function mesh(obj,unit){
   const g=obj.geometry,xyz=g.attributes.position.array,n=g.attributes.normal.array,idx=g.index?.array
   const M=obj.matrixWorld.elements,N=normal.getNormalMatrix(obj.matrixWorld).elements
   let v=stores.get(g)
   if(!v){v=new Float32Array(xyz.length*2);stores.set(g,v)}
   const material=obj.material.name,tex=environment(material)
   const shell=material==='ABS',windowGlass=material==='graphite';const call=obj.name==='GEO-call-label',mark=call||obj.name==='GEO-wordmark';const lens=material==='optical',cell=material==='cell'
   for(let i=0,k=0;i<xyz.length;i+=3,k+=6){
     let x=xyz[i],y=xyz[i+1],z=xyz[i+2]
     v[k]=W/2+(x*M[0]+y*M[4]+z*M[8]+M[12])*unit
     v[k+1]=H/2-(x*M[1]+y*M[5]+z*M[9]+M[13])*unit
     v[k+2]=x*M[2]+y*M[6]+z*M[10]+M[14]
     x=n[i];y=n[i+1];z=n[i+2]
     let a=x*N[0]+y*N[3]+z*N[6],b=x*N[1]+y*N[4]+z*N[7],d=x*N[2]+y*N[5]+z*N[8]
     const f=1/Math.sqrt(a*a+b*b+d*d||1);a*=f;b*=f;d*=f
     v[k+3]=a;v[k+4]=b;v[k+5]=d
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
         const ax=t*v[A+3]+u*v[B+3]+w*v[C+3],ay=t*v[A+4]+u*v[B+4]+w*v[C+4]
         nx[p]=ax*127;ny[p]=ay*127
         let value=tex[((127.5+ay*127.4)|0)*256+((127.5+ax*127.4)|0)]
         if(material==='diffuser'||material==='opal'){
           // The cap transmits the recessed emitter; add the grazing reflection of the convex face.
           const U=t*xyz[A/2]+u*xyz[B/2]+w*xyz[C/2],V=t*xyz[A/2+1]+u*xyz[B/2+1]+w*xyz[C/2+1]
           const rad=Math.sqrt(U*U+V*V),base=pixels[p],opal=material==='opal'
           const spec=gaussian(ax+.205,.163)*gaussian(ay-.246,.113)*121+gaussian(rad-.82,.089)*47
           const transmit=.64-.29*rad
           const fog=(1-transmit)*(180+50*ay)+spec
           value=0xff000000|clamp((base&255)*transmit+fog+9)|(clamp((base>>8&255)*transmit+fog+6)<<8)|(clamp((base>>16&255)*transmit+fog+(opal?9:-11))<<16)
         }
         if(shell||windowGlass){
           // Vary the studio reflection across planar faces and the cylindrical body.
           const h=(l-W*.5)/unit,k=(H*.5-j)/unit
           const d=ax+.21*ay+.16*h+.09*k-.09*z
           const streak=Math.max(0,1-Math.abs(d+.16)*8)
           const falloff=Math.max(-1,Math.min(1,k*.48+h*.2))
           const shine=windowGlass?26*streak*streak+falloff*8:falloff*3
           value=0xff000000|clamp((value&255)+shine)|(clamp((value>>8&255)+shine)<<8)|(clamp((value>>16&255)+shine*1.06)<<16)
         }
         if(cell||lens||mark){
           const U=t*xyz[A/2]+u*xyz[B/2]+w*xyz[C/2],V=t*xyz[A/2+1]+u*xyz[B/2+1]+w*xyz[C/2+1]
           if(mark){
             const Z=t*xyz[A/2+2]+u*xyz[B/2+2]+w*xyz[C/2+2]
             const row=V-(call?.182:0),zoom=call?465:343;if(Z>.8&&Math.abs(U)<159/zoom&&Math.abs(row)<31/zoom){
               const ix=(160+U*zoom)|0,iy=(32-row*zoom)|0
               if(logo[4*(ix+iy*320)+3]>95)value=0xff81776f
             }
           }else if(cell){
             const bars=Math.abs(U*2.7-Math.round(U*2.7)),grid=Math.abs(V*18-Math.round(V*18))
             const spec=Math.max(0,1-Math.abs(U+V*.37+M[12]*.48+M[2]*.36)*4)
             const L=(bars<.009?34:grid<.12?7:0)+Math.floor(spec*spec*49)
             value+=L*65793
           }else{
             const r=Math.hypot(U,V)
             const bevel=gaussian(r-.88,.025)*44+gaussian(r-.75,.012)*35
             const iris=gaussian(r-.44,.084)*(1-V)*.72+gaussian(r-.28,.02)*.49
             const glint=gaussian(ax+.29,.13)*gaussian(ay-.24-.37*ax,.039)*197
             const film=gaussian(ay+.32-.49*ax,.072)*gaussian(ax-.18,.19)
             const fade=r<.22?.21:.61
             const a=glint+bevel
             value=0xff000000|clamp((value&255)*fade+a+iris*8+film*108)|(clamp((value>>8&255)*fade+a+iris*45+film*51)<<8)|(clamp((value>>16&255)*fade+a+iris*64+film*150)<<16)
           }
         }
         pixels[p]=value
       }
     }
   }
 }
 // Screen-space horizon samples darken the intersections between casing,
 // lens seats and fixings. The smooth-plane slope is subtracted first.
 function contact(unit){
   const dirs=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,-.707],[-.707,.707],[.707,-.707]]
   const taps=[]
   for(let i=0;i<(finished?24:4);i++){
     const q=dirs[i%8],d=unit*(i<8?.046:i<16?.117:.224)
     const x=Math.round(q[0]*d),y=Math.round(q[1]*d)
     taps.push([x+y*W,x/unit,-y/unit,unit/d])
   }
   const out=buffer.data
   for(let p=0;p<W*H;p++){
    const z=depth[p];if(z===-Infinity)continue
    const a=nx[p]/127,b=ny[p]/127,c=Math.sqrt(Math.max(0,1-a*a-b*b))
    let ao=0
    for(let j=0;j<taps.length;j++){
     const tap=taps[j],dz=depth[p+tap[0]]-z
     if(dz<-.25||dz>.85||!Number.isFinite(dz))continue
     const rise=dz*c+tap[1]*a+tap[2]*b
     if(rise>.006)ao+=Math.min(1,(rise-.006)*tap[3])*(1-Math.abs(dz)*1.1)
    }
    const light=1-Math.min(.385,ao*(finished?.021:.117)),k=p*4
    const grain=finished?(((Math.imul(p^(p>>>11),19239653)>>>22)&7)-3.5)*.36:0
    out[k]=out[k]*light+grain;out[k+1]=out[k+1]*light+grain;out[k+2]=out[k+2]*(light*.94+.06)+grain
   }
 }
 return {getPixelRatio:()=>ratio,setPixelRatio:r=>ratio=r,setSize(w,h){
   W=Math.max(1,Math.floor(w*ratio));H=Math.max(1,Math.floor(h*ratio))
   const outputScale=Math.min(devicePixelRatio,ratio)
   canvas.width=Math.floor(w*outputScale);canvas.height=Math.floor(h*outputScale)
   if(W>canvas.width){superSurface.width=W;superSurface.height=H}
   buffer=ctx.createImageData(W,H);depth=new Float32Array(W*H);pixels=new Uint32Array(buffer.data.buffer);nx=new Int8Array(W*H);ny=new Int8Array(W*H)
 },render(scene,camera,hq){finished=hq;
   scene.updateMatrixWorld(true);buffer.data.fill(0);depth.fill(-Infinity)
   const unit=H/(camera.top-camera.bottom)
   scene.traverseVisible(obj=>{if(obj.isMesh)mesh(obj,unit)})
   contact(unit);
   if(W>canvas.width){
     superCtx.putImageData(buffer,0,0)
     ctx.globalCompositeOperation='copy'
     ctx.imageSmoothingEnabled=true
     ctx.imageSmoothingQuality='high'
     ctx.drawImage(superSurface,0,0,canvas.width,canvas.height)
   }else ctx.putImageData(buffer,0,0)
 },dispose(){buffer=depth=null}}
}

