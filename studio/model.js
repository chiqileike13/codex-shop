import {software} from './software.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Y up, +Z optical axis. One unit is half the nominal body width.
// Normalised silhouettes, no measured internal dimensions.
export function createStudio(canvas){
 const renderer=software(canvas);
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-3,3,3,-3,.1,100);
 camera.position.set(0,0,15);
 function light(c,i,x,y,z){const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)}
 scene.add(new T.HemisphereLight(0xeff5ff,0x70638b,1.45));
 light(0xfffaf0,2.1,-4,6,4);light(0x92baff,2.4,4,3,-4);light(0xff8b3f,1.8,-4,-1,-3);
 light(0xb1c8ff,.48,3,-1,4);
 const mat=(c,m=.08,r=.35)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const white=mat(0xeeeeef),rim=mat(0xa7b0bf,.42),dark=mat(0x12131b,.35),black=mat(0x030612),pcb=mat(0x146569),gold=mat(0xf2b56a,.45),blue=mat(0x204388,.18);
 const glow=c=>new T.MeshBasicMaterial({color:c}), led=glow(0xffdfa4), glint=glow(0xe2faff);
 const cache=new Map(), geometry=(k,fn)=>{if(!cache.has(k))cache.set(k,fn());return cache.get(k)};
 let root,moves=[],head,model;
 function group(parent,x=0,y=0,z=0,name='assembly'){
   const a=new T.Group();a.name='GEO-'+name;parent.add(a);a.position.set(x,y,z);return a;
 }
 function part(parent,g,m,x,y,z){const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
 function box(p,w,h,d,m,x,y,z,r=.04){
  return part(p,geometry([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,1,r)),m,x,y,z)
 }
 function ball(p,w,h,d,m,x,y,z){const b=part(p,geometry('ball',()=>new T.SphereGeometry(1,32,22)),m,x,y,z);b.scale.set(w,h,d);return b}
 function disk(p,r,h,m,x,y,z,vertical=false){
   const obj=part(p,geometry('d'+r+':'+h,()=>new T.CylinderGeometry(r,r,h,r>.32?44:16)),m,x,y,z);
   if(!vertical)obj.rotation.x=Math.PI/2;return obj
 }
 function ring(p,r,w,m,x,y,z){return part(p,geometry('t'+r+':'+w,()=>new T.TorusGeometry(r,w,6,r>.25?40:16)),m,x,y,z)}
 function movable(obj,x,y,z,delay=0){moves.push([obj,obj.position.clone(),new T.Vector3(x,y,z),delay]);return obj}
 function optics(p,x,y,z,r,n,main=true){
  const base=group(p,x,y,z,'optics');base.scale.setScalar(r);
  const face=movable(group(base,0,0,0,'LED carrier'),0,0,main?1.65:.68,.07)
  const isK10=main&&model==='K10Q';
  const carrier=part(face,geometry('ringCarrier',()=>new T.RingGeometry(.43,.99,48)),isK10?white:dark,0,0,.046)
  const cover=movable(group(base,0,0,.01,'lens seal'),0,0,main?2.19:.88,.12)
  ring(cover,.474,.033,rim,0,0,.027);ring(cover,.415,.031,black,0,0,.021);
  ring(face,.969,.033,isK10?white:dark,0,0,0);ring(face,.961,.024,rim,0,0,.056)
  if(isK10){for(const side of [-1,1])box(face,.38,.91,.09,dark,.71*side,0,.056,.045);box(face,.75,.33,.09,dark,0,-.706,.056,.045)}
  for(let i=0;i<n;i++){
   let a=(i/n+.5/n)*Math.PI*2,u=Math.cos(a)*.733,v=Math.sin(a)*.733;
   if(main&&model==='K6Q'){const angle=-Math.PI/2+(i-1.5)*.37;u=.748*Math.cos(angle);v=.748*Math.sin(angle)}
   if(main&&model==='K5'){u=i ? .71:-.71;v=0}
   if(main&&model==='A8'){u=(i<3?-.68:.68);v=(i%3-1)*.39}
   if(main&&model==='D20'){u=(i<3?-.67:.67);v=(i%3-1)*.39}
   if(isK10){const coords=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]];[u,v]=coords[i]}
   if(main&&model==='D31'){u=(i-1.5)*.295;v=.68}
   if(main&&model==='D21'){u=(i<2?-.62:.62);v=i%2?-.25:.25}
   disk(face,.15,.065,black,u,v,.077);ring(face,.116,.018,rim,u,v,.112);
   disk(face,.102,.05,i%2?led:white,u,v,.119);disk(face,.043,.01,gold,u,v,.148)
  }
  const barrel=movable(group(base,0,0,.12,'lens barrel'),0,0,main?2.92:1.1,.02)
  disk(barrel,.483,.18,black,0,0,0);ring(barrel,.432,.025,rim,0,0,.093);
  disk(barrel,.38,.12,dark,0,0,.09);ring(barrel,.33,.018,blue,0,0,.16)
  const glass=movable(group(base,0,0,.28,'front glass'),0,0,main?3.99:1.4);
  ball(glass,.303,.303,.103,blue,0,0,0);ball(glass,.237,.237,.09,black,0,0,.038)
  ball(glass,.087,.048,.018,glint,-.085,.095,.121);ball(glass,.045,.045,.018,led,.091,-.09,.122)
 }
 function antenna(sign,x,y,z,h){
   const g=movable(group(root,sign*x,y,z,'antenna'),sign*.64,.27,-.27,.13)
   disk(g,.069,h,white,0,h/2,0,true);ball(g,.069,.074,.069,white,0,h,0)
   disk(g,.091,.24,rim,0,.12,0,true)
 }
 function build(id){
   if(root)scene.remove(root);root=group(scene);moves=[];model=id
   const solar=id.startsWith('D'),indoor=id==='K5',k6=id==='K6Q',a8=id==='A8',single=['A8','K3','D31','D21'].includes(id),dual=!single&&!indoor
   const base=movable(group(root,0,0,0,'housing'),0,.86,-.45,.14);
   head=movable(group(root,0,-.79,0,'tilting head'),0,-.24,0);
   if(indoor){
     disk(base,.97,1.15,white,0,.38,0,true);ball(base,.97,.91,.97,white,0,.9,0);
     disk(base,.97,.53,white,0,-.5,0,true);disk(base,.96,.06,dark,0,-.218,0,true);
     disk(base,.165,.045,rim,0,-.48,.965);disk(base,.135,.05,white,0,-.48,.975)
     head.position.y=.83;moves.find(m=>m[0]===head)[1].y=.83;ball(head,.714,.735,.249,dark,0,0,.81);
     optics(head,0,0,1.052,.58,2)
   }else{
     const bracket=movable(group(root,0,.31,-1.32,'wall plate'),0,.37,-1.12,.06);
     box(bracket,1.35,1.29,.18,white,0,0,0,.085);
     box(bracket,.64,.49,.87,white,0,0,.46,.11);
     for(const x of [-.51,.51])for(const y of [-.43,.43])disk(bracket,.055,.056,rim,x,y,.099);
     if(a8){ball(base,1,.91,1,white,0,.21,0);disk(base,1,.39,white,0,.07,0,true)}
     else{
       disk(base,.985,1.15,white,0,.42,0,true);ring(base,.976,.012,rim,0,.918,0).rotation.x=Math.PI/2;const lid=movable(group(base,0,1.045,0,'top cap'),0,.43,0,.04)
       disk(lid,.83,.14,white,0,0,0,true);disk(lid,.76,.04,rim,0,-.078,0,true)
       for(let x of [-.51,.51])for(let z of [-.32,.32])disk(lid,.033,.05,dark,x,.063,z,true)
       disk(base,.991,.055,rim,0,-.15,0,true);
     }
     if(id!=='K6Q'){
       for(let sign of [-1,1])antenna(sign,a8 ? .59:1.01,.25,a8?-1.22:-.34,solar?1.35:1.82)
     }
     if(dual){
       if(k6){
         disk(base,1,.71,dark,0,.47,0,true);
         for(let x of [-.59,.59]){disk(base,.18,.08,led,x,.46,.84);box(base,.39,.09,.06,dark,x,.46,.89)}
         optics(base,0,.47,1,.35,0,false)
       }else if(id==='D8Q'){
         const pod=movable(group(base,0,1.29,.81,'aux camera pod'),0,.36,.43)
         disk(pod,.54,.62,white,0,0,0);ring(pod,.46,.035,rim,0,0,.32);disk(pod,.139,.05,black,0,.21,.32)
         optics(pod,0,-.14,.344,.201,0,false)
       }else{
         const face=movable(group(base,0,.48,1.14,'upper window'),0,0,.49,.24);
         const angled=id==='A9Q';
         face.rotation.x=angled ? .16:0;if(angled){face.position.z=1.21;moves[moves.length-1][1].z=1.21}
         box(base,1.43,.94,.6,white,0,.48,.815,.135);
         if(id==='D20'){disk(face,.24,.15,dark,0,.43,-.03);disk(face,.17,.07,black,0,.43,.051)}
         for(let x of [-.585,.585])for(let y of [-.35,.35])disk(face,.034,.032,rim,x,y,.027)
         box(face,1.32,.84,.11,dark,0,0,-.046,.053);
         for(const x of [-.455,.455])for(const y of [.31,.65]){
           disk(face,.106,.04,rim,x,y-.48,.03);disk(face,.081,.039,led,x,y-.48,.052);disk(face,.038,.012,gold,x,y-.48,.079)
         }
         optics(face,0,0,.02,.298,0,false);
       }
     }
     for(let sign of [-1,1]){
       const fork=movable(group(base,.846*sign,-.49,.015,'side pivot'),.46*sign,-.18,0,.08)
       box(fork,.18,.93,.83,white,0,0,0,.086)
       disk(fork,.41,.18,white,0,-.36,0).rotation.set(0,0,Math.PI/2)
       disk(fork,.137,.195,rim,0,-.36,0).rotation.set(0,0,Math.PI/2)
       disk(fork,.094,.20,white,0,-.36,0).rotation.set(0,0,Math.PI/2)
     }
     const shell=movable(group(head,0,0,0,'gimbal shell'),0,.09,-.19,.23);
     const edgeAngle=k6 ? .62:.79;
     const shellShape=geometry('open'+edgeAngle,()=>new T.SphereGeometry(.852,46,24,0,Math.PI*2,edgeAngle,Math.PI-edgeAngle));
     part(shell,shellShape,k6||id==='D31'?dark:white,0,0,0).rotation.x=Math.PI/2;
     const edge=.852*Math.sin(edgeAngle),edgeZ=.852*Math.cos(edgeAngle);
     ring(shell,edge,.026,rim,0,0,edgeZ)
     disk(shell,edge*.985,.04,black,0,0,edgeZ-.043);
     ring(shell,edge*.78,.052,dark,0,0,edgeZ-.013)
     const seal=movable(group(head,0,0,edgeZ+.06,'retainer'),0,0,.32,.19)
     disk(seal,edge+.014,.136,k6?dark:white,0,0,0)
     disk(seal,.49,.14,dark,0,0,.08);
     ring(seal,.461,.024,rim,0,0,.16);
     for(let a=0;a<4;a++){const x=Math.cos(a*Math.PI*.5)*.525,y=Math.sin(a*Math.PI*.5)*.525;
       if(!k6)disk(seal,.032,.024,dark,x,y,.078)}

     for(let j=-2;j<=2;j++)box(head,.041,.132,.046,dark,j*.091,-.711,.435,.018)
     const radius=id==='K10Q' ? .615:k6 ? .48:.644;
     if(a8){box(bracket,.59,.28,1.32,white,0,.45,.65,.13);for(const x of [-.35,.35])box(head,.057,.38,.016,dark,x,-.48,.7)}
     if(id==='D8Q'){disk(head,.146,.19,black,0,.43,.78)}
     if(k6)disk(head,.55,.49,dark,0,0,.618)
     if(id==='D31')box(head,1.23,1.23,.47,dark,0,0,.56,.19);
     optics(head,0,0,k6 ? .873:.832,radius,id==='D21'||k6||id==='D31'?4:id==='D8Q'?0:(a8||id==='D20')?6:8)
   }
   const board=movable(group(head,0,0,indoor ? .48:.3,'sensor board'),0,0,indoor?1.05:.94,.1)
   box(board,.85,.84,.06,pcb,0,0,0);
   box(board,.42,.42,.068,black,0,0,.04);
   box(board,.28,.28,.045,blue,0,0,.09);
   for(let i=0;i<8;i++)for(const s of [-1,1])box(board,.04,.074,.012,gold,(i-3.5)*.087,s*.338,.035,.003)
   const chip=movable(group(head,0,0,.01,'processor'),0,-.16,-2.22,.11);
   box(chip,.72,.7,.055,pcb,0,0,0);box(chip,.42,.42,.08,dark,0,0,.06);
   for(let j=0;j<6;j++)box(chip,.03,.14,.018,gold,(j-2.5)*.09,.245,.05)
   if(id!=='D20'){
    const sd=movable(group(head,.04,-.4,-.13,'memory slot'),1.12,-.64,.1,.1)
    box(sd,.46,.09,.4,rim,0,0,0);box(sd,.38,.05,.12,black,0,.005,.18)
    const card=movable(group(sd,0,0,0,'microSD'),0,0,.81)
    box(card,.315,.04,.398,dark,0,0,.11);
    for(let j=0;j<6;j++)box(card,.029,.012,.13,gold,(j-2.5)*.044,.024,.085)
   }
   if(solar){
    const cell=movable(group(base,0,.36,0,'battery module'),.18,0,-1.56,.13)
    for(const x of [-.21,0,.21]){disk(cell,.098,.63,pcb,x,0,0,true);disk(cell,.077,.062,gold,x,.314,0,true)}
    const panel=movable(group(root,0,2.03,-.16,'solar array'),0,1.16,-.52)
    panel.rotation.x=-.97;box(panel,2.54,1.72,.1,white,0,0,0);
    box(panel,2.46,1.64,.04,black,0,0,.052);
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)box(panel,.458,.298,.014,blue,i*.48,j*.314,.079,.005)
    if(id==='D31'){panel.position.x=-1.25;panel.position.y=1.49;panel.position.z=-.99;panel.rotation.x=-.34;panel.scale.setScalar(.82);moves.find(m=>m[0]===panel)[1].copy(panel.position)}else disk(root,.095,.99,rim,0,1.46,-.48,true)
   }
   if(!solar&&!indoor){
     const wire=movable(group(root,0,0,-1,'power lead'),-.71,0,-.34)
     const path=new T.CatmullRomCurve3([[0,.23,0],[-.51,-.21,-.1],[-.7,-1.28,0],[-.89,-1.62,.1],[-1.1,-1.44,.25]].map(v=>new T.Vector3(...v)));
     part(wire,geometry('cable',()=>new T.TubeGeometry(path,32,.022,8,false)),white,0,0,0)
     disk(wire,.055,.19,white,-1.1,-1.4,.25,true)
   }
 }
 function solarShift(id){return id.startsWith('D') ? .22:0}
 function draw(state,id){
  if(id!==model)build(id)
  const {turn,scale,explode,tilt,lift,yaw}=state;
  root.rotation.set(tilt,turn,0);head.rotation.y=yaw;
  root.position.y=lift-(solarShift(id)*explode)-(id==='K5' ? .46:id.startsWith('D') ? .51:.22)
  for(const [object,start,move,d] of moves){
    const f=T.MathUtils.clamp((explode-d)/(1-d),0,1);object.position.copy(start).addScaledVector(move,f)
  }
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=Math.min(devicePixelRatio,1.75,1120/Math.max(w,h))
  if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  }
  const v=(innerWidth>760?1.23:1)*(1+explode*(id==="K5" ? .43:.12))*(id==='K5'?3.55:id.startsWith('D')?5.35:4.85)/scale*Math.max(1,h/w*.89)
  camera.top=v/2;camera.bottom=-v/2;camera.right=v*w/h/2;camera.left=-camera.right;
  camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 return {draw,dispose(){cache.forEach(g=>g.dispose());[white,rim,dark,black,pcb,gold,blue,led,glint].forEach(m=>m.dispose());renderer.dispose()}}
}



