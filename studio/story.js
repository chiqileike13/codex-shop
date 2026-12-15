import './gallery.js';
import './optics.js';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {createStudio} from './model.js';
gsap.registerPlugin(ScrollTrigger);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lenis;
function smooth(){
 lenis?.destroy();lenis=null;
 if(!reduced.matches&&!ShopifyDesign()&&matchMedia('(pointer:fine)').matches){
  lenis=new Lenis({lerp:.135,smoothWheel:true,anchors:true,autoRaf:true});
  lenis.on('scroll',ScrollTrigger.update)
 }
}
Object.defineProperty(window,"anbLenis",{get:()=>lenis,configurable:true});
function ShopifyDesign(){return !!window.Shopify?.designMode}
smooth();
function mount(scope){
 const area=scope.querySelector('.motion');
 if(!area||area.dataset.on)return;
 area.dataset.on='1';
 const $=q=>scope.querySelector(q),all=q=>[...scope.querySelectorAll(q)];
 const cards=all('.model'),steps=all('.motion-steps button'),screen=$('.screen'),track=$('.motion-steps i'),canvas=$('.visual canvas');
 const visual=$('.visual'),scene=$('.aura');let spin=0,drag=null,refine=0;
 let studio,card=cards[0],part=-1,tl,trigger,state={},frame;
 const stops=[0,.255,.53,.835,1],keys=['overview','close','inside','assembly','scene'];
 const tr=k=>window.anbText?.(k)||k;
 function describe(){
  const d=card.dataset,i=Math.max(0,part);screen.classList.toggle("long-title",!!d.title);$('.opt-product').textContent=d.title||d.id;canvas.setAttribute('aria-label',d.id+' · 3D');
  const title=[d.id,d.type,d.id==='K5'?'core':'core',d.feature,d.mode==='solar'?'remote':d.mode==='indoor'?'room':'outside'][i];
  const model=[d.brand,d.title||d.id,d.res==='Dual'?'':d.res,d.net].filter(Boolean).join('  ·  ');
  $('.badge').textContent=i===0?d.brand+'  /  '+d.net:model;
  $('.narrative h1').textContent=i===0?(d.title||d.id):tr(title);
  $('.phrase').textContent=[(d.title?'':tr(d.type)+' · ')+(d.res==='Dual'?'':d.res+' · ')+tr(d.feature),tr(d.type+'Story'),tr(d.id==='D20'?'partsLite':'parts'),tr(d.feature+'Story'),tr(d.mode==='solar'?'solarStory2':d.mode+'Story')][i];
  const link=$('.action-buy'),destination=card.querySelector('.internal')||card.querySelector('.market');
  link.href=destination.href;link.textContent=tr(card.querySelector('.internal')?'details':'amazon')+' ↗';
  if(i===4&&d.id==='K10Q'){link.href='#footage';link.textContent=tr('watch')+' ↘'}
  screen.dataset.phase=i;
  steps.forEach((b,j)=>b.setAttribute('aria-current',String(j===i)))
 }
 function render(){
  frame=0;const t=state.p||0;
  const scrub=$('.scrub-model');if(scrub!==document.activeElement)scrub.value=Math.round(t*1000);const next=t<.145?0:t<.365?1:t<.665?2:t<.873?3:4;
  if(part!==next){part=next;describe()}
  track.style.transform='scaleX('+t+')';
  if(studio){
    const pose={...state,turn:state.turn+spin},id=card.dataset.id;
    clearTimeout(refine);
    studio.draw(pose,id);
    refine=setTimeout(()=>{if(area.isConnected&&area.getBoundingClientRect().bottom>0)studio.draw(pose,id,true)},160)
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(render)}
 function timeline(){
  trigger?.kill();trigger=null;tl?.kill();
  gsap.set($(".orb"),{opacity:1});gsap.set(scene,{opacity:0,scale:1.15});
  const id=card.dataset.id
  const initial={A9Q:.52,D8Q:.42,A8:.74,A13:.64,D20:.49,D21:.61,K5:-.23,K6Q:-.37,D31:-.31,A22QQ:-.36,K3:-.46,K10Q:-.55}[id]??-.46
  state={turn:initial,tilt:.095,yaw:({A8:-.73,A13:-.61,D20:-.41,D21:-.55,D8Q:-.39}[id]??.08),lift:0,scale:1,explode:0,p:0};
  tl=gsap.timeline({paused:true,onUpdate:render,defaults:{ease:'power2.inOut'}})
   .to(state,{turn:initial*.46,yaw:-initial*.2,lift:.12,scale:1.065,duration:.095},0)
   .to(state,{turn:.18,tilt:.045,yaw:-.137,lift:card.dataset.id==='K5'?-.25:card.dataset.id.startsWith('D')?1.05:.75,scale:1.61,duration:.149},.095)
   .to(state,{turn:-1.04,tilt:.245,scale:.735,yaw:0,lift:0,duration:.16},.268)
   .to(state,{explode:1,ease:"sine.inOut",duration:.18},.35)
   .to(state,{turn:-1.19,tilt:.31,duration:.084},.53)
   .to(state,{explode:0,ease:"sine.inOut",duration:.158},.614)
   .to(state,{turn:-.08,tilt:.12,scale:.98,yaw:.14,duration:.18},.715)
   .to(state,{turn:initial*.73,tilt:.085,scale:.84,lift:-.04,yaw:-initial*.38,duration:.105},.895)
   .to(state,{p:1,ease:'none',duration:1},0)
   .fromTo($('.orb'),{scale:1,rotation:0},{scale:1.48,rotation:50,duration:.26},0)
   .to($('.orb'),{scale:.94,rotation:130,duration:.27},.26)
   .to($('.orb'),{rotation:210,duration:.35},.53)
   .to(scene,{opacity:1,scale:1,duration:.15},.85)
   .to($('.orb'),{opacity:0,duration:.15},.85);
  if(!reduced.matches)trigger=ScrollTrigger.create({trigger:area,start:'top top',end:()=>'+='+Math.round(innerHeight*3.3),pin:screen,scrub:.38,animation:tl,anticipatePin:1,invalidateOnRefresh:true});
  render()
 }
 function go(index){
   if(trigger){const y=trigger.start+stops[index]*(trigger.end-trigger.start);if(lenis)lenis.scrollTo(y,{duration:.85});else scrollTo({top:y,behavior:'smooth'})}
   else {tl.progress(stops[index]);render()}
 }
 function activate(c,dismantle=true){
  card=c;$('.model-select').value=c.dataset.id;part=-1;spin=0;
  if(trigger){if(lenis)lenis.scrollTo(trigger.start,{immediate:true});else scrollTo({top:trigger.start,behavior:'instant'})}
  else area.scrollIntoView({behavior:'instant'});
  timeline();ScrollTrigger.refresh();lenis?.resize();if(dismantle)requestAnimationFrame(()=>go(2));
 }
 studio=createStudio(canvas);
 visual.classList.add('live-model');
 canvas.onpointerdown=e=>{drag={x:e.clientX,a:spin};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){spin=drag.a+(e.clientX-drag.x)*.011;schedule()}};
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null};
 canvas.ondblclick=()=>{spin=0;schedule()};
 canvas.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();spin+=e.key==='ArrowRight' ? .24:-.24;schedule()}};
 $('.spin-reset').onclick=()=>{spin=0;schedule()};
 $('.breakdown').onclick=()=>go(2);
 const seek=$('.scrub-model');
 seek.oninput=()=>{
   const t=Number(seek.value)/1000;
   if(trigger){const y=trigger.start+(trigger.end-trigger.start)*t;
     if(lenis)lenis.scrollTo(y,{immediate:true});else scrollTo({top:y,behavior:'instant'});
     ScrollTrigger.update();trigger.getTween()?.progress(1)
   }
   tl.progress(t);render()
 };
 seek.onchange=()=>seek.blur();
 timeline();
 steps.forEach((btn,i)=>btn.onclick=()=>go(i));
 cards.forEach(c=>c.querySelectorAll('button').forEach(b=>b.onclick=()=>activate(c)))
 all('[data-filter]').forEach(b=>b.onclick=()=>{
  all('[data-filter]').forEach(a=>a.setAttribute('aria-pressed',String(b===a)))
  cards.forEach(c=>c.hidden=!(b.dataset.filter==='all'||b.dataset.filter===c.dataset.mode||b.dataset.filter==='outdoor'&&c.dataset.mode==='solar'));
  ScrollTrigger.refresh();lenis?.resize()
 })
 const picker=$('.model-select');
 cards.forEach(c=>picker.add(new Option(c.dataset.title||c.dataset.id,c.dataset.id)))
 picker.onchange=()=>activate(cards[picker.selectedIndex],false);
 const range=$('.house input'),places=all('.places button'),pins=all('.pin'),matches=all('.match');
 if(range)range.oninput=()=>$('.house').style.setProperty('--divide',range.value+'%');
 function pick(j){matches.forEach((m,i)=>{m.hidden=i!==j;places[i].setAttribute('aria-pressed',String(i===j));pins[i].setAttribute('aria-pressed',String(i===j))})}
 places.forEach((b,i)=>b.onclick=pins[i].onclick=()=>pick(i));pick(0);
 function reset(){smooth();timeline();ScrollTrigger.refresh()}
 function language(){describe();schedule()}
 addEventListener('resize',schedule);addEventListener('anbiux-language',language);reduced.addEventListener('change',reset);
 const video=$('#footage video');
 const lazy=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting||!video.dataset.clip||video.src)return;
   lazy.disconnect();
   const script=document.createElement('script');script.src=video.dataset.clip;document.head.appendChild(script);
 },{rootMargin:'400px'});lazy.observe(video);
 const watch=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)video.pause()});watch.observe(video);
 area.cleanup=()=>{clearTimeout(refine);watch.disconnect();lazy.disconnect();removeEventListener('resize',schedule);removeEventListener('anbiux-language',language);reduced.removeEventListener('change',reset);trigger?.kill();tl.kill();studio?.dispose();cancelAnimationFrame(frame)};
}
mount(document);
document.addEventListener('shopify:section:load',e=>mount(e.target));
document.addEventListener('shopify:section:unload',e=>e.target.querySelector('.motion')?.cleanup?.());




