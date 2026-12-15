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
 const white=finish('ABS',0xfafaf8,0,.49),rim=finish('alloy',0xabb1bd,1,.26)
 const dark=finish('graphite',0x22242a,0,.27),black=finish('rubber',0x101117,0,.52)
 const pcb=finish('board',0x123c39,0,.42),gold=finish('brass',0xb3995f,1,.26)
 const blue=finish('sensor',0x264996,0,.2),glassMat=finish('optical',0x10214a,0,.075)
 const led=finish('emitter',0xffdf80,0,.27),glint=finish('reflector',0xdedfe8,1,.14)
 const cellMat=finish('cell',0x101c33,0,.22),ink=finish('ink',0x080a10,0,.15),gasket=finish('silicone',0x959faa,0,.5)
 const domeLens=finish('diffuser',0xfffbea,0,.21),clearLens=finish('opal',0xf3f5f7,0,.18)
 for(const m of [domeLens,clearLens]){m.transparent=true;m.opacity=.43;m.depthWrite=false}
 const cache=new Map(), geometry=(k,fn)=>{if(!cache.has(k))cache.set(k,fn());return cache.get(k)};
 let root,moves=[],head,model;
 function group(parent,x=0,y=0,z=0,name='assembly'){
   const a=new T.Group();a.name='GEO-'+name;parent.add(a);a.position.set(x,y,z);return a;
 }
 function part(parent,g,m,x,y,z){const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
 function box(p,w,h,d,m,x,y,z,r=.04){
  return part(p,geometry([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,w>.5?3:1,r)),m,x,y,z)
 }
 function panelFace(p,w,h,r,d,m,x,y,z){
   const g=geometry('profile'+[w,h,r,d],()=>{
    const path=new T.Shape(),a=w/2-r,b=h/2-r
    path.absarc(a,-b,r,-Math.PI/2,0);path.absarc(a,b,r,0,Math.PI/2)
    path.absarc(-a,b,r,Math.PI/2,Math.PI);path.absarc(-a,-b,r,Math.PI,Math.PI*1.5);path.closePath()
    return new T.ExtrudeGeometry(path,{depth:d,curveSegments:14,bevelSegments:3,bevelSize:.008,bevelThickness:.008})
   })
   return part(p,g,m,x,y,z-d)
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
 function movable(obj,x,y,z,delay=0){moves.push([obj,obj.position.clone(),new T.Vector3(x,y,z),delay,obj.name]);return obj}
 function lathe(p,name,points,mat,x=0,y=0,z=0){
   return part(p,geometry(name,()=>new T.LatheGeometry(points.map(a=>new T.Vector2(...a)),96)),mat,x,y,z)
 }
 // Doubly curved pivot covers, rounded at the bottom and rolled in at the edges.
 function cheek(p,sign,r,arc,h){
   const g=geometry('cheek'+[sign,r,arc,h],()=>{
     const pts=[],faces=[],cols=44,rows=30
     for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
       const u=2*i/cols-1,v=j/rows,curve=Math.sqrt(Math.max(0,1-u*u))
       const rr=r-.049*Math.pow(v,5)*curve-.018*Math.pow(u,10)
       pts.push(sign*rr*Math.cos(u*arc),.5-v*(h+.49*curve),rr*Math.sin(u*arc))
       const k=j*(cols+1)+i
       if(i*j){const a=k-cols-2,b=a+1,c=k-1;faces.push(...(sign>0?[a,b,c,c,b,k]:[a,c,b,c,k,b]))}
     }
     // Inner skin and a continuous return lip. The far pivot stays visible through the opening.
     const offset=pts.length/3
     for(let i=0;i<offset;i++)pts.push(pts[3*i]*.973,pts[3*i+1],pts[3*i+2]*.973)
     const end=faces.length
     for(let i=0;i<end;i+=3)faces.push(faces[i]+offset,faces[i+2]+offset,faces[i+1]+offset)
     const bridge=(a,b)=>faces.push(a,b,a+offset,b,b+offset,a+offset)
     for(let i=0;i<cols;i++){const bottom=rows*(cols+1)+i;bridge(i,i+1);bridge(bottom+1,bottom)}
     for(let i=0;i<rows;i++){const p=i*(cols+1);bridge(p+cols+1,p);bridge(p+cols,p+cols*2+1)}
     const mesh=new T.BufferGeometry();mesh.setAttribute('position',new T.Float32BufferAttribute(pts,3));mesh.setIndex(faces);mesh.computeVertexNormals();return mesh
   })
   part(p,g,white,0,0,0)
   const axle=disk(p,.119,.116,gasket,sign*(r-.079),-.389,0);axle.rotation.z=Math.PI/2
 }
 function strut(p,a,b,r,mat=white){
   const A=new T.Vector3(...a),B=new T.Vector3(...b),mid=A.clone().lerp(B,.5)
   const rod=disk(p,r,A.distanceTo(B),mat,...mid.toArray(),true)
   rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize())
 }
 function optics(p,x,y,z,r,n,main=true){
  const inset=main&&['D8Q','D31','D20','A22QQ'].includes(model)
  const glassScale=main?({K5:.79,K6Q:.86,A13:.78,A8:.79,D21:.72,K3:.82,A9Q:.79,K10Q:.88}[model]||1):1
  const travel=d=>main?d/r:d/.33

  const base=group(p,x,y,z,'optics');base.scale.setScalar(r);
  const face=movable(group(base,0,0,0,'LED carrier'),0,0,travel(main?1.05:.26),.18)
  const isK10=main&&model==='K10Q', lightPlate=isK10||main&&['A8','A13'].includes(model);
  const carrier=part(face,geometry('ringCarrier',()=>new T.RingGeometry(.43,.99,72)),lightPlate?white:dark,0,0,.046)
  const cover=movable(group(base,0,0,.01,'lens seal'),0,0,travel(main?1.47:.46),.115)
  ring(cover,.474,.033,dark,0,0,.027);ring(cover,.415,.031,black,0,0,.021);
  ring(face,.969,.033,lightPlate?white:dark,0,0,0);ring(face,.961,.016,lightPlate?white:dark,0,0,.056)
  if(main&&(model==='A8'||model==='A13'))for(let side of [-1,1])ball(face,.206,.665,.062,ink,.65*side,model==='A8'?0:-.13,.061).rotation.z=-side*(model==='A8'?0:.17)
  if(isK10){
    // Rounded inserts follow the three lamp centres on each side.
    for(const side of [-1,1]){
      const curve=new T.CatmullRomCurve3([-.31,0,.31].map(t=>new T.Vector3((.724-.76*t*t)*side,t,.045)))
      const tube=part(face,geometry('lightCurve'+side,()=>new T.TubeGeometry(curve,18,.166,24,false)),ink,0,0,0);tube.scale.z=.52
      for(const t of [-.31,.31])ball(face,.166,.166,.087,ink,.651*side,t,.023)
    }
    box(face,.308,.346,.062,ink,0,-.706,.075,.03)
    for(const side of [-1,1])disk(face,.173,.062,ink,.154*side,-.706,.075)
  }
  for(let i=0;i<n;i++){
   let a=(i/n+.5/n)*Math.PI*2,u=Math.cos(a)*.733,v=Math.sin(a)*.733;
   if(main&&model==='K6Q'){const angle=-Math.PI/2+(i-1.5)*.37;u=.748*Math.cos(angle);v=.748*Math.sin(angle)}
   if(main&&model==='K5'){u=i ? .71:-.71;v=0}
   if(main&&model==='A8'){u=(i<4?-1:1)*(i%4===0||i%4===3?.56:.68);v=(i%4-1.5)*.29}
   if(main&&model==='D20'){u=(i<3?-.67:.67);v=(i%3-1)*.39}
   if(isK10){const coords=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]];[u,v]=coords[i];if(i<6)u=Math.sign(u)*(v===0?.724:.651)}
   if(main&&model==='A13'){
     if(i<3){u=(i-1)*.329;v=.665}
     else {u=i<6?-.695:.695;v=.12-(i%3)*.272}
   }
   if(main&&model==='D31'){u=(i-1.5)*.342;v=.828}
   if(main&&model==='D21'){u=(i<2?-.62:.62);v=i%2?-.25:.25}
   const clear=isK10?i<6&&i%3!==1:main&&(model==='A13'||model==='K6Q'||(['K3','A9Q'].includes(model)&&[1,2,5,6].includes(i))||(model==='A8'&&(i%4===0||i%4===3)))
   const size=main?({K10Q:.134,K5:.18,D21:.187,K3:.157,A9Q:.154,A8:.135,A13:.133,K6Q:.122}[model]||.145):.145
   lamp(face,u,v,.116,size,clear)
  }
  const barrel=movable(group(base,0,0,.12,'lens barrel'),0,0,travel(main?1.91:.68),.06)
  disk(barrel,.483,.18,black,0,0,0);ring(barrel,.432,.025,rim,0,0,.093);
  disk(barrel,.38,.12,dark,0,0,.09);ring(barrel,.33,.018,blue,0,0,.16)
  const glass=movable(group(base,0,0,.28,'front glass'),0,0,travel(main?2.53:.91));
  disk(glass,.316,.034,ink,0,0,0)
  ball(glass,.289,.289,.183,glassMat,0,0,.014)
  for(let j=0;j<3;j++)ring(barrel,.48,.009,j===0?rim:dark,0,0,-.045+j*.039)
  ring(glass,.305,.009,glint,0,0,.042)
  for(const item of [glass,barrel,cover])item.scale.setScalar(glassScale)
  if(inset||glassScale<1)disk(face,.433,.036,black,0,0,.023)
  if(main&&model==='D20'){
    disk(face,.242,.09,black,0,-.445,.085);ball(face,.221,.221,.05,dark,0,-.445,.133)
  }
  if(main&&model==='D21')disk(face,.066,.055,gasket,0,.8,.065)
  if(main&&model==='K6Q'){
    const arc=part(face,geometry('lamp-arc',()=>new T.RingGeometry(.546,.91,42,1,-2.33,1.52)),gasket,0,0,.062)
  }
  if(main&&model==='A8'){
    for(let i=0;i<3;i++)box(face,.21-i*.044,.026,.04,ink,0,.81-.059*i,.074)
    disk(face,.079,.044,ink,0,-.76,.075)
  }
  if(main&&model==='A13')for(let i of [-1,1])disk(face,.044,.046,ink,i*.18,-.68,.072)
  if(main&&model==='D20'){cover.position.z=.081;moves.find(x=>x[0]===cover)[1].z=.081;barrel.position.z=.163;moves.find(x=>x[0]===barrel)[1].z=.163}
  if(main&&model==='D20')for(let item of [glass,cover,barrel]){item.position.y=.345;moves.find(m=>m[0]===item)[1].y=.345;item.scale.setScalar(.56)}

 }
 function screw(p,x,y,z,r){
   const anchor=movable(group(p,x,y,z,'fastener'),0,0,r*5.8)
   p=anchor;x=y=z=0
   disk(p,r*.39,r*2.8,rim,0,0,-r*1.4)

   disk(p,r,.018,black,x,y,z);disk(p,r*.76,.021,rim,x,y,z+.006)
   box(p,r*1.01,r*.2,.008,ink,x,y,z+.017,.001).rotation.z=.61
   box(p,r*.2,r*1.01,.008,ink,x,y,z+.017,.001).rotation.z=.61
 }
 function lamp(p,x,y,z,r,clear=false){
   const h=group(p,x,y,z,'reflector');h.scale.setScalar(r)
   disk(h,1,.32,ink,0,0,0);ring(h,.82,.095,glint,0,0,.152)
   disk(h,.72,.21,rim,0,0,.136);ring(h,.56,.076,glint,0,0,.24)
   disk(h,.52,.072,clear?gasket:led,0,0,.236)
   disk(h,.3,.07,clear?dark:white,0,0,.289)
   box(h,.24,.24,.06,clear?gasket:led,0,0,.329,.023);ball(h,.831,.831,.256,clear?clearLens:domeLens,0,0,.189)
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
   if(x<.9){box(g,.403,.169,.196,white,-sign*.146,.036,0,.074);disk(g,.083,.331,white,0,.23,0,true)};disk(g,.069,h,white,0,h/2,0,true);ball(g,.069,.074,.069,white,0,h,0)
   disk(g,.088,.217,white,0,.11,0,true);disk(g,.076,.023,gasket,0,.231,0,true);disk(g,.08,.045,white,0,.254,0,true)
 }
 function build(id){
   if(root)scene.remove(root);root=group(scene);moves=[];model=id
   const solar=id.startsWith('D'),indoor=id==='K5',k6=id==='K6Q',a8=id==='A8'||id==='A13',triple=id==='A22QQ',single=['A13','A8','K3','D31','D21'].includes(id),dual=!single&&!indoor
   const base=movable(group(root,0,0,0,'housing'),0,indoor?0:.78,indoor?-1.054:0,.23);
   head=movable(group(root,0,k6?-1.095:id==='D31'?-1.075:triple?-1.015:-1.045,0,'tilting head'),0,-.24,0);
   if(indoor){
     // Rear housing with a rounded aperture for the indoor cartridge.
     const rear=geometry('indoor-window',()=>{
       const coords=[],indices=[],n=96
       for(let i=0;i<=128;i++){
        const y=-.146+1.959*i/128
        const r=.966*Math.sqrt(1-Math.pow(Math.max(0,y-.906)/.908,2))
        const dy=Math.max(0,y-.941)
        const gap=Math.asin(Math.min(.98,Math.sqrt(Math.max(0,.612**2-dy*dy))/r))
        for(let j=0;j<=n;j++){
         const phi=gap+(Math.PI*2-2*gap)*j/n
         coords.push(r*Math.sin(phi),y,r*Math.cos(phi))
         const k=i*(n+1)+j
         if(i*j)indices.push(k-n-2,k-n-1,k-1,k-1,k-n-1,k)
        }
       }
       const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setIndex(indices);g.computeVertexNormals();return g
     })
     part(base,rear,white,0,0,0)
     disk(base,.054,.006,white,0,1.812,0,true)
     const foot=movable(group(root,0,-.60,0,'call button pedestal'),0,-.78,0,.12)
     lathe(foot,'flared foot',[[0,-.414],[.925,-.414],[.966,-.404],[.989,-.378],[.992,-.335],[.957,.36],[.95,.398],[.932,.411],[0,.411]],white).name='GEO-call-label'
     disk(foot,.962,.068,dark,0,.425,0,true);disk(foot,.948,.045,gasket,0,-.415,0,true)
     panelFace(foot,.169,.286,.084,.036,gasket,0,-.164,.99)
     panelFace(foot,.15,.263,.074,.034,white,0,-.164,.998)
     const phone=new T.QuadraticBezierCurve3(new T.Vector3(-.04,-.117,1.01),new T.Vector3(-.03,-.186,1.01),new T.Vector3(.038,-.208,1.01))
     part(foot,geometry('handset',()=>new T.TubeGeometry(phone,14,.011,8,false)),gasket,0,0,0)
     for(let t of [0,1])ball(foot,.019,.017,.009,gasket,...phone.getPoint(t).toArray())
     head.position.y=.802;const tiltSeat=moves.find(m=>m[0]===head);tiltSeat[1].y=.802;tiltSeat[2].set(0,0,.14);const mask=movable(group(head,0,0,0,'indoor face'),0,0,.821,.256)
     const lower=geometry('window-sill',()=>{
        const g=new T.CylinderGeometry(.969,.967,.61,72,1,true,-.696,1.392)
        return g
     })
     part(mask,lower,white,0,-.642,0)
     panelFace(mask,1.274,1.559,.618,.37,white,0,-.032,1.008)
     panelFace(mask,1.173,1.456,.579,.082,dark,0,-.032,1.028)
     disk(mask,.558,.053,ink,0,.113,1.046)
     optics(head,0,.113,1.095,.538,2)
   }else{
     const reach=a8?(id==='A13'?2.28:2.52):id==='A9Q'?1.84:id==='K10Q'?1.72:1.57
     const bracket=movable(group(root,0,.361,-reach,'wall plate'),0,0,-1.22,.01)
     panelFace(bracket,1.306,1.274,.181,.178,white,0,0,.089)
     for(const x of [-.5,.5])for(const y of [-.414,.414]){
        panelFace(bracket,.119,.223,.057,.016,gasket,x,y,.099)
        screw(bracket,x,y-.036,.105,.047)
     }
     if(a8||id==='A9Q'){
       const long=reach-.814
       const path=new T.Shape()
       path.moveTo(0,-.411);path.lineTo(0,.548);path.lineTo(long,.548);path.lineTo(long,.24)
       path.bezierCurveTo(long*.52,.229,.36,.104,.137,-.366);path.closePath()
       const arm=part(bracket,geometry('mouldedArm'+long,()=>new T.ExtrudeGeometry(path,{depth:.51,bevelSegments:6,bevelSize:.051,bevelThickness:.051})),white,.255,0,.091)
       arm.rotation.y=-Math.PI/2
       box(bracket,.682,.866,.227,white,0,.066,.158,.109)
       box(bracket,.677,.413,.427,white,0,.351,long,.144)
     }else{
       const level=k6?.379:.075
       box(bracket,.626,k6?.341:.453,reach-.73,white,0,level,(reach-.73)/2+.079,.132)
       box(bracket,.789,.686,.249,white,0,level,.13,.117)
       box(bracket,.732,.512,.283,white,0,level,reach-.914,.12)
     }
     if(a8||id==='A9Q'){const dome=movable(group(base,0,0,0,'moulded dome'),0,.59,-.11,.18);part(dome,geometry('a8-top',()=>new T.SphereGeometry(1,64,32,0,2*Math.PI,0,Math.PI*.5)),white,0,.21,0).scale.y=id==='A9Q'?.855:1.03;disk(base,1,.39,white,0,.07,0,true)
       disk(dome,1.002,.009,gasket,0,.263,0,true);disk(base,1.013,.034,white,0,-.115,0,true);if(a8){const pts=Array.from({length:49},(_,i)=>new T.Vector3(0,.21+1.03*Math.sin(i*Math.PI/48),Math.cos(i*Math.PI/48)));part(dome,geometry('mould-seam',()=>new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,.006,8,false)),gasket,0,0,0)}}
     else{
       const h=id==='K3'?1.093:id==='D31' ? .872:id==='D21'?.86:id==='K10Q'?1.103:id==='D20'?1.229:1.15
       const housing=lathe(base,'case'+h,[[.619,-h/2+.03],[.628,-h/2],[.95,-h/2],[.981,-h/2+.025],[.985,-h/2+.07],[.985,h/2-.055],[.979,h/2-.02],[.939,h/2],[.62,h/2],[.619,-h/2+.03]],white,0,h/2-.155,0);
       if(['K3','D8Q','D21','D31'].includes(id))housing.name='GEO-wordmark';
       
       if(!solar&&id!=='K3')ring(base,.985,.005,gasket,0,.86,0).rotation.x=Math.PI/2;const lid=movable(group(base,0,h-.077,0,'top cap'),0,solar?1.04:.52,0,.015)
       disk(lid,.665,.154,white,0,0,0,true);disk(lid,.585,.04,gasket,0,-.078,0,true)
       for(let x of [-.51,.51])for(let z of [-.32,.32])disk(lid,.024,.014,rim,x,.066,z,true)
       disk(base,.962,.042,gasket,0,-.15,0,true);disk(base,.941,.041,white,0,-.184,0,true);
     }
     if(!k6){
       for(let sign of [-1,1])antenna(sign,a8?.587:1.031,.294,a8?(-reach+.294):id==='D8Q'?-.438:-.252,a8?2.16:id==='D31'?1.94:id==='D8Q'?(sign===1?1.28:1.81):solar?1.42:id==='A9Q'?2.06:id==='K3'?2.09:1.83)
     }
     if(dual){
       if(triple){
         disk(base,1.039,.79,dark,0,.45,0,true);disk(base,1.096,.144,white,0,.901,0,true)
         for(let sign of [-1,1]){
           const g=movable(group(base,sign*.55,.45,.914,'angled optic'),sign*.36,0,.4,.12)
           g.rotation.y=sign*.49
           box(g,.966,.65,.22,ink,0,0,.014,.103)
           optics(g,.154*sign,0,.145,.242,0,false)
           for(let j of [-1,1])lamp(g,-sign*.243,j*.132,.137,.124)
         }
       }else if(k6){
         disk(base,1.012,.839,dark,0,.441,0,true);disk(base,1.04,.135,white,0,.922,0,true);
         for(let x of [-.59,.59]){disk(base,.194,.08,rim,x,.46,.843);ring(base,.151,.056,white,x,.46,.892);ball(base,.202,.202,.052,domeLens,x,.46,.896);box(base,.39,.09,.06,dark,x,.46,.918)}
         optics(base,0,.47,1,.35,0,false)
       }else if(id==='D8Q'){
         const pod=movable(group(base,.115,1.56,.882,'aux camera pod'),0,.36,.43)
         box(pod,.288,.215,.422,white,0,-.512,-.111,.084);disk(pod,.605,.62,white,0,0,0);ring(pod,.511,.051,white,0,0,.32);ball(pod,.158,.158,.1,ink,0,-.201,.323)
         optics(pod,0,.148,.344,.154,0,false)
       }else{
         const face=movable(group(base,0,.48,1.14,'upper window'),0,0,.49,.24);
         const angled=id==='A9Q';
         face.rotation.x=angled ? .21:0;
         if(id==='K10Q')face.scale.set(.953,1.043,1)
         if(angled)face.scale.set(.94,.914,1)
if(angled){face.position.z=1.21;moves[moves.length-1][1].z=1.21}
         box(base,1.43,.94,.6,white,0,.48,.81,.164);
         if(angled){const collar=box(base,1.405,.94,.225,white,0,.487,1.062,.11);collar.rotation.x=.21}
         if(id==='D20'){disk(face,.323,.15,dark,0,.39,-.03);disk(face,.189,.07,black,0,.423,.051);face.scale.x=.935}
         for(let x of [-.585,.585])for(let y of [-.35,.35])screw(face,x,y,.017,.032)
         box(face,1.332,.862,.206,ink,0,0,-.095,.102);box(face,1.358,.882,.208,gasket,0,0,-.111,.104);
         for(const x of [-.436,.436])for(const y of [.305,.648]){
           lamp(face,x,y-.48,.042,.126)
         }
         optics(face,0,0,.02,id==='D20'?.195:.224,0,false);
       }
     }
     for(let sign of [-1,1]){
       const fork=movable(group(base,0,-.65,0,'side pivot'),.59*sign,-.06,0,.04)
       cheek(fork,sign,k6?.971:triple?.954:.956,k6?.63:id==='D31'?.562:a8?.54:.561,k6?1.055:a8?.94:.969)
     }
     const seat=lathe(base,'swivel lip',[[.835,-.066],[.914,-.064],[.941,-.039],[.947,.061],[.829,.061],[.835,-.066]],white,0,-.184,0)
     const shell=movable(group(head,0,0,0,'gimbal shell'),0,0,-1.35,.075);
     const edgeAngle=k6?.822:.848
     const shellShape=geometry('open'+edgeAngle,()=>new T.SphereGeometry(.847,96,56,0,Math.PI*2,edgeAngle,Math.PI-edgeAngle));
     part(shell,shellShape,k6||id==='D31'?dark:white,0,0,0).rotation.x=Math.PI/2;
     const edge=.847*Math.sin(edgeAngle),edgeZ=.847*Math.cos(edgeAngle);
     ring(shell,edge,.014,k6?dark:white,0,0,edgeZ)
     const seal=movable(group(head,0,0,edgeZ+.06,'retainer'),0,0,.652,.203)
     const trim=k6||id==='D31'?dark:white
     disk(seal,edge-.013,.116,trim,0,0,-.009)
     disk(seal,edge-.055,k6||id==='D31'?.084:.138,trim,0,0,k6||id==='D31'?.026:.068)
     if(!k6&&id!=='D31')ring(seal,edge-.073,.012,trim,0,0,.135)
     const fascia=movable(group(head,0,0,0,'face insert'),0,0,.785,.193)
     for(let j=-2;j<=2;j++)box(shell,.035,.128,.024,black,j*.092,-.687,.504-j*j*.009,.011).rotation.x=-.91
     if(triple){
       const lightBar=movable(group(head,0,-.34,.897,'flood light'),0,-.41,1.092,.116)
       box(lightBar,1.022,.414,.071,dark,0,0,0)
       for(let j=-3;j<=3;j++)for(let k of [-1,0,1]) {
         box(lightBar,.122,.124,.034,glint,j*.136,k*.126,.037,.012)
         box(lightBar,.063,.066,.017,led,j*.136,k*.126,.059,.007)
       }
       box(fascia,.891,.383,.184,ink,0,.128,.824,.091)
     }
     const radius={A22QQ:.194,K10Q:.586,K6Q:.587,D31:.293,D21:.701,K3:.634,A9Q:.691,A8:.661,A13:.651,D20:.694,D8Q:.164}[id]||.613
     if(a8)for(const x of [-.35,.35])box(fascia,.049,.293,.015,dark,x,-.424,.793)
     if(id==='D8Q'){
       ball(fascia,.151,.151,.133,ink,0,.254,.873)
       box(fascia,.775,.296,.142,dark,0,-.159,.882,.071)
       ring(fascia,.544,.035,white,0,0,.855)
     }
     if(k6){disk(fascia,.56,.164,dark,0,0,.781);ring(fascia,.521,.01,black,0,0,.808);ring(fascia,.487,.012,rim,0,0,.85)}
     if(id==='D31'){
       box(fascia,1.227,1.393,.218,dark,0,-.016,.776,.25);box(fascia,.793,.327,.052,black,0,-.43,.903,.025)
       const rail=movable(group(head,0,.423,.89,'four lamp rail'),0,.47,1.018,.12)
       for(let j=0;j<4;j++){box(rail,.149,.18,.064,gasket,(j-1.5)*.178,0,.016,.03);box(rail,.091,.119,.042,led,(j-1.5)*.178,0,.061,.019)}
       disk(fascia,.028,.052,blue,.451,-.455,.91)
     }
     optics(head,0,triple?.129:id==='D8Q'?-.157:0,triple?.927:k6?.873:id==='D31'?.906:id==='D8Q'?.965:.832,radius,
       {A22QQ:0,A13:9,D21:4,K6Q:4,D31:0,D8Q:0,D20:6}[id]??8)
   }
   const board=movable(group(head,0,triple?.129:id==='D8Q'?-.157:id==='D20'?.239:indoor?.113:0,indoor ? .419:.301,'sensor board'),0,0,.495,.39);board.scale.setScalar(id==='D20'?.612:.734)
   box(board,.85,.84,.06,pcb,0,0,0);
   box(board,.42,.42,.068,black,0,0,.04);
   box(board,.28,.28,.045,blue,0,0,.09);
   for(let i=0;i<8;i++)for(const s of [-1,1])box(board,.04,.074,.012,gold,(i-3.5)*.087,s*.338,.035,.003)
   const chip=movable(group(head,0,0,.017,'processor'),0,0,.318,.36);chip.scale.setScalar(.858);
   box(chip,.72,.7,.055,pcb,0,0,0);box(chip,.42,.42,.08,dark,0,0,.06);
   for(let j=0;j<6;j++)box(chip,.03,.14,.018,gold,(j-2.5)*.09,.245,.05)
   if(id!=='D20'){
    const sd=movable(group(head,0,-.336,-.116,'memory slot'),0,-.841,0,.58)
    for(let sign of [-1,1]){
      box(sd,.453,.016,.422,rim,0,.051*sign,0,.003)
      box(sd,.033,.089,.42,rim,.206*sign,0,0,.003)
    }
    const card=movable(group(sd,0,0,0,'microSD'),0,0,.735,.812)
    box(card,.315,.04,.398,dark,0,0,.11);
    for(let j=0;j<6;j++)box(card,.029,.012,.13,gold,(j-2.5)*.044,.024,.085)
   }
   if(solar){
    const cell=movable(group(base,0,.344,0,'battery module'),0,.832,0,.423)
    for(const x of [-.21,0,.21]){disk(cell,.098,.63,pcb,x,0,0,true);disk(cell,.077,.062,gold,x,.314,0,true)}
    const panel=movable(group(root,0,2.451,-.32,'solar array'),0,1.74,-.78)
    const size=id==='D20'?[3.37,1.93]:id==='D21'?[2.92,1.63]:id==='D8Q'?[2.49,2.16]:[1.816,2.867]
    panel.rotation.x=id==='D20'?-.79:id==='D8Q'?-.35:-.85
    const [pw,ph]=size
    box(panel,pw,ph,.105,rim,0,0,0,.047)
    box(panel,pw-.044,ph-.044,.057,ink,0,0,.036,.024)
    box(panel,pw-.11,ph-.11,.016,cellMat,0,0,.065,.007)
    box(panel,.51,.51,.19,white,0,0,-.124,.07)
    for(let side of [-1,1])box(panel,.061,.29,.25,gasket,.125*side,0,-.26)
    disk(panel,.091,.414,rim,0,0,-.32).rotation.set(0,0,Math.PI/2)
    const joint=movable(group(root,0,0,0,'panel hinge'),0,1.54,-1.44,.051)
    if(id==='D31'||id==='D8Q'){
      const left=id==='D31'
      panel.position.set(left?-2.156:1.884,left?1.324:1.176,left?-.74:-1.724)
      panel.rotation.x=left?-.293:-.411;panel.rotation.y=left?.131:.192
      const m=moves.find(m=>m[0]===panel);m[1].copy(panel.position);m[2].set(0,0,0)
      const side=left?-1:1
      joint.position.set(0,0,0)
      moves.find(m=>m[0]===joint)[2].set(0,0,0)
      const tip=new T.Vector3(0,0,-.32).applyEuler(panel.rotation).add(panel.position).toArray()
      const elbow=[side*1.28,.51,-1.759]
      const mount=moves.find(m=>m[4]==='GEO-wall plate')[0];mount.add(panel,joint);for(const item of [joint,panel])moves.find(m=>m[0]===item)[1].sub(mount.position);strut(joint,[side*.397,.51,-1.575],elbow,.074);strut(joint,elbow,tip,.077);ball(joint,.105,.105,.105,white,...elbow)
    }else{
      const tip=new T.Vector3(0,0,-.32).applyEuler(panel.rotation).add(panel.position).toArray()
      strut(joint,[0,.696,-1.565],[0,1.905,-1.565],.096)
      strut(joint,[0,1.905,-1.565],tip,.092);ball(joint,.124,.124,.124,white,0,1.905,-1.565)
    }
   }
   if(!solar&&!indoor){
     const wire=group(base,0,0,0,'power lead')
     const path=new T.CatmullRomCurve3([[0,.257,-.93],[.019,.206,-1.014],[.07,.047,-1.066],[.169,.019,-1.076]].map(v=>new T.Vector3(...v)))
     part(wire,geometry('cable',()=>new T.TubeGeometry(path,32,.024,10,false)),white,0,0,0)
     disk(wire,.046,.152,white,.216,.018,-1.076,true).rotation.z=Math.PI/2
   }
 }
 function solarShift(id){return id.startsWith('D') ? .22:0}
 function draw(state,id,hq=false){
  if(id!==model)build(id)
  const {turn,scale,explode,tilt,lift,yaw}=state;
  root.rotation.set(tilt,turn,0);head.rotation.y=id==='K5'?0:T.MathUtils.clamp(yaw,-.17,.17);
  // Centre the projected bounds of the side-mounted photovoltaic arrays.
  root.position.x=(id==='D8Q'?-.845:id==='D31'?.822:0)*Math.cos(turn)*(1-explode)
  root.position.y=lift-(solarShift(id)*explode)-(id==='K5' ? .46:id==='D31'||id==='D8Q'?.26:id.startsWith('D')?.56:.105)
  for(const [object,start,move,d,label] of moves){
    // Aperture stack lifts first. All poses evaluated from rest, so scrub can reverse at any frame.
    const end=label.includes('fastener')?.33:label.includes('gimbal shell')?.535:label.includes('wall plate')?.45:label.includes('side pivot')?.42:label.includes('memory slot')?.86:label.includes('front glass')?.69:label.includes('barrel')?.8:label.includes('lens seal')?.89:1
    const delay=d
    const t=T.MathUtils.clamp((explode-delay)/(end-delay),0,1)
    const f=t*t*(3-2*t)
    object.position.copy(start).addScaledVector(move,f);if(id==='K5'&&label.includes('memory slot'))object.position.z+=T.MathUtils.smoothstep(explode,.311,.583)*.644;if(label.includes('fastener'))object.rotation.z=f*Math.PI*3
  }
  if(!renderer)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=hq?Math.min(3,1560/Math.max(w,h)):Math.min(1.5,720/Math.max(w,h))
  if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*Math.min(ratio,devicePixelRatio))||canvas.height!==Math.floor(h*Math.min(ratio,devicePixelRatio))){
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  }
  const v=(innerWidth>760?1.23:1)*(id==="A8"||id==="A13"||id==="K3"?1.095:id==="A9Q"?1.05:1)*(1+explode*(id==="K5" ? .87:id==='D31'||id==='D8Q'?.245:.15))*(id==='K5'?3.55:id.startsWith('D')?6.06:5.16)/scale*Math.max(1,h/w*.89)
  camera.top=v/2;camera.bottom=-v/2;camera.right=v*w/h/2;camera.left=-camera.right;
  camera.updateProjectionMatrix();renderer.render(scene,camera,hq)
 }
 return {draw,modelRoot:()=>root,dispose(){cache.forEach(g=>g.dispose());[white,rim,dark,black,pcb,gold,blue,led,glint,ink,gasket,glassMat,cellMat,domeLens,clearLens].forEach(m=>m.dispose());renderer?.dispose()}}
}




