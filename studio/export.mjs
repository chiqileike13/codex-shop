import {createStudio} from './model.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {AnimationClip, VectorKeyframeTrack, QuaternionKeyframeTrack} from 'three'
import fs from 'node:fs'
globalThis.FileReader=class{readAsArrayBuffer(blob){blob.arrayBuffer().then(data=>{this.result=data;this.onloadend()})}}
async function exportAll(){
 fs.mkdirSync('models',{recursive:true})
 const studio=createStudio(null)
 for(const id of ['A13','A22QQ','K10Q','A9Q','K6Q','K3','A8','K5','D20','D21','D31','D8Q']){
  let nodes=[],times=[]
  for(let j=0;j<=64;j++){
    let t=j/64,p=Math.max(0,Math.min(1,Math.min(t/.39,(1-t)/.39)))
    studio.draw({explode:p*p*(3-2*p),turn:-.48-.71*Math.sin(Math.PI*t)**2,tilt:.15+.13*p,scale:1,yaw:.1*(1-p),lift:0},id)
    times.push(t*6)
    if(!j)studio.modelRoot().traverse(o=>{if(o.isGroup){o.name=o.name.replaceAll(' ','_')+'_'+nodes.length;nodes.push({o,xyz:[],rot:[]})}})
    nodes.forEach(a=>{a.xyz.push(...a.o.position.toArray());a.rot.push(...a.o.quaternion.toArray())})
  }
  const tracks=[]
  for(const {o,xyz,rot} of nodes){
   if(xyz.some((v,i)=>v!==xyz[i%3]))tracks.push(new VectorKeyframeTrack(o.name+'.position',times,xyz))
   if(rot.some((v,i)=>v!==rot[i%4]))tracks.push(new QuaternionKeyframeTrack(o.name+'.quaternion',times,rot))
  }
  const buffer=await new GLTFExporter().parseAsync(studio.modelRoot(),{binary:true,animations:[new AnimationClip(id+'_Assembly',6,tracks)],trs:true})
  const bytes=Buffer.from(buffer),json=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  if(bytes.toString('ascii',0,4)!=='glTF'||json.animations[0].channels.length<6||bytes.readUInt32LE(8)!==bytes.length)throw Error(id)
  fs.writeFileSync('models/'+id+'.glb',bytes);console.log(id,json.meshes.length,json.animations[0].channels.length)
 }
}
exportAll()
