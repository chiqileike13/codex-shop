(()=>{var Dd=Object.defineProperty;var Nd=(l,t,e)=>t in l?Dd(l,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[t]=e;var J=(l,t,e)=>Nd(l,typeof t!="symbol"?t+"":t,e);function Rh(l){let t=l.querySelector(".optic");if(!t||t.dataset.mounted)return;let e=t.querySelector("canvas"),n=e.getContext("2d");if(!n)return;t.hidden=!1,t.dataset.mounted="1";let i=matchMedia("(prefers-reduced-motion: reduce)"),s=[...t.querySelectorAll(".opt-steps button")],r=[["Inside the lens.","Scroll to take the optical assembly apart."],["Layer by layer.","Follow the light path from the front glass to the sensor."],["Light path.","Watch incoming rays bend through the glass and meet at the sensor."],["The sensor.","The sensor sits behind the lens and turns incoming light into an electrical signal."],["Glass in motion.","The lens elements align along a shared optical axis."],["Aperture.","A smaller opening lets less light through. Scroll to see the blades close and reopen."],["In focus.","The front ring seats against the barrel, completing the assembly."]],o={en:["Overview","Layers","Light","Sensor","Glass","Iris","Focus"],zh:["\u6982\u89C8","\u62C6\u89E3","\u5149\u8DEF","\u4F20\u611F\u5668","\u955C\u7247","\u5149\u5708","\u5408\u7126"],es:["Inicio","Capas","Luz","Sensor","Lentes","Iris","Foco"],de:["Start","Teile","Licht","Sensor","Linsen","Blende","Fokus"],fr:["D\xE9but","Pi\xE8ces","Lumi\xE8re","Capteur","Verres","Iris","Focus"],pt:["In\xEDcio","Pe\xE7as","Luz","Sensor","Lentes","\xCDris","Foco"]},a=[["\u955C\u5934\u5185\u90E8","\u6EDA\u52A8\u62C6\u5F00\u955C\u7B52\u3001\u955C\u7247\u548C\u611F\u5149\u7EC4\u4EF6\u3002"],["\u9010\u5C42\u5C55\u5F00","\u6CBF\u5149\u8F74\u5206\u79BB\u524D\u73AF\u3001\u4E09\u7247\u5149\u5B66\u5143\u4EF6\u548C\u540E\u5EA7\u3002"],["\u5149\u7EBF\u6C47\u805A","\u5149\u7EBF\u7A7F\u8FC7\u955C\u7247\uFF0C\u6C47\u805A\u5230\u611F\u5149\u9762\u4E0A\u3002"],["\u611F\u5149\u7EC4\u4EF6","\u5B9A\u4F4D\u9488\u4E0E\u540E\u5EA7\u5BF9\u9F50\uFF0C\u611F\u5149\u677F\u968F\u955C\u7B52\u5165\u4F4D\u3002"],["\u955C\u7247\u5165\u4F4D","\u5404\u5C42\u955C\u7247\u6CBF\u540C\u4E00\u5149\u8F74\uFF0C\u4F9D\u6B21\u88C5\u5165\u955C\u7B52\u3002"],["\u5149\u5708\u5F00\u5408","\u89C2\u5BDF\u53F6\u7247\u6536\u62E2\u548C\u6253\u5F00\u65F6\u901A\u5149\u5B54\u5F84\u7684\u53D8\u5316\u3002"],["\u91CD\u65B0\u5408\u7126","\u524D\u73AF\u9501\u5B9A\uFF0C\u955C\u7EC4\u56DE\u5230\u5B8C\u6574\u72B6\u6001\u3002"]],c=[0,.205,.32,.46,.63,.84,1],h=Math.PI*2,f=y=>Math.min(1,Math.max(0,y)),d=(y,D,z)=>{let P=f((y-D)/(z-D));return P*P*(3-2*P)},u,m,p,g,_=-1,x=0,S=!0,v=-1,M=["#080e1d","#41516c","#111a29","#8798ae","#293853","#101526","#050713","#405273","#1a263e"],w=["#253043","#d9edff","#76849b","#f1f9ff","#9badc6","#435269","#233044","#92a9c4"],b=["#68431c","#ffe7a0","#bb7a34","#ffe3a4","#9b642c"];function A(y,D){return D.forEach((z,P)=>y.addColorStop(P/(D.length-1),z)),y}function E(y,D,z,P,U){return A(n.createLinearGradient(y,D,z,P),U)}function T(y,D,z,P){return A(n.createRadialGradient(y,D,0,y,D,z),P)}function N(y,D,z,P=1){n.beginPath(),n.arc(0,0,y,0,h),D&&(n.fillStyle=D,n.fill()),z&&(n.lineWidth=P,n.strokeStyle=z,n.stroke())}function C(y,D,z,P,U){n.fillStyle=U,n.fillRect(y,D,z,P)}function k(y,D,z){n.beginPath(),n.arc(0,0,y,0,h),n.arc(0,0,D,0,h,!0),n.fillStyle=z,n.fill("evenodd")}function F(y){let D=y<.21?y*.29/.21:y<.406?.29+(y-.21)*.095/.196:y<.78?.385+(y-.406)*.57/.374:.955+(y-.78)*.045/.22,z=u<=m,P=d(D,.01,.29),U=d(D,.77,.99),W=.19+.94*P-.99*U+.055*Math.sin(D*12),$=Math.cos(W),tt=Math.sin(W),Q=P*(1-U),j=1+.08*Math.sin(D*Math.PI*2)**2+.08*U,G=390+540*Q,nt=Math.min(u*(z?.91:.6)/G,m*(z?.43:.63)/(380+250*Q))*j,it=-.12-.32*Q-.11*Math.sin(D*6.28),et=D*2.5;n.setTransform(p,0,0,p,0,0),n.clearRect(0,0,u,m),n.save(),n.translate(u*(z?.5:.665),m*(z?.577:.465)),n.scale(nt,nt),n.rotate(it);function rt(q,Z,xt){n.save(),n.translate(q*tt,0),n.scale($,1),n.rotate(Z),xt(),n.restore()}function pt(q,Z,xt,Tt=M){let ke=q*tt,te=(q-Z)*tt;n.beginPath(),n.ellipse(te,0,xt*$,xt,0,Math.PI/2,Math.PI*1.5),n.lineTo(ke,-xt),n.ellipse(ke,0,xt*$,xt,0,-Math.PI/2,Math.PI/2,!0),n.closePath(),n.fillStyle=E(0,-xt,0,xt,Tt),n.fill()}function Lt(q,Z,xt,Tt=M){rt(q,0,()=>{k(Z,xt,E(-Z,-Z,Z,Z,Tt)),N(Z,null,"#d5edff88",1.2),N(xt,null,"#090d1c",3)})}function I(q,Z,xt,Tt,ke){n.save(),n.rotate(Tt);for(let te=0;te<Z;te++)C(-.8,-q,1.6,te%5?xt:xt*1.7,ke),n.rotate(h/Z);n.restore()}function me(q,Z,xt,Tt){rt(q,xt,()=>{n.globalAlpha=Tt,N(Z,T(0,0,Z,["#010613","#03071c","#0a193b","#12395a","#2987ac","#112652","#070b1a","#385884","#050b18"]),"#92dfff",1.4),N(Z*.74,null,"#82e8ff66",1.4),N(Z*.56,T(-Z*.23,-Z*.25,Z*.82,["#629df9","#192761","#030818","#01030c","#285c88"]),"#718fdc",1.2),N(Z*.31,T(0,0,Z*.31,["#000108","#030715","#152446"])),n.save(),n.rotate(-.49-xt*.65),n.beginPath(),n.ellipse(0,-Z*.59,Z*.61,Z*.19,0,0,h),n.fillStyle=E(0,-Z*.8,0,-Z*.4,["#d5faffcf","#73d8ff55","#4e64ff00"]),n.fill(),n.beginPath(),n.ellipse(Z*.16,Z*.71,Z*.4,Z*.08,0,0,h),n.fillStyle="#9677ff99",n.fill(),n.translate(-Z*.23,-Z*.3),N(.16*Z,T(0,0,.16*Z,["white","#82edff96","#72bbff00"])),n.restore()})}n.save(),n.globalAlpha=.22+.42*Q;for(let q of[174,191])n.setLineDash(q===174?[28,9,2,9]:[1,6]),N(q,null,"#83cfff",1);n.setLineDash([]),I(200,80,4,et,"#7ebdf2"),n.restore();let le=(q,Z)=>P*(1-d(D,q,Z)),Re=-39-149*le(.53,.64),Rt=Re-51-136*le(.37,.535),gn=-13-35*le(.59,.69),An=17+78*le(.62,.735),Cn=46+181*le(.66,.78),At=85+301*le(.73,.91);n.save(),n.globalAlpha=Q,C(-475,-.8,950,1.6,E(-475,0,475,0,["#4ddfff00","#81fcff","#4ddfff00"]));for(let q of[-103,103])n.beginPath(),n.moveTo(-411,q),n.lineTo(407,q),n.setLineDash([7,8]),n.lineWidth=.9,n.strokeStyle="#93d9ff69",n.stroke();n.restore(),rt(Rt,et,()=>{n.beginPath(),n.roundRect(-98,-98,196,196,18),n.fillStyle=E(-99,-99,99,99,["#397483","#102f41","#091525","#255867"]),n.fill(),n.strokeStyle="#9bc6d5",n.lineWidth=3,n.stroke();for(let q=0;q<4;q++){n.rotate(h/4);for(let Z=-6;Z<=6;Z++)C(Z*10-2,-93,5,9,E(0,-93,0,-84,b)),C(Z*10,-83,1,23,"#53aaa2"),Z%2===0&&C(Z*10-5,-76,10,7,"#060e1b");n.save(),n.translate(82,82),N(8,"#020812","#c8a766",3),n.restore()}C(-60,-60,120,120,"#090e1a"),C(-50,-49,100,98,E(-50,-48,50,49,w)),C(-43,-42,86,84,E(-40,-42,40,42,["#0df3ea","#29418e","#6544ad","#1d3267","#4dcbd7"]));for(let q=-40;q<=40;q+=4)C(q,-41,.5,82,"#d7fdff66"),C(-41,q,82,.5,"#d7fdff66")});for(let q=0;q<4;q++){let Z=et+Math.PI*.25+q*h/4;n.save(),n.translate(109*Math.cos(Z)*$,109*Math.sin(Z)),pt(Rt+34,34,4,b),rt(Rt+34,0,()=>N(4,"#ffda94")),n.restore()}pt(Re,44,137),pt(Re-35,6,138,w);for(let q=0;q<7;q++)pt(Re-q*4,1.6,138,w);Lt(Re,138,87),rt(Re,et,()=>{I(131,90,6,0,"#c6d9ff");for(let q=0;q<4;q++)n.rotate(h/4),n.save(),n.translate(77,77),N(8,"#090c15","#a9c1d9",1.7),n.restore()});for(let[q,Z,xt]of[[gn,91,et],[An,99,-et],[Cn,111,et]])pt(q,12,Z),pt(q-5,3,Z+1,w),Lt(q,Z,Z-9,w),me(q+.5,Z-10,xt,.92);pt(At,35,135),pt(At-30,4,136,w);for(let q=0;q<11;q++)pt(At-q*2.3,1,135.6,["#34415a","#b4d6fa","#465670","#13203a"]);Lt(At,135,89),rt(At,et*2.4,()=>{I(130,120,5,0,"#bcd3ee"),N(113,null,"#101829",9),N(112,null,"#6596b9",1),N(98,null,"#77d7ff",2);for(let q=0;q<3;q++)n.rotate(h/3),C(-8,-119,16,6,"#9cefff")}),me(At+1,88,et*.25,1-.66*le(.77,.9));let _n=d(y,.225,.296)*(1-d(y,.355,.415));if(_n>0){n.save(),n.globalAlpha=_n,n.globalCompositeOperation="lighter";let q=Rt*tt,Z=Cn*tt,xt=At*tt+89,Tt=f((y-.225)/.17);for(let ke=-3;ke<=3;ke++){let te=ke*22;n.beginPath(),n.moveTo(xt,te),n.lineTo(Z,te),n.lineTo(q,0),n.strokeStyle=ke===0?"#9aeaff":"#41beffae",n.lineWidth=1.6,n.stroke(),n.save();let Hn=xt+(q-xt)*Tt;n.translate(Hn,te*f((Hn-q)/(Z-q))),N(5,T(0,0,5,["#ffffff","#56eaff00"])),n.restore()}n.translate(q,0),N(30,T(0,0,30,["#fff","#48caff70","#118dff00"])),n.restore()}let Dt=d(y,.747,.815)*(1-d(y,.882,.953));Dt>0&&rt(At+2,0,()=>{n.globalAlpha=Dt,n.save(),N(86,null),n.clip();let q=84-63*Dt;n.rotate(-.85*Dt);for(let Z=0;Z<10;Z++){let xt=h/10;n.rotate(xt),n.beginPath(),n.moveTo(q,0),n.lineTo(q*Math.cos(xt),q*Math.sin(xt)),n.lineTo(108*Math.cos(xt+1),108*Math.sin(xt+1)),n.arc(0,0,108,xt+1,1,!0),n.closePath(),n.fillStyle=E(0,0,80,80,["#091321","#415578","#12213e","#5d7292"]),n.fill(),n.strokeStyle="#80bfe594",n.lineWidth=1,n.stroke()}n.restore(),N(86,null,"#90d9ff",1.5)});let ge=d(y,.915,.99);ge>0&&rt(At+2,0,()=>{n.shadowColor="#5befff",n.shadowBlur=12,n.strokeStyle="#77edff",n.lineWidth=2,n.beginPath(),n.arc(0,0,98,-Math.PI/2,h*ge-Math.PI/2),n.stroke(),n.globalAlpha=Math.sin(ge*Math.PI),N(100+ge*67,null,"#63edff",1.5)}),n.restore()}function B(){if(g=0,!S||!t.isConnected)return;let y=t.getBoundingClientRect(),D=i.matches?c[x]:f(-y.top/Math.max(1,y.height-m));if(D===v)return;v=D;let z=D<.106?0:D<.248?1:D<.397?2:D<.535?3:D<.76?4:D<.918?5:6;if(z!==_){_=z,t.querySelector(".opt-label").textContent="0"+(z+1)+"  /  07";let P=document.documentElement.lang.split("-")[0],U=o[P]||o.en,W=P==="zh"?a[z]:P==="en"?r[z]:[U[z],window.anbText("lensCaption")];t.querySelector("h2").textContent=W[0],t.querySelector("p").textContent=W[1],s.forEach(($,tt)=>{$.textContent=U[tt],$.setAttribute("aria-current",String(z===tt))})}t.querySelector(".opt-track i").style.transform="scaleX("+D+")",F(D)}function H(){!g&&S&&(g=requestAnimationFrame(B))}function V(){u=e.clientWidth,m=e.clientHeight,p=Math.min(devicePixelRatio||1,2,2400/Math.max(u,m)),e.width=Math.round(u*p),e.height=Math.round(m*p),v=_=-1,H()}s.forEach((y,D)=>y.addEventListener("click",()=>{if(x=D,i.matches){H();return}let z=t.getBoundingClientRect();window.scrollTo({top:scrollY+z.top+(z.height-m)*c[D],behavior:"smooth"})}));let L=new IntersectionObserver(([y])=>{S=y.isIntersecting,H()},{rootMargin:"250px"});L.observe(t);let O=new ResizeObserver(V);O.observe(e),i.addEventListener("change",V),addEventListener("scroll",H,{passive:!0}),V(),addEventListener("anbiux-language",V),t.disposeOptics=()=>{removeEventListener("anbiux-language",V),L.disconnect(),O.disconnect(),cancelAnimationFrame(g),i.removeEventListener("change",V),removeEventListener("scroll",H)}}Rh(document);document.addEventListener("shopify:section:load",l=>Rh(l.target));document.addEventListener("shopify:section:unload",l=>l.target.querySelector(".optic")?.disposeOptics?.());function Xn(l){if(l===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return l}function Bh(l,t){l.prototype=Object.create(t.prototype),l.prototype.constructor=l,l.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var We={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},or={duration:.5,overwrite:!1,delay:0},xl,ue,Ft,on=1e8,Ct=1/on,hl=Math.PI*2,Od=hl/4,Ud=0,zh=Math.sqrt,Fd=Math.cos,Bd=Math.sin,ne=function(t){return typeof t=="string"},Wt=function(t){return typeof t=="function"},Yn=function(t){return typeof t=="number"},Mo=function(t){return typeof t>"u"},Nn=function(t){return typeof t=="object"},He=function(t){return t!==!1},vl=function(){return typeof window<"u"},ho=function(t){return Wt(t)||ne(t)},kh=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Se=Array.isArray,zd=/random\([^)]+\)/g,kd=/,\s*/g,Ph=/(?:-?\.?\d|\.)+/gi,yl=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Hi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,il=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Sl=/[+-]=-?[.\d]+/,Vd=/[^,'"\[\]\s]+/gi,Gd=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,kt,Ln,ul,Ml,Je={},mo={},Vh,Gh=function(t){return(mo=ds(t,Je))&&Me},bo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ar=function(t,e){return!e&&console.warn(t)},Hh=function(t,e){return t&&(Je[t]=e)&&mo&&(mo[t]=e)||Je},lr=function(){return 0},Hd={suppressEvents:!0,isStart:!0,kill:!1},uo={suppressEvents:!0,kill:!1},Wd={suppressEvents:!0},bl={},fi=[],fl={},Wh,Ve={},sl={},Ih=30,fo=[],Tl="",wl=function(t){var e=t[0],n,i;if(Nn(e)||Wt(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=fo.length;i--&&!fo[i].targetTest(e););n=fo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Rl(t[i],n)))||t.splice(i,1);return t},di=function(t){return t._gsap||wl(an(t))[0]._gsap},El=function(t,e,n){return(n=t[e])&&Wt(n)?t[e]():Mo(n)&&t.getAttribute&&t.getAttribute(e)||n},Pe=function(t,e){return(t=t.split(",")).forEach(e)||t},Xt=function(t){return Math.round(t*1e5)/1e5||0},zt=function(t){return Math.round(t*1e7)/1e7||0},Wi=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Xd=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},go=function(){var t=fi.length,e=fi.slice(0),n,i;for(fl={},fi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Al=function(t){return!!(t._initted||t._startAt||t.add)},Xh=function(t,e,n,i){fi.length&&!ue&&go(),t.render(e,n,i||!!(ue&&e<0&&Al(t))),fi.length&&!ue&&go()},qh=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Vd).length<2?e:ne(t)?t.trim():t},Yh=function(t){return t},Ke=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},qd=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ds=function(t,e){for(var n in e)t[n]=e[n];return t},Lh=function l(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Nn(e[n])?l(t[n]||(t[n]={}),e[n]):e[n]);return t},_o=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ir=function(t){var e=t.parent||kt,n=t.keyframes?qd(Se(t.keyframes)):Ke;if(He(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Yd=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Zh=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t[i],o;if(s)for(o=e[s];r&&r[s]>o;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=r,e.parent=e._dp=t,e},To=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,r=e._next;s?s._next=r:t[n]===e&&(t[n]=r),r?r._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},pi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ki=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Zd=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},dl=function(t,e,n,i){return t._startAt&&(ue?t._startAt.revert(uo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Jd=function l(t){return!t||t._ts&&l(t.parent)},Dh=function(t){return t._repeat?ps(t._tTime,t=t.duration()+t._rDelay)*t:0},ps=function(t,e){var n=Math.floor(t=zt(t/e));return t&&n===t?n-1:n},xo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},wo=function(t){return t._end=zt(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ct)||0))},Eo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=zt(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),wo(t),n._dirty||ki(n,t)),t},Jh=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=xo(t.rawTime(),e),(!e._dur||fr(0,e.totalDuration(),n)-e._tTime>Ct)&&e.render(n,!0)),ki(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ct}},Dn=function(t,e,n,i){return e.parent&&pi(e),e._start=zt((Yn(n)?n:!n&&vo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==kt?rn(t,n,e):t._time)+e._delay),e._end=zt(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zh(t,e,"_first","_last",t._sort?"_start":0),vo(e)||(t._recent=e),i||Jh(t,e),t._ts<0&&Eo(t,t._tTime),t},Kh=function(t,e){return(Je.ScrollTrigger||bo("scrollTrigger",e))&&Je.ScrollTrigger.create(e,t)},$h=function(t,e,n,i,s){if(Ll(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!ue&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Wh!==Ge.frame)return fi.push(t),t._lazy=[s,i],1},Kd=function l(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||l(e))},vo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},$d=function(t,e,n,i){var s=t.ratio,r=e<0||!e&&(!t._start&&Kd(t)&&!(!t._initted&&vo(t))||(t._ts<0||t._dp._ts<0)&&!vo(t))?0:1,o=t._rDelay,a=0,c,h,f;if(o&&t._repeat&&(a=fr(0,t._tDur,e),h=ps(a,o),t._yoyo&&h&1&&(r=1-r),h!==ps(t._tTime,o)&&(s=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==s||ue||i||t._zTime===Ct||!e&&t._zTime){if(!t._initted&&$h(t,e,i,n,a))return;for(f=t._zTime,t._zTime=e||(n?Ct:0),n||(n=e&&!f),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=a,c=t._pt;c;)c.r(r,c.d),c=c._next;e<0&&dl(t,e,n,!0),t._onUpdate&&!n&&Ze(t,"onUpdate"),a&&t._repeat&&!n&&t.parent&&Ze(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&pi(t,1),!n&&!ue&&(Ze(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Qd=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ms=function(t,e,n,i){var s=t._repeat,r=zt(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=r/t._dur),t._dur=r,t._tDur=s?s<0?1e10:zt(r*(s+1)+t._rDelay*s):r,o>0&&!i&&Eo(t,t._tTime=t._tDur*o),t.parent&&wo(t),n||ki(t.parent,t),t},Nh=function(t){return t instanceof ye?ki(t):ms(t,t._dur)},jd={_start:0,endTime:lr,totalDuration:lr},rn=function l(t,e,n){var i=t.labels,s=t._recent||jd,r=t.duration()>=on?s.endTime(!1):t._dur,o,a,c;return ne(e)&&(isNaN(e)||e in i)?(a=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),a==="<"||a===">"?(o>=0&&(e=e.replace(/=/,"")),(a==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=r),i[e]):(a=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(a=a/100*(Se(n)?n[0]:n).totalDuration()),o>1?l(t,e.substr(0,o-1),n)+a:r+a)):e==null?r:+e},sr=function(t,e,n){var i=Yn(e[1]),s=(i?2:1)+(t<2?0:1),r=e[s],o,a;if(i&&(r.duration=e[1]),r.parent=n,t){for(o=r,a=n;a&&!("immediateRender"in o);)o=a.vars.defaults||{},a=He(a.vars.inherit)&&a.parent;r.immediateRender=He(o.immediateRender),t<2?r.runBackwards=1:r.startAt=e[s-1]}return new Kt(e[0],r,e[s+1])},mi=function(t,e){return t||t===0?e(t):e},fr=function(t,e,n){return n<t?t:n>e?e:n},fe=function(t,e){return!ne(t)||!(e=Gd.exec(t))?"":e[1]},tp=function(t,e,n){return mi(n,function(i){return fr(t,e,i)})},pl=[].slice,Qh=function(t,e){return t&&Nn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Nn(t[0]))&&!t.nodeType&&t!==Ln},ep=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return ne(i)&&!e||Qh(i,1)?(s=n).push.apply(s,an(i)):n.push(i)})||n},an=function(t,e,n){return Ft&&!e&&Ft.selector?Ft.selector(t):ne(t)&&!n&&(ul||!gs())?pl.call((e||Ml).querySelectorAll(t),0):Se(t)?ep(t,n):Qh(t)?pl.call(t,0):t?[t]:[]},ml=function(t){return t=an(t)[0]||ar("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return an(e,n.querySelectorAll?n:n===t?ar("Invalid scope")||Ml.createElement("div"):t)}},jh=function(t){return t.sort(function(){return .5-Math.random()})},tu=function(t){if(Wt(t))return t;var e=Nn(t)?t:{each:t},n=Vi(e.ease),i=e.from||0,s=parseFloat(e.base)||0,r={},o=i>0&&i<1,a=isNaN(i)||o,c=e.axis,h=i,f=i;return ne(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&a&&(h=i[0],f=i[1]),function(d,u,m){var p=(m||e).length,g=r[p],_,x,S,v,M,w,b,A,E;if(!g){if(E=e.grid==="auto"?0:(e.grid||[1,on])[1],!E){for(b=-on;b<(b=m[E++].getBoundingClientRect().left)&&E<p;);E<p&&E--}for(g=r[p]=[],_=a?Math.min(E,p)*h-.5:i%E,x=E===on?0:a?p*f/E-.5:i/E|0,b=0,A=on,w=0;w<p;w++)S=w%E-_,v=x-(w/E|0),g[w]=M=c?Math.abs(c==="y"?v:S):zh(S*S+v*v),M>b&&(b=M),M<A&&(A=M);i==="random"&&jh(g),g.max=b-A,g.min=A,g.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(E>p?p-1:c?c==="y"?p/E:E:Math.max(E,p/E))||0)*(i==="edges"?-1:1),g.b=p<0?s-p:s,g.u=fe(e.amount||e.each)||0,n=n&&p<0?pp(n):n}return p=(g[d]-g.min)/g.max||0,zt(g.b+(n?n(p):p)*g.v)+g.u}},gl=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=zt(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Yn(n)?0:fe(n))}},eu=function(t,e){var n=Se(t),i,s;return!n&&Nn(t)&&(i=n=t.radius||on,t.values?(t=an(t.values),(s=!Yn(t[0]))&&(i*=i)):t=gl(t.increment)),mi(e,n?Wt(t)?function(r){return s=t(r),Math.abs(s-r)<=i?s:r}:function(r){for(var o=parseFloat(s?r.x:r),a=parseFloat(s?r.y:0),c=on,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-o,u=t[f].y-a,d=d*d+u*u):d=Math.abs(t[f]-o),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:r,s||h===r||Yn(r)?h:h+fe(r)}:gl(t))},nu=function(t,e,n,i){return mi(Se(t)?!e:n===!0?!!(n=0):!i,function(){return Se(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},np=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,r){return r(s)},i)}},ip=function(t,e){return function(n){return t(parseFloat(n))+(e||fe(n))}},sp=function(t,e,n){return su(t,e,0,1,n)},iu=function(t,e,n){return mi(n,function(i){return t[~~e(i)]})},rp=function l(t,e,n){var i=e-t;return Se(t)?iu(t,l(0,t.length),e):mi(n,function(s){return(i+(s-t)%i)%i+t})},op=function l(t,e,n){var i=e-t,s=i*2;return Se(t)?iu(t,l(0,t.length-1),e):mi(n,function(r){return r=(s+(r-t)%s)%s||0,t+(r>i?s-r:r)})},_s=function(t){return t.replace(zd,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(kd);return nu(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},su=function(t,e,n,i,s){var r=e-t,o=i-n;return mi(s,function(a){return n+((a-t)/r*o||0)})},ap=function l(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var r=ne(t),o={},a,c,h,f,d;if(n===!0&&(i=1)&&(n=null),r)t={p:t},e={p:e};else if(Se(t)&&!Se(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(l(t[c-1],t[c]));f--,s=function(m){m*=f;var p=Math.min(d,~~m);return h[p](m-p)},n=e}else i||(t=ds(Se(t)?[]:{},t));if(!h){for(a in e)Pl.call(o,t,a,"get",e[a]);s=function(m){return Ol(m,o)||(r?t.p:t)}}}return mi(n,s)},Oh=function(t,e,n){var i=t.labels,s=on,r,o,a;for(r in i)o=i[r]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(a=r,s=o);return a},Ze=function(t,e,n){var i=t.vars,s=i[e],r=Ft,o=t._ctx,a,c,h;if(s)return a=i[e+"Params"],c=i.callbackScope||t,n&&fi.length&&go(),o&&(Ft=o),h=a?s.apply(c,a):s.call(c),Ft=r,h},er=function(t){return pi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ue),t.progress()<1&&Ze(t,"onInterrupt"),t},fs,ru=[],ou=function(t){if(t)if(t=!t.name&&t.default||t,vl()||t.headless){var e=t.name,n=Wt(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:lr,render:Ol,add:Pl,kill:Tp,modifier:bp,rawVars:0},r={targetTest:0,get:0,getSetter:Ao,aliases:{},register:0};if(gs(),t!==i){if(Ve[e])return;Ke(i,Ke(_o(t,s),r)),ds(i.prototype,ds(s,_o(t,r))),Ve[i.prop=e]=i,t.targetTest&&(fo.push(i),bl[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Hh(e,i),t.register&&t.register(Me,i,Ie)}else ru.push(t)},It=255,nr={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},rl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*It+.5|0},au=function(t,e,n){var i=t?Yn(t)?[t>>16,t>>8&It,t&It]:0:nr.black,s,r,o,a,c,h,f,d,u,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),nr[t])i=nr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),r=t.charAt(2),o=t.charAt(3),t="#"+s+s+r+r+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&It,i&It,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&It,t&It]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(Ph),!e)a=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,r=h<=.5?h*(c+1):h+c-h*c,s=h*2-r,i.length>3&&(i[3]*=1),i[0]=rl(a+1/3,s,r),i[1]=rl(a,s,r),i[2]=rl(a-1/3,s,r);else if(~t.indexOf("="))return i=t.match(yl),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ph)||nr.transparent;i=i.map(Number)}return e&&!m&&(s=i[0]/It,r=i[1]/It,o=i[2]/It,f=Math.max(s,r,o),d=Math.min(s,r,o),h=(f+d)/2,f===d?a=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),a=f===s?(r-o)/u+(r<o?6:0):f===r?(o-s)/u+2:(s-r)/u+4,a*=60),i[0]=~~(a+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},lu=function(t){var e=[],n=[],i=-1;return t.split(qn).forEach(function(s){var r=s.match(Hi)||[];e.push.apply(e,r),n.push(i+=r.length+1)}),e.c=n,e},Uh=function(t,e,n){var i="",s=(t+i).match(qn),r=e?"hsla(":"rgba(",o=0,a,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=au(d,e,1))&&r+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=lu(t),a=n.c,a.join(i)!==h.c.join(i)))for(c=t.replace(qn,"1").split(Hi),f=c.length-1;o<f;o++)i+=c[o]+(~a.indexOf(o)?s.shift()||r+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(qn),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},qn=(function(){var l="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in nr)l+="|"+t+"\\b";return new RegExp(l+")","gi")})(),lp=/hsl[a]?\(/,Cl=function(t){var e=t.join(" "),n;if(qn.lastIndex=0,qn.test(e))return n=lp.test(e),t[1]=Uh(t[1],n),t[0]=Uh(t[0],n,lu(t[1])),!0},cr,Ge=(function(){var l=Date.now,t=500,e=33,n=l(),i=n,s=1e3/240,r=s,o=[],a,c,h,f,d,u,m=function p(g){var _=l()-i,x=g===!0,S,v,M,w;if((_>t||_<0)&&(n+=_-e),i+=_,M=i-n,S=M-r,(S>0||x)&&(w=++f.frame,d=M-f.time*1e3,f.time=M=M/1e3,r+=S+(S>=s?0:s-S),v=1),x||(a=c(p)),v)for(u=0;u<o.length;u++)o[u](M,d,w,g)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){Vh&&(!ul&&vl()&&(Ln=ul=window,Ml=Ln.document||{},Je.gsap=Me,(Ln.gsapVersions||(Ln.gsapVersions=[])).push(Me.version),Gh(mo||Ln.GreenSockGlobals||!Ln.gsap&&Ln||{}),ru.forEach(ou)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,a&&f.sleep(),c=h||function(g){return setTimeout(g,r-f.time*1e3+1|0)},cr=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(a),cr=0,c=lr},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){s=1e3/(g||240),r=f.time*1e3+s},add:function(g,_,x){var S=_?function(v,M,w,b){g(v,M,w,b),f.remove(S)}:g;return f.remove(g),o[x?"unshift":"push"](S),gs(),S},remove:function(g,_){~(_=o.indexOf(g))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},f})(),gs=function(){return!cr&&Ge.wake()},Mt={},cp=/^[\d.\-M][\d.\-,\s]/,hp=/["']/g,up=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,r=n.length,o,a,c;s<r;s++)a=n[s],o=s!==r-1?a.lastIndexOf(","):a.length,c=a.substr(0,o),e[i]=isNaN(c)?c.replace(hp,"").trim():+c,i=a.substr(o+1).trim();return e},fp=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},dp=function(t){var e=(t+"").split("("),n=Mt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[up(e[1])]:fp(t).split(",").map(qh)):Mt._CE&&cp.test(t)?Mt._CE("",t):n},pp=function(t){return function(e){return 1-t(1-e)}},Vi=function(t,e){return t&&(Wt(t)?t:Mt[t]||dp(t))||e},Xi=function(t,e,n,i){n===void 0&&(n=function(a){return 1-e(1-a)}),i===void 0&&(i=function(a){return a<.5?e(a*2)/2:1-e((1-a)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},r;return Pe(t,function(o){Mt[o]=Je[o]=s,Mt[r=o.toLowerCase()]=n;for(var a in s)Mt[r+(a==="easeIn"?".in":a==="easeOut"?".out":".inOut")]=Mt[o+"."+a]=s[a]}),s},cu=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ol=function l(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),r=s/hl*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*Bd((h-r)*s)+1},a=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:cu(o);return s=hl/s,a.config=function(c,h){return l(t,c,h)},a},al=function l(t,e){e===void 0&&(e=1.70158);var n=function(r){return r?--r*r*((e+1)*r+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:cu(n);return i.config=function(s){return l(t,s)},i};Pe("Linear,Quad,Cubic,Quart,Quint,Strong",function(l,t){var e=t<5?t+1:t;Xi(l+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Mt.Linear.easeNone=Mt.none=Mt.Linear.easeIn;Xi("Elastic",ol("in"),ol("out"),ol());(function(l,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?l*o*o:o<n?l*Math.pow(o-1.5/t,2)+.75:o<i?l*(o-=2.25/t)*o+.9375:l*Math.pow(o-2.625/t,2)+.984375};Xi("Bounce",function(r){return 1-s(1-r)},s)})(7.5625,2.75);Xi("Expo",function(l){return Math.pow(2,10*(l-1))*l+l*l*l*l*l*l*(1-l)});Xi("Circ",function(l){return-(zh(1-l*l)-1)});Xi("Sine",function(l){return l===1?1:-Fd(l*Od)+1});Xi("Back",al("in"),al("out"),al());Mt.SteppedEase=Mt.steps=Je.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,r=1-Ct;return function(o){return((i*fr(0,r,o)|0)+s)*n}}};or.ease=Mt["quad.out"];Pe("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(l){return Tl+=l+","+l+"Params,"});var Rl=function(t,e){this.id=Ud++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:El,this.set=e?e.getSetter:Ao},hr=(function(){function l(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ms(this,+e.duration,1,1),this.data=e.data,Ft&&(this._ctx=Ft,Ft.data.push(this)),cr||Ge.wake()}var t=l.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ms(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(gs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Eo(this,n),!s._dp||s.parent||Jh(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Dn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ct||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Xh(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ps(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ct?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?xo(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ct?0:this._rts;var o=this.totalDuration();return(r!==this._rts<0||s>0&&s<o)&&this.totalTime(fr(-Math.abs(this._delay),o,s),i!==!1),wo(this),Zd(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{gs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ct,r;if(s)for(this._tTime-=Ct,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=i+Ct){s=!1;break}r=r._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=zt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Dn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(He(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?xo(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Wd);var i=ue;return ue=n,Al(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ue=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Nh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Nh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(rn(this,n),He(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,He(i)),this._dur||(this._zTime=-Ct),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ct:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ct,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ct)},t.eventCallback=function(n,i,s){var r=this.vars;return arguments.length>1?(i?(r[n]=i,s&&(r[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete r[n],this):r[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(r){var o=Wt(n)?n:Yh,a=function(){var h=i.then;i.then=null,s&&s(),Wt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),r(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){er(this)},l})();Ke(hr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ct,_prom:0,_ps:!1,_rts:1});var ye=(function(l){Bh(t,l);function t(n,i){var s;return n===void 0&&(n={}),s=l.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=He(n.sortChildren),kt&&Dn(n.parent||kt,Xn(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Kh(Xn(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,r){return sr(0,arguments,this),this},e.from=function(i,s,r){return sr(1,arguments,this),this},e.fromTo=function(i,s,r,o){return sr(2,arguments,this),this},e.set=function(i,s,r){return s.duration=0,s.parent=this,ir(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(i,s,rn(this,r),1),this},e.call=function(i,s,r){return Dn(this,Kt.delayedCall(0,i,s),r)},e.staggerTo=function(i,s,r,o,a,c,h){return r.duration=s,r.stagger=r.stagger||o,r.onComplete=c,r.onCompleteParams=h,r.parent=this,new Kt(i,r,rn(this,a)),this},e.staggerFrom=function(i,s,r,o,a,c,h){return r.runBackwards=1,ir(r).immediateRender=He(r.immediateRender),this.staggerTo(i,s,r,o,a,c,h)},e.staggerFromTo=function(i,s,r,o,a,c,h,f){return o.startAt=r,ir(o).immediateRender=He(o.immediateRender),this.staggerTo(i,s,o,a,c,h,f)},e.render=function(i,s,r){var o=this._time,a=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:zt(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,m,p,g,_,x,S,v,M,w,b;if(this!==kt&&h>a&&i>=0&&(h=a),h!==this._tTime||r||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),d=h,v=this._start,S=this._ts,_=!S,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,r);if(d=zt(h%g),h===a?(p=this._repeat,d=c):(M=zt(h/g),p=~~M,p&&p===M&&(d=c,p--),d>c&&(d=c)),M=ps(this._tTime,g),!o&&this._tTime&&M!==p&&this._tTime-M*g-this._dur<=0&&(M=p),w&&p&1&&(d=c-d,b=1),p!==M&&!this._lock){var A=w&&M&1,E=A===(w&&p&1);if(p<M&&(A=!A),o=A?0:h%c?c:h,this._lock=1,this.render(o||(b?0:zt(p*g)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&Ze(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,M=p),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,a=this._tDur,E&&(this._lock=2,o=A?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Qd(this,zt(o),zt(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!M&&(Ze(this,"onStart"),this._tTime!==h))return this;if(d>=o&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||d>=u._start)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,r),d!==this._time||!this._ts&&!_){x=0,m&&(h+=this._zTime=-Ct);break}}u=m}else{u=this._last;for(var T=i<0?i:d;u;){if(m=u._prev,(u._act||T<=u._end)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(T-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(T-u._start)*u._ts,s,r||ue&&Al(u)),d!==this._time||!this._ts&&!_){x=0,m&&(h+=this._zTime=T?-Ct:Ct);break}}u=m}}if(x&&!s&&(this.pause(),x.render(d>=o?0:-Ct)._zTime=d>=o?1:-1,this._ts))return this._start=v,wo(this),this.render(i,s,r);this._onUpdate&&!s&&Ze(this,"onUpdate",!0),(h===a&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===a&&this._ts>0||!h&&this._ts<0)&&pi(this,1),!s&&!(i<0&&!o)&&(h||o||!a)&&(Ze(this,h===a&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<a&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var r=this;if(Yn(s)||(s=rn(this,s,i)),!(i instanceof hr)){if(Se(i))return i.forEach(function(o){return r.add(o,s)}),this;if(ne(i))return this.addLabel(i,s);if(Wt(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Dn(this,i,s):this},e.getChildren=function(i,s,r,o){i===void 0&&(i=!0),s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=-on);for(var a=[],c=this._first;c;)c._start>=o&&(c instanceof Kt?s&&a.push(c):(r&&a.push(c),i&&a.push.apply(a,c.getChildren(!0,s,r)))),c=c._next;return a},e.getById=function(i){for(var s=this.getChildren(1,1,1),r=s.length;r--;)if(s[r].vars.id===i)return s[r]},e.remove=function(i){return ne(i)?this.removeLabel(i):Wt(i)?this.killTweensOf(i):(i.parent===this&&To(this,i),i===this._recent&&(this._recent=this._last),ki(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(Ge.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),l.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=rn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,r){var o=Kt.delayedCall(0,s||lr,r);return o.data="isPause",this._hasPause=1,Dn(this,o,rn(this,i))},e.removePause=function(i){var s=this._first;for(i=rn(this,i);s;)s._start===i&&s.data==="isPause"&&pi(s),s=s._next},e.killTweensOf=function(i,s,r){for(var o=this.getTweensOf(i,r),a=o.length;a--;)ui!==o[a]&&o[a].kill(i,s);return this},e.getTweensOf=function(i,s){for(var r=[],o=an(i),a=this._first,c=Yn(s),h;a;)a instanceof Kt?Xd(a._targets,o)&&(c?(!ui||a._initted&&a._ts)&&a.globalTime(0)<=s&&a.globalTime(a.totalDuration())>s:!s||a.isActive())&&r.push(a):(h=a.getTweensOf(o,s)).length&&r.push.apply(r,h),a=a._next;return r},e.tweenTo=function(i,s){s=s||{};var r=this,o=rn(r,i),a=s,c=a.startAt,h=a.onStart,f=a.onStartParams,d=a.immediateRender,u,m=Kt.to(r,Ke({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale())||Ct,onStart:function(){if(r.pause(),!u){var g=s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale());m._dur!==g&&ms(m,g,0,1).render(m._time,!0,!0),u=1}h&&h.apply(m,f||[])}},s));return d?m.render(0):m},e.tweenFromTo=function(i,s,r){return this.tweenTo(s,Ke({startAt:{time:rn(this,i)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Oh(this,rn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Oh(this,rn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ct)},e.shiftChildren=function(i,s,r){r===void 0&&(r=0);var o=this._first,a=this.labels,c;for(i=zt(i);o;)o._start>=r&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in a)a[c]>=r&&(a[c]+=i);return ki(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return l.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,r;s;)r=s._next,this.remove(s),s=r;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ki(this)},e.totalDuration=function(i){var s=0,r=this,o=r._last,a=on,c,h,f;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-i:i));if(r._dirty){for(f=r.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>a&&r._sort&&o._ts&&!r._lock?(r._lock=1,Dn(r,o,h-o._delay,1)._lock=0):a=h,h<0&&o._ts&&(s-=h,(!f&&!r._dp||f&&f.smoothChildTiming)&&(r._start+=zt(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),a=0),o._end>s&&o._ts&&(s=o._end),o=c;ms(r,r===kt&&r._time>s?r._time:s,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(i){if(kt._ts&&(Xh(kt,xo(i,kt)),Wh=Ge.frame),Ge.frame>=Ih){Ih+=We.autoSleep||120;var s=kt._first;if((!s||!s._ts)&&We.autoSleep&&Ge._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ge.sleep()}}},t})(hr);Ke(ye.prototype,{_lock:0,_hasPause:0,_forcing:0});var mp=function(t,e,n,i,s,r,o){var a=new Ie(this._pt,t,e,0,1,Nl,null,s),c=0,h=0,f,d,u,m,p,g,_,x;for(a.b=n,a.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=_s(i)),r&&(x=[n,i],r(x,t,e),n=x[0],i=x[1]),d=n.match(il)||[];f=il.exec(i);)m=f[0],p=i.substring(c,f.index),u?u=(u+1)%5:p.substr(-5)==="rgba("&&(u=1),m!==d[h++]&&(g=parseFloat(d[h-1])||0,a._pt={_next:a._pt,p:p||h===1?p:",",s:g,c:m.charAt(1)==="="?Wi(g,m)-g:parseFloat(m)-g,m:u&&u<4?Math.round:0},c=il.lastIndex);return a.c=c<i.length?i.substring(c,i.length):"",a.fp=o,(Sl.test(i)||_)&&(a.e=0),this._pt=a,a},Pl=function(t,e,n,i,s,r,o,a,c,h){Wt(i)&&(i=i(s||0,t,r));var f=t[e],d=n!=="get"?n:Wt(f)?c?t[e.indexOf("set")||!Wt(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Wt(f)?c?yp:uu:Dl,m;if(ne(i)&&(~i.indexOf("random(")&&(i=_s(i)),i.charAt(1)==="="&&(m=Wi(d,i)+(fe(d)||0),(m||m===0)&&(i=m))),!h||d!==i||_l)return!isNaN(d*i)&&i!==""?(m=new Ie(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?Mp:fu,0,u),c&&(m.fp=c),o&&m.modifier(o,this,t),this._pt=m):(!f&&!(e in t)&&bo(e,i),mp.call(this,t,e,d,i,u,a||We.stringFilter,c))},gp=function(t,e,n,i,s){if(Wt(t)&&(t=rr(t,s,e,n,i)),!Nn(t)||t.style&&t.nodeType||Se(t)||kh(t))return ne(t)?rr(t,s,e,n,i):t;var r={},o;for(o in t)r[o]=rr(t[o],s,e,n,i);return r},Il=function(t,e,n,i,s,r){var o,a,c,h;if(Ve[t]&&(o=new Ve[t]).init(s,o.rawVars?e[t]:gp(e[t],i,s,r,n),n,i,r)!==!1&&(n._pt=a=new Ie(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==fs))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=a;return o},ui,_l,Ll=function l(t,e,n){var i=t.vars,s=i.ease,r=i.startAt,o=i.immediateRender,a=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,m=t._dur,p=t._startAt,g=t._targets,_=t.parent,x=_&&_.data==="nested"?_.vars.targets:g,S=t._overwrite==="auto"&&!xl,v=t.timeline,M=i.easeReverse||f,w,b,A,E,T,N,C,k,F,B,H,V,L;if(v&&(!d||!s)&&(s="none"),t._ease=Vi(s,or.ease),t._rEase=M&&(Vi(M)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(k=g[0]?di(g[0]).harness:0,V=k&&i[k.prop],w=_o(i,bl),p&&(p._zTime<0&&p.progress(1),e<0&&h&&o&&!u?p.render(-1,!0):p.revert(h&&m?uo:Hd),p._lazy=0),r){if(pi(t._startAt=Kt.set(g,Ke({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!p&&He(a),startAt:null,delay:0,onUpdate:c&&function(){return Ze(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ue||!o&&!u)&&t._startAt.revert(uo),o&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!p){if(e&&(o=!1),A=Ke({overwrite:!1,data:"isFromStart",lazy:o&&!p&&He(a),immediateRender:o,stagger:0,parent:_},w),V&&(A[k.prop]=V),pi(t._startAt=Kt.set(g,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ue?t._startAt.revert(uo):t._startAt.render(-1,!0)),t._zTime=e,!o)l(t._startAt,Ct,Ct);else if(!e)return}for(t._pt=t._ptCache=0,a=m&&He(a)||a&&!m,b=0;b<g.length;b++){if(T=g[b],C=T._gsap||wl(g)[b]._gsap,t._ptLookup[b]=B={},fl[C.id]&&fi.length&&go(),H=x===g?b:x.indexOf(T),k&&(F=new k).init(T,V||w,t,H,x)!==!1&&(t._pt=E=new Ie(t._pt,T,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(O){B[O]=E}),F.priority&&(N=1)),!k||V)for(A in w)Ve[A]&&(F=Il(A,w,t,H,T,x))?F.priority&&(N=1):B[A]=E=Pl.call(t,T,A,"get",w[A],H,x,0,i.stringFilter);t._op&&t._op[b]&&t.kill(T,t._op[b]),S&&t._pt&&(ui=t,kt.killTweensOf(T,B,t.globalTime(e)),L=!t.parent,ui=0),t._pt&&a&&(fl[C.id]=1)}N&&Ul(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!L,d&&e<=0&&v.render(on,!0,!0)},_p=function(t,e,n,i,s,r,o,a){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return _l=1,t.vars[e]="+=0",Ll(t,o),_l=0,a?ar(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+r*h.c,h.c=n-h.s,f.e&&(f.e=Xt(n)+fe(f.e)),f.b&&(f.b=h.s+fe(f.b))},xp=function(t,e){var n=t[0]?di(t[0]).harness:0,i=n&&n.aliases,s,r,o,a;if(!i)return e;s=ds({},e);for(r in i)if(r in s)for(a=i[r].split(","),o=a.length;o--;)s[a[o]]=s[r];return s},vp=function(t,e,n,i){var s=e.ease||i||"power1.inOut",r,o;if(Se(e))o=n[t]||(n[t]=[]),e.forEach(function(a,c){return o.push({t:c/(e.length-1)*100,v:a,e:s})});else for(r in e)o=n[r]||(n[r]=[]),r==="ease"||o.push({t:parseFloat(t),v:e[r],e:s})},rr=function(t,e,n,i,s){return Wt(t)?t.call(e,n,i,s):ne(t)&&~t.indexOf("random(")?_s(t):t},yo=Tl+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",hu={};Pe(yo+",id,stagger,delay,duration,paused,scrollTrigger",function(l){return hu[l]=1});yo=yo.split(",");var Kt=(function(l){Bh(t,l);function t(n,i,s,r){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=l.call(this,r?i:ir(i))||this;var a=o.vars,c=a.duration,h=a.delay,f=a.immediateRender,d=a.stagger,u=a.overwrite,m=a.keyframes,p=a.defaults,g=a.scrollTrigger,_=i.parent||kt,x=(Se(n)||kh(n)?Yn(n[0]):"length"in i)?[n]:an(n),S,v,M,w,b,A,E,T;if(o._targets=x.length?wl(x):ar("GSAP target "+n+" not found. https://gsap.com",!We.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,m||d||ho(c)||ho(h)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(S=o.timeline=new ye({data:"nested",defaults:p||{},targets:_&&_.data==="nested"?_.vars.targets:x}),S.kill(),S.parent=S._dp=Xn(o),S._start=0,d||ho(c)||ho(h)){if(w=x.length,E=d&&tu(d),Nn(d))for(b in d)~yo.indexOf(b)&&(T||(T={}),T[b]=d[b]);for(v=0;v<w;v++)M=_o(i,hu),M.stagger=0,N&&(M.easeReverse=N),T&&ds(M,T),A=x[v],M.duration=+rr(c,Xn(o),v,A,x),M.delay=(+rr(h,Xn(o),v,A,x)||0)-o._delay,!d&&w===1&&M.delay&&(o._delay=h=M.delay,o._start+=h,M.delay=0),S.to(A,M,E?E(v,A,x):0),S._ease=Mt.none;S.duration()?c=h=0:o.timeline=0}else if(m){ir(Ke(S.vars.defaults,{ease:"none"})),S._ease=Vi(m.ease||i.ease||"none");var C=0,k,F,B;if(Se(m))m.forEach(function(H){return S.to(x,H,">")}),S.duration();else{M={};for(b in m)b==="ease"||b==="easeEach"||vp(b,m[b],M,m.easeEach);for(b in M)for(k=M[b].sort(function(H,V){return H.t-V.t}),C=0,v=0;v<k.length;v++)F=k[v],B={ease:F.e,duration:(F.t-(v?k[v-1].t:0))/100*c},B[b]=F.v,S.to(x,B,C),C+=B.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return u===!0&&!xl&&(ui=Xn(o),kt.killTweensOf(x),ui=0),Dn(_,Xn(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!m&&o._start===zt(_._time)&&He(f)&&Jd(Xn(o))&&_.data!=="nested")&&(o._tTime=-Ct,o.render(Math.max(0,-h)||0)),g&&Kh(Xn(o),g),o}var e=t.prototype;return e.render=function(i,s,r){var o=this._time,a=this._tDur,c=this._dur,h=i<0,f=i>a-Ct&&!h?a:i<Ct?0:i,d,u,m,p,g,_,x,S;if(!c)$d(this,i,s,r);else if(f!==this._tTime||!i||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,S=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(p*100+i,s,r);if(d=zt(f%p),f===a?(m=this._repeat,d=c):(g=zt(f/p),m=~~g,m&&m===g?(d=c,m--):d>c&&(d=c)),_=this._yoyo&&m&1,_&&(d=c-d),g=ps(this._tTime,p),d===o&&!r&&this._initted&&m===g)return this._tTime=f,this;m!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==p&&this._initted&&(this._lock=r=1,this.render(zt(p*m),!0).invalidate()._lock=0)}if(!this._initted){if($h(this,h?i:d,r,s,f))return this._tTime=0,this;if(o!==this._time&&!(r&&this.vars.repeatRefresh&&m!==g))return this;if(c!==this._dur)return this.render(i,s,r)}if(this._rEase){var v=d<o;if(v!==this._inv){var M=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(v?-1:1)/M:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!g&&(Ze(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(x,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(d/this._dur),s,r)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&dl(this,i,s,r),Ze(this,"onUpdate")),this._repeat&&m!==g&&this.vars.onRepeat&&!s&&this.parent&&Ze(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&dl(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&pi(this,1),!s&&!(h&&!o)&&(f||o||_)&&(Ze(this,f===a?"onComplete":"onReverseComplete",!0),this._prom&&!(f<a&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),l.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,r,o,a){cr||Ge.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Ll(this,c),h=this._ease(c/this._dur),_p(this,i,s,r,o,h,c,a)?this.resetTo(i,s,r,o,1):(Eo(this,0),this.parent||Zh(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?er(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ue),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ui&&ui.vars.overwrite!==!0)._first||er(this),this.parent&&r!==this.timeline.totalDuration()&&ms(this,this._dur*this.timeline._tDur/r,0,1),this}var o=this._targets,a=i?an(i):o,c=this._ptLookup,h=this._pt,f,d,u,m,p,g,_;if((!s||s==="all")&&Yd(o,a))return s==="all"&&(this._pt=0),er(this);for(f=this._op=this._op||[],s!=="all"&&(ne(s)&&(p={},Pe(s,function(x){return p[x]=1}),s=p),s=xp(o,s)),_=o.length;_--;)if(~a.indexOf(o[_])){d=c[_],s==="all"?(f[_]=s,m=d,u={}):(u=f[_]=f[_]||{},m=s);for(p in m)g=d&&d[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&To(this,g,"_pt"),delete d[p]),u!=="all"&&(u[p]=1)}return this._initted&&!this._pt&&h&&er(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return sr(1,arguments)},t.delayedCall=function(i,s,r,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:o})},t.fromTo=function(i,s,r){return sr(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,r){return kt.killTweensOf(i,s,r)},t})(hr);Ke(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Pe("staggerTo,staggerFrom,staggerFromTo",function(l){Kt[l]=function(){var t=new ye,e=pl.call(arguments,0);return e.splice(l==="staggerFromTo"?5:4,0,0),t[l].apply(t,e)}});var Dl=function(t,e,n){return t[e]=n},uu=function(t,e,n){return t[e](n)},yp=function(t,e,n,i){return t[e](i.fp,n)},Sp=function(t,e,n){return t.setAttribute(e,n)},Ao=function(t,e){return Wt(t[e])?uu:Mo(t[e])&&t.setAttribute?Sp:Dl},fu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Mp=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Nl=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Ol=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},bp=function(t,e,n,i){for(var s=this._pt,r;s;)r=s._next,s.p===i&&s.modifier(t,e,n),s=r},Tp=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?To(this,e,"_pt"):e.dep||(n=1),e=i;return!n},wp=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Ul=function(t){for(var e=t._pt,n,i,s,r;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:r)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:r=e,e=n}t._pt=s},Ie=(function(){function l(e,n,i,s,r,o,a,c,h){this.t=n,this.s=s,this.c=r,this.p=i,this.r=o||fu,this.d=a||this,this.set=c||Dl,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=l.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=wp,this.m=n,this.mt=s,this.tween=i},l})();Pe(Tl+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(l){return bl[l]=1});Je.TweenMax=Je.TweenLite=Kt;Je.TimelineLite=Je.TimelineMax=ye;kt=new ye({sortChildren:!1,defaults:or,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});We.stringFilter=Cl;var Gi=[],po={},Ep=[],Fh=0,Ap=0,ll=function(t){return(po[t]||Ep).map(function(e){return e()})},ur=function(){var t=Date.now(),e=[];t-Fh>2&&(ll("matchMediaInit"),Gi.forEach(function(n){var i=n.queries,s=n.conditions,r,o,a,c;for(o in i)r=Ln.matchMedia(i[o]).matches,r&&(a=1),r!==s[o]&&(s[o]=r,c=1);c&&(n.revert(),a&&e.push(n))}),ll("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Fh=t,ll("matchMedia"))},du=(function(){function l(e,n){this.selector=n&&ml(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Ap++,e&&this.add(e)}var t=l.prototype;return t.add=function(n,i,s){Wt(n)&&(s=i,i=n,n=Wt);var r=this,o=function(){var c=Ft,h=r.selector,f;return c&&c!==r&&c.data.push(r),s&&(r.selector=ml(s)),Ft=r,f=i.apply(r,arguments),Wt(f)&&r._r.push(f),Ft=c,r.selector=h,r.isReverted=!1,f};return r.last=o,n===Wt?o(r,function(a){return r.add(null,a)}):n?r[n]=o:o},t.ignore=function(n){var i=Ft;Ft=null,n(this),Ft=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof l?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),a=s.data.length,c;a--;)c=s.data[a],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),a=s.data.length;a--;)c=s.data[a],c instanceof ye?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var r=Gi.length;r--;)Gi[r].id===this.id&&Gi.splice(r,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ur):o.removeEventListener("change",ur)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},l})(),Cp=(function(){function l(e){this.contexts=[],this.scope=e,Ft&&Ft.data.push(this)}var t=l.prototype;return t.add=function(n,i,s){Nn(n)||(n={matches:n});var r=new du(0,s||this.scope),o=r.conditions={},a,c,h;Ft&&!r.selector&&(r.selector=Ft.selector),this.contexts.push(r),i=r.add("onMatch",i),r.queries=n;for(c in n)c==="all"?h=1:(a=Ln.matchMedia(n[c]),a&&(Gi.indexOf(r)<0&&Gi.push(r),(o[c]=a.matches)&&(h=1),a.addListener?a.addListener(ur):a.addEventListener("change",ur),(r._mqs||(r._mqs=[])).push(a)));return h&&i(r,function(f){return r.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},l})(),So={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return ou(i)})},timeline:function(t){return new ye(t)},getTweensOf:function(t,e){return kt.getTweensOf(t,e)},getProperty:function(t,e,n,i){ne(t)&&(t=an(t)[0]);var s=di(t||{}).get,r=n?Yh:qh;return n==="native"&&(n=""),t&&(e?r((Ve[e]&&Ve[e].get||s)(t,e,n,i)):function(o,a,c){return r((Ve[o]&&Ve[o].get||s)(t,o,a,c))})},quickSetter:function(t,e,n){if(t=an(t),t.length>1){var i=t.map(function(h){return Me.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var r=Ve[e],o=di(t),a=o.harness&&(o.harness.aliases||{})[e]||e,c=r?function(h){var f=new r;fs._pt=0,f.init(t,n?h+n:h,fs,0,[t]),f.render(1,f),fs._pt&&Ol(1,fs)}:o.set(t,a);return r?c:function(h){return c(t,a,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=Me.to(t,Ke((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),r=function(a,c,h){return s.resetTo(e,a,c,h)};return r.tween=s,r},isTweening:function(t){return kt.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Vi(t.ease,or.ease)),Lh(or,t||{})},config:function(t){return Lh(We,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,r=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Ve[o]&&!Je[o]&&ar(e+" effect requires "+o+" plugin.")}),sl[e]=function(o,a,c){return n(an(o),Ke(a||{},s),c)},r&&(ye.prototype[e]=function(o,a,c){return this.add(sl[e](o,Nn(a)?a:(c=a)&&{},this),c)})},registerEase:function(t,e){Mt[t]=Vi(e)},parseEase:function(t,e){return arguments.length?Vi(t,e):Mt},getById:function(t){return kt.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new ye(t),i,s;for(n.smoothChildTiming=He(t.smoothChildTiming),kt.remove(n),n._dp=0,n._time=n._tTime=kt._time,i=kt._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Dn(n,i,i._start-i._delay),i=s;return Dn(kt,n,0),n},context:function(t,e){return t?new du(t,e):Ft},matchMedia:function(t){return new Cp(t)},matchMediaRefresh:function(){return Gi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ur()},addEventListener:function(t,e){var n=po[t]||(po[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=po[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:rp,wrapYoyo:op,distribute:tu,random:nu,snap:eu,normalize:sp,getUnit:fe,clamp:tp,splitColor:au,toArray:an,selector:ml,mapRange:su,pipe:np,unitize:ip,interpolate:ap,shuffle:jh},install:Gh,effects:sl,ticker:Ge,updateRoot:ye.updateRoot,plugins:Ve,globalTimeline:kt,core:{PropTween:Ie,globals:Hh,Tween:Kt,Timeline:ye,Animation:hr,getCache:di,_removeLinkedListItem:To,reverting:function(){return ue},context:function(t){return t&&Ft&&(Ft.data.push(t),t._ctx=Ft),Ft},suppressOverwrites:function(t){return xl=t}}};Pe("to,from,fromTo,delayedCall,set,killTweensOf",function(l){return So[l]=Kt[l]});Ge.add(ye.updateRoot);fs=So.to({},{duration:0});var Rp=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Pp=function(t,e){var n=t._targets,i,s,r;for(i in e)for(s=n.length;s--;)r=t._ptLookup[s][i],r&&(r=r.d)&&(r._pt&&(r=Rp(r,i)),r&&r.modifier&&r.modifier(e[i],t,n[s],i))},cl=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,r){r._onInit=function(o){var a,c;if(ne(s)&&(a={},Pe(s,function(h){return a[h]=1}),s=a),e){a={};for(c in s)a[c]=e(s[c]);s=a}Pp(o,s)}}}},Me=So.registerPlugin({name:"attr",init:function(t,e,n,i,s){var r,o,a;this.tween=n;for(r in e)a=t.getAttribute(r)||"",o=this.add(t,"setAttribute",(a||0)+"",e[r],i,s,0,0,r),o.op=r,o.b=a,this._props.push(r)},render:function(t,e){for(var n=e._pt;n;)ue?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},cl("roundProps",gl),cl("modifiers"),cl("snap",eu))||So;Kt.version=ye.version=Me.version="3.15.1";Vh=1;vl()&&gs();var Ip=Mt.Power0,Lp=Mt.Power1,Dp=Mt.Power2,Np=Mt.Power3,Op=Mt.Power4,Up=Mt.Linear,Fp=Mt.Quad,Bp=Mt.Cubic,zp=Mt.Quart,kp=Mt.Quint,Vp=Mt.Strong,Gp=Mt.Elastic,Hp=Mt.Back,Wp=Mt.SteppedEase,Xp=Mt.Bounce,qp=Mt.Sine,Yp=Mt.Expo,Zp=Mt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var pu,gi,vs,Gl,Ji,Jp,mu,Hl,Kp=function(){return typeof window<"u"},Jn={},Zi=180/Math.PI,ys=Math.PI/180,xs=Math.atan2,gu=1e8,Wl=/([A-Z])/g,$p=/(left|right|width|margin|padding|x)/i,Qp=/[\s,\(]\S/,On={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Bl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},jp=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},tm=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},em=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},nm=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Tu=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},wu=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},im=function(t,e,n){return t.style[e]=n},sm=function(t,e,n){return t.style.setProperty(e,n)},rm=function(t,e,n){return t._gsap[e]=n},om=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},am=function(t,e,n,i,s){var r=t._gsap;r.scaleX=r.scaleY=n,r.renderTransform(s,r)},lm=function(t,e,n,i,s){var r=t._gsap;r[e]=n,r.renderTransform(s,r)},Vt="transform",Xe=Vt+"Origin",cm=function l(t,e){var n=this,i=this.target,s=i.style,r=i._gsap;if(t in Jn&&s){if(this.tfm=this.tfm||{},t!=="transform")t=On[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Zn(i,o)}):this.tfm[t]=r.x?r[t]:Zn(i,t),t===Xe&&(this.tfm.zOrigin=r.zOrigin);else return On.transform.split(",").forEach(function(o){return l.call(n,o,e)});if(this.props.indexOf(Vt)>=0)return;r.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Xe,e,"")),t=Vt}(s||e)&&this.props.push(t,e,s[t])},Eu=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},hm=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,r;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Wl,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)i[r]=this.tfm[r];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Hl(),(!s||!s.isStart)&&!n[Vt]&&(Eu(n),i.zOrigin&&n[Xe]&&(n[Xe]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Au=function(t,e){var n={target:t,props:[],revert:hm,save:cm};return t._gsap||Me.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Cu,zl=function(t,e){var n=gi.createElementNS?gi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):gi.createElement(t);return n&&n.style?n:gi.createElement(t)},$e=function l(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Wl,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&l(t,Ss(e)||e,1)||""},_u="O,Moz,ms,Ms,Webkit".split(","),Ss=function(t,e,n){var i=e||Ji,s=i.style,r=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(_u[r]+t in s););return r<0?null:(r===3?"ms":r>=0?_u[r]:"")+t},kl=function(){Kp()&&window.document&&(pu=window,gi=pu.document,vs=gi.documentElement,Ji=zl("div")||{style:{}},Jp=zl("div"),Vt=Ss(Vt),Xe=Vt+"Origin",Ji.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Cu=!!Ss("perspective"),Hl=Me.core.reverting,Gl=1)},xu=function(t){var e=t.ownerSVGElement,n=zl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),vs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),vs.removeChild(n),s},vu=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Ru=function(t){var e,n;try{e=t.getBBox()}catch{e=xu(t),n=1}return e&&(e.width||e.height)||n||(e=xu(t)),e&&!e.width&&!e.x&&!e.y?{x:+vu(t,["x","cx","x1"])||0,y:+vu(t,["y","cy","y1"])||0,width:0,height:0}:e},Pu=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Ru(t))},xi=function(t,e){if(e){var n=t.style,i;e in Jn&&e!==Xe&&(e=Vt),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Wl,"-$1").toLowerCase())):n.removeAttribute(e)}},_i=function(t,e,n,i,s,r){var o=new Ie(t._pt,e,n,0,1,r?wu:Tu);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},yu={deg:1,rad:1,turn:1},um={grid:1,flex:1},vi=function l(t,e,n,i){var s=parseFloat(n)||0,r=(n+"").trim().substr((s+"").length)||"px",o=Ji.style,a=$p.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(a?"Width":"Height"),f=100,d=i==="px",u=i==="%",m,p,g,_;if(i===r||!s||yu[i]||yu[r])return s;if(r!=="px"&&!d&&(s=l(t,e,n,"px")),_=t.getCTM&&Pu(t),(u||r==="%")&&(Jn[e]||~e.indexOf("adius")))return m=_?t.getBBox()[a?"width":"height"]:t[h],Xt(u?s/m*f:s/100*m);if(o[a?"width":"height"]=f+(d?r:i),p=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===gi||!p.appendChild)&&(p=gi.body),g=p._gsap,g&&u&&g.width&&a&&g.time===Ge.time&&!g.uncache)return Xt(s/g.width*f);if(u&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=f+i,m=t[h],x?t.style[e]=x:xi(t,e)}else(u||r==="%")&&!um[$e(p,"display")]&&(o.position=$e(t,"position")),p===t&&(o.position="static"),p.appendChild(Ji),m=Ji[h],p.removeChild(Ji),o.position="absolute";return a&&u&&(g=di(p),g.time=Ge.time,g.width=p[h]),Xt(d?m*s/f:m&&s?f/m*s:0)},Zn=function(t,e,n,i){var s;return Gl||kl(),e in On&&e!=="transform"&&(e=On[e],~e.indexOf(",")&&(e=e.split(",")[0])),Jn[e]&&e!=="transform"?(s=mr(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ro($e(t,Xe))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Co[e]&&Co[e](t,e,n)||$e(t,e)||El(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?vi(t,e,s,n)+n:s},fm=function(t,e,n,i){if(!n||n==="none"){var s=Ss(e,t,1),r=s&&$e(t,s,1);r&&r!==n?(e=s,n=r):e==="borderColor"&&(n=$e(t,"borderTopColor"))}var o=new Ie(this._pt,t.style,e,0,1,Nl),a=0,c=0,h,f,d,u,m,p,g,_,x,S,v,M;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=$e(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=t.style[e],t.style[e]=i,i=$e(t,e)||i,p?t.style[e]=p:xi(t,e)),h=[n,i],Cl(h),n=h[0],i=h[1],d=n.match(Hi)||[],M=i.match(Hi)||[],M.length){for(;f=Hi.exec(i);)g=f[0],x=i.substring(a,f.index),m?m=(m+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(m=1),g!==(p=d[c++]||"")&&(u=parseFloat(p)||0,v=p.substr((u+"").length),g.charAt(1)==="="&&(g=Wi(u,g)+v),_=parseFloat(g),S=g.substr((_+"").length),a=Hi.lastIndex-S.length,S||(S=S||We.units[e]||v,a===i.length&&(i+=S,o.e+=S)),v!==S&&(u=vi(t,e,p,S)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:u,c:_-u,m:m&&m<4||e==="zIndex"?Math.round:0});o.c=a<i.length?i.substring(a,i.length):""}else o.r=e==="display"&&i==="none"?wu:Tu;return Sl.test(i)&&(o.e=0),this._pt=o,o},Su={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},dm=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Su[n]||n,e[1]=Su[i]||i,e.join(" ")},pm=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,r=n._gsap,o,a,c;if(s==="all"||s===!0)i.cssText="",a=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Jn[o]&&(a=1,o=o==="transformOrigin"?Xe:Vt),xi(n,o);a&&(xi(n,Vt),r&&(r.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",mr(n,1),r.uncache=1,Eu(i)))}},Co={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var r=t._pt=new Ie(t._pt,e,n,0,0,pm);return r.u=i,r.pr=-10,r.tween=s,t._props.push(n),1}}},pr=[1,0,0,1,0,0],Iu={},Lu=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Mu=function(t){var e=$e(t,Vt);return Lu(e)?pr:e.substr(7).match(yl).map(Xt)},Xl=function(t,e){var n=t._gsap||di(t),i=t.style,s=Mu(t),r,o,a,c;return n.svg&&t.getAttribute("transform")?(a=t.transform.baseVal.consolidate().matrix,s=[a.a,a.b,a.c,a.d,a.e,a.f],s.join(",")==="1,0,0,1,0,0"?pr:s):(s===pr&&!t.offsetParent&&t!==vs&&!n.svg&&(a=i.display,i.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,vs.appendChild(t)),s=Mu(t),a?i.display=a:xi(t,"display"),c&&(o?r.insertBefore(t,o):r?r.appendChild(t):vs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Vl=function(t,e,n,i,s,r){var o=t._gsap,a=s||Xl(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,u=a[0],m=a[1],p=a[2],g=a[3],_=a[4],x=a[5],S=e.split(" "),v=parseFloat(S[0])||0,M=parseFloat(S[1])||0,w,b,A,E;n?a!==pr&&(b=u*g-m*p)&&(A=v*(g/b)+M*(-p/b)+(p*x-g*_)/b,E=v*(-m/b)+M*(u/b)-(u*x-m*_)/b,v=A,M=E):(w=Ru(t),v=w.x+(~S[0].indexOf("%")?v/100*w.width:v),M=w.y+(~(S[1]||S[0]).indexOf("%")?M/100*w.height:M)),i||i!==!1&&o.smooth?(_=v-c,x=M-h,o.xOffset=f+(_*u+x*p)-_,o.yOffset=d+(_*m+x*g)-x):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=M,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Xe]="0px 0px",r&&(_i(r,o,"xOrigin",c,v),_i(r,o,"yOrigin",h,M),_i(r,o,"xOffset",f,o.xOffset),_i(r,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+M)},mr=function(t,e){var n=t._gsap||new Rl(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,r="px",o="deg",a=getComputedStyle(t),c=$e(t,Xe)||"0",h,f,d,u,m,p,g,_,x,S,v,M,w,b,A,E,T,N,C,k,F,B,H,V,L,O,y,D,z,P,U,W;return h=f=d=p=g=_=x=S=v=0,u=m=1,n.svg=!!(t.getCTM&&Pu(t)),a.translate&&((a.translate!=="none"||a.scale!=="none"||a.rotate!=="none")&&(i[Vt]=(a.translate!=="none"?"translate3d("+(a.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(a.rotate!=="none"?"rotate("+a.rotate+") ":"")+(a.scale!=="none"?"scale("+a.scale.split(" ").join(",")+") ":"")+(a[Vt]!=="none"?a[Vt]:"")),i.scale=i.rotate=i.translate="none"),b=Xl(t,n.svg),n.svg&&(n.uncache?(L=t.getBBox(),c=n.xOrigin-L.x+"px "+(n.yOrigin-L.y)+"px",V=""):V=!e&&t.getAttribute("data-svg-origin"),Vl(t,V||c,!!V||n.originIsAbsolute,n.smooth!==!1,b)),M=n.xOrigin||0,w=n.yOrigin||0,b!==pr&&(N=b[0],C=b[1],k=b[2],F=b[3],h=B=b[4],f=H=b[5],b.length===6?(u=Math.sqrt(N*N+C*C),m=Math.sqrt(F*F+k*k),p=N||C?xs(C,N)*Zi:0,x=k||F?xs(k,F)*Zi+p:0,x&&(m*=Math.abs(Math.cos(x*ys))),n.svg&&(h-=M-(M*N+w*k),f-=w-(M*C+w*F))):(W=b[6],P=b[7],y=b[8],D=b[9],z=b[10],U=b[11],h=b[12],f=b[13],d=b[14],A=xs(W,z),g=A*Zi,A&&(E=Math.cos(-A),T=Math.sin(-A),V=B*E+y*T,L=H*E+D*T,O=W*E+z*T,y=B*-T+y*E,D=H*-T+D*E,z=W*-T+z*E,U=P*-T+U*E,B=V,H=L,W=O),A=xs(-k,z),_=A*Zi,A&&(E=Math.cos(-A),T=Math.sin(-A),V=N*E-y*T,L=C*E-D*T,O=k*E-z*T,U=F*T+U*E,N=V,C=L,k=O),A=xs(C,N),p=A*Zi,A&&(E=Math.cos(A),T=Math.sin(A),V=N*E+C*T,L=B*E+H*T,C=C*E-N*T,H=H*E-B*T,N=V,B=L),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,_=180-_),u=Xt(Math.sqrt(N*N+C*C+k*k)),m=Xt(Math.sqrt(H*H+W*W)),A=xs(B,H),x=Math.abs(A)>2e-4?A*Zi:0,v=U?1/(U<0?-U:U):0),n.svg&&(V=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Lu($e(t,Vt)),V&&t.setAttribute("transform",V))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(u*=-1,x+=p<=0?180:-180,p+=p<=0?180:-180):(m*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+r,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+r,n.z=d+r,n.scaleX=Xt(u),n.scaleY=Xt(m),n.rotation=Xt(p)+o,n.rotationX=Xt(g)+o,n.rotationY=Xt(_)+o,n.skewX=x+o,n.skewY=S+o,n.transformPerspective=v+r,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Xe]=Ro(c)),n.xOffset=n.yOffset=0,n.force3D=We.force3D,n.renderTransform=n.svg?gm:Cu?Du:mm,n.uncache=0,n},Ro=function(t){return(t=t.split(" "))[0]+" "+t[1]},Fl=function(t,e,n){var i=fe(e);return Xt(parseFloat(e)+parseFloat(vi(t,"x",n+"px",i)))+i},mm=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Du(t,e)},qi="0deg",dr="0px",Yi=") ",Du=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,a=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,m=n.scaleX,p=n.scaleY,g=n.transformPerspective,_=n.force3D,x=n.target,S=n.zOrigin,v="",M=_==="auto"&&t&&t!==1||_===!0;if(S&&(f!==qi||h!==qi)){var w=parseFloat(h)*ys,b=Math.sin(w),A=Math.cos(w),E;w=parseFloat(f)*ys,E=Math.cos(w),r=Fl(x,r,b*E*-S),o=Fl(x,o,-Math.sin(w)*-S),a=Fl(x,a,A*E*-S+S)}g!==dr&&(v+="perspective("+g+Yi),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(M||r!==dr||o!==dr||a!==dr)&&(v+=a!==dr||M?"translate3d("+r+", "+o+", "+a+") ":"translate("+r+", "+o+Yi),c!==qi&&(v+="rotate("+c+Yi),h!==qi&&(v+="rotateY("+h+Yi),f!==qi&&(v+="rotateX("+f+Yi),(d!==qi||u!==qi)&&(v+="skew("+d+", "+u+Yi),(m!==1||p!==1)&&(v+="scale("+m+", "+p+Yi),x.style[Vt]=v||"translate(0, 0)"},gm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,a=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,m=n.xOrigin,p=n.yOrigin,g=n.xOffset,_=n.yOffset,x=n.forceCSS,S=parseFloat(r),v=parseFloat(o),M,w,b,A,E;a=parseFloat(a),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,a+=h),a||c?(a*=ys,c*=ys,M=Math.cos(a)*f,w=Math.sin(a)*f,b=Math.sin(a-c)*-d,A=Math.cos(a-c)*d,c&&(h*=ys,E=Math.tan(c-h),E=Math.sqrt(1+E*E),b*=E,A*=E,h&&(E=Math.tan(h),E=Math.sqrt(1+E*E),M*=E,w*=E)),M=Xt(M),w=Xt(w),b=Xt(b),A=Xt(A)):(M=f,A=d,w=b=0),(S&&!~(r+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(S=vi(u,"x",r,"px"),v=vi(u,"y",o,"px")),(m||p||g||_)&&(S=Xt(S+m-(m*M+p*b)+g),v=Xt(v+p-(m*w+p*A)+_)),(i||s)&&(E=u.getBBox(),S=Xt(S+i/100*E.width),v=Xt(v+s/100*E.height)),E="matrix("+M+","+w+","+b+","+A+","+S+","+v+")",u.setAttribute("transform",E),x&&(u.style[Vt]=E)},_m=function(t,e,n,i,s){var r=360,o=ne(s),a=parseFloat(s)*(o&&~s.indexOf("rad")?Zi:1),c=a-i,h=i+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=r,c!==c%(r/2)&&(c+=c<0?r:-r)),f==="cw"&&c<0?c=(c+r*gu)%r-~~(c/r)*r:f==="ccw"&&c>0&&(c=(c-r*gu)%r-~~(c/r)*r)),t._pt=d=new Ie(t._pt,e,n,i,c,jp),d.e=h,d.u="deg",t._props.push(n),d},bu=function(t,e){for(var n in e)t[n]=e[n];return t},xm=function(t,e,n){var i=bu({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",r=n.style,o,a,c,h,f,d,u,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),r[Vt]=e,o=mr(n,1),xi(n,Vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Vt],r[Vt]=e,o=mr(n,1),r[Vt]=c);for(a in Jn)c=i[a],h=o[a],c!==h&&s.indexOf(a)<0&&(u=fe(c),m=fe(h),f=u!==m?vi(n,a,c,m):parseFloat(c),d=parseFloat(h),t._pt=new Ie(t._pt,o,a,f,d-f,Bl),t._pt.u=m||0,t._props.push(a));bu(o,i)};Pe("padding,margin,Width,Radius",function(l,t){var e="Top",n="Right",i="Bottom",s="Left",r=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?l+o:"border"+o+l});Co[t>1?"border"+l:l]=function(o,a,c,h,f){var d,u;if(arguments.length<4)return d=r.map(function(m){return Zn(o,m,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},r.forEach(function(m,p){return u[m]=d[p]=d[p]||d[(p-1)/2|0]}),o.init(a,u,f)}});var ql={name:"css",register:kl,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var r=this._props,o=t.style,a=n.vars.startAt,c,h,f,d,u,m,p,g,_,x,S,v,M,w,b,A,E;Gl||kl(),this.styles=this.styles||Au(t),A=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(h=e[p],!(Ve[p]&&Il(p,e,n,i,t,s)))){if(u=typeof h,m=Co[p],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=_s(h)),m)m(this,t,p,h,n)&&(b=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),h+="",qn.lastIndex=0,qn.test(c)||(g=fe(c),_=fe(h),_?g!==_&&(c=vi(t,p,c,_)+_):g&&(h+=g)),this.add(o,"setProperty",c,h,i,s,0,0,p),r.push(p),A.push(p,0,o[p]);else if(u!=="undefined"){if(a&&p in a?(c=typeof a[p]=="function"?a[p].call(n,i,t,s):a[p],ne(c)&&~c.indexOf("random(")&&(c=_s(c)),fe(c+"")||c==="auto"||(c+=We.units[p]||fe(Zn(t,p))||""),(c+"").charAt(1)==="="&&(c=Zn(t,p))):c=Zn(t,p),d=parseFloat(c),x=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),f=parseFloat(h),p in On&&(p==="autoAlpha"&&(d===1&&Zn(t,"visibility")==="hidden"&&f&&(d=0),A.push("visibility",0,o.visibility),_i(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),p!=="scale"&&p!=="transform"&&(p=On[p],~p.indexOf(",")&&(p=p.split(",")[0]))),S=p in Jn,S){if(this.styles.save(p),E=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=$e(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var T=t.style.perspective;t.style.perspective=h,h=$e(t,"perspective"),T?t.style.perspective=T:xi(t,"perspective")}f=parseFloat(h)}if(v||(M=t._gsap,M.renderTransform&&!e.parseTransform||mr(t,e.parseTransform),w=e.smoothOrigin!==!1&&M.smooth,v=this._pt=new Ie(this._pt,o,Vt,0,1,M.renderTransform,M,0,-1),v.dep=1),p==="scale")this._pt=new Ie(this._pt,M,"scaleY",M.scaleY,(x?Wi(M.scaleY,x+f):f)-M.scaleY||0,Bl),this._pt.u=0,r.push("scaleY",p),p+="X";else if(p==="transformOrigin"){A.push(Xe,0,o[Xe]),h=dm(h),M.svg?Vl(t,h,0,w,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==M.zOrigin&&_i(this,M,"zOrigin",M.zOrigin,_),_i(this,o,p,Ro(c),Ro(h)));continue}else if(p==="svgOrigin"){Vl(t,h,1,w,0,this);continue}else if(p in Iu){_m(this,M,p,d,x?Wi(d,x+h):h);continue}else if(p==="smoothOrigin"){_i(this,M,"smooth",M.smooth,h);continue}else if(p==="force3D"){M[p]=h;continue}else if(p==="transform"){xm(this,h,t);continue}}else p in o||(p=Ss(p)||p);if(S||(f||f===0)&&(d||d===0)&&!Qp.test(h)&&p in o)g=(c+"").substr((d+"").length),f||(f=0),_=fe(h)||(p in We.units?We.units[p]:g),g!==_&&(d=vi(t,p,c,_)),this._pt=new Ie(this._pt,S?M:o,p,d,(x?Wi(d,x+f):f)-d,!S&&(_==="px"||p==="zIndex")&&e.autoRound!==!1?nm:Bl),this._pt.u=_||0,S&&E!==h?(this._pt.b=c,this._pt.e=E,this._pt.r=em):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=tm);else if(p in o)fm.call(this,t,p,c,x?x+h:h);else if(p in t)this.add(t,p,c||t[p],x?x+h:h,i,s);else if(p!=="parseTransform"){bo(p,h);continue}S||(p in o?A.push(p,0,o[p]):typeof t[p]=="function"?A.push(p,2,t[p]()):A.push(p,1,c||t[p])),r.push(p)}}b&&Ul(this)},render:function(t,e){if(e.tween._time||!Hl())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Zn,aliases:On,getSetter:function(t,e,n){var i=On[e];return i&&i.indexOf(",")<0&&(e=i),e in Jn&&e!==Xe&&(t._gsap.x||Zn(t,"x"))?n&&mu===n?e==="scale"?om:rm:(mu=n||{})&&(e==="scale"?am:lm):t.style&&!Mo(t.style[e])?im:~e.indexOf("-")?sm:Ao(t,e)},core:{_removeProperty:xi,_getMatrix:Xl}};Me.utils.checkPrefix=Ss;Me.core.getStyleSaver=Au;(function(l,t,e,n){var i=Pe(l+","+t+","+e,function(s){Jn[s]=1});Pe(t,function(s){We.units[s]="deg",Iu[s]=1}),On[i[13]]=l+","+t,Pe(n,function(s){var r=s.split(":");On[r[1]]=i[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Pe("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(l){We.units[l]="px"});Me.registerPlugin(ql);var Ms=Me.registerPlugin(ql)||Me,Fx=Ms.core.Tween;function Nu(l,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(l,n.key,n)}}function vm(l,t,e){return t&&Nu(l.prototype,t),e&&Nu(l,e),l}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var de,Lo,ym,qe,yi,Si,Ts,Uu,Ki,ws,Fu,Kn,Mn,Bu,zu=function(){return de||typeof window<"u"&&(de=window.gsap)&&de.registerPlugin&&de},ku=1,bs=[],dt=[],bn=[],_r=Date.now,Yl=function(t,e){return e},Sm=function(){var t=ws.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,dt),i.push.apply(i,bn),dt=n,bn=i,Yl=function(r,o){return e[r](o)}},Qn=function(t,e){return~bn.indexOf(t)&&bn[bn.indexOf(t)+1][e]},xr=function(t){return!!~Fu.indexOf(t)},De=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Le=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Po="scrollLeft",Io="scrollTop",Zl=function(){return Kn&&Kn.isPressed||dt.cache++},Do=function(t,e){var n=function i(s){if(s||s===0){ku&&qe.history.scrollRestoration!=="manual"&&(qe.history.scrollRestoration="manual");var r=Kn&&Kn.isPressed;s=i.v=Math.round(s)||(Kn&&Kn.iOS?1:0),t(s),i.cacheID=dt.cache,r&&Yl("ss",s)}else(e||dt.cache!==i.cacheID||Yl("ref"))&&(i.cacheID=dt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},be={s:Po,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Do(function(l){return arguments.length?qe.scrollTo(l,$t.sc()):qe.pageXOffset||yi[Po]||Si[Po]||Ts[Po]||0})},$t={s:Io,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:be,sc:Do(function(l){return arguments.length?qe.scrollTo(be.sc(),l):qe.pageYOffset||yi[Io]||Si[Io]||Ts[Io]||0})},Ne=function(t,e){return(e&&e._ctx&&e._ctx.selector||de.utils.toArray)(t)[0]||(typeof t=="string"&&de.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Mm=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},$n=function(t,e){var n=e.s,i=e.sc;xr(t)&&(t=yi.scrollingElement||Si);var s=dt.indexOf(t),r=i===$t.sc?1:2;!~s&&(s=dt.push(t)-1),dt[s+r]||De(t,"scroll",Zl);var o=dt[s+r],a=o||(dt[s+r]=Do(Qn(t,n),!0)||(xr(t)?i:Do(function(c){return arguments.length?t[n]=c:t[n]})));return a.target=t,o||(a.smooth=de.getProperty(t,"scrollBehavior")==="smooth"),a},No=function(t,e,n){var i=t,s=t,r=_r(),o=r,a=e||50,c=Math.max(500,a*3),h=function(m,p){var g=_r();p||g-r>a?(s=i,i=m,o=r,r=g):n?i+=m:i=s+(m-s)/(g-o)*(r-o)},f=function(){s=i=n?0:i,o=r=0},d=function(m){var p=o,g=s,_=_r();return(m||m===0)&&m!==i&&h(m),r===o||_-o>c?0:(i+(n?g:-g))/((n?_:r)-p)*1e3};return{update:h,reset:f,getVelocity:d}},gr=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Ou=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Vu=function(){ws=de.core.globals().ScrollTrigger,ws&&ws.core&&Sm()},Gu=function(t){return de=t||zu(),!Lo&&de&&typeof document<"u"&&document.body&&(qe=window,yi=document,Si=yi.documentElement,Ts=yi.body,Fu=[qe,yi,Si,Ts],ym=de.utils.clamp,Bu=de.core.context||function(){},Ki="onpointerenter"in Ts?"pointer":"mouse",Uu=qt.isTouch=qe.matchMedia&&qe.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in qe||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Mn=qt.eventTypes=("ontouchstart"in Si?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Si?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ku=0},500),Lo=1),ws||Vu(),Lo};be.op=$t;dt.cache=0;var qt=(function(){function l(e){this.init(e)}var t=l.prototype;return t.init=function(n){Lo||Gu(de)||console.warn("Please gsap.registerPlugin(Observer)"),ws||Vu();var i=n.tolerance,s=n.dragMinimum,r=n.type,o=n.target,a=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,m=n.wheelSpeed,p=n.event,g=n.onDragStart,_=n.onDragEnd,x=n.onDrag,S=n.onPress,v=n.onRelease,M=n.onRight,w=n.onLeft,b=n.onUp,A=n.onDown,E=n.onChangeX,T=n.onChangeY,N=n.onChange,C=n.onToggleX,k=n.onToggleY,F=n.onHover,B=n.onHoverEnd,H=n.onMove,V=n.ignoreCheck,L=n.isNormalizer,O=n.onGestureStart,y=n.onGestureEnd,D=n.onWheel,z=n.onEnable,P=n.onDisable,U=n.onClick,W=n.scrollSpeed,$=n.capture,tt=n.allowClicks,Q=n.lockAxis,j=n.onLockAxis;this.target=o=Ne(o)||Si,this.vars=n,u&&(u=de.utils.toArray(u)),i=i||1e-9,s=s||0,m=m||1,W=W||1,r=r||"wheel,touch,pointer",c=c!==!1,a||(a=parseFloat(qe.getComputedStyle(Ts).lineHeight)||22);var G,nt,it,et,rt,pt,Lt,I=this,me=0,le=0,Re=n.passive||!h&&n.passive!==!1,Rt=$n(o,be),gn=$n(o,$t),An=Rt(),Cn=gn(),At=~r.indexOf("touch")&&!~r.indexOf("pointer")&&Mn[0]==="pointerdown",_n=xr(o),Dt=o.ownerDocument||yi,ge=[0,0,0],q=[0,0,0],Z=0,xt=function(){return Z=_r()},Tt=function(ot,bt){return(I.event=ot)&&u&&Mm(ot.target,u)||bt&&At&&ot.pointerType!=="touch"||V&&V(ot,bt)},ke=function(){I._vx.reset(),I._vy.reset(),nt.pause(),f&&f(I)},te=function(){var ot=I.deltaX=Ou(ge),bt=I.deltaY=Ou(q),X=Math.abs(ot)>=i,lt=Math.abs(bt)>=i;N&&(X||lt)&&N(I,ot,bt,ge,q),X&&(M&&I.deltaX>0&&M(I),w&&I.deltaX<0&&w(I),E&&E(I),C&&I.deltaX<0!=me<0&&C(I),me=I.deltaX,ge[0]=ge[1]=ge[2]=0),lt&&(A&&I.deltaY>0&&A(I),b&&I.deltaY<0&&b(I),T&&T(I),k&&I.deltaY<0!=le<0&&k(I),le=I.deltaY,q[0]=q[1]=q[2]=0),(et||it)&&(H&&H(I),it&&(g&&it===1&&g(I),x&&x(I),it=0),et=!1),pt&&!(pt=!1)&&j&&j(I),rt&&(D(I),rt=!1),G=0},Hn=function(ot,bt,X){ge[X]+=ot,q[X]+=bt,I._vx.update(ot),I._vy.update(bt),c?G||(G=requestAnimationFrame(te)):te()},hs=function(ot,bt){Q&&!Lt&&(I.axis=Lt=Math.abs(ot)>Math.abs(bt)?"x":"y",pt=!0),Lt!=="y"&&(ge[2]+=ot,I._vx.update(ot,!0)),Lt!=="x"&&(q[2]+=bt,I._vy.update(bt,!0)),c?G||(G=requestAnimationFrame(te)):te()},ci=function(ot){if(!Tt(ot,1)){ot=gr(ot,h);var bt=ot.clientX,X=ot.clientY,lt=bt-I.x,st=X-I.y,ct=I.isDragging;I.x=bt,I.y=X,(ct||(lt||st)&&(Math.abs(I.startX-bt)>=s||Math.abs(I.startY-X)>=s))&&(it||(it=ct?2:1),ct||(I.isDragging=!0),hs(lt,st))}},Ui=I.onPress=function(ft){Tt(ft,1)||ft&&ft.button||(I.axis=Lt=null,nt.pause(),I.isPressed=!0,ft=gr(ft),me=le=0,I.startX=I.x=ft.clientX,I.startY=I.y=ft.clientY,I._vx.reset(),I._vy.reset(),De(L?o:Dt,Mn[1],ci,Re,!0),I.deltaX=I.deltaY=0,S&&S(I))},vt=I.onRelease=function(ft){if(!Tt(ft,1)){Le(L?o:Dt,Mn[1],ci,!0);var ot=!isNaN(I.y-I.startY),bt=I.isDragging,X=bt&&(Math.abs(I.x-I.startX)>3||Math.abs(I.y-I.startY)>3),lt=gr(ft);!X&&ot&&(I._vx.reset(),I._vy.reset(),h&&tt&&de.delayedCall(.08,function(){if(_r()-Z>300&&!ft.defaultPrevented){if(ft.target.click)ft.target.click();else if(Dt.createEvent){var st=Dt.createEvent("MouseEvents");st.initMouseEvent("click",!0,!0,qe,1,lt.screenX,lt.screenY,lt.clientX,lt.clientY,!1,!1,!1,!1,0,null),ft.target.dispatchEvent(st)}}})),I.isDragging=I.isGesturing=I.isPressed=!1,f&&bt&&!L&&nt.restart(!0),it&&te(),_&&bt&&_(I),v&&v(I,X)}},Fi=function(ot){return ot.touches&&ot.touches.length>1&&(I.isGesturing=!0)&&O(ot,I.isDragging)},xn=function(){return(I.isGesturing=!1)||y(I)},vn=function(ot){if(!Tt(ot)){var bt=Rt(),X=gn();Hn((bt-An)*W,(X-Cn)*W,1),An=bt,Cn=X,f&&nt.restart(!0)}},yn=function(ot){if(!Tt(ot)){ot=gr(ot,h),D&&(rt=!0);var bt=(ot.deltaMode===1?a:ot.deltaMode===2?qe.innerHeight:1)*m;Hn(ot.deltaX*bt,ot.deltaY*bt,0),f&&!L&&nt.restart(!0)}},Bi=function(ot){if(!Tt(ot)){var bt=ot.clientX,X=ot.clientY,lt=bt-I.x,st=X-I.y;I.x=bt,I.y=X,et=!0,f&&nt.restart(!0),(lt||st)&&hs(lt,st)}},us=function(ot){I.event=ot,F(I)},Wn=function(ot){I.event=ot,B(I)},Qs=function(ot){return Tt(ot)||gr(ot,h)&&U(I)};nt=I._dc=de.delayedCall(d||.25,ke).pause(),I.deltaX=I.deltaY=0,I._vx=No(0,50,!0),I._vy=No(0,50,!0),I.scrollX=Rt,I.scrollY=gn,I.isDragging=I.isGesturing=I.isPressed=!1,Bu(this),I.enable=function(ft){return I.isEnabled||(De(_n?Dt:o,"scroll",Zl),r.indexOf("scroll")>=0&&De(_n?Dt:o,"scroll",vn,Re,$),r.indexOf("wheel")>=0&&De(o,"wheel",yn,Re,$),(r.indexOf("touch")>=0&&Uu||r.indexOf("pointer")>=0)&&(De(o,Mn[0],Ui,Re,$),De(Dt,Mn[2],vt),De(Dt,Mn[3],vt),tt&&De(o,"click",xt,!0,!0),U&&De(o,"click",Qs),O&&De(Dt,"gesturestart",Fi),y&&De(Dt,"gestureend",xn),F&&De(o,Ki+"enter",us),B&&De(o,Ki+"leave",Wn),H&&De(o,Ki+"move",Bi)),I.isEnabled=!0,I.isDragging=I.isGesturing=I.isPressed=et=it=!1,I._vx.reset(),I._vy.reset(),An=Rt(),Cn=gn(),ft&&ft.type&&Ui(ft),z&&z(I)),I},I.disable=function(){I.isEnabled&&(bs.filter(function(ft){return ft!==I&&xr(ft.target)}).length||Le(_n?Dt:o,"scroll",Zl),I.isPressed&&(I._vx.reset(),I._vy.reset(),Le(L?o:Dt,Mn[1],ci,!0)),Le(_n?Dt:o,"scroll",vn,$),Le(o,"wheel",yn,$),Le(o,Mn[0],Ui,$),Le(Dt,Mn[2],vt),Le(Dt,Mn[3],vt),Le(o,"click",xt,!0),Le(o,"click",Qs),Le(Dt,"gesturestart",Fi),Le(Dt,"gestureend",xn),Le(o,Ki+"enter",us),Le(o,Ki+"leave",Wn),Le(o,Ki+"move",Bi),I.isEnabled=I.isPressed=I.isDragging=!1,P&&P(I))},I.kill=I.revert=function(){I.disable();var ft=bs.indexOf(I);ft>=0&&bs.splice(ft,1),Kn===I&&(Kn=0)},bs.push(I),L&&xr(o)&&(Kn=I),I.enable(p)},vm(l,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),l})();qt.version="3.15.1";qt.create=function(l){return new qt(l)};qt.register=Gu;qt.getAll=function(){return bs.slice()};qt.getById=function(l){return bs.filter(function(t){return t.vars.id===l})[0]};zu()&&de.registerPlugin(qt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var K,Rs,gt,Et,tn,wt,lc,Ko,Ir,wr,yr,Oo,Te,jo,ec,Ue,Hu,Wu,Ps,af,Jl,lf,Oe,nc,cf,hf,Mi,ic,cc,Is,hc,bi,sc,Kl,Uo=1,we=Date.now,$l=we(),hn=0,Sr=0,Xu=function(t,e,n){var i=je(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},qu=function(t,e){return e&&(!je(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},bm=function l(){return Sr&&requestAnimationFrame(l)},Yu=function(){return jo=1},Zu=function(){return jo=0},Un=function(t){return t},Mr=function(t){return Math.round(t*1e5)/1e5||0},uf=function(){return typeof window<"u"},ff=function(){return K||uf()&&(K=window.gsap)&&K.registerPlugin&&K},ns=function(t){return!!~lc.indexOf(t)},df=function(t){return(t==="Height"?hc:gt["inner"+t])||tn["client"+t]||wt["client"+t]},pf=function(t){return Qn(t,"getBoundingClientRect")||(ns(t)?function(){return Jo.width=gt.innerWidth,Jo.height=hc,Jo}:function(){return jn(t)})},Tm=function(t,e,n){var i=n.d,s=n.d2,r=n.a;return(r=Qn(t,"getBoundingClientRect"))?function(){return r()[i]}:function(){return(e?df(s):t["client"+s])||0}},wm=function(t,e){return!e||~bn.indexOf(t)?pf(t):function(){return Jo}},Fn=function(t,e){var n=e.s,i=e.d2,s=e.d,r=e.a;return Math.max(0,(n="scroll"+i)&&(r=Qn(t,n))?r()-pf(t)()[s]:ns(t)?(tn[n]||wt[n])-df(i):t[n]-t["offset"+i])},Fo=function(t,e){for(var n=0;n<Ps.length;n+=3)(!e||~e.indexOf(Ps[n+1]))&&t(Ps[n],Ps[n+1],Ps[n+2])},je=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},br=function(t){return typeof t=="number"},$i=function(t){return typeof t=="object"},vr=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Es=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},As=Math.abs,mf="left",gf="top",uc="right",fc="bottom",ji="width",ts="height",Er="Right",Ar="Left",Cr="Top",Rr="Bottom",Qt="padding",ln="margin",Ds="Width",dc="Height",ie="px",cn=function(t){return gt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Em=function(t){var e=cn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Ju=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},jn=function(t,e){var n=e&&cn(t)[ec]!=="matrix(1, 0, 0, 1, 0, 0)"&&K.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},$o=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},_f=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Am=function(t){return function(e){return K.utils.snap(_f(t),e)}},pc=function(t){var e=K.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,r){r===void 0&&(r=.001);var o;if(!s)return e(i);if(s>0){for(i-=r,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=r;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,r){r===void 0&&(r=.001);var o=e(i);return!s||Math.abs(o-i)<r||o-i<0==s<0?o:e(s<0?i-t:i+t)}},Cm=function(t){return function(e,n){return pc(_f(t))(e,n.direction)}},Bo=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},oe=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},re=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},zo=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Ku={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ko={toggleActions:"play",anticipatePin:0},Qo={top:0,left:0,center:.5,bottom:1,right:1},Xo=function(t,e){if(je(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Qo?Qo[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Vo=function(t,e,n,i,s,r,o,a){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,m=Et.createElement("div"),p=ns(n)||Qn(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,_=p?wt:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,S=x?c:h,v="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((g||a)&&p?"fixed;":"absolute;"),(g||a||!p)&&(v+=(i===$t?uc:fc)+":"+(r+parseFloat(d))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=x,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=v,m.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],qo(m,0,i,x),m},qo=function(t,e,n,i){var s={display:"block"},r=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+r+Ds]=1,s["border"+o+Ds]=0,s[n.p]=e+"px",K.set(t,s)},mt=[],rc={},Lr,$u=function(){return we()-hn>34&&(Lr||(Lr=requestAnimationFrame(ti)))},Cs=function(){(!Oe||!Oe.isPressed||Oe.startX>wt.clientWidth)&&(dt.cache++,Oe?Lr||(Lr=requestAnimationFrame(ti)):ti(),hn||ss("scrollStart"),hn=we())},Ql=function(){hf=gt.innerWidth,cf=gt.innerHeight},Tr=function(t){dt.cache++,(t===!0||!Te&&!lf&&!Et.fullscreenElement&&!Et.webkitFullscreenElement&&(!nc||hf!==gt.innerWidth||Math.abs(gt.innerHeight-cf)>gt.innerHeight*.25))&&Ko.restart(!0)},is={},Rm=[],xf=function l(){return re(ht,"scrollEnd",l)||Qi(!0)},ss=function(t){return is[t]&&is[t].map(function(e){return e()})||Rm},Qe=[],vf=function(t){for(var e=0;e<Qe.length;e+=5)(!t||Qe[e+4]&&Qe[e+4].query===t)&&(Qe[e].style.cssText=Qe[e+1],Qe[e].getBBox&&Qe[e].setAttribute("transform",Qe[e+2]||""),Qe[e+3].uncache=1)},yf=function(){dt.cache++,dt.forEach(function(t){return Ee(t)&&(t.rec=t())})},mc=function(t,e){var n;for(Ue=0;Ue<mt.length;Ue++)n=mt[Ue],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));bi=!0,e&&vf(e),e||ss("revert")},Sf=function(t,e){dt.cache++,(e||!Fe)&&dt.forEach(function(n){return Ee(n)&&n.cacheID++&&(n.rec=0)}),je(t)&&(cc=t,gt.history.scrollRestoration!==t&&(gt.history.scrollRestoration=t))},Fe,es=0,Qu,Pm=function(){if(Qu!==es){var t=Qu=es;requestAnimationFrame(function(){return t===es&&Qi(!0)})}},Mf=function(){wt.appendChild(Is),hc=!Oe&&Is.offsetHeight||gt.innerHeight,wt.removeChild(Is)},ju=function(t){return Ir(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Qi=function(t,e){if(tn=Et.documentElement,wt=Et.body,lc=[gt,Et,tn,wt],hn&&!t&&!bi){oe(ht,"scrollEnd",xf);return}Mf(),Fe=ht.isRefreshing=!0,bi||yf();var n=ss("refreshInit");af&&ht.sort(),e||mc(),dt.forEach(function(i){Ee(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),mt.slice(0).forEach(function(i){return i.refresh()}),bi=!1,mt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",r=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-r),i.refresh()}}),sc=1,ju(!0),mt.forEach(function(i){var s=Fn(i.scroller,i._dir),r=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(r||o)&&i.setPositions(o?s-1:i.start,r?Math.max(o?s:i.start+1,s):i.end,!0)}),ju(!1),sc=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),dt.forEach(function(i){Ee(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Sf(cc,1),Ko.pause(),es++,Fe=2,ti(2),mt.forEach(function(i){return Ee(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Fe=ht.isRefreshing=!1,ss("refresh")},oc=0,Yo=1,Pr,ti=function(t){if(t===2||!Fe&&!bi){ht.isUpdating=!0,Pr&&Pr.update(0);var e=mt.length,n=we(),i=n-$l>=50,s=e&&mt[0].scroll();if(Yo=oc>s?-1:1,Fe||(oc=s),i&&(hn&&!jo&&n-hn>200&&(hn=0,ss("scrollEnd")),yr=$l,$l=n),Yo<0){for(Ue=e;Ue-- >0;)mt[Ue]&&mt[Ue].update(0,i);Yo=1}else for(Ue=0;Ue<e;Ue++)mt[Ue]&&mt[Ue].update(0,i);ht.isUpdating=!1}Lr=0},ac=[mf,gf,fc,uc,ln+Rr,ln+Er,ln+Cr,ln+Ar,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Zo=ac.concat([ji,ts,"boxSizing","max"+Ds,"max"+dc,"position",ln,Qt,Qt+Cr,Qt+Er,Qt+Rr,Qt+Ar]),Im=function(t,e,n){Ls(n);var i=t._gsap;if(i.spacerIsNative)Ls(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},jl=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=ac.length,r=e.style,o=t.style,a;s--;)a=ac[s],r[a]=n[a];r.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(r.display="inline-block"),o[fc]=o[uc]="auto",r.flexBasis=n.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[ji]=$o(t,be)+ie,r[ts]=$o(t,$t)+ie,r[Qt]=o[ln]=o[gf]=o[mf]="0",Ls(i),o[ji]=o["max"+Ds]=n[ji],o[ts]=o["max"+dc]=n[ts],o[Qt]=n[Qt],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Lm=/([A-Z])/g,Ls=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,r;for((t.t._gsap||K.core.getCache(t.t)).uncache=1;i<n;i+=2)r=t[i+1],s=t[i],r?e[s]=r:e[s]&&e.removeProperty(s.replace(Lm,"-$1").toLowerCase())}},Go=function(t){for(var e=Zo.length,n=t.style,i=[],s=0;s<e;s++)i.push(Zo[s],n[Zo[s]]);return i.t=t,i},Dm=function(t,e,n){for(var i=[],s=t.length,r=n?8:0,o;r<s;r+=2)o=t[r],i.push(o,o in e?e[o]:t[r+1]);return i.t=t.t,i},Jo={left:0,top:0},tf=function(t,e,n,i,s,r,o,a,c,h,f,d,u,m){Ee(t)&&(t=t(a)),je(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Xo("0"+t.substr(3),n):0));var p=u?u.time():0,g,_,x;if(u&&u.seek(0),isNaN(t)||(t=+t),br(t))u&&(t=K.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),o&&qo(o,n,i,!0);else{Ee(e)&&(e=e(a));var S=(t||"0").split(" "),v,M,w,b;x=Ne(e,a)||wt,v=jn(x)||{},(!v||!v.left&&!v.top)&&cn(x).display==="none"&&(b=x.style.display,x.style.display="block",v=jn(x),b?x.style.display=b:x.style.removeProperty("display")),M=Xo(S[0],v[i.d]),w=Xo(S[1]||"0",n),t=v[i.p]-c[i.p]-h+M+s-w,o&&qo(o,w,i,n-w<20||o._isStart&&w>20),n-=n-w}if(m&&(a[m]=t||-.001,t<0&&(t=0)),r){var A=t+n,E=r._isStart;g="scroll"+i.d2,qo(r,A,i,E&&A>20||!E&&(f?Math.max(wt[g],tn[g]):r.parentNode[g])<=A+1),f&&(c=jn(o),f&&(r.style[i.op.p]=c[i.op.p]-i.op.m-r._offset+ie))}return u&&x&&(g=jn(x),u.seek(d),_=jn(x),u._caScrollDist=g[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(p),u?t:Math.round(t)},Nm=/(webkit|moz|length|cssText|inset)/i,ef=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,r,o;if(e===wt){t._stOrig=s.cssText,o=cn(t);for(r in o)!+r&&!Nm.test(r)&&o[r]&&typeof s[r]=="string"&&r!=="0"&&(s[r]=o[r]);s.top=n,s.left=i}else s.cssText=t._stOrig;K.core.getCache(t).uncache=1,e.appendChild(t)}},bf=function(t,e,n){var i=e,s=i;return function(r){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(r=o,n&&n()),s=i,i=Math.round(r),i}},Ho=function(t,e,n){var i={};i[e.p]="+="+n,K.set(t,i)},nf=function(t,e){var n=$n(t,e),i="_scroll"+e.p2,s=function r(o,a,c,h,f){var d=r.tween,u=a.onComplete,m={};c=c||n();var p=bf(n,c,function(){d.kill(),r.tween=0});return f=h&&f||0,h=h||o-c,d&&d.kill(),a[i]=o,a.inherit=!1,a.modifiers=m,m[i]=function(){return p(c+h*d.ratio+f*d.ratio*d.ratio)},a.onUpdate=function(){dt.cache++,r.tween&&ti()},a.onComplete=function(){r.tween=0,u&&u.call(d)},d=r.tween=K.to(t,a),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},oe(t,"wheel",n.wheelHandler),ht.isTouch&&oe(t,"touchmove",n.wheelHandler),s},ht=(function(){function l(e,n){Rs||l.register(K)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ic(this),this.init(e,n)}var t=l.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Sr){this.update=this.refresh=this.kill=Un;return}n=Ju(je(n)||br(n)||n.nodeType?{trigger:n}:n,ko);var s=n,r=s.onUpdate,o=s.toggleClass,a=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,m=s.pinSpacing,p=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,x=s.onSnapComplete,S=s.once,v=s.snap,M=s.pinReparent,w=s.pinSpacer,b=s.containerAnimation,A=s.fastScrollEnd,E=s.preventOverlaps,T=n.horizontal||n.containerAnimation&&n.horizontal!==!1?be:$t,N=!f&&f!==0,C=Ne(n.scroller||gt),k=K.core.getCache(C),F=ns(C),B=("pinType"in n?n.pinType:Qn(C,"pinType")||F&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],V=N&&n.toggleActions.split(" "),L="markers"in n?n.markers:ko.markers,O=F?0:parseFloat(cn(C)["border"+T.p2+Ds])||0,y=this,D=n.onRefreshInit&&function(){return n.onRefreshInit(y)},z=Tm(C,F,T),P=wm(C,F),U=0,W=0,$=0,tt=$n(C,T),Q,j,G,nt,it,et,rt,pt,Lt,I,me,le,Re,Rt,gn,An,Cn,At,_n,Dt,ge,q,Z,xt,Tt,ke,te,Hn,hs,ci,Ui,vt,Fi,xn,vn,yn,Bi,us,Wn;if(y._startClamp=y._endClamp=!1,y._dir=T,g*=45,y.scroller=C,y.scroll=b?b.time.bind(b):tt,nt=tt(),bi&&tt.rec==null&&(tt.rec=nt),y.vars=n,i=i||n.animation,"refreshPriority"in n&&(af=1,n.refreshPriority===-9999&&(Pr=y)),k.tweenScroll=k.tweenScroll||{top:nf(C,$t),left:nf(C,be)},y.tweenTo=Q=k.tweenScroll[T.p],y.scrubDuration=function(X){Fi=br(X)&&X,Fi?vt?vt.duration(X):vt=K.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Fi,paused:!0,onComplete:function(){return _&&_(y)}}):(vt&&vt.progress(1).kill(),vt=0)},i&&(i.vars.lazy=!1,i._initted&&!y.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),y.animation=i.pause(),i.scrollTrigger=y,y.scrubDuration(f),ci=0,a||(a=i.vars.id)),v&&((!$i(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in wt.style&&K.set(F?[wt,tn]:C,{scrollBehavior:"auto"}),dt.forEach(function(X){return Ee(X)&&X.target===(F?Et.scrollingElement||tn:C)&&(X.smooth=!1)}),G=Ee(v.snapTo)?v.snapTo:v.snapTo==="labels"?Am(i):v.snapTo==="labelsDirectional"?Cm(i):v.directional!==!1?function(X,lt){return pc(v.snapTo)(X,we()-W<500?0:lt.direction)}:K.utils.snap(v.snapTo),xn=v.duration||{min:.1,max:2},xn=$i(xn)?wr(xn.min,xn.max):wr(xn,xn),vn=K.delayedCall(v.delay||Fi/2||.1,function(){var X=tt(),lt=we()-W<500,st=Q.tween;if((lt||Math.abs(y.getVelocity())<10)&&!st&&!jo&&U!==X){var ct=(X-et)/Rt,se=i&&!N?i.totalProgress():ct,St=lt?0:(se-Ui)/(we()-yr)*1e3||0,Jt=K.utils.clamp(-ct,1-ct,As(St/2)*St/.185),_e=ct+(v.inertia===!1?0:Jt),Ht,Ut,Pt=v,Sn=Pt.onStart,Bt=Pt.onInterrupt,Ye=Pt.onComplete;if(Ht=G(_e,y),br(Ht)||(Ht=_e),Ut=Math.max(0,Math.round(et+Ht*Rt)),X<=rt&&X>=et&&Ut!==X){if(st&&!st._initted&&st.data<=As(Ut-X))return;v.inertia===!1&&(Jt=Ht-ct),Q(Ut,{duration:xn(As(Math.max(As(_e-se),As(Ht-se))*.185/St/.05||0)),ease:v.ease||"power3",data:As(Ut-X),onInterrupt:function(){return vn.restart(!0)&&Bt&&Es(y,Bt)},onComplete:function(){y.update(),U=tt(),i&&!N&&(vt?vt.resetTo("totalProgress",Ht,i._tTime/i._tDur):i.progress(Ht)),ci=Ui=i&&!N?i.totalProgress():y.progress,x&&x(y),Ye&&Es(y,Ye)}},X,Jt*Rt,Ut-X-Jt*Rt),Sn&&Es(y,Sn,Q.tween)}}else y.isActive&&U!==X&&vn.restart(!0)}).pause()),a&&(rc[a]=y),d=y.trigger=Ne(d||u!==!0&&u),Wn=d&&d._gsap&&d._gsap.stRevert,Wn&&(Wn=Wn(y)),u=u===!0?d:Ne(u),je(o)&&(o={targets:d,className:o}),u&&(m===!1||m===ln||(m=!m&&u.parentNode&&u.parentNode.style&&cn(u.parentNode).display==="flex"?!1:Qt),y.pin=u,j=K.core.getCache(u),j.spacer?gn=j.pinState:(w&&(w=Ne(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),j.spacerIsNative=!!w,w&&(j.spacerState=Go(w))),j.spacer=At=w||Et.createElement("div"),At.classList.add("pin-spacer"),a&&At.classList.add("pin-spacer-"+a),j.pinState=gn=Go(u)),n.force3D!==!1&&K.set(u,{force3D:!0}),y.spacer=At=j.spacer,hs=cn(u),xt=hs[m+T.os2],Dt=K.getProperty(u),ge=K.quickSetter(u,T.a,ie),jl(u,At,hs),Cn=Go(u)),L){le=$i(L)?Ju(L,Ku):Ku,I=Vo("scroller-start",a,C,T,le,0),me=Vo("scroller-end",a,C,T,le,0,I),_n=I["offset"+T.op.d2];var Qs=Ne(Qn(C,"content")||C);pt=this.markerStart=Vo("start",a,Qs,T,le,_n,0,b),Lt=this.markerEnd=Vo("end",a,Qs,T,le,_n,0,b),b&&(us=K.quickSetter([pt,Lt],T.a,ie)),!B&&!(bn.length&&Qn(C,"fixedMarkers")===!0)&&(Em(F?wt:C),K.set([I,me],{force3D:!0}),ke=K.quickSetter(I,T.a,ie),Hn=K.quickSetter(me,T.a,ie))}if(b){var ft=b.vars.onUpdate,ot=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){y.update(0,0,1),ft&&ft.apply(b,ot||[])})}if(y.previous=function(){return mt[mt.indexOf(y)-1]},y.next=function(){return mt[mt.indexOf(y)+1]},y.revert=function(X,lt){if(!lt)return y.kill(!0);var st=X!==!1||!y.enabled,ct=Te;st!==y.isReverted&&(st&&(yn=Math.max(tt(),y.scroll.rec||0),$=y.progress,Bi=i&&i.progress()),pt&&[pt,Lt,I,me].forEach(function(se){return se.style.display=st?"none":"block"}),st&&(Te=y,y.update(st)),u&&(!M||!y.isActive)&&(st?Im(u,At,gn):jl(u,At,cn(u),Tt)),st||y.update(st),Te=ct,y.isReverted=st)},y.refresh=function(X,lt,st,ct){if(!((Te||!y.enabled)&&!lt)){if(u&&X&&hn){oe(l,"scrollEnd",xf);return}!Fe&&D&&D(y),Te=y,Q.tween&&!st&&(Q.tween.kill(),Q.tween=0),vt&&vt.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(hi){return hi.vars.immediateRender&&hi.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),y.isReverted||y.revert(!0,!0),y._subPinOffset=!1;var se=z(),St=P(),Jt=b?b.duration():Fn(C,T),_e=Rt<=.01||!Rt,Ht=0,Ut=ct||0,Pt=$i(st)?st.end:n.end,Sn=n.endTrigger||d,Bt=$i(st)?st.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Ye=y.pinnedContainer=n.pinnedContainer&&Ne(n.pinnedContainer,y),Rn=d&&Math.max(0,mt.indexOf(y))||0,ce=Rn,he,xe,zi,lo,ve,ee,Pn,nl,Ch,js,In,tr,co;for(L&&$i(st)&&(tr=K.getProperty(I,T.p),co=K.getProperty(me,T.p));ce-- >0;)ee=mt[ce],ee.end||ee.refresh(0,1)||(Te=y),Pn=ee.pin,Pn&&(Pn===d||Pn===u||Pn===Ye)&&!ee.isReverted&&(js||(js=[]),js.unshift(ee),ee.revert(!0,!0)),ee!==mt[ce]&&(Rn--,ce--);for(Ee(Bt)&&(Bt=Bt(y)),Bt=Xu(Bt,"start",y),et=tf(Bt,d,se,T,tt(),pt,I,y,St,O,B,Jt,b,y._startClamp&&"_startClamp")||(u?-.001:0),Ee(Pt)&&(Pt=Pt(y)),je(Pt)&&!Pt.indexOf("+=")&&(~Pt.indexOf(" ")?Pt=(je(Bt)?Bt.split(" ")[0]:"")+Pt:(Ht=Xo(Pt.substr(2),se),Pt=je(Bt)?Bt:(b?K.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,et):et)+Ht,Sn=d)),Pt=Xu(Pt,"end",y),rt=Math.max(et,tf(Pt||(Sn?"100% 0":Jt),Sn,se,T,tt()+Ht,Lt,me,y,St,O,B,Jt,b,y._endClamp&&"_endClamp"))||-.001,Ht=0,ce=Rn;ce--;)ee=mt[ce]||{},Pn=ee.pin,Pn&&ee.start-ee._pinPush<=et&&!b&&ee.end>0&&(he=ee.end-(y._startClamp?Math.max(0,ee.start):ee.start),(Pn===d&&ee.start-ee._pinPush<et||Pn===Ye)&&isNaN(Bt)&&(Ht+=he*(1-ee.progress)),Pn===u&&(Ut+=he));if(et+=Ht,rt+=Ht,y._startClamp&&(y._startClamp+=Ht),y._endClamp&&!Fe&&(y._endClamp=rt||-.001,rt=Math.min(rt,Fn(C,T))),Rt=rt-et||(et-=.01)&&.001,_e&&($=K.utils.clamp(0,1,K.utils.normalize(et,rt,yn))),y._pinPush=Ut,pt&&Ht&&(he={},he[T.a]="+="+Ht,Ye&&(he[T.p]="-="+tt()),K.set([pt,Lt],he)),u&&!(sc&&y.end>=Fn(C,T)))he=cn(u),lo=T===$t,zi=tt(),q=parseFloat(Dt(T.a))+Ut,!Jt&&rt>1&&(In=(F?Et.scrollingElement||tn:C).style,In={style:In,value:In["overflow"+T.a.toUpperCase()]},F&&cn(wt)["overflow"+T.a.toUpperCase()]!=="scroll"&&(In.style["overflow"+T.a.toUpperCase()]="scroll")),jl(u,At,he),Cn=Go(u),xe=jn(u,!0),nl=B&&$n(C,lo?be:$t)(),m?(Tt=[m+T.os2,Rt+Ut+ie],Tt.t=At,ce=m===Qt?$o(u,T)+Rt+Ut:0,ce&&(Tt.push(T.d,ce+ie),At.style.flexBasis!=="auto"&&(At.style.flexBasis=ce+ie)),Ls(Tt),Ye&&mt.forEach(function(hi){hi.pin===Ye&&hi.vars.pinSpacing!==!1&&(hi._subPinOffset=!0)}),B&&tt(yn)):(ce=$o(u,T),ce&&At.style.flexBasis!=="auto"&&(At.style.flexBasis=ce+ie)),B&&(ve={top:xe.top+(lo?zi-et:nl)+ie,left:xe.left+(lo?nl:zi-et)+ie,boxSizing:"border-box",position:"fixed"},ve[ji]=ve["max"+Ds]=Math.ceil(xe.width)+ie,ve[ts]=ve["max"+dc]=Math.ceil(xe.height)+ie,ve[ln]=ve[ln+Cr]=ve[ln+Er]=ve[ln+Rr]=ve[ln+Ar]="0",ve[Qt]=he[Qt],ve[Qt+Cr]=he[Qt+Cr],ve[Qt+Er]=he[Qt+Er],ve[Qt+Rr]=he[Qt+Rr],ve[Qt+Ar]=he[Qt+Ar],An=Dm(gn,ve,M),Fe&&tt(0)),i?(Ch=i._initted,Jl(1),i.render(i.duration(),!0,!0),Z=Dt(T.a)-q+Rt+Ut,te=Math.abs(Rt-Z)>1,B&&te&&An.splice(An.length-2,2),i.render(0,!0,!0),Ch||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Jl(0)):Z=Rt,In&&(In.value?In.style["overflow"+T.a.toUpperCase()]=In.value:In.style.removeProperty("overflow-"+T.a));else if(d&&tt()&&!b)for(xe=d.parentNode;xe&&xe!==wt;)xe._pinOffset&&(et-=xe._pinOffset,rt-=xe._pinOffset),xe=xe.parentNode;js&&js.forEach(function(hi){return hi.revert(!1,!0)}),y.start=et,y.end=rt,nt=it=Fe?yn:tt(),!b&&!Fe&&!bi&&(nt<yn&&tt(yn),y.scroll.rec=0),y.revert(!1,!0),W=we(),vn&&(U=-1,vn.restart(!0)),Te=0,i&&N&&(i._initted||Bi)&&i.progress()!==Bi&&i.progress(Bi||0,!0).render(i.time(),!0,!0),(_e||$!==y.progress||b||p||i&&!i._initted)&&(i&&!N&&(i._initted||$||i.vars.immediateRender!==!1)&&i.totalProgress(b&&et<-.001&&!$?K.utils.normalize(et,rt,0):$,!0),y.progress=_e||(nt-et)/Rt===$?0:$),u&&m&&(At._pinOffset=Math.round(y.progress*Z)),vt&&vt.invalidate(),isNaN(tr)||(tr-=K.getProperty(I,T.p),co-=K.getProperty(me,T.p),Ho(I,T,tr),Ho(pt,T,tr-(ct||0)),Ho(me,T,co),Ho(Lt,T,co-(ct||0))),_e&&!Fe&&y.update(),h&&!Fe&&!Re&&(Re=!0,h(y),Re=!1)}},y.getVelocity=function(){return(tt()-it)/(we()-yr)*1e3||0},y.endAnimation=function(){vr(y.callbackAnimation),i&&(vt?vt.progress(1):i.paused()?N||vr(i,y.direction<0,1):vr(i,i.reversed()))},y.labelToScroll=function(X){return i&&i.labels&&(et||y.refresh()||et)+i.labels[X]/i.duration()*Rt||0},y.getTrailing=function(X){var lt=mt.indexOf(y),st=y.direction>0?mt.slice(0,lt).reverse():mt.slice(lt+1);return(je(X)?st.filter(function(ct){return ct.vars.preventOverlaps===X}):st).filter(function(ct){return y.direction>0?ct.end<=et:ct.start>=rt})},y.update=function(X,lt,st){if(!(b&&!st&&!X)){var ct=Fe===!0?yn:y.scroll(),se=X?0:(ct-et)/Rt,St=se<0?0:se>1?1:se||0,Jt=y.progress,_e,Ht,Ut,Pt,Sn,Bt,Ye,Rn;if(lt&&(it=nt,nt=b?tt():ct,v&&(Ui=ci,ci=i&&!N?i.totalProgress():St)),g&&u&&!Te&&!Uo&&hn&&(!St&&et<ct+(ct-it)/(we()-yr)*g?St=1e-4:St===1&&rt>ct+(ct-it)/(we()-yr)*g&&(St=.9999)),St!==Jt&&y.enabled){if(_e=y.isActive=!!St&&St<1,Ht=!!Jt&&Jt<1,Bt=_e!==Ht,Sn=Bt||!!St!=!!Jt,y.direction=St>Jt?1:-1,y.progress=St,Sn&&!Te&&(Ut=St&&!Jt?0:St===1?1:Jt===1?2:3,N&&(Pt=!Bt&&V[Ut+1]!=="none"&&V[Ut+1]||V[Ut],Rn=i&&(Pt==="complete"||Pt==="reset"||Pt in i))),E&&(Bt||Rn)&&(Rn||f||!i)&&(Ee(E)?E(y):y.getTrailing(E).forEach(function(zi){return zi.endAnimation()})),N||(vt&&!Te&&!Uo?(vt._dp._time-vt._start!==vt._time&&vt.render(vt._dp._time-vt._start),vt.resetTo?vt.resetTo("totalProgress",St,i._tTime/i._tDur):(vt.vars.totalProgress=St,vt.invalidate().restart())):i&&i.totalProgress(St,!!(Te&&(W||X)))),u){if(X&&m&&(At.style[m+T.os2]=xt),!B)ge(Mr(q+Z*St));else if(Sn){if(Ye=!X&&St>Jt&&rt+1>ct&&ct+1>=Fn(C,T),M)if(!X&&(_e||Ye)){var ce=jn(u,!0),he=ct-et;ef(u,wt,ce.top+(T===$t?he:0)+ie,ce.left+(T===$t?0:he)+ie)}else ef(u,At);Ls(_e||Ye?An:Cn),te&&St<1&&_e||ge(q+(St===1&&!Ye?Z:0))}}v&&!Q.tween&&!Te&&!Uo&&vn.restart(!0),o&&(Bt||S&&St&&(St<1||!Kl))&&Ir(o.targets).forEach(function(zi){return zi.classList[_e||S?"add":"remove"](o.className)}),r&&!N&&!X&&r(y),Sn&&!Te?(N&&(Rn&&(Pt==="complete"?i.pause().totalProgress(1):Pt==="reset"?i.restart(!0).pause():Pt==="restart"?i.restart(!0):i[Pt]()),r&&r(y)),(Bt||!Kl)&&(c&&Bt&&Es(y,c),H[Ut]&&Es(y,H[Ut]),S&&(St===1?y.kill(!1,1):H[Ut]=0),Bt||(Ut=St===1?1:3,H[Ut]&&Es(y,H[Ut]))),A&&!_e&&Math.abs(y.getVelocity())>(br(A)?A:2500)&&(vr(y.callbackAnimation),vt?vt.progress(1):vr(i,Pt==="reverse"?1:!St,1))):N&&r&&!Te&&r(y)}if(Hn){var xe=b?ct/b.duration()*(b._caScrollDist||0):ct;ke(xe+(I._isFlipped?1:0)),Hn(xe)}us&&us(-ct/b.duration()*(b._caScrollDist||0))}},y.enable=function(X,lt){y.enabled||(y.enabled=!0,oe(C,"resize",Tr),F||oe(C,"scroll",Cs),D&&oe(l,"refreshInit",D),X!==!1&&(y.progress=$=0,nt=it=U=tt()),lt!==!1&&y.refresh())},y.getTween=function(X){return X&&Q?Q.tween:vt},y.setPositions=function(X,lt,st,ct){if(b){var se=b.scrollTrigger,St=b.duration(),Jt=se.end-se.start;X=se.start+Jt*X/St,lt=se.start+Jt*lt/St}y.refresh(!1,!1,{start:qu(X,st&&!!y._startClamp),end:qu(lt,st&&!!y._endClamp)},ct),y.update()},y.adjustPinSpacing=function(X){if(Tt&&X){var lt=Tt.indexOf(T.d)+1;Tt[lt]=parseFloat(Tt[lt])+X+ie,Tt[1]=parseFloat(Tt[1])+X+ie,Ls(Tt)}},y.disable=function(X,lt){if(X!==!1&&y.revert(!0,!0),y.enabled&&(y.enabled=y.isActive=!1,lt||vt&&vt.pause(),yn=0,j&&(j.uncache=1),D&&re(l,"refreshInit",D),vn&&(vn.pause(),Q.tween&&Q.tween.kill()&&(Q.tween=0)),!F)){for(var st=mt.length;st--;)if(mt[st].scroller===C&&mt[st]!==y)return;re(C,"resize",Tr),F||re(C,"scroll",Cs)}},y.kill=function(X,lt){y.disable(X,lt),vt&&!lt&&vt.kill(),a&&delete rc[a];var st=mt.indexOf(y);st>=0&&mt.splice(st,1),st===Ue&&Yo>0&&Ue--,st=0,mt.forEach(function(ct){return ct.scroller===y.scroller&&(st=1)}),st||Fe||bi||(y.scroll.rec=0),i&&(i.scrollTrigger=null,X&&i.revert({kill:!1}),lt||i.kill()),pt&&[pt,Lt,I,me].forEach(function(ct){return ct.parentNode&&ct.parentNode.removeChild(ct)}),Pr===y&&(Pr=0),u&&(j&&(j.uncache=1),st=0,mt.forEach(function(ct){return ct.pin===u&&st++}),st||(j.spacer=0)),n.onKill&&n.onKill(y)},mt.push(y),y.enable(!1,!1),Wn&&Wn(y),i&&i.add&&!Rt){var bt=y.update;y.update=function(){y.update=bt,dt.cache++,et||rt||y.refresh()},K.delayedCall(.01,y.update),Rt=.01,et=rt=0}else y.refresh();u&&Pm()},l.register=function(n){return Rs||(K=n||ff(),uf()&&window.document&&l.enable(),Rs=Sr),Rs},l.defaults=function(n){if(n)for(var i in n)ko[i]=n[i];return ko},l.disable=function(n,i){Sr=0,mt.forEach(function(r){return r[i?"kill":"disable"](n)}),re(gt,"wheel",Cs),re(Et,"scroll",Cs),clearInterval(Oo),re(Et,"touchcancel",Un),re(wt,"touchstart",Un),Bo(re,Et,"pointerdown,touchstart,mousedown",Yu),Bo(re,Et,"pointerup,touchend,mouseup",Zu),Ko.kill(),Fo(re);for(var s=0;s<dt.length;s+=3)zo(re,dt[s],dt[s+1]),zo(re,dt[s],dt[s+2])},l.enable=function(){if(gt=window,Et=document,tn=Et.documentElement,wt=Et.body,K){if(Ir=K.utils.toArray,wr=K.utils.clamp,ic=K.core.context||Un,Jl=K.core.suppressOverwrites||Un,cc=gt.history.scrollRestoration||"auto",oc=gt.pageYOffset||0,K.core.globals("ScrollTrigger",l),wt){Sr=1,Is=document.createElement("div"),Is.style.height="100vh",Is.style.position="absolute",Mf(),bm(),qt.register(K),l.isTouch=qt.isTouch,Mi=qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),nc=qt.isTouch===1,oe(gt,"wheel",Cs),lc=[gt,Et,tn,wt],K.matchMedia?(l.matchMedia=function(h){var f=K.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},K.addEventListener("matchMediaInit",function(){yf(),mc()}),K.addEventListener("matchMediaRevert",function(){return vf()}),K.addEventListener("matchMedia",function(){Qi(0,1),ss("matchMedia")}),K.matchMedia().add("(orientation: portrait)",function(){return Ql(),Ql})):console.warn("Requires GSAP 3.11.0 or later"),Ql(),oe(Et,"scroll",Cs);var n=wt.hasAttribute("style"),i=wt.style,s=i.borderTopStyle,r=K.core.Animation.prototype,o,a;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=jn(wt),$t.m=Math.round(o.top+$t.sc())||0,be.m=Math.round(o.left+be.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(wt.setAttribute("style",""),wt.removeAttribute("style")),Oo=setInterval($u,250),K.delayedCall(.5,function(){return Uo=0}),oe(Et,"touchcancel",Un),oe(wt,"touchstart",Un),Bo(oe,Et,"pointerdown,touchstart,mousedown",Yu),Bo(oe,Et,"pointerup,touchend,mouseup",Zu),ec=K.utils.checkPrefix("transform"),Zo.push(ec),Rs=we(),Ko=K.delayedCall(.2,Qi).pause(),Ps=[Et,"visibilitychange",function(){var h=gt.innerWidth,f=gt.innerHeight;Et.hidden?(Hu=h,Wu=f):(Hu!==h||Wu!==f)&&Tr()},Et,"DOMContentLoaded",Qi,gt,"load",Qi,gt,"resize",Tr],Fo(oe),mt.forEach(function(h){return h.enable(0,1)}),a=0;a<dt.length;a+=3)zo(re,dt[a],dt[a+1]),zo(re,dt[a],dt[a+2])}else if(Et){var c=function h(){l.enable(),Et.removeEventListener("DOMContentLoaded",h)};Et.addEventListener("DOMContentLoaded",c)}}},l.config=function(n){"limitCallbacks"in n&&(Kl=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Oo)||(Oo=i)&&setInterval($u,i),"ignoreMobileResize"in n&&(nc=l.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Fo(re)||Fo(oe,n.autoRefreshEvents||"none"),lf=(n.autoRefreshEvents+"").indexOf("resize")===-1)},l.scrollerProxy=function(n,i){var s=Ne(n),r=dt.indexOf(s),o=ns(s);~r&&dt.splice(r,o?6:2),i&&(o?bn.unshift(gt,i,wt,i,tn,i):bn.unshift(s,i))},l.clearMatchMedia=function(n){mt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},l.isInViewport=function(n,i,s){var r=(je(n)?Ne(n):n).getBoundingClientRect(),o=r[s?ji:ts]*i||0;return s?r.right-o>0&&r.left+o<gt.innerWidth:r.bottom-o>0&&r.top+o<gt.innerHeight},l.positionInViewport=function(n,i,s){je(n)&&(n=Ne(n));var r=n.getBoundingClientRect(),o=r[s?ji:ts],a=i==null?o/2:i in Qo?Qo[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(r.left+a)/gt.innerWidth:(r.top+a)/gt.innerHeight},l.killAll=function(n){if(mt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=is.killAll||[];is={},i.forEach(function(s){return s()})}},l})();ht.version="3.15.1";ht.saveStyles=function(l){return l?Ir(l).forEach(function(t){if(t&&t.style){var e=Qe.indexOf(t);e>=0&&Qe.splice(e,5),Qe.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),K.core.getCache(t),ic())}}):Qe};ht.revert=function(l,t){return mc(!l,t)};ht.create=function(l,t){return new ht(l,t)};ht.refresh=function(l){return l?Tr(!0):(Rs||ht.register())&&Qi(!0)};ht.update=function(l){return++dt.cache&&ti(l===!0?2:0)};ht.clearScrollMemory=Sf;ht.maxScroll=function(l,t){return Fn(l,t?be:$t)};ht.getScrollFunc=function(l,t){return $n(Ne(l),t?be:$t)};ht.getById=function(l){return rc[l]};ht.getAll=function(){return mt.filter(function(l){return l.vars.id!=="ScrollSmoother"})};ht.isScrolling=function(){return!!hn};ht.snapDirectional=pc;ht.addEventListener=function(l,t){var e=is[l]||(is[l]=[]);~e.indexOf(t)||e.push(t)};ht.removeEventListener=function(l,t){var e=is[l],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ht.batch=function(l,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,r=function(c,h){var f=[],d=[],u=K.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(m){f.length||u.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Ee(t[o])&&o!=="onRefreshInit"?r(o,t[o]):t[o];return Ee(s)&&(s=s(),oe(ht,"refresh",function(){return s=t.batchMax()})),Ir(l).forEach(function(a){var c={};for(o in n)c[o]=n[o];c.trigger=a,e.push(ht.create(c))}),e};var sf=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},tc=function l(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(qt.isTouch?" pinch-zoom":""):"none",t===tn&&l(wt,e)},Wo={auto:1,scroll:1},Om=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,r=s._gsap||K.core.getCache(s),o=we(),a;if(!r._isScrollT||o-r._isScrollT>2e3){for(;s&&s!==wt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Wo[(a=cn(s)).overflowY]||Wo[a.overflowX]));)s=s.parentNode;r._isScroll=s&&s!==n&&!ns(s)&&(Wo[(a=cn(s)).overflowY]||Wo[a.overflowX]),r._isScrollT=o}(r._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Tf=function(t,e,n,i){return qt.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Om,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&oe(Et,qt.eventTypes[0],of,!1,!0)},onDisable:function(){return re(Et,qt.eventTypes[0],of,!0)}})},Um=/(input|label|select|textarea)/i,rf,of=function(t){var e=Um.test(t.target.tagName);(e||rf)&&(t._gsapAllow=!0,rf=e)},Fm=function(t){$i(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,r=e.onRelease,o,a,c=Ne(t.target)||tn,h=K.core.globals().ScrollSmoother,f=h&&h.get(),d=Mi&&(t.content&&Ne(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=$n(c,$t),m=$n(c,be),p=1,g=(qt.isTouch&&gt.visualViewport?gt.visualViewport.scale*gt.visualViewport.width:gt.outerWidth)/gt.innerWidth,_=0,x=Ee(i)?function(){return i(o)}:function(){return i||2.8},S,v,M=Tf(c,t.type,!0,s),w=function(){return v=!1},b=Un,A=Un,E=function(){a=Fn(c,$t),A=wr(Mi?1:0,a),n&&(b=wr(0,Fn(c,be))),S=es},T=function(){d._gsap.y=Mr(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},N=function(){if(v){requestAnimationFrame(w);var L=Mr(o.deltaY/2),O=A(u.v-L);if(d&&O!==u.v+u.offset){u.offset=O-u.v;var y=Mr((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+y+", 0, 1)",d._gsap.y=y+"px",u.cacheID=dt.cache,ti()}return!0}u.offset&&T(),v=!0},C,k,F,B,H=function(){E(),C.isActive()&&C.vars.scrollY>a&&(u()>a?C.progress(1)&&u(a):C.resetTo("scrollY",a))};return d&&K.set(d,{y:"+=0"}),t.ignoreCheck=function(V){return Mi&&V.type==="touchmove"&&N(V)||p>1.05&&V.type!=="touchstart"||o.isGesturing||V.touches&&V.touches.length>1},t.onPress=function(){v=!1;var V=p;p=Mr((gt.visualViewport&&gt.visualViewport.scale||1)/g),C.pause(),V!==p&&tc(c,p>1.01?!0:n?!1:"x"),k=m(),F=u(),E(),S=es},t.onRelease=t.onGestureStart=function(V,L){if(u.offset&&T(),!L)B.restart(!0);else{dt.cache++;var O=x(),y,D;n&&(y=m(),D=y+O*.05*-V.velocityX/.227,O*=sf(m,y,D,Fn(c,be)),C.vars.scrollX=b(D)),y=u(),D=y+O*.05*-V.velocityY/.227,O*=sf(u,y,D,Fn(c,$t)),C.vars.scrollY=A(D),C.invalidate().duration(O).play(.01),(Mi&&C.vars.scrollY>=a||y>=a-1)&&K.to({},{onUpdate:H,duration:O})}r&&r(V)},t.onWheel=function(){C._ts&&C.pause(),we()-_>1e3&&(S=0,_=we())},t.onChange=function(V,L,O,y,D){if(es!==S&&E(),L&&n&&m(b(y[2]===L?k+(V.startX-V.x):m()+L-y[1])),O){u.offset&&T();var z=D[2]===O,P=z?F+V.startY-V.y:u()+O-D[1],U=A(P);z&&P!==U&&(F+=U-P),u(U)}(O||L)&&ti()},t.onEnable=function(){tc(c,n?!1:"x"),ht.addEventListener("refresh",H),oe(gt,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),M.enable()},t.onDisable=function(){tc(c,!0),re(gt,"resize",H),ht.removeEventListener("refresh",H),M.kill()},t.lockAxis=t.lockAxis!==!1,o=new qt(t),o.iOS=Mi,Mi&&!u()&&u(1),Mi&&K.ticker.add(Un),B=o._dc,C=K.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:bf(u,u(),function(){return C.pause()})},onUpdate:ti,onComplete:B.vars.onComplete}),o};ht.sort=function(l){if(Ee(l))return mt.sort(l);var t=gt.pageYOffset||0;return ht.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+gt.innerHeight}),mt.sort(l||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ht.observe=function(l){return new qt(l)};ht.normalizeScroll=function(l){if(typeof l>"u")return Oe;if(l===!0&&Oe)return Oe.enable();if(l===!1){Oe&&Oe.kill(),Oe=l;return}var t=l instanceof qt?l:Fm(l);return Oe&&Oe.target===t.target&&Oe.kill(),ns(t.target)&&(Oe=t),t};ht.core={_getVelocityProp:No,_inputObserver:Tf,_scrollers:dt,_proxies:bn,bridge:{ss:function(){hn||ss("scrollStart"),hn=we()},ref:function(){return Te}}};ff()&&K.registerPlugin(ht);var wf="1.3.30";function Cf(l,t,e){return Math.max(l,Math.min(t,e))}function Bm(l,t,e){return(1-e)*l+e*t}function zm(l,t,e,n){return Bm(l,t,1-Math.exp(-e*n))}function km(l,t){return(l%t+t)%t}var Vm=.05,Gm=class{constructor(){J(this,"isRunning",!1);J(this,"value",0);J(this,"from",0);J(this,"to",0);J(this,"currentTime",0);J(this,"lerp");J(this,"duration");J(this,"easing");J(this,"onUpdate")}advance(l){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=l;let e=Cf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=zm(this.value,this.to,this.lerp*60,l),Math.abs(this.to-this.value)<Vm&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(l,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:r}){this.from=this.value=l,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=r}};function Hm(l,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,l.apply(this,n)},t)}}var Wm=class{constructor(l,t,{autoResize:e=!0,debounce:n=250}={}){J(this,"wrapper");J(this,"content");J(this,"width",0);J(this,"height",0);J(this,"scrollHeight",0);J(this,"scrollWidth",0);J(this,"debouncedResize");J(this,"wrapperResizeObserver");J(this,"contentResizeObserver");J(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});J(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});J(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=l,this.content=t,e&&(this.debouncedResize=Hm(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Rf=class{constructor(){J(this,"events",{})}emit(l,...t){let e=this.events[l]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(l,t){return this.events[l]?this.events[l].push(t):this.events[l]=[t],()=>{this.events[l]=this.events[l]?.filter(e=>t!==e)}}off(l,t){this.events[l]=this.events[l]?.filter(e=>t!==e)}destroy(){this.events={}}},Xm=100/6,Ti={passive:!1};function Ef(l,t){return l===1?Xm:l===2?t:1}var qm=class{constructor(l,t={wheelMultiplier:1,touchMultiplier:1}){J(this,"element");J(this,"options");J(this,"touchStart",{x:0,y:0});J(this,"lastDelta",{x:0,y:0});J(this,"window",{width:0,height:0});J(this,"emitter",new Rf);J(this,"onTouchStart",l=>{let{clientX:t,clientY:e}=l.targetTouches?l.targetTouches[0]:l;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:l})});J(this,"onTouchMove",l=>{let{clientX:t,clientY:e}=l.targetTouches?l.targetTouches[0]:l,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:l})});J(this,"onTouchEnd",l=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:l})});J(this,"onWheel",l=>{let{deltaX:t,deltaY:e,deltaMode:n}=l,i=Ef(n,this.window.width),s=Ef(n,this.window.height);t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:l})});J(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=l,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ti),this.element.addEventListener("touchstart",this.onTouchStart,Ti),this.element.addEventListener("touchmove",this.onTouchMove,Ti),this.element.addEventListener("touchend",this.onTouchEnd,Ti)}on(l,t){return this.emitter.on(l,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ti),this.element.removeEventListener("touchstart",this.onTouchStart,Ti),this.element.removeEventListener("touchmove",this.onTouchMove,Ti),this.element.removeEventListener("touchend",this.onTouchEnd,Ti)}},Af=l=>Math.min(1,1.001-2**(-10*l)),Dr=new WeakMap,Pf=class If{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:a,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:p=1,autoResize:g=!0,prevent:_,virtualScroll:x,overscroll:S=!0,autoRaf:v=!1,anchors:M=!1,autoToggle:w=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:A=!1,naiveDimensions:E=A,stopInertiaOnNavigate:T=!1,respectReducedMotion:N=!0}={}){J(this,"_isScrolling",!1);J(this,"_isStopped",!1);J(this,"_isLocked",!1);J(this,"_isManuallyLocked",!1);J(this,"_preventNextNativeScrollEvent",!1);J(this,"_resetVelocityTimeout",null);J(this,"_rafId",null);J(this,"_isDraggingSelection",!1);J(this,"nestedInstances",new Set);J(this,"_nestedSweepFrame",0);J(this,"_adopter",null);J(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));J(this,"isTouching");J(this,"isIos");J(this,"time",0);J(this,"userData",{});J(this,"lastVelocity",0);J(this,"velocity",0);J(this,"direction",0);J(this,"options");J(this,"targetScroll");J(this,"animatedScroll");J(this,"animate",new Gm);J(this,"emitter",new Rf);J(this,"dimensions");J(this,"virtualScroll");J(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});J(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});J(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});J(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(i.hash);this.scrollTo(r,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});J(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});J(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let s=i.type.includes("touch"),r=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=e===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let a=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(o||a&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=v=>typeof d=="function"&&d?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||s&&v.hasAttribute?.("data-lenis-prevent-touch")||r&&v.hasAttribute?.("data-lenis-prevent-wheel"),m=f.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:e,deltaY:n})));if(m){c&&(r&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(a)return;let p=this.options.syncTouch&&s||this.options.smoothWheel&&r,g=!p&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!g){i.cancelable&&i.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=n;this.options.gestureOrientation==="both"?_=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(_=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:n)>0||this.animatedScroll===this.limit&&(this._adopter?_:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let x=s&&this.options.syncTouch,S=s&&i.type==="touchend";S&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...x?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});J(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});J(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=wf,window.lenis||(window.lenis={}),window.lenis.version=wf,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof a=="number"&&typeof c!="function"?c=Af:typeof c=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:r,touchInertiaExponent:o,duration:a,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:m,wheelMultiplier:p,autoResize:g,prevent:_,virtualScroll:x,overscroll:S,autoRaf:v,anchors:M,autoToggle:w,allowNestedScroll:b,naiveDimensions:E,stopInertiaOnNavigate:T,respectReducedMotion:N},this.dimensions=new Wm(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new qm(n,{touchMultiplier:m,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Dr.set(this.rootElement,this)}static get(t){return Dr.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Dr.get(this.rootElement)===this&&Dr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],r=i[i.length-1],o=40,a=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return a||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:r=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:a=s?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(r=1,o=void 0,a=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,m=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let p=null;if(typeof u=="string"?(p=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),p||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(p=u),p){if(this.options.wrapper!==window){let M=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?M.left:M.top}let g=p.getBoundingClientRect(),_=getComputedStyle(p),x=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);u=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let p=u-this.animatedScroll;p>this.limit/2?u-=this.limit:p<-this.limit/2&&(u+=this.limit)}}else u=Cf(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof o=="number"&&typeof a!="function"?a=Af:typeof a=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,u,{duration:o,easing:a,lerp:r,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(p,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),s&&(this.targetScroll=p),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Dr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,r=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,a=new If({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});a._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(a),e.event.type.includes("touch")&&(a.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,a.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,a.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,a.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),a.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,r,o,a,c,h,f,d,u,m,p;if(i-(s.time??0)>2e3){s.time=Date.now();let b=window.getComputedStyle(t);if(s.computedStyle=b,r=["auto","overlay","scroll"].includes(b.overflowX),o=["auto","overlay","scroll"].includes(b.overflowY),h=["auto"].includes(b.overscrollBehaviorX),f=["auto"].includes(b.overscrollBehaviorY),s.hasOverflowX=r,s.hasOverflowY=o,!(r||o))return!1;d=t.scrollWidth,u=t.scrollHeight,m=t.clientWidth,p=t.clientHeight,a=d>m,c=u>p,s.isScrollableX=a,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=u,s.clientWidth=m,s.clientHeight=p,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=f}else a=s.isScrollableX,c=s.isScrollableY,r=s.hasOverflowX,o=s.hasOverflowY,d=s.scrollWidth,u=s.scrollHeight,m=s.clientWidth,p=s.clientHeight,h=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(r&&a||o&&c))return!1;let g=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,x,S,v,M,w;if(g==="horizontal")_=Math.round(t.scrollLeft),x=d-m,S=e,v=r,M=a,w=h;else if(g==="vertical")_=Math.round(t.scrollTop),x=u-p,S=n,v=o,M=c,w=f;else return!1;return!w&&(_>=x||_<=0)?!0:(S>0?_<x:_>0)&&v&&M}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?km(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nd=1;var id=3,sh=0,sd=1;var rd=1;var od=100;var ad=204,ld=205;var zc=0,kc=1,Vc=2,Ta=3,Gc=4,Hc=5,Wc=6,Xc=7,rh=0,cd=1,hd=2;var oh=1,ah=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300;var ud=302;var qc=1e3,Br=1001,Yc=1002;var fd=1006;var dd=1008;var ph=1009;var pd=1015;var md=1023;var Gr=2300,wa=2301,ya=2302,Zc=2303,Jc=2400,Kc=2401,$c=2402;var gd=0;var mh="",dn="srgb",Qc="srgb-linear",jc="linear",Sa="srgb";var Ma=7680;var _d=519;var xd=35044;var Pi=2e3,Hr=2001;function Ym(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function Zm(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}function th(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}var Lf={},Ea=null;function vd(l){let t=l[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=l[1];e&&e.isStackTrace?l[0]+=" "+e.getLocation():l[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return l}function Yt(...l){l=vd(l);let t="THREE."+l.shift();if(Ea)Ea("warn",t,...l);else{let e=l[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...l)}}function Gt(...l){l=vd(l);let t="THREE."+l.shift();if(Ea)Ea("error",t,...l);else{let e=l[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...l)}}function ba(...l){let t=l.join(" ");t in Lf||(Lf[t]=!0,Yt(...l))}var Jm={[zc]:zc,[Vc]:Wc,[Gc]:Gc,[Ta]:Hc,[kc]:kc,[Wc]:Vc,[Xc]:Xc,[Hc]:Ta},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,yd=Math.PI/180,gh=180/Math.PI;function $s(){let l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[l&255]+Ae[l>>8&255]+Ae[l>>16&255]+Ae[l>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function _t(l,t,e){return Math.max(t,Math.min(e,l))}function _h(l,t){return(l%t+t)%t}function Km(l,t,e,n,i){return n+(l-t)*(i-n)/(e-t)}function $m(l,t,e){return l!==t?(e-l)/(t-l):0}function zr(l,t,e){return(1-e)*l+e*t}function Qm(l,t,e,n){return zr(l,t,1-Math.exp(-e*n))}function jm(l,t=1){return t-Math.abs(_h(l,t*2)-t)}function tg(l,t,e){return l<=t?0:l>=e?1:(l=(l-t)/(e-t),l*l*(3-2*l))}function eg(l,t,e){return l<=t?0:l>=e?1:(l=(l-t)/(e-t),l*l*l*(l*(l*6-15)+10))}function ng(l,t){return l+Math.floor(Math.random()*(t-l+1))}function ig(l,t){return l+Math.random()*(t-l)}function sg(l){return l*(.5-Math.random())}function rg(l){l!==void 0&&(Df=l);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function og(l){return l*yd}function ag(l){return l*gh}function lg(l){return l>0&&Number.isInteger(l)&&2**Math.round(Math.log2(l))===l}function cg(l){return Math.pow(2,Math.ceil(Math.log(l)/Math.LN2))}function Sd(l){return Math.pow(2,Math.floor(Math.log(l)/Math.LN2))}function hg(l,t,e,n,i){let s=Math.cos,r=Math.sin,o=s(e/2),a=r(e/2),c=s((t+n)/2),h=r((t+n)/2),f=s((t-n)/2),d=r((t-n)/2),u=s((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":l.set(o*h,a*f,a*d,o*c);break;case"YZY":l.set(a*d,o*h,a*f,o*c);break;case"ZXZ":l.set(a*f,a*d,o*h,o*c);break;case"XZX":l.set(o*h,a*m,a*u,o*c);break;case"YXY":l.set(a*u,o*h,a*m,o*c);break;case"ZYZ":l.set(a*m,a*u,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xh(l){switch(l.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(l,t){if(t.constructor===Float32Array)return l;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(l/e,-1)}function bd(l,t){if(t.constructor===Float32Array)return l;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(l*e)}var vh={DEG2RAD:yd,RAD2DEG:gh,generateUUID:$s,clamp:_t,euclideanModulo:_h,mapLinear:Km,inverseLerp:$m,lerp:zr,damp:Qm,pingpong:jm,smoothstep:tg,smootherstep:eg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:Sd,setQuaternionFromProperEuler:hg,normalize:bd,denormalize:Md},bh=class bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_t(this.x,t.x,e.x),this.y=_t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_t(this.x,t,e),this.y=_t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bh.prototype.isVector2=!0;var ut=bh,kn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],p=s[r+3];if(f!==p||a!==d||c!==u||h!==m){let g=a*d+c*u+h*m+f*p;g<0&&(d=-d,u=-u,m=-m,p=-p,g=-g);let _=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);_=Math.sin(_*x)/S,o=Math.sin(o*x)/S,a=a*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+p*o}else{a=a*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+p*o;let x=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=x,c*=x,h*=x,f*=x}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],c=n[i+2],h=n[i+3],f=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+h*f+a*u-c*d,t[e+1]=a*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-a*f,t[e+3]=h*m-o*f-a*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,a=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-a)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*a,this._y=i*h+r*a+s*o-n*c,this._z=s*h+r*c+n*a-i*o,this._w=r*h-n*o-i*a-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let a=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,a=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),f=2*(s*n-r*e);return this.x=e+a*c+r*f-o*h,this.y=n+a*h+o*c-s*f,this.z=i+a*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_t(this.x,t.x,e.x),this.y=_t(this.y,t.y,e.y),this.z=_t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_t(this.x,t,e),this.y=_t(this.y,t,e),this.z=_t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,a=e.z;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var R=Th,gc=new R,Nf=new kn,wh=class wh{constructor(t,e,n,i,s,r,o,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,a,c)}set(t,e,n,i,s,r,o,a,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=a,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],p=i[0],g=i[3],_=i[6],x=i[1],S=i[4],v=i[7],M=i[2],w=i[5],b=i[8];return s[0]=r*p+o*x+a*M,s[3]=r*g+o*S+a*w,s[6]=r*_+o*v+a*b,s[1]=c*p+h*x+f*M,s[4]=c*g+h*S+f*w,s[7]=c*_+h*v+f*b,s[2]=d*p+u*x+m*M,s[5]=d*g+u*S+m*w,s[8]=d*_+u*v+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*a+i*s*c-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*a-h*s,u=c*s-r*a,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return t[0]=f*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*r)*p,t[3]=d*p,t[4]=(h*e-i*a)*p,t[5]=(i*s-o*e)*p,t[6]=u*p,t[7]=(n*a-c*e)*p,t[8]=(r*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*r+c*o)+r+t,-i*c,i*a,-i*(-c*r+a*o)+o+e,0,0,1),this}scale(t,e){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(t,e)),this}rotate(t){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var at=wh,_c=new at,Of=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let l={enabled:!0,workingColorSpace:Qc,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Sa&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Sa&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mh?jc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return l.define({[Qc]:{primaries:t,whitePoint:n,transfer:jc,toXYZ:Of,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:Of,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),l}var fn=ug();function oi(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Xs(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var Ns,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=th("canvas")),Ns.width=t.width,Ns.height=t.height;let i=Ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=th("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=oi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fg=0,Ca=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(xc(i[r].image)):s.push(xc(i[r]))}else s=xc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function xc(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Aa.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var dg=0,vc=new R,qs=class l extends Ii{constructor(t=l.DEFAULT_IMAGE,e=l.DEFAULT_MAPPING,n=Br,i=Br,s=fd,r=dd,o=md,a=ph,c=l.DEFAULT_ANISOTROPY,h=mh){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=$s(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qc:t.x=t.x-Math.floor(t.x);break;case Br:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qc:t.y=t.y-Math.floor(t.y);break;case Br:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qs.DEFAULT_IMAGE=null;qs.DEFAULT_MAPPING=dh;qs.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=t.elements,c=a[0],h=a[4],f=a[8],d=a[1],u=a[5],m=a[9],p=a[2],g=a[6],_=a[10];if(Math.abs(h-d)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,M=(_+1)/2,w=(h+d)/4,b=(f+p)/4,A=(m+g)/4;return S>v&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=w/n,s=b/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=w/i,s=A/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=b/s,i=A/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-p)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_t(this.x,t.x,e.x),this.y=_t(this.y,t.y,e.y),this.z=_t(this.z,t.z,e.z),this.w=_t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_t(this.x,t,e),this.y=_t(this.y,t,e),this.z=_t(this.z,t,e),this.w=_t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var cs=Eh;var ja=class ja{constructor(t,e,n,i,s,r,o,a,c,h,f,d,u,m,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,a,c,h,f,d,u,m,p,g)}set(t,e,n,i,s,r,o,a,c,h,f,d,u,m,p,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=o,_[13]=a,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=m,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),s=1/Os.setFromMatrixColumn(t,1).length(),r=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*h,u=r*f,m=o*h,p=o*f;e[0]=a*h,e[4]=-a*f,e[8]=c,e[1]=u+m*c,e[5]=d-p*c,e[9]=-o*a,e[2]=p-d*c,e[6]=m+u*c,e[10]=r*a}else if(t.order==="YXZ"){let d=a*h,u=a*f,m=c*h,p=c*f;e[0]=d+p*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=u*o-m,e[6]=p+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*h,u=a*f,m=c*h,p=c*f;e[0]=d-p*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*h,e[9]=p-d*o,e[2]=-r*c,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*h,u=r*f,m=o*h,p=o*f;e[0]=a*h,e[4]=m*c-u,e[8]=d*c+p,e[1]=a*f,e[5]=p*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*c,m=o*a,p=o*c;e[0]=a*h,e[4]=p-d*f,e[8]=m*f+u,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-p*f}else if(t.order==="XZY"){let d=r*a,u=r*c,m=o*a,p=o*c;e[0]=a*h,e[4]=-f,e[8]=c*h,e[1]=d*f+p,e[5]=r*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=p*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),wi.crossVectors(n,en),wi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),wi.crossVectors(n,en)),wi.normalize(),ta.crossVectors(en,wi),i[0]=wi.x,i[4]=ta.x,i[8]=en.x,i[1]=wi.y,i[5]=ta.y,i[9]=en.y,i[2]=wi.z,i[6]=ta.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],p=n[6],g=n[10],_=n[14],x=n[3],S=n[7],v=n[11],M=n[15],w=i[0],b=i[4],A=i[8],E=i[12],T=i[1],N=i[5],C=i[9],k=i[13],F=i[2],B=i[6],H=i[10],V=i[14],L=i[3],O=i[7],y=i[11],D=i[15];return s[0]=r*w+o*T+a*F+c*L,s[4]=r*b+o*N+a*B+c*O,s[8]=r*A+o*C+a*H+c*y,s[12]=r*E+o*k+a*V+c*D,s[1]=h*w+f*T+d*F+u*L,s[5]=h*b+f*N+d*B+u*O,s[9]=h*A+f*C+d*H+u*y,s[13]=h*E+f*k+d*V+u*D,s[2]=m*w+p*T+g*F+_*L,s[6]=m*b+p*N+g*B+_*O,s[10]=m*A+p*C+g*H+_*y,s[14]=m*E+p*k+g*V+_*D,s[3]=x*w+S*T+v*F+M*L,s[7]=x*b+S*N+v*B+M*O,s[11]=x*A+S*C+v*H+M*y,s[15]=x*E+S*k+v*V+M*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],p=t[7],g=t[11],_=t[15],x=a*u-c*d,S=o*u-c*f,v=o*d-a*f,M=r*u-c*h,w=r*d-a*h,b=r*f-o*h;return e*(p*x-g*S+_*v)-n*(m*x-g*M+_*w)+i*(m*S-p*M+_*b)-s*(m*v-p*w+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(s*h-o*a)+i*(s*c-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],p=t[13],g=t[14],_=t[15],x=e*o-n*r,S=e*a-i*r,v=e*c-s*r,M=n*a-i*o,w=n*c-s*o,b=i*c-s*a,A=h*p-f*m,E=h*g-d*m,T=h*_-u*m,N=f*g-d*p,C=f*_-u*p,k=d*_-u*g,F=x*k-S*C+v*N+M*T-w*E+b*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*k-a*C+c*N)*B,t[1]=(i*C-n*k-s*N)*B,t[2]=(p*b-g*w+_*M)*B,t[3]=(d*w-f*b-u*M)*B,t[4]=(a*T-r*k-c*E)*B,t[5]=(e*k-i*T+s*E)*B,t[6]=(g*v-m*b-_*S)*B,t[7]=(h*b-d*v+u*S)*B,t[8]=(r*C-o*T+c*A)*B,t[9]=(n*T-e*C-s*A)*B,t[10]=(m*w-p*v+_*x)*B,t[11]=(f*v-h*w-u*x)*B,t[12]=(o*E-r*N-a*A)*B,t[13]=(e*N-n*E+i*A)*B,t[14]=(p*S-m*M-g*x)*B,t[15]=(h*M-f*S+d*x)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,a=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*a,c*a+i*o,0,c*o+i*a,h*o+n,h*a-i*r,0,c*a-i*o,h*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,a=e._w,c=s+s,h=r+r,f=o+o,d=s*c,u=s*h,m=s*f,p=r*h,g=r*f,_=o*f,x=a*c,S=a*h,v=a*f,M=n.x,w=n.y,b=n.z;return i[0]=(1-(p+_))*M,i[1]=(u+v)*M,i[2]=(m-S)*M,i[3]=0,i[4]=(u-v)*w,i[5]=(1-(d+_))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+S)*b,i[9]=(g-x)*b,i[10]=(1-(d+p))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Tn.copy(this);let c=1/r,h=1/o,f=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=Pi,a=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,p;if(a)m=s/(r-s),p=r*s/(r-s);else if(o===Pi)m=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===Hr)m=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Pi,a=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,p;if(a)m=1/(r-s),p=r/(r-s);else if(o===Pi)m=-2/(r-s),p=-(r+s)/(r-s);else if(o===Hr)m=-1/(r-s),p=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ja.prototype.isMatrix4=!0;var pe=ja,Os=new R,Tn=new pe,pg=new R(0,0,0),mg=new R(1,1,1),wi=new R,ta=new R,en=new R,Ff=new pe,Bf=new kn,li=class l{constructor(t=0,e=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-_t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,zf=new R,Us=new kn,ei=new pe,ea=new R,Nr=new R,_g=new R,xg=new kn,kf=new R(1,0,0),Vf=new R(0,1,0),Gf=new R(0,0,1),Hf={type:"added"},vg={type:"removed"},Fs={type:"childadded",child:null},yc={type:"childremoved",child:null},Be=class l extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let t=new R,e=new li,n=new kn,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new at}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Nr,ea,this.up):ei.lookAt(ea,Nr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(ei),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];s(t.shapes,f)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new R(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wr=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},na={h:0,s:0,l:0};function Sc(l,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?l+(t-l)*6*e:e<1/2?t:e<2/3?l+(t-l)*6*(2/3-e):l}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fn.workingColorSpace){return this.r=t,this.g=e,this.b=n,fn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fn.workingColorSpace){if(t=_h(t,1),e=_t(e,0,1),n=_t(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Sc(r,s,t+1/3),this.g=Sc(r,s,t),this.b=Sc(r,s,t-1/3)}return fn.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return fn.workingToColorSpace(Ce.copy(this),t),Math.round(_t(Ce.r*255,0,255))*65536+Math.round(_t(Ce.g*255,0,255))*256+Math.round(_t(Ce.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fn.workingColorSpace){fn.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,i=Ce.g,s=Ce.b,r=Math.max(n,i,s),o=Math.min(n,i,s),a,c,h=(o+r)/2;if(o===r)a=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-n)/f+2;break;case s:a=(n-i)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=fn.workingColorSpace){return fn.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=dn){fn.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,i=Ce.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(na);let n=zr(Ei.h,na.h,e),i=zr(Ei.s,na.s,e),s=zr(Ei.l,na.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Ot;Ot.NAMES=Td;var Xr=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wn=new R,ni=new R,Mc=new R,ii=new R,Bs=new R,zs=new R,Wf=new R,bc=new R,Tc=new R,wc=new R,Ec=new cs,Ac=new cs,Cc=new cs,Ri=class l{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wn.subVectors(i,e),ni.subVectors(n,e),Mc.subVectors(t,e);let r=wn.dot(wn),o=wn.dot(ni),a=wn.dot(Mc),c=ni.dot(ni),h=ni.dot(Mc),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*a-o*h)*d,m=(r*h-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){return this.getBarycoord(t,e,n,i,ii)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ii.x),a.addScaledVector(r,ii.y),a.addScaledVector(o,ii.z),a)}static getInterpolatedAttribute(t,e,n,i,s,r){return Ec.setScalar(0),Ac.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ec,s.x),r.addScaledVector(Ac,s.y),r.addScaledVector(Cc,s.z),r}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),ni.subVectors(t,e),wn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),wn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return l.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return l.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return l.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return l.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return l.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Bs.subVectors(i,n),zs.subVectors(s,n),bc.subVectors(t,n);let a=Bs.dot(bc),c=zs.dot(bc);if(a<=0&&c<=0)return e.copy(n);Tc.subVectors(t,i);let h=Bs.dot(Tc),f=zs.dot(Tc);if(h>=0&&f<=h)return e.copy(i);let d=a*f-h*c;if(d<=0&&a>=0&&h<=0&&a-h>0)return r=a/(a-h),e.copy(n).addScaledVector(Bs,r);wc.subVectors(t,s);let u=Bs.dot(wc),m=zs.dot(wc);if(m>=0&&u<=m)return e.copy(s);let p=u*c-a*m;if(p<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(zs,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Wf.subVectors(s,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Wf,o);let _=1/(g+p+d);return r=p*_,o=d*_,e.copy(n).addScaledVector(Bs,r).addScaledVector(zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,En):En.fromBufferAttribute(s,r),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),sa.subVectors(this.max,Or),ks.subVectors(t.a,Or),Vs.subVectors(t.b,Or),Gs.subVectors(t.c,Or),Ai.subVectors(Vs,ks),Ci.subVectors(Gs,Vs),rs.subVectors(ks,Gs);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-rs.z,rs.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,rs.z,0,-rs.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-rs.y,rs.x,0];return!Rc(e,ks,Vs,Gs,sa)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,ks,Vs,Gs,sa))?!1:(ra.crossVectors(Ai,Ci),e=[ra.x,ra.y,ra.z],Rc(e,ks,Vs,Gs,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new R,new R,new R,new R,new R,new R,new R,new R],En=new R,ia=new Li,ks=new R,Vs=new R,Gs=new R,Ai=new R,Ci=new R,rs=new R,Or=new R,sa=new R,ra=new R,os=new R;function Rc(l,t,e,n,i){for(let s=0,r=l.length-3;s<=r;s+=3){os.fromArray(l,s);let o=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),a=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>o)return!1}return!0}var jt=new R,oa=new ut,yg=0,ai=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=pd,this.version=0,this._normalizationScale=t!==void 0?xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)jt.fromBufferAttribute(this,e),jt.applyMatrix3(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)jt.fromBufferAttribute(this,e),jt.applyMatrix4(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jt.fromBufferAttribute(this,e),jt.applyNormalMatrix(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jt.fromBufferAttribute(this,e),jt.transformDirection(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bd(t,this.array)}};var Pa=class extends ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ia=class extends ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ai{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sg=new Li,Ur=new R,Pc=new R,Ys=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Pc)),this.expandByPoint(Ur.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mg=0,un=new pe,Ic=new Be,Hs=new R,nn=new Li,Fr=new Li,ae=new R,Vn=class l extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ym(t)?Ia:Pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(ae.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(ae),ae.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(ae)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ae.addVectors(nn.min,Fr.min),nn.expandByPoint(ae),ae.addVectors(nn.max,Fr.max),nn.expandByPoint(ae)):(nn.expandByPoint(Fr.min),nn.expandByPoint(Fr.max))}nn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ae));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ae.fromBufferAttribute(o,c),a&&(Hs.fromBufferAttribute(t,c),ae.add(Hs)),i=Math.max(i,n.distanceToSquared(ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],a=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new R,a[E]=new R;let h=new R,f=new R,d=new R,u=new ut,m=new ut,p=new ut,g=new R,_=new R;function x(E,T,N){c[E]=c[T]=c[N]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,E),m.fromBufferAttribute(s,T),p.fromBufferAttribute(s,N),f.sub(h),d.sub(h),m.sub(u),p.sub(u);let C=1/(m.x*p.y-p.x*m.y);isFinite(C)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(C),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(C),o[E].add(g),o[T].add(g),o[N].add(g),a[E].add(_),a[T].add(_),a[N].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,T=S.length;E<T;++E){let N=S[E],C=N.start,k=N.count;for(let F=C,B=C+k;F<B;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new R,M=new R,w=new R,b=new R;function A(E){w.fromBufferAttribute(i,E),b.copy(w);let T=o[E];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),M.crossVectors(b,T);let C=M.dot(a[E])<0?-1:1;r.setXYZW(E,v.x,v.y,v.z,C)}for(let E=0,T=n.count;E<T;++E)c[E]&&A(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,r=new R,o=new R,a=new R,c=new R,h=new R,f=new R;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),o.add(h),a.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ae.fromBufferAttribute(t,e),ae.normalize(),t.setXYZ(e,ae.x,ae.y,ae.z)}toNonIndexed(){function t(o,a){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(a.length*h),u=0,m=0;for(let p=0,g=a.length;p<g;p++){o.isInterleavedBufferAttribute?u=a[p]*o.data.stride+o.offset:u=a[p]*h;for(let _=0;_<h;_++)d[m++]=c[u++]}return new ai(d,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new l,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=t(a,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[a]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new R,bg=new R,Tg=new at,zn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Lc.subVectors(n,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Lc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tg.getNormalMatrix(t),i=this.coplanarPoint(Lc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,qr=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=rd,this.side=sh,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=ld,this.blendEquation=od,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new R,Dc=new R,aa=new R,la=new R,La=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dc.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(Dc);let s=t.distanceTo(e)*.5,r=-this.direction.dot(aa),o=la.dot(this.direction),a=-la.dot(aa),c=la.lengthSq(),h=Math.abs(1-r*r),f,d,u,m;if(h>0)if(f=r*a-o,d=r*o-a,m=s*h,f>=0)if(d>=-m)if(d<=m){let p=1/h;f*=p,d*=p,u=f*(f+r*d+2*o)+d*(r*f+d+2*a)+c}else d=s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*a)+c;else d=-s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*a)+c;else d<=-m?(f=Math.max(0,-(-r*s+o)),d=f>0?-s:Math.min(Math.max(-s,-a),s),u=-f*f+d*(d+2*a)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+c):(f=Math.max(0,-(r*s+o)),d=f>0?s:Math.min(Math.max(-s,-a),s),u=-f*f+d*(d+2*a)+c);else d=r>0?-s:s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Dc).addScaledVector(aa,d),u}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;return a<0?null:o<0?this.at(a,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-d.z)*f,a=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,a=(t.min.z-d.z)*f),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,a=o.x,c=o.y,h=o.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,p=e.y-r.y,g=e.z-r.z,_=n.x-r.x,x=n.y-r.y,S=n.z-r.z,v=Math.abs(a),M=Math.abs(c),w=Math.abs(h),b,A,E,T,N,C,k,F,B,H,V,L;if(v>=M&&v>=w?(E=a,C=f,B=m,L=_,a>=0?(b=c,A=h,T=d,N=u,k=p,F=g,H=x,V=S):(b=h,A=c,T=u,N=d,k=g,F=p,H=S,V=x)):M>=w?(E=c,C=d,B=p,L=x,c>=0?(b=h,A=a,T=u,N=f,k=g,F=m,H=S,V=_):(b=a,A=h,T=f,N=u,k=m,F=g,H=_,V=S)):(E=h,C=u,B=g,L=S,h>=0?(b=a,A=c,T=f,N=d,k=m,F=p,H=_,V=x):(b=c,A=a,T=d,N=f,k=p,F=m,H=x,V=_)),E===0)return null;let O=b/E,y=A/E,D=1/E,z=T-O*C,P=N-y*C,U=k-O*B,W=F-y*B,$=H-O*L,tt=V-y*L,Q=$*W-tt*U,j=z*tt-P*$,G=U*P-W*z;if(i){if(Q<0||j<0||G<0)return null}else if((Q<0||j<0||G<0)&&(Q>0||j>0||G>0))return null;let nt=Q+j+G;if(nt===0)return null;let it=D*(Q*C+j*B+G*L);return(nt>0?it<0:it>0)?null:this.at(it/nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zs=class extends qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xf=new pe,as=new La,ca=new Ys,qf=new R,ha=new R,ua=new R,fa=new R,Nc=new R,da=new R,Yf=new R,pa=new R,Yr=class extends Be{constructor(t=new Vn,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){da.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=o[a],f=s[a];h!==0&&(Nc.fromBufferAttribute(f,t),r?da.addScaledVector(Nc,h):da.addScaledVector(Nc.sub(e),h))}e.add(da)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),as.copy(t.ray).recast(t.near),!(ca.containsPoint(as.origin)===!1&&(as.intersectSphere(ca,qf)===null||as.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Xf.copy(s).invert(),as.copy(t.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){let g=d[m],_=r[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,M=S;v<M;v+=3){let w=o.getX(v),b=o.getX(v+1),A=o.getX(v+2);i=ma(this,_,t,n,c,h,f,w,b,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let g=m,_=p;g<_;g+=3){let x=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);i=ma(this,r,t,n,c,h,f,x,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){let g=d[m],_=r[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,M=S;v<M;v+=3){let w=v,b=v+1,A=v+2;i=ma(this,_,t,n,c,h,f,w,b,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let g=m,_=p;g<_;g+=3){let x=g,S=g+1,v=g+2;i=ma(this,r,t,n,c,h,f,x,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Eg(l,t,e,n,i,s,r,o){let a;if(t.side===sd?a=n.intersectTriangle(r,s,i,!0,o):a=n.intersectTriangle(i,s,r,t.side===sh,o),a===null)return null;pa.copy(o),pa.applyMatrix4(l.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:l}}function ma(l,t,e,n,i,s,r,o,a,c){l.getVertexPosition(o,ha),l.getVertexPosition(a,ua),l.getVertexPosition(c,fa);let h=Eg(l,t,e,n,ha,ua,fa,Yf);if(h){let f=new R;Ri.getBarycoord(Yf,ha,ua,fa,f),i&&(h.uv=Ri.getInterpolatedAttribute(i,o,a,c,f,new ut)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,o,a,c,f,new ut)),r&&(h.normal=Ri.getInterpolatedAttribute(r,o,a,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:a,c,normal:new R,materialIndex:0};Ri.getNormal(ha,ua,fa,d.normal),h.face=d,h.barycoord=f}return h}var ls=new Ys,Ag=new ut(.5,.5),ga=new R,Da=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,s=new zn,r=new zn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],m=s[8],p=s[9],g=s[10],_=s[11],x=s[12],S=s[13],v=s[14],M=s[15];if(i[0].setComponents(c-r,u-h,_-m,M-x).normalize(),i[1].setComponents(c+r,u+h,_+m,M+x).normalize(),i[2].setComponents(c+o,u+f,_+p,M+S).normalize(),i[3].setComponents(c-o,u-f,_-p,M-S).normalize(),n)i[4].setComponents(a,d,g,v).normalize(),i[5].setComponents(c-a,u-d,_-g,M-v).normalize();else if(i[4].setComponents(c-a,u-d,_-g,M-v).normalize(),e===Pi)i[5].setComponents(c+a,u+d,_+g,M+v).normalize();else if(e===Hr)i[5].setComponents(a,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Ag.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ga.x=i.normal.x>0?t.max.x:t.min.x,ga.y=i.normal.y>0?t.max.y:t.min.y,ga.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zr=class l extends Vn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function m(p,g,_,x,S,v,M,w,b,A,E){let T=v/b,N=M/A,C=v/2,k=M/2,F=w/2,B=b+1,H=A+1,V=0,L=0,O=new R;for(let y=0;y<H;y++){let D=y*N-k;for(let z=0;z<B;z++){let P=z*T-C;O[p]=P*x,O[g]=D*S,O[_]=F,c.push(O.x,O.y,O.z),O[p]=0,O[g]=0,O[_]=w>0?1:-1,h.push(O.x,O.y,O.z),f.push(z/b),f.push(1-y/A),V+=1}}for(let y=0;y<A;y++)for(let D=0;D<b;D++){let z=d+D+B*y,P=d+D+B*(y+1),U=d+(D+1)+B*(y+1),W=d+(D+1)+B*y;a.push(z,P,W),a.push(P,U,W),L+=6}o.addGroup(u,L,E),u+=L,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Jr=class l extends Vn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],m=0,p=[],g=n/2,_=0;x(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2));function x(){let v=new R,M=new R,w=0,b=(e-t)/n;for(let A=0;A<=s;A++){let E=[],T=A/s,N=T*(e-t)+t;for(let C=0;C<=i;C++){let k=C/i,F=k*a+o,B=Math.sin(F),H=Math.cos(F);M.x=N*B,M.y=-T*n+g,M.z=N*H,f.push(M.x,M.y,M.z),v.set(B,b,H).normalize(),d.push(v.x,v.y,v.z),u.push(k,1-T),E.push(m++)}p.push(E)}for(let A=0;A<i;A++)for(let E=0;E<s;E++){let T=p[E][A],N=p[E+1][A],C=p[E+1][A+1],k=p[E][A+1];(t>0||E!==0)&&(h.push(T,N,k),w+=3),(e>0||E!==s-1)&&(h.push(N,C,k),w+=3)}c.addGroup(_,w,0),_+=w}function S(v){let M=m,w=new ut,b=new R,A=0,E=v===!0?t:e,T=v===!0?1:-1;for(let C=1;C<=i;C++)f.push(0,g*T,0),d.push(0,T,0),u.push(.5,.5),m++;let N=m;for(let C=0;C<=i;C++){let F=C/i*a+o,B=Math.cos(F),H=Math.sin(F);b.x=E*H,b.y=g*T,b.z=E*B,f.push(b.x,b.y,b.z),d.push(0,T,0),w.x=B*.5+.5,w.y=H*.5*T+.5,u.push(w.x,w.y),m++}for(let C=0;C<i;C++){let k=M+C,F=N+C;v===!0?h.push(F,F+1,k):h.push(F+1,F,k),A+=3}c.addGroup(_,A,v===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let o=0,a=s-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(r-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ut:new R);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,i=[],s=[],r=[],o=new R,a=new pe;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_t(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(_t(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends pn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ut){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=a-this.aX,u=c-this.aY;a=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Na=class extends Kr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let l=0,t=0,e=0,n=0;function i(s,r,o,a){l=s,t=o,e=-3*s+3*r-2*o-a,n=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){i(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,h,f){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(a-r)/(h+f)+(a-o)/f;d*=h,u*=h,i(r,o,d,u)},calc:function(s){let r=s*s,o=r*s;return l+t*s+e*r+n*o}}}var Zf=new R,Jf=new R,Oc=new yh,Uc=new yh,Fc=new yh,Js=class extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Jf.subVectors(i[0],i[1]).add(i[0]),c=Jf);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Zf.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Oc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,p,g),Uc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,p,g),Fc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,p,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Uc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Fc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Oc.calc(a),Uc.calc(a),Fc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(l,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,o=l*l,a=l*o;return(2*e-2*n+s+r)*a+(-3*e+3*n-2*s-r)*o+s*l+e}function Cg(l,t){let e=1-l;return e*e*t}function Rg(l,t){return 2*(1-l)*l*t}function Pg(l,t){return l*l*t}function kr(l,t,e,n){return Cg(l,t)+Rg(l,e)+Pg(l,n)}function Ig(l,t){let e=1-l;return e*e*e*t}function Lg(l,t){let e=1-l;return 3*e*e*l*t}function Dg(l,t){return 3*(1-l)*l*l*t}function Ng(l,t){return l*l*l*t}function Vr(l,t,e,n,i){return Ig(l,t)+Lg(l,e)+Dg(l,n)+Ng(l,i)}var Oa=class extends pn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Vr(t,i.x,s.x,r.x,o.x),Vr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends pn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Vr(t,i.x,s.x,r.x,o.x),Vr(t,i.y,s.y,r.y,o.y),Vr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends pn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends pn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends pn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(kr(t,i.x,s.x,r.x),kr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends pn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(kr(t,i.x,s.x,r.x),kr(t,i.y,s.y,r.y),kr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(Kf(o,a.x,c.x,h.x,f.x),Kf(o,a.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},Og=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Js,CubicBezierCurve:Oa,CubicBezierCurve3:Ua,EllipseCurve:Kr,LineCurve:Fa,LineCurve3:Ba,QuadraticBezierCurve:za,QuadraticBezierCurve3:$r,SplineCurve:ka});var Qr=class l extends Vn{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],a=[],c=[],h=[],f=t,d=(e-t)/i,u=new R,m=new ut;for(let p=0;p<=i;p++){for(let g=0;g<=n;g++){let _=s+g/n*r;u.x=f*Math.cos(_),u.y=f*Math.sin(_),a.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let p=0;p<i;p++){let g=p*(n+1);for(let _=0;_<n;_++){let x=_+g,S=x,v=x+n+1,M=x+n+2,w=x+1;o.push(S,v,w),o.push(v,M,w)}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jr=class l extends Vn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),c=0,h=[],f=new R,d=new R,u=[],m=[],p=[],g=[];for(let _=0;_<=n;_++){let x=[],S=_/n,v=r+S*o,M=t*Math.cos(v),w=Math.sqrt(t*t-M*M),b=0;_===0&&r===0?b=.5/e:_===n&&a===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let E=A/e,T=i+E*s;f.x=-w*Math.cos(T),f.y=M,f.z=w*Math.sin(T),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),g.push(E+b,1-S),x.push(c++)}h.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){let S=h[_][x+1],v=h[_][x],M=h[_+1][x],w=h[_+1][x+1];(_!==0||r>0)&&u.push(S,v,w),(_!==n-1||a<Math.PI)&&u.push(v,M,w)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class l extends Vn{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],h=[],f=[],d=new R,u=new R,m=new R;for(let p=0;p<=n;p++){let g=r+p/n*o;for(let _=0;_<=i;_++){let x=_/i*s;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(_/i),f.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,x=(i+1)*(p-1)+g-1,S=(i+1)*(p-1)+g,v=(i+1)*p+g;a.push(_,x,v),a.push(x,S,v)}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var eo=class l extends Vn{constructor(t=new $r(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new R,a=new R,c=new ut,h=new R,f=[],d=[],u=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2));function p(){for(let S=0;S<e;S++)g(S);g(s===!1?e:0),x(),_()}function g(S){h=t.getPointAt(S/e,h);let v=r.normals[S],M=r.binormals[S];for(let w=0;w<=i;w++){let b=w/i*Math.PI*2,A=Math.sin(b),E=-Math.cos(b);a.x=E*v.x+A*M.x,a.y=E*v.y+A*M.y,a.z=E*v.z+A*M.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=h.x+n*a.x,o.y=h.y+n*a.y,o.z=h.z+n*a.z,f.push(o.x,o.y,o.z)}}function _(){for(let S=1;S<=e;S++)for(let v=1;v<=i;v++){let M=(i+1)*(S-1)+(v-1),w=(i+1)*S+(v-1),b=(i+1)*S+v,A=(i+1)*(S-1)+v;m.push(M,w,A),m.push(w,b,A)}}function x(){for(let S=0;S<=e;S++)for(let v=0;v<=i;v++)c.x=S/e,c.y=v/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new l(new Og[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wd(l){let t={};for(let e in l){t[e]={};for(let n in l[e]){let i=l[e][n];if($f(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($f(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ze(l){let t={};for(let e=0;e<l.length;e++){let n=wd(l[e]);for(let i in n)t[i]=n[i]}return t}function $f(l){return l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)}var no=class extends qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ws(l,t){return!l||l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function _a(l){return l!==void 0&&l.inTangents!==void 0&&l.outTangents!==void 0}var Di=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends Di{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:s=t,o=2*e-n;break;case $c:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Kc:r=t,a=2*n-e;break;case $c:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(a-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),p=m*m,g=p*m,_=-d*g+2*d*p-d*m,x=(1+d)*g+(-1.5-2*d)*p+(-.5+d)*m+1,S=(-1-u)*g+(1.5+u)*p+.5*m,v=u*g-u*p;for(let M=0;M!==o;++M)s[M]=_*r[h+M]+x*r[c+M]+S*r[a+M]+v*r[f+M];return s}},Ga=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*f+r[a+d]*h;return s}},Ha=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Di{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),p=1-m;for(let g=0;g!==o;++g)s[g]=r[c+g]*p+r[a+g]*m;return s}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let p=r[c+m],g=r[a+m],_=u*d+m*2,x=f[_],S=f[_+1],v=t*d+m*2,M=h[v],w=h[v+1],b=Fg(n,e,x,M,i);s[m]=Ed(b,p,S,w,g)}return s}};function Ed(l,t,e,n,i){let s=1-l;return s*s*s*t+3*s*s*l*e+3*s*l*l*n+l*l*l*i}function Ug(l,t,e,n,i){let s=1-l;return 3*s*s*(e-t)+6*s*l*(n-e)+3*l*l*(i-n)}function Fg(l,t,e,n,i){let s=(l-t)/(i-t);for(let r=0;r<8;r++){let o=Ed(s,t,e,n,i)-l;if(Math.abs(o)<1e-10)break;let a=Ug(s,t,e,n,i);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-o/a))}return s}var sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),_a(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;_a(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;_a(this.settings)&&(jf(this.settings.inTangents,t),jf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a=="number"&&isNaN(a)){Gt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Gt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0&&Zm(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)a=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let p=e[f+m];if(p!==e[d+m]||p!==e[u+m]){a=!0;break}}}if(a){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,c=0;c!==n;++c)e[a+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,_a(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qf(l,t){for(let e=0,n=l.length;e!==n;e+=2)l[e]+=t}function jf(l,t){for(let e=0,n=l.length;e!==n;e+=2)l[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=wa;var Ni=class extends sn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Xa.prototype.ValueTypeName="color";var qa=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="number";var Ya=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(s,0,r,c-o,r,c,a);return s}},io=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends sn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Gr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ro=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bc=new pe,td=new R,ed=new R,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ph,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new cs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new R,va=new kn,Bn=new R,Qa=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,va,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xa,va,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var Ks=class extends Qa{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eh=class extends $a{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sh="\\[\\]\\.:\\/",Bg=new RegExp("["+Sh+"]","g"),Mh="[^"+Sh+"]",zg="[^"+Sh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Vg=/(WCOD+)?/.source.replace("WCOD",zg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Wg=new RegExp("^"+kg+Vg+Gg+Hg+"$"),Xg=["material","materials","bones","map"],nh=class{constructor(t,e,n){let i=n||Nt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Nt=class l{constructor(t,e,n){this.path=e,this.parsedPath=n||l.parseTrackName(e),this.node=l.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new l.Composite(t,e,n):new l(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=l.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=nh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var Ah=class Ah{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Ah.prototype.isMatrix2=!0;var ih=Ah;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,o0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,g0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:$g,aomap_fragment:Qg,aomap_pars_fragment:jg,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:S0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:T0,envmap_pars_fragment:w0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:C0,fog_pars_vertex:R0,fog_fragment:P0,fog_pars_fragment:I0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:O0,lights_pars_begin:U0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:$0,map_fragment:Q0,map_pars_fragment:j0,map_particle_fragment:t_,map_particle_pars_fragment:e_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:o_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:h_,normal_pars_fragment:u_,normal_pars_vertex:f_,normal_vertex:d_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:__,iridescence_pars_fragment:x_,opaque_fragment:v_,packing:y_,premultiplied_alpha_fragment:S_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:T_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:C_,shadowmap_vertex:R_,shadowmask_pars_fragment:P_,skinbase_vertex:I_,skinning_pars_vertex:L_,skinning_vertex:D_,skinnormal_vertex:N_,specularmap_fragment:O_,specularmap_pars_fragment:U_,tonemapping_fragment:F_,tonemapping_pars_fragment:B_,transmission_fragment:z_,transmission_pars_fragment:k_,uv_pars_fragment:V_,uv_pars_vertex:G_,uv_vertex:H_,worldpos_vertex:W_,background_vert:X_,background_frag:q_,backgroundCube_vert:Y_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:K_,depth_vert:$_,depth_frag:Q_,distance_vert:j_,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:_x,meshtoon_frag:xx,points_vert:vx,points_frag:yx,shadow_vert:Sx,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Tx},Y={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Cd={basic:{uniforms:ze([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ze([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ze([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ze([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ze([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Ot(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ze([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ze([Y.points,Y.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ze([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ze([Y.common,Y.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ze([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ze([Y.sprite,Y.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ze([Y.common,Y.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ze([Y.lights,Y.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Cd.physical={uniforms:ze([Cd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var wx=new at;wx.set(-1,0,0,0,1,0,0,0,1);var O1={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};var U1=new Float32Array(16),F1=new Float32Array(9),B1=new Float32Array(4);var z1={[oh]:"Linear",[ah]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};var k1={[nd]:"SHADOWMAP_TYPE_PCF",[id]:"SHADOWMAP_TYPE_VSM"};var V1={[ud]:"ENVMAP_MODE_REFRACTION"};var G1={[rh]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};var Ex=new at;Ex.set(-1,0,0,0,1,0,0,0,1);var H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Rd(l){let t=l.getContext("2d",{alpha:!0});l.dataset.engine="cpu";let e=1,n,i,s,r,o=new at,a=new WeakMap;function c(h,f){let d=h.geometry,u=d.attributes.position.array,m=d.attributes.normal.array,p=d.index?.array,g=h.matrixWorld.elements,_=o.getNormalMatrix(h.matrixWorld).elements,x=a.get(d);x||(x=new Float32Array(u.length*2),a.set(d,x));let S=h.material,v=S.color,M=!S.isMeshBasicMaterial,w=C=>255*(C<=.00313?C*12.92:1.055*C**(1/2.4)-.055),b=w(v.r),A=w(v.g),E=w(v.b);for(let C=0,k=0;C<u.length;C+=3,k+=6){let F=u[C],B=u[C+1],H=u[C+2];x[k]=s/2+(F*g[0]+B*g[4]+H*g[8]+g[12])*f,x[k+1]=r/2-(F*g[1]+B*g[5]+H*g[9]+g[13])*f,x[k+2]=F*g[2]+B*g[6]+H*g[10]+g[14],F=m[C],B=m[C+1],H=m[C+2];let V=F*_[0]+B*_[3]+H*_[6],L=F*_[1]+B*_[4]+H*_[7],O=F*_[2]+B*_[5]+H*_[8],y=1/Math.sqrt(V*V+L*L+O*O||1);V*=y,L*=y,O*=y;let D=Math.max(0,-V*.54+L*.69+O*.48),z=Math.max(0,V*.86+L*.3-O*.34),P=Math.max(0,-V*.91-L*.18-O*.29),U=Math.max(0,-V*.31+L*.44+O*.842)**32*76,W=M?.52+.15*L+.49*D+.22*z:1;x[k+3]=b*W+(M?U+P*92:0),x[k+4]=A*W+(M?U+z*28+P*36:0),x[k+5]=E*W+(M?U+z*75+16:0)}let T=p?p.length:u.length/3,N=n.data;for(let C=0;C<T;C+=3){let k=6*(p?p[C]:C),F=6*(p?p[C+1]:C+1),B=6*(p?p[C+2]:C+2),H=x[k],V=x[k+1],L=x[F]-H,O=x[F+1]-V,y=x[B]-H,D=x[B+1]-V,z=L*D-O*y;if(z>=-1e-5)continue;let P=Math.max(0,Math.ceil(Math.min(H,x[F],x[B]))),U=Math.min(s-1,Math.floor(Math.max(H,x[F],x[B]))),W=Math.max(0,Math.ceil(Math.min(V,x[F+1],x[B+1]))),$=Math.min(r-1,Math.floor(Math.max(V,x[F+1],x[B+1]))),tt=D/z,Q=-O/z;for(let j=W;j<=$;j++){let G=((P-H)*D-(j-V)*y)/z,nt=((j-V)*L-(P-H)*O)/z,it=j*s+P;for(let et=P;et<=U;et++,G+=tt,nt+=Q,it++){let rt=1-G-nt;if(G<-5e-5||nt<-5e-5||rt<-5e-5)continue;let pt=rt*x[k+2]+G*x[F+2]+nt*x[B+2];if(pt<=i[it])continue;i[it]=pt;let Lt=it*4;N[Lt]=rt*x[k+3]+G*x[F+3]+nt*x[B+3],N[Lt+1]=rt*x[k+4]+G*x[F+4]+nt*x[B+4],N[Lt+2]=rt*x[k+5]+G*x[F+5]+nt*x[B+5],N[Lt+3]=255}}}}return{getPixelRatio:()=>e,setPixelRatio:h=>e=h,setSize(h,f){s=l.width=Math.max(1,Math.floor(h*e)),r=l.height=Math.max(1,Math.floor(f*e)),n=t.createImageData(s,r),i=new Float32Array(s*r)},render(h,f){h.updateMatrixWorld(!0),n.data.fill(0),i.fill(-1/0);let d=r/(f.top-f.bottom);h.traverseVisible(u=>{u.isMesh&&c(u,d)}),t.putImageData(n,0,0)},dispose(){n=i=null}}}var ao=new R;function mn(l,t,e,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let c=.5*r/(r+o),h=1-ao.angleTo(l)/a;return Math.sign(ao[e])===1?h*c:o/(r+o)+c+c*(1-h)}var tl=class l extends Zr{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,h=new R(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,p=new R,g=.5/r;for(let _=0,x=0;_<f.length;_+=3,x+=2)switch(a.fromArray(f,_),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[_+0]=h.x*Math.sign(a.x)+c.x*s,f[_+1]=h.y*Math.sign(a.y)+c.y*s,f[_+2]=h.z*Math.sign(a.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/m)){case 0:p.set(1,0,0),u[x+0]=mn(p,c,"z","y",s,n),u[x+1]=1-mn(p,c,"y","z",s,e);break;case 1:p.set(-1,0,0),u[x+0]=1-mn(p,c,"z","y",s,n),u[x+1]=1-mn(p,c,"y","z",s,e);break;case 2:p.set(0,1,0),u[x+0]=1-mn(p,c,"x","z",s,t),u[x+1]=mn(p,c,"z","x",s,n);break;case 3:p.set(0,-1,0),u[x+0]=1-mn(p,c,"x","z",s,t),u[x+1]=1-mn(p,c,"z","x",s,n);break;case 4:p.set(0,0,1),u[x+0]=1-mn(p,c,"x","y",s,t),u[x+1]=1-mn(p,c,"y","x",s,e);break;case 5:p.set(0,0,-1),u[x+0]=mn(p,c,"x","y",s,t),u[x+1]=1-mn(p,c,"y","x",s,e);break}}static fromJSON(t){return new l(t.width,t.height,t.depth,t.segments,t.radius)}};function Pd(l){let t=Rd(l),e=new Xr,n=new Ks(-3,3,3,-3,.1,100);n.position.set(0,0,15);function i(L,O,y,D,z){let P=new oo(L,O);P.position.set(y,D,z),e.add(P)}e.add(new ro(15726079,7365515,1.45)),i(16775920,2.1,-4,6,4),i(9616127,2.4,4,3,-4),i(16747327,1.8,-4,-1,-3),i(11651327,.48,3,-1,4);let s=(L,O=.08,y=.35)=>new no({color:L,roughness:y,metalness:O}),r=s(15658735),o=s(10989759,.42),a=s(1184539,.35),c=s(198162),h=s(1336681),f=s(15906154,.45),d=s(2114440,.18),u=L=>new Zs({color:L}),m=u(16768932),p=u(14875391),g=new Map,_=(L,O)=>(g.has(L)||g.set(L,O()),g.get(L)),x,S=[],v,M;function w(L,O=0,y=0,D=0,z="assembly"){let P=new Wr;return P.name="GEO-"+z,L.add(P),P.position.set(O,y,D),P}function b(L,O,y,D,z,P){let U=new Yr(O,y);return U.position.set(D,z,P),L.add(U),U}function A(L,O,y,D,z,P,U,W,$=.04){return b(L,_([O,y,D,$].join(),()=>new tl(O,y,D,1,$)),z,P,U,W)}function E(L,O,y,D,z,P,U,W){let $=b(L,_("ball",()=>new jr(1,32,22)),z,P,U,W);return $.scale.set(O,y,D),$}function T(L,O,y,D,z,P,U,W=!1){let $=b(L,_("d"+O+":"+y,()=>new Jr(O,O,y,O>.32?44:16)),D,z,P,U);return W||($.rotation.x=Math.PI/2),$}function N(L,O,y,D,z,P,U){return b(L,_("t"+O+":"+y,()=>new to(O,y,6,O>.25?40:16)),D,z,P,U)}function C(L,O,y,D,z=0){return S.push([L,L.position.clone(),new R(O,y,D),z]),L}function k(L,O,y,D,z,P,U=!0){let W=w(L,O,y,D,"optics");W.scale.setScalar(z);let $=C(w(W,0,0,0,"LED carrier"),0,0,U?1.65:.68,.07),tt=U&&M==="K10Q",Q=b($,_("ringCarrier",()=>new Qr(.43,.99,48)),tt?r:a,0,0,.046),j=C(w(W,0,0,.01,"lens seal"),0,0,U?2.19:.88,.12);if(N(j,.474,.033,o,0,0,.027),N(j,.415,.031,c,0,0,.021),N($,.969,.033,tt?r:a,0,0,0),N($,.961,.024,o,0,0,.056),tt){for(let it of[-1,1])A($,.38,.91,.09,a,.71*it,0,.056,.045);A($,.75,.33,.09,a,0,-.706,.056,.045)}for(let it=0;it<P;it++){let et=(it/P+.5/P)*Math.PI*2,rt=Math.cos(et)*.733,pt=Math.sin(et)*.733;if(U&&M==="K6Q"){let Lt=-Math.PI/2+(it-1.5)*.37;rt=.748*Math.cos(Lt),pt=.748*Math.sin(Lt)}U&&M==="K5"&&(rt=it?.71:-.71,pt=0),U&&M==="A8"&&(rt=it<3?-.68:.68,pt=(it%3-1)*.39),U&&M==="D20"&&(rt=it<3?-.67:.67,pt=(it%3-1)*.39),tt&&([rt,pt]=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]][it]),U&&M==="D31"&&(rt=(it-1.5)*.295,pt=.68),U&&M==="D21"&&(rt=it<2?-.62:.62,pt=it%2?-.25:.25),T($,.15,.065,c,rt,pt,.077),N($,.116,.018,o,rt,pt,.112),T($,.102,.05,it%2?m:r,rt,pt,.119),T($,.043,.01,f,rt,pt,.148)}let G=C(w(W,0,0,.12,"lens barrel"),0,0,U?2.92:1.1,.02);T(G,.483,.18,c,0,0,0),N(G,.432,.025,o,0,0,.093),T(G,.38,.12,a,0,0,.09),N(G,.33,.018,d,0,0,.16);let nt=C(w(W,0,0,.28,"front glass"),0,0,U?3.99:1.4);E(nt,.303,.303,.103,d,0,0,0),E(nt,.237,.237,.09,c,0,0,.038),E(nt,.087,.048,.018,p,-.085,.095,.121),E(nt,.045,.045,.018,m,.091,-.09,.122)}function F(L,O,y,D,z){let P=C(w(x,L*O,y,D,"antenna"),L*.64,.27,-.27,.13);T(P,.069,z,r,0,z/2,0,!0),E(P,.069,.074,.069,r,0,z,0),T(P,.091,.24,o,0,.12,0,!0)}function B(L){x&&e.remove(x),x=w(e),S=[],M=L;let O=L.startsWith("D"),y=L==="K5",D=L==="K6Q",z=L==="A8",P=["A8","K3","D31","D21"].includes(L),U=!P&&!y,W=C(w(x,0,0,0,"housing"),0,.86,-.45,.14);if(v=C(w(x,0,-.79,0,"tilting head"),0,-.24,0),y)T(W,.97,1.15,r,0,.38,0,!0),E(W,.97,.91,.97,r,0,.9,0),T(W,.97,.53,r,0,-.5,0,!0),T(W,.96,.06,a,0,-.218,0,!0),T(W,.165,.045,o,0,-.48,.965),T(W,.135,.05,r,0,-.48,.975),v.position.y=.83,S.find(Q=>Q[0]===v)[1].y=.83,E(v,.714,.735,.249,a,0,0,.81),k(v,0,0,1.052,.58,2);else{let Q=C(w(x,0,.31,-1.32,"wall plate"),0,.37,-1.12,.06);A(Q,1.35,1.29,.18,r,0,0,0,.085),A(Q,.64,.49,.87,r,0,0,.46,.11);for(let G of[-.51,.51])for(let nt of[-.43,.43])T(Q,.055,.056,o,G,nt,.099);if(z)E(W,1,.91,1,r,0,.21,0),T(W,1,.39,r,0,.07,0,!0);else{T(W,.985,1.15,r,0,.42,0,!0);let G=C(w(W,0,1.045,0,"top cap"),0,.43,0,.04);T(G,.83,.14,r,0,0,0,!0),T(G,.76,.04,o,0,-.078,0,!0);for(let nt of[-.51,.51])for(let it of[-.32,.32])T(G,.033,.05,a,nt,.063,it,!0);T(W,.991,.055,o,0,-.15,0,!0)}if(L!=="K6Q")for(let G of[-1,1])F(G,z?.59:1.01,.25,z?-1.22:-.34,O?1.35:1.82);if(U)if(D){T(W,1,.71,a,0,.47,0,!0);for(let G of[-.59,.59])T(W,.18,.08,m,G,.46,.84),A(W,.39,.09,.06,a,G,.46,.89);k(W,0,.47,1,.35,0,!1)}else if(L==="D8Q"){let G=C(w(W,0,1.29,.81,"aux camera pod"),0,.36,.43);T(G,.54,.62,r,0,0,0),N(G,.46,.035,o,0,0,.32),T(G,.139,.05,c,0,.21,.32),k(G,0,-.14,.344,.201,0,!1)}else{let G=C(w(W,0,.48,1.14,"upper window"),0,0,.49,.24),nt=L==="A9Q";G.rotation.x=nt?.16:0,nt&&(G.position.z=1.21,S[S.length-1][1].z=1.21),A(W,1.43,.94,.6,r,0,.48,.815,.135),L==="D20"&&(T(G,.24,.15,a,0,.43,-.03),T(G,.17,.07,c,0,.43,.051));for(let it of[-.585,.585])for(let et of[-.35,.35])T(G,.034,.032,o,it,et,.027);A(G,1.32,.84,.11,a,0,0,-.046,.053);for(let it of[-.455,.455])for(let et of[.31,.65])T(G,.106,.04,o,it,et-.48,.03),T(G,.081,.039,m,it,et-.48,.052),T(G,.038,.012,f,it,et-.48,.079);k(G,0,0,.02,.298,0,!1)}for(let G of[-1,1]){let nt=C(w(W,.846*G,-.49,.015,"side pivot"),.46*G,-.18,0,.08);A(nt,.18,.93,.83,r,0,0,0,.086),T(nt,.41,.18,r,0,-.36,0).rotation.set(0,0,Math.PI/2),T(nt,.137,.195,o,0,-.36,0).rotation.set(0,0,Math.PI/2),T(nt,.094,.2,r,0,-.36,0).rotation.set(0,0,Math.PI/2)}E(v,.848,.86,.862,D||L==="D31"?a:r,0,0,0);for(let G=-2;G<=2;G++)A(v,.041,.132,.046,a,G*.091,-.711,.435,.018);let j=L==="K10Q"?.615:D?.48:.644;if(z){A(Q,.59,.28,1.32,r,0,.45,.65,.13);for(let G of[-.35,.35])A(v,.057,.38,.016,a,G,-.48,.7)}L==="D8Q"&&T(v,.146,.19,c,0,.43,.78),D&&T(v,.55,.49,a,0,0,.618),L==="D31"&&A(v,1.23,1.23,.47,a,0,0,.56,.19),k(v,0,0,D?.873:.832,j,L==="D21"||D||L==="D31"?4:L==="D8Q"?0:z||L==="D20"?6:8)}let $=C(w(v,0,0,y?.48:.3,"sensor board"),0,0,y?1.05:.94,.1);A($,.85,.84,.06,h,0,0,0),A($,.42,.42,.068,c,0,0,.04),A($,.28,.28,.045,d,0,0,.09);for(let Q=0;Q<8;Q++)for(let j of[-1,1])A($,.04,.074,.012,f,(Q-3.5)*.087,j*.338,.035,.003);let tt=C(w(v,0,0,.01,"processor"),0,-.16,-1.97,.11);A(tt,.72,.7,.055,h,0,0,0),A(tt,.42,.42,.08,a,0,0,.06);for(let Q=0;Q<6;Q++)A(tt,.03,.14,.018,f,(Q-2.5)*.09,.245,.05);if(L!=="D20"){let Q=C(w(v,.04,-.4,-.13,"memory slot"),1.12,-.64,.1,.1);A(Q,.46,.09,.4,o,0,0,0),A(Q,.38,.05,.12,c,0,.005,.18);let j=C(w(Q,0,0,0,"microSD"),0,0,.58);A(j,.315,.04,.398,a,0,0,.11);for(let G=0;G<6;G++)A(j,.029,.012,.13,f,(G-2.5)*.044,.024,.085)}if(O){let Q=C(w(W,0,.36,0,"battery module"),.18,0,-1.56,.13);for(let G of[-.21,0,.21])T(Q,.098,.63,h,G,0,0,!0),T(Q,.077,.062,f,G,.314,0,!0);let j=C(w(x,0,2.03,-.16,"solar array"),0,1.16,-.52);j.rotation.x=-.97,A(j,2.54,1.72,.1,r,0,0,0),A(j,2.46,1.64,.04,c,0,0,.052);for(let G=-2;G<=2;G++)for(let nt=-2;nt<=2;nt++)A(j,.458,.298,.014,d,G*.48,nt*.314,.079,.005);L==="D31"?(j.position.x=-1.25,j.position.y=1.49,j.position.z=-.99,j.rotation.x=-.34,j.scale.setScalar(.82),S.find(G=>G[0]===j)[1].copy(j.position)):T(x,.095,.99,o,0,1.46,-.48,!0)}if(!O&&!y){let Q=C(w(x,0,0,-1,"power lead"),-.71,0,-.34),j=new Js([[0,.23,0],[-.51,-.21,-.1],[-.7,-1.28,0],[-.89,-1.62,.1],[-1.1,-1.44,.25]].map(G=>new R(...G)));b(Q,_("cable",()=>new eo(j,32,.022,8,!1)),r,0,0,0),T(Q,.055,.19,r,-1.1,-1.4,.25,!0)}}function H(L){return L.startsWith("D")?.22:0}function V(L,O){O!==M&&B(O);let{turn:y,scale:D,explode:z,tilt:P,lift:U,yaw:W}=L;x.rotation.set(P,y,0),v.rotation.y=W,x.position.y=U-H(O)*z-(O==="K5"?.46:O.startsWith("D")?.51:.22);for(let[G,nt,it,et]of S){let rt=vh.clamp((z-et)/(1-et),0,1);G.position.copy(nt).addScaledVector(it,rt)}let $=l.clientWidth,tt=l.clientHeight;if(!$||!tt)return;let Q=Math.min(devicePixelRatio,1.6,950/Math.max($,tt));(t.getPixelRatio()!==Q||l.width!==Math.floor($*Q)||l.height!==Math.floor(tt*Q))&&(t.setPixelRatio(Q),t.setSize($,tt,!1));let j=(innerWidth>760?1.23:1)*(1+z*(O==="K5"?.43:.12))*(O==="K5"?3.55:O.startsWith("D")?5.35:4.85)/D*Math.max(1,tt/$*.89);n.top=j/2,n.bottom=-j/2,n.right=j*$/tt/2,n.left=-n.right,n.updateProjectionMatrix(),t.render(e,n)}return{draw:V,dispose(){g.forEach(L=>L.dispose()),[r,o,a,c,h,f,d,m,p].forEach(L=>L.dispose()),t.dispose()}}}Ms.registerPlugin(ht);var el=matchMedia("(prefers-reduced-motion: reduce)"),Gn;function Id(){Gn?.destroy(),Gn=null,!el.matches&&!Cx()&&matchMedia("(pointer:fine)").matches&&(Gn=new Pf({lerp:.135,smoothWheel:!0,anchors:!0,autoRaf:!0}),Gn.on("scroll",ht.update))}function Cx(){return!!window.Shopify?.designMode}Id();function Ld(l){let t=l.querySelector(".motion");if(!t||t.dataset.on)return;t.dataset.on="1";let e=P=>l.querySelector(P),n=P=>[...l.querySelectorAll(P)],i=n(".model"),s=n(".motion-steps button"),r=e(".screen"),o=e(".motion-steps i"),a=e(".visual canvas"),c=e(".visual"),h=e(".aura"),f=0,d=null,u,m=i[0],p=-1,g,_,x={},S,v=[0,.255,.53,.755,1],M=["overview","close","inside","assembly","scene"],w=P=>window.anbText?.(P)||P;function b(){let P=m.dataset,U=Math.max(0,p);e(".opt-product").textContent=P.id,a.setAttribute("aria-label",P.id+" \xB7 3D");let W=[P.id,P.type,(P.id==="K5","core"),P.feature,P.mode==="solar"?"remote":P.mode==="indoor"?"room":"outside"][U],$=[P.brand,P.id,P.res==="Dual"?"":P.res,P.net].filter(Boolean).join("  \xB7  ");e(".badge").textContent=U===0?P.brand+"  /  "+P.net:$,e(".narrative h1").textContent=U===0?P.id:w(W),e(".phrase").textContent=[w(P.type)+" \xB7 "+(P.res==="Dual"?"":P.res+" \xB7 ")+w(P.feature),w(P.type+"Story"),w(P.id==="D20"?"partsLite":"parts"),w(P.feature+"Story"),w(P.mode==="solar"?"solarStory2":P.mode+"Story")][U];let tt=e(".action-buy"),Q=m.querySelector(".internal")||m.querySelector(".market");tt.href=Q.href,tt.textContent=w(m.querySelector(".internal")?"details":"amazon")+" \u2197",U===4&&P.id==="K10Q"&&(tt.href="#footage",tt.textContent=w("watch")+" \u2198"),r.dataset.phase=U,s.forEach((j,G)=>j.setAttribute("aria-current",String(G===U)))}function A(){S=0;let P=x.p||0,U=P<.145?0:P<.365?1:P<.665?2:P<.873?3:4;p!==U&&(p=U,b()),o.style.transform="scaleX("+P+")",u&&u.draw({...x,turn:x.turn+f},m.dataset.id)}function E(){S||(S=requestAnimationFrame(A))}function T(){_?.kill(),_=null,g?.kill(),Ms.set(e(".orb"),{opacity:1}),Ms.set(h,{opacity:0,scale:1.15}),x={turn:-.46,tilt:.16,yaw:.09,lift:0,scale:1,explode:0,p:0},g=Ms.timeline({paused:!0,onUpdate:A,defaults:{ease:"power2.inOut"}}).to(x,{turn:.02,lift:.18,scale:1.065,duration:.095},0).to(x,{turn:.32,tilt:.015,yaw:-.3,lift:m.dataset.id==="K5"?-.28:.65,scale:1.6,duration:.16},.095).to(x,{turn:-.98,tilt:.24,scale:.735,yaw:0,lift:0,duration:.18},.255).to(x,{explode:1,duration:.165},.365).to(x,{turn:-1.23,tilt:.33,duration:.1},.53).to(x,{explode:0,duration:.135},.63).to(x,{turn:-.19,tilt:.12,scale:1.025,yaw:.25,duration:.18},.715).to(x,{turn:.16,scale:.87,lift:.03,yaw:-.05,duration:.105},.895).to(x,{p:1,ease:"none",duration:1},0).fromTo(e(".orb"),{scale:1,rotation:0},{scale:1.48,rotation:50,duration:.26},0).to(e(".orb"),{scale:.94,rotation:130,duration:.27},.26).to(e(".orb"),{rotation:210,duration:.35},.53).to(h,{opacity:1,scale:1,duration:.15},.85).to(e(".orb"),{opacity:0,duration:.15},.85),el.matches||(_=ht.create({trigger:t,start:"top top",end:()=>"+="+Math.round(innerHeight*3.3),pin:r,scrub:.38,animation:g,anticipatePin:1,invalidateOnRefresh:!0})),A()}function N(P){if(_){let U=_.start+v[P]*(_.end-_.start);Gn?Gn.scrollTo(U,{duration:.85}):scrollTo({top:U,behavior:"smooth"})}else g.progress(v[P]),A()}function C(P){m=P,p=-1,f=0,_?Gn?Gn.scrollTo(_.start,{immediate:!0}):scrollTo({top:_.start,behavior:"instant"}):t.scrollIntoView({behavior:"instant"}),T(),ht.refresh(),Gn?.resize(),requestAnimationFrame(()=>N(2))}u=Pd(a),c.classList.add("live-model"),a.onpointerdown=P=>{d={x:P.clientX,a:f},a.setPointerCapture(P.pointerId)},a.onpointermove=P=>{d&&(f=d.a+(P.clientX-d.x)*.011,E())},a.onpointerup=a.onpointercancel=()=>{d=null},a.ondblclick=()=>{f=0,E()},a.onkeydown=P=>{(P.key==="ArrowRight"||P.key==="ArrowLeft")&&(P.preventDefault(),f+=P.key==="ArrowRight"?.24:-.24,E())},e(".spin-reset").onclick=()=>{f=0,E()},e(".breakdown").onclick=()=>N(2),T(),s.forEach((P,U)=>P.onclick=()=>N(U)),i.forEach(P=>P.querySelectorAll("button").forEach(U=>U.onclick=()=>C(P))),n("[data-filter]").forEach(P=>P.onclick=()=>{n("[data-filter]").forEach(U=>U.setAttribute("aria-pressed",String(P===U))),i.forEach(U=>U.hidden=!(P.dataset.filter==="all"||P.dataset.filter===U.dataset.mode||P.dataset.filter==="outdoor"&&U.dataset.mode==="solar")),ht.refresh(),Gn?.resize()});let k=e(".house input"),F=n(".places button"),B=n(".pin"),H=n(".match");k&&(k.oninput=()=>e(".house").style.setProperty("--divide",k.value+"%"));function V(P){H.forEach((U,W)=>{U.hidden=W!==P,F[W].setAttribute("aria-pressed",String(W===P)),B[W].setAttribute("aria-pressed",String(W===P))})}F.forEach((P,U)=>P.onclick=B[U].onclick=()=>V(U)),V(0);function L(){Id(),T(),ht.refresh()}function O(){b(),E()}addEventListener("resize",E),addEventListener("anbiux-language",O),el.addEventListener("change",L);let y=e("#footage video"),D=new IntersectionObserver(([P])=>{if(!P.isIntersecting||!y.dataset.clip||y.src)return;D.disconnect();let U=document.createElement("script");U.src=y.dataset.clip,document.head.appendChild(U)},{rootMargin:"400px"});D.observe(y);let z=new IntersectionObserver(([P])=>{P.isIntersecting||y.pause()});z.observe(y),t.cleanup=()=>{z.disconnect(),D.disconnect(),removeEventListener("resize",E),removeEventListener("anbiux-language",O),el.removeEventListener("change",L),_?.kill(),g.kill(),u?.dispose(),cancelAnimationFrame(S)}}Ld(document);document.addEventListener("shopify:section:load",l=>Ld(l.target));document.addEventListener("shopify:section:unload",l=>l.target.querySelector(".motion")?.cleanup?.());})();
