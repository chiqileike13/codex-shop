// Sample triangle intersections between distinct groups. Ignore contacts already present at rest.
// This is a regression scan, not a tolerance or continuous collision solver.
import fs from 'node:fs'
import * as T from 'three'
import {MeshBVH} from 'three-mesh-bvh'
const ids=["K10Q","A9Q","K6Q","A8","K5","K3","D8Q","D20","D21","D31","A13","A22QQ"]
const version='11'
import {createStudio} from './model.js'
import {gsap} from 'gsap'
const studio=createStudio(null)
const groupOf=o=>{for(;o;o=o.parent)if(o.userData.moving||o.name==='GEO-optics')return o}
const result={},src=fs.readFileSync('./story.js','utf8')
const poseCode=src.slice(src.indexOf('const initial='),src.indexOf(".fromTo($("))
const animate=new Function("id","gsap","let state,tl;const card={dataset:{id}},render=()=>{};"+poseCode+";return (t)=>{tl.progress(t);return state}")

for(const id of ids){
 const map={},baseline=new Map(),index=new Map(),count=241
 let seq=0
 const motion=animate(id,gsap)
 function pose(x){const {explode,yaw}=x<0?{explode:0,yaw:0}:motion(x);studio.draw({explode,turn:0,tilt:0,yaw,lift:0,scale:1},id);let r=studio.modelRoot();r.updateMatrixWorld(true);return r}
 const root=pose(-1),list=[]
 root.traverse(o=>{if(o.isGroup){o.userData.moving=true;o.userData.num=seq++}
 if(o.isMesh){let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();let p=groupOf(o);list.push({o,p,box:new T.Box3(),inv:new T.Matrix4(),g,tag:p.name.slice(4)})}})
 const temp=new T.Matrix4(),keyM=new T.Matrix4(),check=(a,b)=>{
  a.g.boundsTree??=new MeshBVH(a.g,{verbose:false});b.g.boundsTree??=new MeshBVH(b.g,{verbose:false})
  return a.g.boundsTree.intersectsGeometry(b.g,temp.multiplyMatrices(a.inv,b.o.matrixWorld))
 }
 for(let i=0;i<=count;i++){
  pose(i===0?-1:(i-1)/(count-1))
  for(let a of list){a.inv.copy(a.o.matrixWorld).invert();a.box.copy(a.g.boundingBox).applyMatrix4(a.o.matrixWorld)}
  for(let j=0;j<list.length;j++)for(let k=j+1;k<list.length;k++){
    let a=list[j],b=list[k];if(a.p===b.p||!a.box.intersectsBox(b.box))continue
    const pair=j*10000+k
    if(baseline.has(pair))continue
    if(!check(a,b))continue
    if(i===0){baseline.set(pair,1);continue}
    const tag=a.tag+'/'+b.tag
    let row=map[tag]??=[i,i];row[1]=i
  }
  if(!i)for(let a of list)index.set(a,a.o.matrixWorld.clone())
 }
 pose(-1);for(let a of list)if(!index.get(a).equals(a.o.matrixWorld))throw Error('drift '+id)
 result[id]=map;console.log(id,Object.keys(map).length)
}
fs.writeFileSync('sweep'+version+'.json',JSON.stringify(result,null,1))
const types={};for(let [id,dict] of Object.entries(result))for(let [k,v]of Object.entries(dict))(types[k]??=[]).push(id)
for(let [k,v]of Object.entries(types))console.log(k,v.length>8?v.length:v.join(' '))



if(Object.keys(types).length)process.exitCode=1
