import {software} from './software.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Y up, +Z optical axis. One unit is half the nominal body width.
// Normalised silhouettes, no measured internal dimensions.
export function createStudio(canvas){
 const renderer=canvas?software(canvas):null;
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-3,3,3,-3,.1,100);
 camera.position.set(0,0,15);
 function finish(name,color,metalness,roughness){
   const m=new T.MeshStandardMaterial({color,metalness,roughness});m.name=name;return m
 }
 const white=finish('ABS',0xf3f3f1,0,.54),rim=finish('alloy',0xabb1bd,1,.26)
 const dark=finish('graphite',0x22242a,0,.27),black=finish('rubber',0x101117,0,.52)
 const pcb=finish('board',0x123c39,0,.42),gold=finish('brass',0xb3995f,1,.26)
 const blue=finish('sensor',0x264996,0,.2),glassMat=finish('optical',0x10214a,0,.075)
 const led=finish('emitter',0xffdf80,0,.27),glint=finish('reflector',0xdedfe8,1,.14)
 const cellMat=finish('cell',0x101c33,0,.22),ink=finish('ink',0x080a10,0,.15),gasket=finish('silicone',0x959faa,0,.5)
 const cache=new Map(), geometry=(k,fn)=>{if(!cache.has(k))cache.set(k,fn());return cache.get(k)};
 let root,moves=[],head,model;
 function group(parent,x=0,y=0,z=0,name='assembly'){
   const a=new T.Group();a.name='GEO-'+name;parent.add(a);a.position.set(x,y,z);return a;
 }
 function part(parent,g,m,x,y,z){const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
 function box(p,w,h,d,m,x,y,z,r=.04){
  return part(p,geometry([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,w>.5?3:1,r)),m,x,y,z)
 }
 function ball(p,w,h,d,m,x,y,z){const b=part(p,geometry('ball',()=>new T.SphereGeometry(1,72,46)),m,x,y,z);b.scale.set(w,h,d);return b}
 function disk(p,r,h,m,x,y,z,vertical=false){
   const obj=part(p,geometry('d'+r+':'+h,()=>{
     if(r<.16)return new T.CylinderGeometry(r,r,h,20)
     const bevel=Math.min(r*.083,h*.29,.072),points=[new T.Vector2(0,-h/2)]
     for(let sign of [-1,1])for(let i=0;i<=5;i++){
       const angle=(i/5+(sign===-1?-1:0))*Math.PI/2
       points.push(new T.Vector2(r-bevel+bevel*Math.cos(angle),sign*(h/2-bevel)+bevel*Math.sin(angle)))
     }
     points.push(new T.Vector2(0,h/2))
     return new T.LatheGeometry(points,r>.42?72:40)
   }),m,x,y,z);
   if(!vertical)obj.rotation.x=Math.PI/2;return obj
 }
 function ring(p,r,w,m,x,y,z){return part(p,geometry('t'+r+':'+w,()=>new T.TorusGeometry(r,w,8,r>.25?64:24)),m,x,y,z)}
 function movable(obj,x,y,z,delay=0){moves.push([obj,obj.position.clone(),new T.Vector3(x,y,z),delay]);return obj}
 function optics(p,x,y,z,r,n,main=true){
  const base=group(p,x,y,z,'optics');base.scale.setScalar(r);
  const face=movable(group(base,0,0,0,'LED carrier'),0,0,main?1.65:.68,.07)
  const isK10=main&&model==='K10Q', lightPlate=isK10||main&&['D8Q','A8','A13','A22QQ'].includes(model);
  const carrier=part(face,geometry('ringCarrier',()=>new T.RingGeometry(.43,.99,72)),lightPlate?white:dark,0,0,.046)
  const cover=movable(group(base,0,0,.01,'lens seal'),0,0,main?2.19:.88,.12)
  ring(cover,.474,.033,rim,0,0,.027);ring(cover,.415,.031,black,0,0,.021);
  ring(face,.969,.033,lightPlate?white:dark,0,0,0);ring(face,.961,.016,lightPlate?white:dark,0,0,.056)
  if(main&&(model==='A8'||model==='A13'))for(let side of [-1,1])ball(face,.183,.61,.073,ink,.674*side,0,.061)
  if(isK10){
    // Rounded inserts follow the three lamp centres on each side.
    for(const side of [-1,1]){
      box(face,.347,.594,.062,ink,.71*side,0,.075,.03)
      for(const end of [-1,1])disk(face,.174,.062,ink,.71*side,end*.296,.075)
    }
    box(face,.308,.346,.062,ink,0,-.706,.075,.03)
    for(const side of [-1,1])disk(face,.173,.062,ink,.154*side,-.706,.075)
  }
  for(let i=0;i<n;i++){
   let a=(i/n+.5/n)*Math.PI*2,u=Math.cos(a)*.733,v=Math.sin(a)*.733;
   if(main&&model==='K6Q'){const angle=-Math.PI/2+(i-1.5)*.37;u=.748*Math.cos(angle);v=.748*Math.sin(angle)}
   if(main&&model==='K5'){u=i ? .71:-.71;v=0}
   if(main&&model==='A8'){u=(i<3?-.68:.68);v=(i%3-1)*.39}
   if(main&&model==='D20'){u=(i<3?-.67:.67);v=(i%3-1)*.39}
   if(isK10){const coords=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]];[u,v]=coords[i]}
   if(main&&model==='A13'){
     if(i<3){u=(i-1)*.329;v=.665}
     else {u=i<6?-.695:.695;v=.12-(i%3)*.272}
   }
   if(main&&model==='D31'){u=(i-1.5)*.342;v=.828}
   if(main&&model==='D21'){u=(i<2?-.62:.62);v=i%2?-.25:.25}
   lamp(face,u,v,.116,isK10?.133:.145,isK10&&i<6&&i%3!==1)
  }
  const barrel=movable(group(base,0,0,.12,'lens barrel'),0,0,main?2.92:1.1,.02)
  disk(barrel,.483,.18,black,0,0,0);ring(barrel,.432,.025,rim,0,0,.093);
  disk(barrel,.38,.12,dark,0,0,.09);ring(barrel,.33,.018,blue,0,0,.16)
  const glass=movable(group(base,0,0,.28,'front glass'),0,0,main?3.99:1.4);
  disk(glass,.316,.034,ink,0,0,0)
  ball(glass,.289,.289,.183,glassMat,0,0,.014)
  for(let j=0;j<3;j++)ring(barrel,.48,.009,j===0?rim:dark,0,0,-.045+j*.039)
  ring(glass,.305,.009,glint,0,0,.042)
 }
 function screw(p,x,y,z,r){
   disk(p,r,.018,black,x,y,z);disk(p,r*.76,.021,rim,x,y,z+.006)
   box(p,r*1.01,r*.2,.008,ink,x,y,z+.017,.001).rotation.z=.61
   box(p,r*.2,r*1.01,.008,ink,x,y,z+.017,.001).rotation.z=.61
 }
 function lamp(p,x,y,z,r,clear=false){
   const h=group(p,x,y,z,'reflector');h.scale.setScalar(r)
   disk(h,1,.32,ink,0,0,0);ring(h,.82,.095,glint,0,0,.152)
   disk(h,.72,.21,rim,0,0,.136);ring(h,.56,.076,glint,0,0,.24)
   disk(h,.42,.072,black,0,0,.236);box(h,.465,.465,.1,clear?white:led,0,0,.279,.035)
 }
 function antenna(sign,x,y,z,h){
   const g=movable(group(root,sign*x,y,z,'antenna'),sign*.64,.27,-.27,.13)
   // Moulded antenna foot and recessed pivot, kept together in the exploded pose.
   ball(g,.088,.09,.088,white,0,.004,0)
   if(x>.9){
    disk(g,.088,.19,white,-sign*.072,.004,0).rotation.z=Math.PI/2
    disk(g,.049,.012,gasket,sign*.028,.004,0).rotation.z=Math.PI/2
    disk(g,.037,.014,white,sign*.031,.004,0).rotation.z=Math.PI/2
   }
   disk(g,.069,h,white,0,h/2,0,true);ball(g,.069,.074,.069,white,0,h,0)
   disk(g,.088,.217,white,0,.11,0,true);disk(g,.076,.023,gasket,0,.231,0,true);disk(g,.08,.045,white,0,.254,0,true)
 }
 function build(id){
   if(root)scene.remove(root);root=group(scene);moves=[];model=id
   const solar=id.startsWith('D'),indoor=id==='K5',k6=id==='K6Q',a8=id==='A8'||id==='A13',triple=id==='A22QQ',single=['A13','A8','K3','D31','D21'].includes(id),dual=!single&&!indoor
   const base=movable(group(root,0,0,0,'housing'),0,.86,-.45,.14);
   head=movable(group(root,0,-.79,0,'tilting head'),0,-.24,0);
   if(indoor){
     disk(base,.97,1.15,white,0,.38,0,true);ball(base,.97,.91,.97,white,0,.9,0);
     disk(base,.97,.53,white,0,-.5,0,true);disk(base,.96,.06,dark,0,-.218,0,true);
     disk(base,.165,.045,rim,0,-.48,.965);disk(base,.135,.05,white,0,-.48,.975);ring(base,.072,.006,gasket,0,-.48,1.001);disk(base,.944,.05,black,0,-.759,0,true)
     head.position.y=.83;moves.find(m=>m[0]===head)[1].y=.83;ball(head,.745,.758,.264,ink,0,0,.82);ring(head,.706,.021,gasket,0,0,.887);
     optics(head,0,0,1.052,.58,2)
   }else{
     const bracket=movable(group(root,0,.31,-1.32,'wall plate'),0,.37,-1.12,.06);
     box(bracket,1.35,1.29,.18,white,0,0,0,.085);
     box(bracket,.64,.49,.87,white,0,0,.46,.11);
     for(const x of [-.51,.51])for(const y of [-.43,.43])screw(bracket,x,y,.099,.067);
     if(a8){part(base,geometry('a8-top',()=>new T.SphereGeometry(1,64,32,0,2*Math.PI,0,Math.PI*.5)),white,0,.21,0).scale.y=.91;disk(base,1,.39,white,0,.07,0,true)
       disk(base,1.004,.017,gasket,0,.241,0,true);disk(base,1.018,.041,white,0,-.115,0,true)}
     else{
       const h=id==='K3'?1.28:id==='D31' ? .97:id==='D21'?1.07:1.15
       const housing=disk(base,.985,h,white,0,.995-h/2,0,true);
       if(['K3','D8Q','D21','D31'].includes(id))housing.name='GEO-wordmark';
       if(h<1.15)disk(base,.932,1.18-h,gasket,0,.995-h-(1.18-h)/2,0,true);
       ring(base,.988,.006,gasket,0,.865,0).rotation.x=Math.PI/2;const lid=movable(group(base,0,1.045,0,'top cap'),0,.43,0,.04)
       disk(lid,.801,.134,white,0,0,0,true);disk(lid,.76,.04,gasket,0,-.078,0,true)
       for(let x of [-.51,.51])for(let z of [-.32,.32])disk(lid,.024,.014,rim,x,.066,z,true)
       disk(base,.962,.042,gasket,0,-.15,0,true);disk(base,.941,.041,white,0,-.184,0,true);
     }
     if(!k6){
       for(let sign of [-1,1])antenna(sign,a8 ? .59:1.01,.25,a8?-1.22:-.34,a8?2.16:solar?1.42:id==="A9Q"?1.97:id==="K3"?2.09:1.82)
     }
     if(dual){
       if(triple){
         disk(base,1.009,.766,dark,0,.45,0,true)
         for(let sign of [-1,1]){
           const g=movable(group(base,sign*.51,.45,.914,'angled optic'),sign*.36,0,.4,.12)
           g.rotation.y=sign*.47
           box(g,.966,.65,.22,ink,0,0,.014,.103)
           optics(g,.135*sign,0,.145,.249,0,false)
           for(let j of [-1,1])lamp(g,-sign*.243,j*.132,.137,.124)
         }
       }else if(k6){
         disk(base,1,.71,dark,0,.47,0,true);
         for(let x of [-.59,.59]){disk(base,.194,.08,rim,x,.46,.843);ring(base,.128,.034,led,x,.46,.892);box(base,.39,.09,.06,dark,x,.46,.918)}
         optics(base,0,.47,1,.35,0,false)
       }else if(id==='D8Q'){
         const pod=movable(group(base,0,1.29,.81,'aux camera pod'),0,.36,.43)
         disk(pod,.54,.62,white,0,0,0);ring(pod,.46,.035,rim,0,0,.32);disk(pod,.139,.05,black,0,.21,.32)
         optics(pod,0,-.14,.344,.201,0,false)
       }else{
         const face=movable(group(base,0,.48,1.14,'upper window'),0,0,.49,.24);
         const angled=id==='A9Q';
         face.rotation.x=angled ? .16:0;if(angled){face.position.z=1.21;moves[moves.length-1][1].z=1.21}
         box(base,1.43,.94,.6,white,0,.48,.81,.164);
         if(angled){const collar=box(base,1.405,.94,.225,white,0,.487,1.062,.11);collar.rotation.x=.16}
         if(id==='D20'){disk(face,.24,.15,dark,0,.43,-.03);disk(face,.17,.07,black,0,.43,.051)}
         for(let x of [-.585,.585])for(let y of [-.35,.35])screw(face,x,y,.017,.032)
         box(face,1.332,.862,.206,ink,0,0,-.095,.102);box(face,1.358,.882,.208,gasket,0,0,-.111,.104);
         for(const x of [-.455,.455])for(const y of [.31,.65]){
           lamp(face,x,y-.48,.042,.112)
         }
         optics(face,0,0,.02,.298,0,false);
       }
     }
     for(let sign of [-1,1]){
       const fork=movable(group(base,.846*sign,-.49,.015,'side pivot'),.46*sign,-.18,0,.08)
       box(fork,.18,.93,.83,white,0,0,0,.086)
       disk(fork,.41,.18,white,0,-.36,0).rotation.set(0,0,Math.PI/2)
       disk(fork,.116,.195,gasket,0,-.36,0).rotation.set(0,0,Math.PI/2)
       disk(fork,.094,.20,white,0,-.36,0).rotation.set(0,0,Math.PI/2)
     }
     const shell=movable(group(head,0,0,0,'gimbal shell'),0,.09,-.19,.23);
     const edgeAngle=k6 ? .62:.79;
     const shellShape=geometry('open'+edgeAngle,()=>new T.SphereGeometry(.852,88,44,0,Math.PI*2,edgeAngle,Math.PI-edgeAngle));
     part(shell,shellShape,k6||id==='D31'?dark:white,0,0,0).rotation.x=Math.PI/2;
     const edge=.852*Math.sin(edgeAngle),edgeZ=.852*Math.cos(edgeAngle);
     ring(shell,edge,.013,gasket,0,0,edgeZ)
     disk(shell,edge*.985,.04,black,0,0,edgeZ-.043);
     ring(shell,edge*.78,.052,dark,0,0,edgeZ-.013)
     const seal=movable(group(head,0,0,edgeZ+.06,'retainer'),0,0,.32,.19)
     disk(seal,edge+.014,.136,k6?dark:white,0,0,0)
     disk(seal,.49,.14,dark,0,0,.08);
     ring(seal,.461,.024,rim,0,0,.16);
     for(let a=0;a<4;a++){const x=Math.cos(a*Math.PI*.5)*.525,y=Math.sin(a*Math.PI*.5)*.525;
       if(!k6)disk(seal,.032,.024,dark,x,y,.078)}

     for(let j=-2;j<=2;j++)box(shell,.035,.128,.024,black,j*.092,-.687,.504-j*j*.009,.011).rotation.x=-.91
     if(triple){
       const lightBar=movable(group(head,0,-.34,.897,'flood light'),0,-.32,.96,.11)
       box(lightBar,.994,.314,.071,dark,0,0,0)
       for(let j=-3;j<=3;j++)for(let k of [-1,1]) {
         box(lightBar,.122,.124,.034,glint,j*.136,k*.072,.037,.012)
         box(lightBar,.063,.066,.017,led,j*.136,k*.072,.059,.007)
       }
       box(head,.81,.32,.126,ink,0,.128,.846,.061)
     }
     const radius=triple ? .32:id==='K10Q' ? .615:k6 ? .48:id==='D31' ? .557:id==='D21' ? .576:id==='K3' ? .667:.644;
     if(id==='A13'){box(bracket,.85,.72,1.5,white,0,.056,.67,.22)}
     if(a8){box(bracket,.59,.28,1.32,white,0,.45,.65,.13);for(const x of [-.35,.35])box(head,.057,.38,.016,dark,x,-.48,.7)}
     if(id==='D8Q'){disk(head,.122,.21,ink,0,.442,.79);ring(head,.117,.012,gasket,0,.442,.9)}
     if(k6){disk(head,.56,.49,dark,0,0,.618);ring(head,.521,.01,black,0,0,.765);ring(head,.487,.012,rim,0,0,.849)}
     if(id==='D31'){box(head,1.28,1.37,.56,dark,0,-.016,.555,.225);box(head,.67,.234,.052,black,0,-.48,.85,.025)}
     optics(head,0,triple ? .129:0,triple ? .92:k6 ? .873:.832,radius,triple?0:id==='A13'?9:id==='D21'||k6||id==='D31'?4:id==='D8Q'?0:(a8||id==='D20')?6:8)
   }
   const board=movable(group(head,0,0,indoor ? .48:.3,'sensor board'),0,0,indoor?1.05:.94,.1)
   box(board,.85,.84,.06,pcb,0,0,0);
   box(board,.42,.42,.068,black,0,0,.04);
   box(board,.28,.28,.045,blue,0,0,.09);
   for(let i=0;i<8;i++)for(const s of [-1,1])box(board,.04,.074,.012,gold,(i-3.5)*.087,s*.338,.035,.003)
   const chip=movable(group(head,0,0,.01,'processor'),0,-.18,-2.12,.11);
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
    const size=id==='D20'?[2.94,1.84]:id==='D21'?[2.45,1.53]:id==='D8Q'?[2.33,1.62]:[1.87,2.29]
    panel.rotation.x=id==='D20'?-.88:-.99
    const [pw,ph]=size
    box(panel,pw,ph,.105,rim,0,0,0,.047)
    box(panel,pw-.044,ph-.044,.057,ink,0,0,.036,.024)
    box(panel,pw-.11,ph-.11,.016,cellMat,0,0,.065,.007)
    box(panel,.51,.51,.19,white,0,0,-.124,.07)
    for(let side of [-1,1])box(panel,.061,.29,.25,gasket,.125*side,0,-.26)
    disk(panel,.091,.414,rim,0,0,-.32).rotation.set(0,0,Math.PI/2)
    if(id==='D31'){panel.position.x=-1.91;panel.position.y=1.14;panel.position.z=-.68;panel.rotation.x=-.53;panel.scale.setScalar(.87);moves.find(m=>m[0]===panel)[1].copy(panel.position)}else disk(root,.095,.99,rim,0,1.46,-.48,true)
   }
   if(!solar&&!indoor){
     const wire=movable(group(root,0,0,-1,'power lead'),-.71,0,-.34)
     const path=new T.CatmullRomCurve3([[0,.23,0],[-.21,-.06,-.35],[-.24,-.72,-.43],[-.38,-.89,-.43],[-.52,-.76,-.43],[-.52,-.62,-.43]].map(v=>new T.Vector3(...v)));
     part(wire,geometry('cable',()=>new T.TubeGeometry(path,32,.022,8,false)),white,0,0,0)
     disk(wire,.055,.19,white,-.52,-.54,-.43,true);disk(wire,.041,.016,black,-.52,-.44,-.43,true)
   }
 }
 function solarShift(id){return id.startsWith('D') ? .22:0}
 function draw(state,id,hq=false){
  if(id!==model)build(id)
  const {turn,scale,explode,tilt,lift,yaw}=state;
  root.rotation.set(tilt,turn,0);head.rotation.y=yaw;
  root.position.y=lift-(solarShift(id)*explode)-(id==='K5' ? .46:id.startsWith('D') ? .51:.22)
  for(const [object,start,move,d] of moves){
    const f=T.MathUtils.clamp((explode-d)/(1-d),0,1);object.position.copy(start).addScaledVector(move,f)
  }
  if(!renderer)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=hq?Math.min(3,1560/Math.max(w,h)):Math.min(1.5,720/Math.max(w,h))
  if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*Math.min(ratio,devicePixelRatio))||canvas.height!==Math.floor(h*Math.min(ratio,devicePixelRatio))){
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  }
  const v=(innerWidth>760?1.23:1)*(id==="A8"||id==="A13"||id==="K3"?1.095:id==="A9Q"?1.05:1)*(1+explode*(id==="K5" ? .43:.12))*(id==='K5'?3.55:id.startsWith('D')?5.35:4.85)/scale*Math.max(1,h/w*.89)
  camera.top=v/2;camera.bottom=-v/2;camera.right=v*w/h/2;camera.left=-camera.right;
  camera.updateProjectionMatrix();renderer.render(scene,camera,hq)
 }
 return {draw,modelRoot:()=>root,dispose(){cache.forEach(g=>g.dispose());[white,rim,dark,black,pcb,gold,blue,led,glint,ink,gasket,glassMat,cellMat].forEach(m=>m.dispose());renderer?.dispose()}}
}




