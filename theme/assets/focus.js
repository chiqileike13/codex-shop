function setup(root) {
  const stage = root.querySelector('.stage');
  if (!stage || stage.dataset.ready) return;
  stage.dataset.ready = 'true';
  const slides = [...stage.querySelectorAll('.slide')], n = slides.length;
  if (!n) {
    stage.hidden = true;
    return;
  }
  let current = 0, start;
  function show(index) {
    current = (index+n)%n;
    const active = slides[current];
    stage.style.setProperty('--light',active.dataset.hue || '#5056ef');
    slides.forEach((el,i)=>{
      const offset = (i-current+n)%n;
      el.dataset.position = !offset?'active':offset===1?'next':offset===n-1?'prev':'far';
      el.setAttribute('aria-hidden',String(i!==current));
      el.querySelectorAll('a').forEach(a=>a.tabIndex=i===current?0:-1);
    });
    stage.querySelector('output').textContent = '0'+(current+1)+' / 0'+n;
  }
  show(0);
  stage.querySelector('.controls').hidden = n<2;
  stage.addEventListener('click',e=>{
    const step = e.target.closest('[data-step]');
    if(step) show(current+Number(step.dataset.step));
    const side = e.target.closest('.slide:not([data-position="active"]) .figure');
    if(side){e.preventDefault();show(slides.indexOf(side.parentElement));}
  });
  stage.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      const step=e.key==='ArrowRight'?1:-1;
      stage.querySelector('[data-step="'+step+'"]').focus();
      show(current+step);
    }
  });
  stage.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!start)return;
    const t=e.changedTouches[0],x=t.clientX-start.clientX;
    if(Math.abs(x)>50 && Math.abs(x)>Math.abs(t.clientY-start.clientY))show(current-Math.sign(x));
    start=null;
  });
  stage.addEventListener('shopify:block:select',e=>{
    const i=slides.indexOf(e.target);if(i>=0)show(i);
  });
}
setup(document);
document.addEventListener('shopify:section:load',e=>setup(e.target));
document.addEventListener('change',e=>{
  if(e.target.matches('[data-variant]')){
    const url=new URL(location.href);
    url.searchParams.set('variant',e.target.value);
    location.assign(url);
  }
});

// Orthographic projection of a conceptual optical module.
// All component positions are derived from scroll progress, including reverse travel.
function mountOptics(root) {
  const el = root.querySelector('.optic');
  if (!el || el.dataset.mounted) return;
  const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  el.hidden = false;
  el.dataset.mounted = '1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = [...el.querySelectorAll('.opt-steps button')];
  const chapters = [
    ['Inside the lens.', 'Scroll to take the optical assembly apart.'],
    ['Layer by layer.', 'Follow the light path from the front glass to the sensor.'],
    ['Light path.', 'Watch incoming rays bend through the glass and meet at the sensor.'],
    ['The sensor.', 'The sensor sits behind the lens and turns incoming light into an electrical signal.'],
    ['Glass in motion.', 'The lens elements align along a shared optical axis.'],
    ['Aperture.', 'A smaller opening lets less light through. Scroll to see the blades close and reopen.'],
    ['In focus.', 'The front ring seats against the barrel, completing the assembly.']
  ];
  const stops = [0,.205,.32,.46,.63,.84,1];
  const tau = Math.PI*2;
  const clamp = n => Math.min(1,Math.max(0,n));
  const ease = (t,a,b) => {const k=clamp((t-a)/(b-a));return k*k*(3-2*k);};
  let width,height,dpr,frame,chapter=-1,manual=0,visible=true,last=-1;
  const metal=['#080e1d','#41516c','#111a29','#8798ae','#293853','#101526','#050713','#405273','#1a263e'];
  const silver=['#253043','#d9edff','#76849b','#f1f9ff','#9badc6','#435269','#233044','#92a9c4'];
  const gold=['#68431c','#ffe7a0','#bb7a34','#ffe3a4','#9b642c'];
  function stopsFor(g,colors) {
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function linear(x,y,u,v,colors){return stopsFor(ctx.createLinearGradient(x,y,u,v),colors);}
  function radial(x,y,r,colors){return stopsFor(ctx.createRadialGradient(x,y,0,x,y,r),colors);}
  function circle(r,fill,stroke,line=1){
    ctx.beginPath();ctx.arc(0,0,r,0,tau);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.lineWidth=line;ctx.strokeStyle=stroke;ctx.stroke();}
  }
  function rect(x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);}
  function ring(r,inner,fill) {
    ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.arc(0,0,inner,0,tau,true);
    ctx.fillStyle=fill;ctx.fill('evenodd');
  }
  function draw(progress){
    const t=progress<.21?progress*.29/.21:progress<.406 ? .29+(progress-.21)*.095/.196:progress<.78 ? .385+(progress-.406)*.57/.374:.955+(progress-.78)*.045/.22;
    const portrait=width<=height;
    const open=ease(t,.01,.29),close=ease(t,.77,.99);
    const tilt=.19+.94*open-.99*close+.055*Math.sin(t*12);
    const c=Math.cos(tilt),s=Math.sin(tilt);
    const spread=open*(1-close);
    const zoom=1+.08*Math.sin(t*Math.PI*2)**2+.08*close;
    const span=390+540*spread;
    const scale=Math.min(width*(portrait ? .91:.60)/span,height*(portrait ? .43:.63)/(380+250*spread))*zoom;
    const twist=-.12-.32*spread-.11*Math.sin(t*6.28);
    const spin=t*2.5;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.save();ctx.translate(width*(portrait ? .5:.665),height*(portrait ? .577:.465));
    ctx.scale(scale,scale);ctx.rotate(twist);
    function face(z,angle,fn){
      ctx.save();ctx.translate(z*s,0);ctx.scale(c,1);ctx.rotate(angle);fn();ctx.restore();
    }
    function tube(z,length,r,colors=metal){
      const x=z*s,b=(z-length)*s;
      ctx.beginPath();ctx.ellipse(b,0,r*c,r,0,Math.PI/2,Math.PI*1.5);
      ctx.lineTo(x,-r);ctx.ellipse(x,0,r*c,r,0,-Math.PI/2,Math.PI/2,true);ctx.closePath();
      ctx.fillStyle=linear(0,-r,0,r,colors);ctx.fill();
    }
    function rim(z,r,inside,colors=metal){
      face(z,0,()=>{
        ring(r,inside,linear(-r,-r,r,r,colors));
        circle(r,null,'#d5edff88',1.2);circle(inside,null,'#090d1c',3);
      });
    }
    function ticks(r,count,len,angle,color){
      ctx.save();ctx.rotate(angle);
      for(let j=0;j<count;j++){
        rect(-.8,-r,1.6,j%5?len:len*1.7,color);ctx.rotate(tau/count);
      }
      ctx.restore();
    }
    function glass(z,r,angle,alpha){
      face(z,angle,()=>{
        ctx.globalAlpha=alpha;
        circle(r,radial(0,0,r,['#010613','#03071c','#0a193b','#12395a','#2987ac','#112652','#070b1a','#385884','#050b18']),'#92dfff',1.4);
        circle(r*.74,null,'#82e8ff66',1.4);
        circle(r*.56,radial(-r*.23,-r*.25,r*.82,['#629df9','#192761','#030818','#01030c','#285c88']),'#718fdc',1.2);
        circle(r*.31,radial(0,0,r*.31,['#000108','#030715','#152446']));
        ctx.save();ctx.rotate(-.49-angle*.65);
        ctx.beginPath();ctx.ellipse(0,-r*.59,r*.61,r*.19,0,0,tau);
        ctx.fillStyle=linear(0,-r*.8,0,-r*.4,['#d5faffcf','#73d8ff55','#4e64ff00']);ctx.fill();
        ctx.beginPath();ctx.ellipse(r*.16,r*.71,r*.4,r*.08,0,0,tau);
        ctx.fillStyle='#9677ff99';ctx.fill();
        ctx.translate(-r*.23,-r*.3);circle(.16*r,radial(0,0,.16*r,['white','#82edff96','#72bbff00']));
        ctx.restore();
      });
    }
    // Registration marks and axial guide
    ctx.save();ctx.globalAlpha=.22+.42*spread;
    for(const r of [174,191]){
      ctx.setLineDash(r===174?[28,9,2,9]:[1,6]);
      circle(r,null,'#83cfff',1);
    }
    ctx.setLineDash([]);ticks(200,80,4,spin,'#7ebdf2');
    ctx.restore();
    const offset=(a,b)=>open*(1-ease(t,a,b));
    
    const barrel=-39-149*offset(.53,.64);
    const back=barrel-51-136*offset(.37,.535);
    const rear=-13-35*offset(.59,.69);
    const mid=17+78*offset(.62,.735);
    const front=46+181*offset(.66,.78);
    const bezel=85+301*offset(.73,.91);
    ctx.save();ctx.globalAlpha=spread;
    rect(-475,-.8,950,1.6,linear(-475,0,475,0,['#4ddfff00','#81fcff','#4ddfff00']));
    for(const y of [-103,103]){
      ctx.beginPath();ctx.moveTo(-411,y);ctx.lineTo(407,y);
      ctx.setLineDash([7,8]);ctx.lineWidth=.9;ctx.strokeStyle='#93d9ff69';ctx.stroke();
    }
    ctx.restore();
    // Sensor board, pads and locating pins
    face(back,spin,()=>{
      ctx.beginPath();ctx.roundRect(-98,-98,196,196,18);
      ctx.fillStyle=linear(-99,-99,99,99,['#397483','#102f41','#091525','#255867']);ctx.fill();
      ctx.strokeStyle='#9bc6d5';ctx.lineWidth=3;ctx.stroke();
      for(let i=0;i<4;i++){
        ctx.rotate(tau/4);
        for(let j=-6;j<=6;j++){
          rect(j*10-2,-93,5,9,linear(0,-93,0,-84,gold));
          rect(j*10,-83,1,23,'#53aaa2');
          if(j%2===0)rect(j*10-5,-76,10,7,'#060e1b');
        }
        ctx.save();ctx.translate(82,82);circle(8,'#020812','#c8a766',3);ctx.restore();
      }
      rect(-60,-60,120,120,'#090e1a');rect(-50,-49,100,98,linear(-50,-48,50,49,silver));
      rect(-43,-42,86,84,linear(-40,-42,40,42,['#0df3ea','#29418e','#6544ad','#1d3267','#4dcbd7']));
      for(let i=-40;i<=40;i+=4){rect(i,-41,.5,82,'#d7fdff66');rect(-41,i,82,.5,'#d7fdff66');}
    });
    for(let i=0;i<4;i++){
      const a=spin+Math.PI*.25+i*tau/4;
      ctx.save();ctx.translate(109*Math.cos(a)*c,109*Math.sin(a));
      tube(back+34,34,4,gold);face(back+34,0,()=>circle(4,'#ffda94'));ctx.restore();
    }
    tube(barrel,44,137);tube(barrel-35,6,138,silver);
    for(let j=0;j<7;j++)tube(barrel-j*4,1.6,138,silver);
    rim(barrel,138,87);face(barrel,spin,()=>{
      ticks(131,90,6,0,'#c6d9ff');
      for(let i=0;i<4;i++){
        ctx.rotate(tau/4);ctx.save();ctx.translate(77,77);circle(8,'#090c15','#a9c1d9',1.7);ctx.restore();
      }
    });
    // Three separately moving optical elements
    for(const [z,r,angle] of [[rear,91,spin],[mid,99,-spin],[front,111,spin]]){
      tube(z,12,r);tube(z-5,3,r+1,silver);
      rim(z,r,r-9,silver);glass(z+.5,r-10,angle,.92);
    }
    // Threaded front collar
    tube(bezel,35,135);tube(bezel-30,4,136,silver);
    for(let j=0;j<11;j++)tube(bezel-j*2.3,1,135.6,['#34415a','#b4d6fa','#465670','#13203a']);
    rim(bezel,135,89);
    face(bezel,spin*2.4,()=>{
      ticks(130,120,5,0,'#bcd3ee');
      circle(113,null,'#101829',9);circle(112,null,'#6596b9',1);
      circle(98,null,'#77d7ff',2);
      for(let j=0;j<3;j++){ctx.rotate(tau/3);rect(-8,-119,16,6,'#9cefff');}
    });
    // Coated protective glass
    glass(bezel+1,88,spin*.25,1-.66*offset(.77,.9));
    // Light travels from the front element toward a common point on the sensor.
    const light=ease(progress,.225,.296)*(1-ease(progress,.355,.415));
    if(light>0){
      ctx.save();ctx.globalAlpha=light;ctx.globalCompositeOperation='lighter';
      const x0=back*s,x1=front*s,x2=bezel*s+89;
      const travel=clamp((progress-.225)/.17);
      for(let j=-3;j<=3;j++){
        const y=j*22;
        ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x1,y);ctx.lineTo(x0,0);
        ctx.strokeStyle=j===0?'#9aeaff':'#41beffae';ctx.lineWidth=1.6;ctx.stroke();
        ctx.save();const x=x2+(x0-x2)*travel;ctx.translate(x,y*clamp((x-x0)/(x1-x0)));
        circle(5,radial(0,0,5,['#ffffff','#56eaff00']));ctx.restore();
      }
      ctx.translate(x0,0);circle(30,radial(0,0,30,['#fff','#48caff70','#118dff00']));ctx.restore();
    }
    // Aperture blades are a conceptual cross-section, independent of the SKU.
    const iris=ease(progress,.747,.815)*(1-ease(progress,.882,.953));
    if(iris>0)face(bezel+2,0,()=>{
      ctx.globalAlpha=iris;ctx.save();
      circle(86,null);ctx.clip();
      const radius=84-63*iris;
      ctx.rotate(-.85*iris);
      for(let j=0;j<10;j++){
        const a=tau/10;
        ctx.rotate(a);
        ctx.beginPath();ctx.moveTo(radius,0);
        ctx.lineTo(radius*Math.cos(a),radius*Math.sin(a));
        ctx.lineTo(108*Math.cos(a+1),108*Math.sin(a+1));
        ctx.arc(0,0,108,a+1,1,true);
        ctx.closePath();ctx.fillStyle=linear(0,0,80,80,['#091321','#415578','#12213e','#5d7292']);
        ctx.fill();ctx.strokeStyle='#80bfe594';ctx.lineWidth=1;ctx.stroke();
      }
      ctx.restore();circle(86,null,'#90d9ff',1.5);
    });
    const lock=ease(progress,.915,.99);
    if(lock>0){
      face(bezel+2,0,()=>{
        ctx.shadowColor="#5befff";ctx.shadowBlur=12;
        ctx.strokeStyle="#77edff";ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(0,0,98,-Math.PI/2,tau*lock-Math.PI/2);ctx.stroke();
        ctx.globalAlpha=Math.sin(lock*Math.PI);
        circle(100+lock*67,null,"#63edff",1.5);
      });
    }
    ctx.restore();
  }
  function update(){
    frame=0;
    if (!visible || !el.isConnected) return;
    const box=el.getBoundingClientRect();
    const t=reduced.matches?stops[manual]:clamp(-box.top/Math.max(1,box.height-height));
    if(t===last)return;
    last=t;
    const i=t<.106?0:t<.248?1:t<.397?2:t<.535?3:t<.76?4:t<.918?5:6;
    if(i!==chapter){
      chapter=i;
      el.querySelector('.opt-label').textContent='0'+(i+1)+'  /  07';
      el.querySelector('h2').textContent=chapters[i][0];
      el.querySelector('p').textContent=reduced.matches&&i===0?'Choose a stage below to explore the optical assembly.':chapters[i][1];
      buttons.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
    }
    el.querySelector('.opt-track i').style.transform='scaleX('+t+')';
    draw(t);
  }
  function request(){if(!frame&&visible)frame=requestAnimationFrame(update);}
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    dpr=Math.min(devicePixelRatio||1,2,2400/Math.max(width,height));
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    last=chapter=-1;request();
  }
  buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{
    manual=i;
    if(reduced.matches){request();return;}
    const box=el.getBoundingClientRect();
    window.scrollTo({top:scrollY+box.top+(box.height-height)*stops[i],behavior:'smooth'});
  }));
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request();},{rootMargin:'250px'});
  observer.observe(el);
  const sizeObserver=new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  reduced.addEventListener('change',resize);
  addEventListener('scroll',request,{passive:true});
  resize();
  el.disposeOptics=()=>{
    observer.disconnect();sizeObserver.disconnect();cancelAnimationFrame(frame);
    reduced.removeEventListener('change',resize);
    removeEventListener('scroll',request);
  };
}
mountOptics(document);
document.addEventListener('shopify:section:load',e=>mountOptics(e.target));
document.addEventListener('shopify:section:unload',e=>e.target.querySelector('.optic')?.disposeOptics?.());





// Product chapters use native scroll. The links remain usable without JavaScript.
function mountCollection(root){
  const area=root.querySelector('#cameras');
  if(!area||area.classList.contains('enhanced'))return;
  const pin=area.querySelector('.lineup'),items=[...area.querySelectorAll('.exhibit')];
  if(!items.length){area.hidden=true;return;}
  const rail=area.querySelector('.selector'),filters=[...area.querySelectorAll('.filters button')];
  const canvas=area.querySelector('canvas'),ctx=canvas.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let active=items,selected=-1,manual=0,frame=0,visible=true,width,height,ratio,run=0;
  const clamp=x=>Math.max(0,Math.min(1,x));
  area.classList.add('enhanced');
  const tabs=items.map((item,i)=>{
    const tab=document.createElement('button'),name=document.createElement('span');
    const price=document.createElement('small');
    name.textContent=item.querySelector('h3').textContent;
    price.textContent=item.querySelector('.cost').firstChild.textContent;
    name.append(price);
    tab.append(item.querySelector('img').cloneNode(),name);
    tab.onclick=()=>jump(active.indexOf(item));
    rail.append(tab);
    return tab;
  });
  function jump(i){
    if(i<0)return;
    manual=i;
    if(reduce.matches||active.length===1){request();return;}
    window.scrollTo({top:area.getBoundingClientRect().top+scrollY+run*i/(active.length-1),behavior:'smooth'});
  }
  filters.forEach((b,i)=>{
    b.disabled=i>0&&!items.some(el=>el.dataset.zone===b.textContent);
    b.onclick=()=>{
      const top=area.getBoundingClientRect().top+scrollY;
      filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
      active=items.filter(el=>!i||el.dataset.zone===b.textContent);
      items.forEach((item,j)=>{tabs[j].hidden=item.hidden=!active.includes(item);});
      manual=0;selected=-1;resize();
      window.scrollTo({top,behavior:'instant'});
    };
  });
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    ratio=Math.min(2,devicePixelRatio||1,2400/Math.max(width,height));
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    run=reduce.matches?0:Math.round((active.length-1)*pin.offsetHeight*.88);
    area.style.height=pin.offsetHeight+run+'px';request();
  }
  function paint(mask,p){
    if(!ctx)return;
    const mobile=matchMedia('(max-aspect-ratio:1/1),(max-width:680px) and (min-height:540px)').matches;
    const size=Math.min(width*(mobile ? .91:.54),height*(mobile ? .50:.98))/500;
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    ctx.translate(width*(mobile ? .5:.71),height*(mobile ? .25:.50));ctx.scale(size,size);
    const tau=Math.PI*2,angle=p*tau,cyan='#83efff';
    function arc(radius,start=0,end=tau,color='#69dfff54',weight=1){
      ctx.beginPath();ctx.arc(0,0,radius,start,end);ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
    }
    function line(x,y,u,v,color='#90eaff75',weight=1){
      ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
    }
    function dot(x,y,r=3){
      ctx.save();ctx.shadowBlur=12;ctx.shadowColor=cyan;ctx.fillStyle=cyan;
      ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();ctx.restore();
    }
    ctx.save();ctx.rotate(angle*.45);
    for(let j=0;j<160;j++){
      line(0,225,0,j%10?229:237,j%10?'#84bdff66':'#95edffbf',j%10?1:1.6);ctx.rotate(tau/160);
    }
    arc(218);arc(218,.2,1.4,cyan,2);arc(218,3.4,4.1,cyan,2);
    ctx.setLineDash([3,7]);arc(190);ctx.restore();
    if(mask==='lens0'){
      for(let i=-68;i<=68;i++){
        const x=i*4.7,amp=6+Math.pow(Math.sin(i*.07+angle),2)*42;
        const y=amp*(.35+.65*Math.cos(i*1.3+angle)**2);
        line(x,-y,x,y,'#61dcffd9',1.8);
      }
      for(const side of [-1,1]){
        ctx.save();ctx.scale(side,1);
        for(let j=0;j<3;j++)arc(164+j*24+p*15,-.57,.57,'#77edff97',2);
        ctx.restore();
      }
    }else if(mask==='lens1'){
      ctx.save();ctx.rotate((p-.5)*.36);
      for(const a of [-1,1])for(const b of [-1,1]){
        line(198*a,160*b,156*a,160*b,cyan,2);
        line(198*a,160*b,198*a,118*b,cyan,2);
      }
      const y=130*Math.sin(angle);line(-245,y,245,y,cyan,1.6);dot(-245,y);dot(245,y);
      ctx.restore();
    }else if(mask==='lens3'){
      for(const sign of [-1,1]){
        ctx.save();ctx.translate(0,sign*76);ctx.scale(1,.55);
        ctx.rotate(sign*(.24+angle*.12));arc(209,0,tau,'#7adfff88',1.6);
        arc(211,sign*angle,sign*angle+1,cyan,3);
        dot(209*Math.cos(angle),sign*209*Math.sin(angle),6);ctx.restore();
      }
    }else{
      ctx.save();ctx.rotate(-.2);ctx.scale(1,.35);
      arc(269,0,tau,'#86deff77',1.6);
      for(let j=0;j<3;j++){
        const a=angle*.8+tau*j/3;
        arc(269,a-.7,a,cyan,3);dot(269*Math.cos(a),269*Math.sin(a),6);
      }
      ctx.restore();
      ctx.save();ctx.rotate(angle);
      const grad=ctx.createConicGradient(0,0,0);
      grad.addColorStop(0,'#67e6ff00');grad.addColorStop(.999,'#67e6ff4a');grad.addColorStop(1,'#67e6ff00');
      ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,218,-1.1,0);ctx.fill();
      line(0,0,218,0,cyan);dot(218,0);ctx.restore();
    }
  }
  function request(){if(visible&&!frame)frame=requestAnimationFrame(update);}
  function update(){
    frame=0;if(!visible||!area.isConnected)return;
    const f=run?clamp(-area.getBoundingClientRect().top/run)*(active.length-1):manual;
    const i=Math.round(f),item=active[i];
    if(selected!==i){
      selected=i;
      items.forEach((el,j)=>{
        el.classList.toggle('live',el===item);
        el.tabIndex=el===item?0:-1;
        el.setAttribute('aria-hidden',String(el!==item));
        tabs[j].setAttribute('aria-current',String(el===item));
      });
      item.querySelector('.serial span').textContent='0'+(i+1)+'  /  0'+active.length;
    }
    const phase=run?f-i+.5:.5;
    tabs.forEach((tab,j)=>tab.style.setProperty('--fill',String(clamp(f-active.indexOf(items[j])+(i===active.length-1?1:.5)))));
    item.style.setProperty('--lift',((.5-phase)*7)+'%');
    paint(item.dataset.mask,phase);
  }
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;request();},{rootMargin:'300px'});
  const ro=new ResizeObserver(resize);ro.observe(pin);observer.observe(area);
  addEventListener('scroll',request,{passive:true});reduce.addEventListener('change',resize);
  resize();update();
  area.dispose=()=>{observer.disconnect();ro.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',request);reduce.removeEventListener('change',resize);};
}
mountCollection(document);
document.addEventListener('shopify:section:load',e=>mountCollection(e.target));
document.addEventListener('shopify:section:unload',e=>e.target.querySelector('#cameras')?.dispose?.());




function mountFinder(root){
  const section=root.querySelector('#spaces');
  if(!section||section.dataset.ready)return;
  section.dataset.ready='true';
  const house=section.querySelector('.house'),range=house.querySelector('input');
  const pins=[...house.querySelectorAll('.pin')],places=[...section.querySelectorAll('.places button')],cards=[...section.querySelectorAll('.match')];
  range.oninput=()=>house.style.setProperty('--divide',range.value+'%');
  function select(index){
    cards.forEach((card,i)=>{
      card.hidden=i!==index;
      for(const btn of [pins[i],places[i]])btn.setAttribute('aria-pressed',String(i===index));
    });
  }
  places.forEach((btn,i)=>btn.onclick=pins[i].onclick=()=>select(i));
  select(0);
}
mountFinder(document);
document.addEventListener('shopify:section:load',e=>mountFinder(e.target));
