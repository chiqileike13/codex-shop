// Export the same lightweight assemblies used in the storefront.
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {AnimationClip,VectorKeyframeTrack,MathUtils} from 'three'
import fs from 'node:fs'
import {readParts,build} from './gallery.js'
globalThis.FileReader=class{readAsArrayBuffer(blob){blob.arrayBuffer().then(data=>{this.result=data;this.onloadend()})}}
globalThis.window={}
fs.mkdirSync('models',{recursive:true})
for(const [i,id] of ['K3Q','K2'].entries()){
 const asset=fs.readFileSync('../theme/assets/study-'+i+'.js','utf8')
 window['anbStudy'+i]=asset.split('"')[1]
 const {root,moves}=build(i,await readParts(i))
 root.name=id;root.scale.setScalar(i?.001:.01)
 const tracks=[]
 for(let [j,[node,[a,b,c,d]]] of moves.entries()){
   const values=[],times=[]
   node.name='unit_'+j
   for(let k=0;k<=80;k++){
     const p=Math.min(1,k/33,(80-k)/33),t=MathUtils.smoothstep(p,d,1)
     values.push(t*a,t*b,t*c);times.push(k*.08)
   }
   tracks.push(new VectorKeyframeTrack(node.name+'.position',times,values))
 }
 const out=Buffer.from(await new GLTFExporter().parseAsync(root,{binary:true,trs:true,animations:[new AnimationClip(id+'_assembly',6.4,tracks)]}))
 const metadata=JSON.parse(out.toString('utf8',20,20+out.readUInt32LE(12)))
 if(metadata.animations[0].channels.length!==moves.length||out.readUInt32LE(8)!==out.length)throw Error(id)
 fs.writeFileSync('models/'+id+'.glb',out);console.log(id,out.length,moves.length)
}
