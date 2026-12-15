// Sample triangle intersections between distinct groups. Ignore contacts already present at rest.
// This is a regression scan, not a tolerance or continuous collision solver.
import fs from 'node:fs'
import * as T from 'three'
import {MeshBVH} from 'three-mesh-bvh'
const ids=["K10Q","A9Q","K6Q","A8","K5","K3","D8Q","D20","D21","D31","A13","A22QQ"]
const version='11'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const groupOf=o=>{for(;o;o=o.parent)if(o.userData.moving||o.name==='GEO-optics')return o}
const result={}
for(const id of ids){
 const map={},baseline=new Map(),index=new Map(),count=128
 let seq=0
 const data=fs.readFileSync('models/'+id+'.glb')
 const glb=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 const mixer=new T.AnimationMixer(glb.scene),action=mixer.clipAction(glb.animations[0])
 action.clampWhenFinished=true;action.setLoop(T.LoopOnce,1);action.play()
 function pose(t){mixer.setTime(t*6);glb.scene.updateMatrixWorld(true);return glb.scene}
 const root=pose(0),list=[]
 root.traverse(o=>{if(!o.isMesh){o.userData.moving=true;o.userData.num=seq++}
 if(o.isMesh){let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();let p=groupOf(o);list.push({o,p,box:new T.Box3(),inv:new T.Matrix4(),g,tag:p.name.slice(4)})}})
 const temp=new T.Matrix4(),keyM=new T.Matrix4(),check=(a,b)=>{
  a.g.boundsTree??=new MeshBVH(a.g,{verbose:false});b.g.boundsTree??=new MeshBVH(b.g,{verbose:false})
  return a.g.boundsTree.intersectsGeometry(b.g,temp.multiplyMatrices(a.inv,b.o.matrixWorld))
 }
 for(let i=0;i<=count;i++){
  pose(i/count)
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
 for(let a of list)if(index.get(a).elements.some((v,i)=>Math.abs(v-a.o.matrixWorld.elements[i])>1e-5))throw Error("drift "+id)
 result[id]=map;console.log(id,Object.keys(map).length)
}
fs.writeFileSync('exportaudit'+version+'.json',JSON.stringify(result,null,1))
const types={};for(let [id,dict] of Object.entries(result))for(let [k,v]of Object.entries(dict))(types[k]??=[]).push(id)
for(let [k,v]of Object.entries(types))console.log(k,v.length>8?v.length:v.join(' '))




if(Object.keys(types).length)process.exitCode=1
