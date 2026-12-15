import * as T from 'three'
import {software} from './software.js'



const dataCache=[]
export async function readParts(i,src){
 if(!window['anbStudy'+i])await new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script)
 })
 const data=Uint8Array.from(atob(window['anbStudy'+i]),c=>c.charCodeAt(0))
 const raw=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let ptr=0
 const read=(Type,len)=>{const start=ptr;ptr+=Type.BYTES_PER_ELEMENT*len;return new Type(raw.slice(start,ptr))}
 const meshes=[]
 while(ptr<raw.byteLength){
  const [count,len]=read(Uint32Array,2)
  const g=new T.BufferGeometry()
  const pos=Float32Array.from(read(Int16Array,count*3),v=>v/(i?242:2300))
  g.setIndex(new T.BufferAttribute(read(Uint16Array,len),1))
  g.setAttribute('position',new T.BufferAttribute(pos,3))
  g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(read(Int8Array,count*3),v=>v/127),3))
  meshes.push(g)
 }
 return meshes
}
const materials={}
function finish(name){
 if(!materials[name]){
  const tone={ABS:0xfafaf8,graphite:0x272933,ink:0x141521,optical:0x0f2442,rubber:0x101116,alloy:0xb2b4b7,emitter:0xffda82,opal:0xdde1e5,reflector:0xe7e8ea}
  const m=new T.MeshStandardMaterial({name,color:tone[name],roughness:name==='optical'?.07:.46,metalness:name==='alloy'?.85:0})
  if(name==='opal'){m.transparent=true;m.opacity=.5}
  materials[name]=m
 }
 return materials[name]
}
function classify(i,k){
 if(!i){
  if([0,8,9,18,19,21,33,34,35,36,37].includes(k))return 'graphite'
  if([1,20,24].includes(k))return 'ink'
  if((k>=2&&k<=7)||(k>=12&&k<=17)||(k>=25&&k<=32))return 'reflector'
  if(k>=45&&k<49)return 'alloy'
 }else{
  if([0,29,34,35,28,17].includes(k))return 'graphite'
  if(k<=16||[18,19,20,23].includes(k))return 'ink'
  if([25,26,43].includes(k))return 'ABS'
 }
 return 'ABS'
}
function travel(i,k){
 if(!i){
  if(k===49||k===42)return [k===49?-2:2,4,-2,.06]
  if(k===44)return [0,2,-6,.12]
  if(k===43)return [0,3,0,.25]
  if(k>=45)return [0,6,0,.01]
  if(k<24){
   const side=k<12?1:-1,part=k%12
   return [side*3.4,part===11?2.7:-1.8,[10,22].includes(k)?0:part===11?0:[1,20].includes(k)?8:4,.12]
  }
  return [0,k===41?-2:-4,k===24?10:k<=37?5:k===40?1:0,.18]
 }
 if([21,22,25,26,43].includes(k))return [0,7,-58,.11]
 if([33,36,37,38].includes(k))return [0,-32,k===33?1:k===36?-52:k===37?-27:5,.22]
 if([39,40,24].includes(k))return [0,-32,0,.23]
 if(k===31||k===32||k===27)return [0,31,k===32?-16:0,.18]
 if(k===30||k===41)return [0,31,17,.19]
 const lower=[2,4,6,8,10,12,14,16,17,28,34,35].includes(k)
 const stack=lower?[2,6,8,10,12,16,14,4,28]:[1,5,7,9,11,15,13,3,20,18]
 const j=stack.indexOf(k)
 const dz=j<0?41:53+j*6.4
 return [0,(lower?-32:31)-(lower?.026:.21)*dz,dz,.08]
}
export function build(i,meshes){
 const root=new T.Group(),moves=[]
 function add(parent,geo,name,x,y,z){
  const o=new T.Mesh(geo,finish(name));o.position.set(x,y,z);parent.add(o);return o
 }
 function mount(k,m=travel(i,k)){
  const g=new T.Group();g.name='module-'+k;root.add(g);moves.push([g,m]);return g
 }
 function glass(x,y,z,r,k,tilt=0){
  const group=mount(k),socket=new T.Group();socket.position.set(x,y,z);socket.rotation.x=tilt;group.add(socket)
  for(let [rad,d,h,mat] of [[1,.16,0,'graphite'],[.86,.17,.07,'ink'],[.76,.15,.14,'rubber']]){
   add(socket,new T.CylinderGeometry(rad*r,rad*r,d*r,56),mat,0,0,h*r).rotation.x=Math.PI/2
  }
  add(socket,new T.TorusGeometry(.74*r,.027*r,10,56),'alloy',0,0,.217*r)
  add(socket,new T.SphereGeometry(1,44,24),'optical',0,0,.223*r).scale.set(.69*r,.69*r,.31*r)
 }
 for(const [k,geo]of meshes.entries()){
  const g=mount(k)
  // Separate coplanar face sheets along their respective optical axes.
  const offset=i?(k===34?1.12:k===0?1.04:0):0
  add(g,geo,classify(i,k),0,-offset*(k===0?.216:.027),offset)
  if(!i&&classify(i,k)==='reflector'){
   geo.computeBoundingBox();const c=geo.boundingBox.getCenter(new T.Vector3()),r=geo.boundingBox.getSize(new T.Vector3()).x*.52
   const z=c.z+.19
   add(g,new T.CylinderGeometry(r,r,.07,24),'reflector',c.x,c.y,z).rotation.x=Math.PI/2
   add(g,new T.CylinderGeometry(r*.6,r*.6,.053,24),'emitter',c.x,c.y,z+.043).rotation.x=Math.PI/2
   add(g,new T.SphereGeometry(1,24,12),'opal',c.x,c.y,z+.07).scale.set(r,r,r*.48)
  }
 }
 if(!i){
  glass(7.98,-2.6,3.42,.91,1);glass(-7.98,-2.6,3.42,.91,20);glass(-.02,-5.85,4.98,1,24)
 }else{
  glass(0,14.6,51.2,9.04,18,.218);glass(0,-41.7,34.15,8.9,28,.027)
 }
 return {root,moves}
}
const texts={
 zh:['三云台','双镜头','拆解','组装','拖动旋转 · 滑动查看结构','结构示意','三维展厅'],
 en:['Triple gimbal','Dual lens','Explode','Assemble','Drag to rotate · Scroll to explore','Illustrative view','3D gallery'],
 de:['Drei Köpfe','Zwei Objektive','Zerlegen','Montieren','Ziehen zum Drehen · Scrollen für Details','Schematische Ansicht','3D-Galerie'],
 es:['Tres cabezales','Doble lente','Desmontar','Montar','Arrastra para girar · Desplázate para ver','Vista ilustrativa','Galería 3D'],
 fr:['Trois têtes','Double objectif','Démonter','Assembler','Glissez pour tourner · Défilez pour explorer','Vue indicative','Galerie 3D'],
 pt:['Três cabeças','Duas lentes','Desmontar','Montar','Arraste para girar · Role para explorar','Vista ilustrativa','Galeria 3D']
}
function init(scope){
 const el=scope.querySelector('#studio12')
 if(!el||el.cleanup12)return
 const cvs=el.querySelector('canvas'),ren=software(cvs),btns=[...el.querySelectorAll('button')],bar=el.querySelector('input'),scene=new T.Scene()
 let idx=0,stage,spin=0,t=0,timer,drag,frame,revision=0,observer,active=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function translate(){
 const words=texts[document.documentElement.lang]||texts.en
 document.querySelectorAll('[data-studio-word]').forEach(e=>e.textContent=words[e.dataset.studioWord])
 el.querySelector("h2").textContent=idx?"K2":"K3Q";el.querySelector("[data-studio-type]").textContent=words[idx];bar.setAttribute('aria-label',words[2]);cvs.setAttribute('aria-label',words[idx]+' · '+words[4])
 }
 function draw(hq=false){
  if(!stage||!cvs.clientWidth)return
  const w=cvs.clientWidth,h=cvs.clientHeight
  const r=Math.min(hq?2.6:1.2,(hq?1420:660)/Math.max(w,h))
  if(ren.getPixelRatio()!==r||cvs.width!==Math.floor(w*Math.min(r,devicePixelRatio))||cvs.height!==Math.floor(h*Math.min(r,devicePixelRatio))){ren.setPixelRatio(r);ren.setSize(w,h)}
  for(const [g,[a,b,c,d]] of stage.moves){const f=T.MathUtils.smoothstep(t,d,1);g.position.set(a*f,b*f,c*f)}
  stage.root.rotation.set(.134+.12*t,spin-.37-.59*t,0)
  stage.root.position.set((idx?14:1)*t,idx?-11:.65,0)
  const span=idx?Math.max(246+110*t,(190+123*t)*h/w):Math.max(25+13*t,(28+11*t)*h/w)
  ren.render(scene,{top:span/2,bottom:-span/2},hq)
 }
 function refresh(){
  clearTimeout(timer)
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})
  timer=setTimeout(()=>draw(true),190)
 }
 async function choose(n){
  const rev=++revision;idx=n;spin=0
  btns.slice(0,2).forEach((e,k)=>e.setAttribute('aria-pressed',String(k===idx)))
  translate();el.dataset.state='loading'
  try{
   const meshes=await (dataCache[n]??=readParts(n,el.dataset['src'+n]))
   if(revision!==rev)return
   if(stage)scene.remove(stage.root)
   stage=build(n,meshes);scene.add(stage.root);el.dataset.state='ready';refresh()
  }catch(e){dataCache[n]=null;el.dataset.state='error';console.warn(e)}
 }
 function set(v){t=v;bar.value=Math.round(v*1000);refresh()}
 // Read the live sticky bounds after the preceding pinned chapters finish laying out.
 function scrollPose(){
  if(reduced.matches)return
  const box=el.getBoundingClientRect(),d=box.height-el.firstElementChild.offsetHeight
  const p=Math.min(1,Math.max(0,-box.top/Math.max(1,d)))
  if(Math.abs(p-t)>.0001)set(p)
 }
 function seek(v,instant=false){
  if(reduced.matches){set(v);return}
  const box=el.getBoundingClientRect()
  const y=window.scrollY+box.top+v*(box.height-el.firstElementChild.offsetHeight)
  if(window.anbLenis)window.anbLenis.scrollTo(y,{immediate:instant,duration:.9})
  else window.scrollTo({top:y,behavior:instant?'instant':'smooth'})
  if(instant)set(v)
 }
 addEventListener('scroll',scrollPose,{passive:true});addEventListener('resize',scrollPose)
 requestAnimationFrame(scrollPose)
 observer=new IntersectionObserver(list=>{if(!active&&list[0].isIntersecting){active=true;scrollPose();choose(idx)}},{rootMargin:'600px'})
 observer.observe(el)
 btns.forEach((b,k)=>b.onclick=()=>k<2?choose(k):seek(k===2?1:0))
 bar.oninput=()=>seek(+bar.value/1000,true)
 cvs.onpointerdown=e=>{cvs.setPointerCapture(e.pointerId);drag=[spin,e.clientX]}
 cvs.onpointermove=e=>{if(drag){spin=drag[0]+(e.clientX-drag[1])*.013;refresh()}}
 cvs.onpointerup=cvs.onpointercancel=()=>drag=null
 cvs.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){spin+=e.key==='ArrowLeft'?-.2:.2;refresh();e.preventDefault()}}
 cvs.ondblclick=()=>{spin=0;refresh()}
 translate();addEventListener('anbiux-language',translate);addEventListener('resize',refresh)
 el.cleanup12=()=>{revision++;observer.disconnect();removeEventListener("scroll",scrollPose);removeEventListener("resize",scrollPose);clearTimeout(timer);cancelAnimationFrame(frame);removeEventListener('anbiux-language',translate);removeEventListener('resize',refresh);ren.dispose()}
}
if(typeof document!=="undefined"){
init(document)
document.addEventListener('shopify:section:load',e=>init(e.target))
document.addEventListener('shopify:section:unload',e=>e.target.querySelector('#studio12')?.cleanup12?.())


}
