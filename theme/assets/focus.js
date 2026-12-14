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
  const filters = root.querySelectorAll('.filters button');
  filters.forEach((btn,i)=>btn.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    root.querySelectorAll('[data-zone]').forEach(card=>card.hidden=i!==0&&card.dataset.zone!==btn.textContent);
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
