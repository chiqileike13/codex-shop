(()=>{var Ed=Object.defineProperty;var Ad=(a,t,e)=>t in a?Ed(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var tt=(a,t,e)=>Ad(a,typeof t!="symbol"?t+"":t,e);function bh(a){let t=a.querySelector(".optic");if(!t||t.dataset.mounted)return;let e=t.querySelector("canvas"),n=e.getContext("2d");if(!n)return;t.hidden=!1,t.dataset.mounted="1";let i=matchMedia("(prefers-reduced-motion: reduce)"),s=[...t.querySelectorAll(".opt-steps button")],r=[["Inside the lens.","Scroll to take the optical assembly apart."],["Layer by layer.","Follow the light path from the front glass to the sensor."],["Light path.","Watch incoming rays bend through the glass and meet at the sensor."],["The sensor.","The sensor sits behind the lens and turns incoming light into an electrical signal."],["Glass in motion.","The lens elements align along a shared optical axis."],["Aperture.","A smaller opening lets less light through. Scroll to see the blades close and reopen."],["In focus.","The front ring seats against the barrel, completing the assembly."]],o={en:["Overview","Layers","Light","Sensor","Glass","Iris","Focus"],zh:["\u6982\u89C8","\u62C6\u89E3","\u5149\u8DEF","\u4F20\u611F\u5668","\u955C\u7247","\u5149\u5708","\u5408\u7126"],es:["Inicio","Capas","Luz","Sensor","Lentes","Iris","Foco"],de:["Start","Teile","Licht","Sensor","Linsen","Blende","Fokus"],fr:["D\xE9but","Pi\xE8ces","Lumi\xE8re","Capteur","Verres","Iris","Focus"],pt:["In\xEDcio","Pe\xE7as","Luz","Sensor","Lentes","\xCDris","Foco"]},l=[["\u955C\u5934\u5185\u90E8","\u6EDA\u52A8\u62C6\u5F00\u955C\u7B52\u3001\u955C\u7247\u548C\u611F\u5149\u7EC4\u4EF6\u3002"],["\u9010\u5C42\u5C55\u5F00","\u6CBF\u5149\u8F74\u5206\u79BB\u524D\u73AF\u3001\u4E09\u7247\u5149\u5B66\u5143\u4EF6\u548C\u540E\u5EA7\u3002"],["\u5149\u7EBF\u6C47\u805A","\u5149\u7EBF\u7A7F\u8FC7\u955C\u7247\uFF0C\u6C47\u805A\u5230\u611F\u5149\u9762\u4E0A\u3002"],["\u611F\u5149\u7EC4\u4EF6","\u5B9A\u4F4D\u9488\u4E0E\u540E\u5EA7\u5BF9\u9F50\uFF0C\u611F\u5149\u677F\u968F\u955C\u7B52\u5165\u4F4D\u3002"],["\u955C\u7247\u5165\u4F4D","\u5404\u5C42\u955C\u7247\u6CBF\u540C\u4E00\u5149\u8F74\uFF0C\u4F9D\u6B21\u88C5\u5165\u955C\u7B52\u3002"],["\u5149\u5708\u5F00\u5408","\u89C2\u5BDF\u53F6\u7247\u6536\u62E2\u548C\u6253\u5F00\u65F6\u901A\u5149\u5B54\u5F84\u7684\u53D8\u5316\u3002"],["\u91CD\u65B0\u5408\u7126","\u524D\u73AF\u9501\u5B9A\uFF0C\u955C\u7EC4\u56DE\u5230\u5B8C\u6574\u72B6\u6001\u3002"]],c=[0,.205,.32,.46,.63,.84,1],h=Math.PI*2,f=w=>Math.min(1,Math.max(0,w)),d=(w,X,P)=>{let O=f((w-X)/(P-X));return O*O*(3-2*O)},u,m,p,g,_=-1,v=0,M=!0,x=-1,b=["#080e1d","#41516c","#111a29","#8798ae","#293853","#101526","#050713","#405273","#1a263e"],E=["#253043","#d9edff","#76849b","#f1f9ff","#9badc6","#435269","#233044","#92a9c4"],y=["#68431c","#ffe7a0","#bb7a34","#ffe3a4","#9b642c"];function A(w,X){return X.forEach((P,O)=>w.addColorStop(O/(X.length-1),P)),w}function C(w,X,P,O,z){return A(n.createLinearGradient(w,X,P,O),z)}function S(w,X,P,O){return A(n.createRadialGradient(w,X,0,w,X,P),O)}function D(w,X,P,O=1){n.beginPath(),n.arc(0,0,w,0,h),X&&(n.fillStyle=X,n.fill()),P&&(n.lineWidth=O,n.strokeStyle=P,n.stroke())}function T(w,X,P,O,z){n.fillStyle=z,n.fillRect(w,X,P,O)}function k(w,X,P){n.beginPath(),n.arc(0,0,w,0,h),n.arc(0,0,X,0,h,!0),n.fillStyle=P,n.fill("evenodd")}function U(w){let X=w<.21?w*.29/.21:w<.406?.29+(w-.21)*.095/.196:w<.78?.385+(w-.406)*.57/.374:.955+(w-.78)*.045/.22,P=u<=m,O=d(X,.01,.29),z=d(X,.77,.99),H=.19+.94*O-.99*z+.055*Math.sin(X*12),R=Math.cos(H),N=Math.sin(H),G=O*(1-z),ct=1+.08*Math.sin(X*Math.PI*2)**2+.08*z,Q=390+540*G,ot=Math.min(u*(P?.91:.6)/Q,m*(P?.43:.63)/(380+250*G))*ct,lt=-.12-.32*G-.11*Math.sin(X*6.28),F=X*2.5;n.setTransform(p,0,0,p,0,0),n.clearRect(0,0,u,m),n.save(),n.translate(u*(P?.5:.665),m*(P?.577:.465)),n.scale(ot,ot),n.rotate(lt);function J(Y,Z,ut){n.save(),n.translate(Y*N,0),n.scale(R,1),n.rotate(Z),ut(),n.restore()}function rt(Y,Z,ut,St=b){let Ht=Y*N,zt=(Y-Z)*N;n.beginPath(),n.ellipse(zt,0,ut*R,ut,0,Math.PI/2,Math.PI*1.5),n.lineTo(Ht,-ut),n.ellipse(Ht,0,ut*R,ut,0,-Math.PI/2,Math.PI/2,!0),n.closePath(),n.fillStyle=C(0,-ut,0,ut,St),n.fill()}function Ut(Y,Z,ut,St=b){J(Y,0,()=>{k(Z,ut,C(-Z,-Z,Z,Z,St)),D(Z,null,"#d5edff88",1.2),D(ut,null,"#090d1c",3)})}function L(Y,Z,ut,St,Ht){n.save(),n.rotate(St);for(let zt=0;zt<Z;zt++)T(-.8,-Y,1.6,zt%5?ut:ut*1.7,Ht),n.rotate(h/Z);n.restore()}function _t(Y,Z,ut,St){J(Y,ut,()=>{n.globalAlpha=St,D(Z,S(0,0,Z,["#010613","#03071c","#0a193b","#12395a","#2987ac","#112652","#070b1a","#385884","#050b18"]),"#92dfff",1.4),D(Z*.74,null,"#82e8ff66",1.4),D(Z*.56,S(-Z*.23,-Z*.25,Z*.82,["#629df9","#192761","#030818","#01030c","#285c88"]),"#718fdc",1.2),D(Z*.31,S(0,0,Z*.31,["#000108","#030715","#152446"])),n.save(),n.rotate(-.49-ut*.65),n.beginPath(),n.ellipse(0,-Z*.59,Z*.61,Z*.19,0,0,h),n.fillStyle=C(0,-Z*.8,0,-Z*.4,["#d5faffcf","#73d8ff55","#4e64ff00"]),n.fill(),n.beginPath(),n.ellipse(Z*.16,Z*.71,Z*.4,Z*.08,0,0,h),n.fillStyle="#9677ff99",n.fill(),n.translate(-Z*.23,-Z*.3),D(.16*Z,S(0,0,.16*Z,["white","#82edff96","#72bbff00"])),n.restore()})}n.save(),n.globalAlpha=.22+.42*G;for(let Y of[174,191])n.setLineDash(Y===174?[28,9,2,9]:[1,6]),D(Y,null,"#83cfff",1);n.setLineDash([]),L(200,80,4,F,"#7ebdf2"),n.restore();let wt=(Y,Z)=>O*(1-d(X,Y,Z)),q=-39-149*wt(.53,.64),B=q-51-136*wt(.37,.535),st=-13-35*wt(.59,.69),xt=17+78*wt(.62,.735),Gt=46+181*wt(.66,.78),At=85+301*wt(.73,.91);n.save(),n.globalAlpha=G,T(-475,-.8,950,1.6,C(-475,0,475,0,["#4ddfff00","#81fcff","#4ddfff00"]));for(let Y of[-103,103])n.beginPath(),n.moveTo(-411,Y),n.lineTo(407,Y),n.setLineDash([7,8]),n.lineWidth=.9,n.strokeStyle="#93d9ff69",n.stroke();n.restore(),J(B,F,()=>{n.beginPath(),n.roundRect(-98,-98,196,196,18),n.fillStyle=C(-99,-99,99,99,["#397483","#102f41","#091525","#255867"]),n.fill(),n.strokeStyle="#9bc6d5",n.lineWidth=3,n.stroke();for(let Y=0;Y<4;Y++){n.rotate(h/4);for(let Z=-6;Z<=6;Z++)T(Z*10-2,-93,5,9,C(0,-93,0,-84,y)),T(Z*10,-83,1,23,"#53aaa2"),Z%2===0&&T(Z*10-5,-76,10,7,"#060e1b");n.save(),n.translate(82,82),D(8,"#020812","#c8a766",3),n.restore()}T(-60,-60,120,120,"#090e1a"),T(-50,-49,100,98,C(-50,-48,50,49,E)),T(-43,-42,86,84,C(-40,-42,40,42,["#0df3ea","#29418e","#6544ad","#1d3267","#4dcbd7"]));for(let Y=-40;Y<=40;Y+=4)T(Y,-41,.5,82,"#d7fdff66"),T(-41,Y,82,.5,"#d7fdff66")});for(let Y=0;Y<4;Y++){let Z=F+Math.PI*.25+Y*h/4;n.save(),n.translate(109*Math.cos(Z)*R,109*Math.sin(Z)),rt(B+34,34,4,y),J(B+34,0,()=>D(4,"#ffda94")),n.restore()}rt(q,44,137),rt(q-35,6,138,E);for(let Y=0;Y<7;Y++)rt(q-Y*4,1.6,138,E);Ut(q,138,87),J(q,F,()=>{L(131,90,6,0,"#c6d9ff");for(let Y=0;Y<4;Y++)n.rotate(h/4),n.save(),n.translate(77,77),D(8,"#090c15","#a9c1d9",1.7),n.restore()});for(let[Y,Z,ut]of[[st,91,F],[xt,99,-F],[Gt,111,F]])rt(Y,12,Z),rt(Y-5,3,Z+1,E),Ut(Y,Z,Z-9,E),_t(Y+.5,Z-10,ut,.92);rt(At,35,135),rt(At-30,4,136,E);for(let Y=0;Y<11;Y++)rt(At-Y*2.3,1,135.6,["#34415a","#b4d6fa","#465670","#13203a"]);Ut(At,135,89),J(At,F*2.4,()=>{L(130,120,5,0,"#bcd3ee"),D(113,null,"#101829",9),D(112,null,"#6596b9",1),D(98,null,"#77d7ff",2);for(let Y=0;Y<3;Y++)n.rotate(h/3),T(-8,-119,16,6,"#9cefff")}),_t(At+1,88,F*.25,1-.66*wt(.77,.9));let Zt=d(w,.225,.296)*(1-d(w,.355,.415));if(Zt>0){n.save(),n.globalAlpha=Zt,n.globalCompositeOperation="lighter";let Y=B*N,Z=Gt*N,ut=At*N+89,St=f((w-.225)/.17);for(let Ht=-3;Ht<=3;Ht++){let zt=Ht*22;n.beginPath(),n.moveTo(ut,zt),n.lineTo(Z,zt),n.lineTo(Y,0),n.strokeStyle=Ht===0?"#9aeaff":"#41beffae",n.lineWidth=1.6,n.stroke(),n.save();let $e=ut+(Y-ut)*St;n.translate($e,zt*f(($e-Y)/(Z-Y))),D(5,S(0,0,5,["#ffffff","#56eaff00"])),n.restore()}n.translate(Y,0),D(30,S(0,0,30,["#fff","#48caff70","#118dff00"])),n.restore()}let Lt=d(w,.747,.815)*(1-d(w,.882,.953));Lt>0&&J(At+2,0,()=>{n.globalAlpha=Lt,n.save(),D(86,null),n.clip();let Y=84-63*Lt;n.rotate(-.85*Lt);for(let Z=0;Z<10;Z++){let ut=h/10;n.rotate(ut),n.beginPath(),n.moveTo(Y,0),n.lineTo(Y*Math.cos(ut),Y*Math.sin(ut)),n.lineTo(108*Math.cos(ut+1),108*Math.sin(ut+1)),n.arc(0,0,108,ut+1,1,!0),n.closePath(),n.fillStyle=C(0,0,80,80,["#091321","#415578","#12213e","#5d7292"]),n.fill(),n.strokeStyle="#80bfe594",n.lineWidth=1,n.stroke()}n.restore(),D(86,null,"#90d9ff",1.5)});let Ft=d(w,.915,.99);Ft>0&&J(At+2,0,()=>{n.shadowColor="#5befff",n.shadowBlur=12,n.strokeStyle="#77edff",n.lineWidth=2,n.beginPath(),n.arc(0,0,98,-Math.PI/2,h*Ft-Math.PI/2),n.stroke(),n.globalAlpha=Math.sin(Ft*Math.PI),D(100+Ft*67,null,"#63edff",1.5)}),n.restore()}function V(){if(g=0,!M||!t.isConnected)return;let w=t.getBoundingClientRect(),X=i.matches?c[v]:f(-w.top/Math.max(1,w.height-m));if(X===x)return;x=X;let P=X<.106?0:X<.248?1:X<.397?2:X<.535?3:X<.76?4:X<.918?5:6;if(P!==_){_=P,t.querySelector(".opt-label").textContent="0"+(P+1)+"  /  07";let O=document.documentElement.lang.split("-")[0],z=o[O]||o.en,H=O==="zh"?l[P]:O==="en"?r[P]:[z[P],window.anbText("lensCaption")];t.querySelector("h2").textContent=H[0],t.querySelector("p").textContent=H[1],s.forEach((R,N)=>{R.textContent=z[N],R.setAttribute("aria-current",String(P===N))})}t.querySelector(".opt-track i").style.transform="scaleX("+X+")",U(X)}function K(){!g&&M&&(g=requestAnimationFrame(V))}function W(){u=e.clientWidth,m=e.clientHeight,p=Math.min(devicePixelRatio||1,2,2400/Math.max(u,m)),e.width=Math.round(u*p),e.height=Math.round(m*p),x=_=-1,K()}s.forEach((w,X)=>w.addEventListener("click",()=>{if(v=X,i.matches){K();return}let P=t.getBoundingClientRect();window.scrollTo({top:scrollY+P.top+(P.height-m)*c[X],behavior:"smooth"})}));let it=new IntersectionObserver(([w])=>{M=w.isIntersecting,K()},{rootMargin:"250px"});it.observe(t);let et=new ResizeObserver(W);et.observe(e),i.addEventListener("change",W),addEventListener("scroll",K,{passive:!0}),W(),addEventListener("anbiux-language",W),t.disposeOptics=()=>{removeEventListener("anbiux-language",W),it.disconnect(),et.disconnect(),cancelAnimationFrame(g),i.removeEventListener("change",W),removeEventListener("scroll",K)}}bh(document);document.addEventListener("shopify:section:load",a=>bh(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".optic")?.disposeOptics?.());function Yn(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function Lh(a,t){a.prototype=Object.create(t.prototype),a.prototype.constructor=a,a.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ze={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},rr={duration:.5,overwrite:!1,delay:0},dl,ye,Yt,fn=1e8,Bt=1/fn,rl=Math.PI*2,Cd=rl/4,Rd=0,Dh=Math.sqrt,Pd=Math.cos,Id=Math.sin,fe=function(t){return typeof t=="string"},ne=function(t){return typeof t=="function"},Jn=function(t){return typeof t=="number"},xo=function(t){return typeof t>"u"},kn=function(t){return typeof t=="object"},Ye=function(t){return t!==!1},pl=function(){return typeof window<"u"},oo=function(t){return ne(t)||fe(t)},Nh=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ae=Array.isArray,Ld=/random\([^)]+\)/g,Dd=/,\s*/g,Th=/(?:-?\.?\d|\.)+/gi,ml=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Qa=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gl=/[+-]=-?[.\d]+/,Nd=/[^,'"\[\]\s]+/gi,Od=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,Bn,ol,_l,tn={},ho={},Oh,Uh=function(t){return(ho=fs(t,tn))&&Ce},vo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},or=function(t,e){return!e&&console.warn(t)},Fh=function(t,e){return t&&(tn[t]=e)&&ho&&(ho[t]=e)||tn},ar=function(){return 0},Ud={suppressEvents:!0,isStart:!0,kill:!1},ao={suppressEvents:!0,kill:!1},Fd={suppressEvents:!0},xl={},pi=[],al={},Bh,Xe={},ja={},wh=30,lo=[],vl="",yl=function(t){var e=t[0],n,i;if(kn(e)||ne(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=lo.length;i--&&!lo[i].targetTest(e););n=lo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Tl(t[i],n)))||t.splice(i,1);return t},mi=function(t){return t._gsap||yl(dn(t))[0]._gsap},Sl=function(t,e,n){return(n=t[e])&&ne(n)?t[e]():xo(n)&&t.getAttribute&&t.getAttribute(e)||n},Oe=function(t,e){return(t=t.split(",")).forEach(e)||t},ie=function(t){return Math.round(t*1e5)/1e5||0},Kt=function(t){return Math.round(t*1e7)/1e7||0},Xi=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Bd=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},uo=function(){var t=pi.length,e=pi.slice(0),n,i;for(al={},pi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Ml=function(t){return!!(t._initted||t._startAt||t.add)},zh=function(t,e,n,i){pi.length&&!ye&&uo(),t.render(e,n,i||!!(ye&&e<0&&Ml(t))),pi.length&&!ye&&uo()},kh=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Nd).length<2?e:fe(t)?t.trim():t},Vh=function(t){return t},en=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zd=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},fs=function(t,e){for(var n in e)t[n]=e[n];return t},Eh=function a(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=kn(e[n])?a(t[n]||(t[n]={}),e[n]):e[n]);return t},fo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},nr=function(t){var e=t.parent||$t,n=t.keyframes?zd(Ae(t.keyframes)):en;if(Ye(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},kd=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Gh=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t[i],o;if(s)for(o=e[s];r&&r[s]>o;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=r,e.parent=e._dp=t,e},yo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,r=e._next;s?s._next=r:t[n]===e&&(t[n]=r),r?r._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},gi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Vi=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Vd=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ll=function(t,e,n,i){return t._startAt&&(ye?t._startAt.revert(ao):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Gd=function a(t){return!t||t._ts&&a(t.parent)},Ah=function(t){return t._repeat?ds(t._tTime,t=t.duration()+t._rDelay)*t:0},ds=function(t,e){var n=Math.floor(t=Kt(t/e));return t&&n===t?n-1:n},po=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},So=function(t){return t._end=Kt(t._start+(t._tDur/Math.abs(t._ts||t._rts||Bt)||0))},Mo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Kt(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),So(t),n._dirty||Vi(n,t)),t},Hh=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=po(t.rawTime(),e),(!e._dur||ur(0,e.totalDuration(),n)-e._tTime>Bt)&&e.render(n,!0)),Vi(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Bt}},zn=function(t,e,n,i){return e.parent&&gi(e),e._start=Kt((Jn(n)?n:!n&&mo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==$t?un(t,n,e):t._time)+e._delay),e._end=Kt(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Gh(t,e,"_first","_last",t._sort?"_start":0),mo(e)||(t._recent=e),i||Hh(t,e),t._ts<0&&Mo(t,t._tTime),t},Wh=function(t,e){return(tn.ScrollTrigger||vo("scrollTrigger",e))&&tn.ScrollTrigger.create(e,t)},Xh=function(t,e,n,i,s){if(Al(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!ye&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Bh!==qe.frame)return pi.push(t),t._lazy=[s,i],1},Hd=function a(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||a(e))},mo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Wd=function(t,e,n,i){var s=t.ratio,r=e<0||!e&&(!t._start&&Hd(t)&&!(!t._initted&&mo(t))||(t._ts<0||t._dp._ts<0)&&!mo(t))?0:1,o=t._rDelay,l=0,c,h,f;if(o&&t._repeat&&(l=ur(0,t._tDur,e),h=ds(l,o),t._yoyo&&h&1&&(r=1-r),h!==ds(t._tTime,o)&&(s=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==s||ye||i||t._zTime===Bt||!e&&t._zTime){if(!t._initted&&Xh(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Bt:0),n||(n=e&&!f),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=l,c=t._pt;c;)c.r(r,c.d),c=c._next;e<0&&ll(t,e,n,!0),t._onUpdate&&!n&&je(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&je(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&gi(t,1),!n&&!ye&&(je(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Xd=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ps=function(t,e,n,i){var s=t._repeat,r=Kt(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=r/t._dur),t._dur=r,t._tDur=s?s<0?1e10:Kt(r*(s+1)+t._rDelay*s):r,o>0&&!i&&Mo(t,t._tTime=t._tDur*o),t.parent&&So(t),n||Vi(t.parent,t),t},Ch=function(t){return t instanceof Ee?Vi(t):ps(t,t._dur)},qd={_start:0,endTime:ar,totalDuration:ar},un=function a(t,e,n){var i=t.labels,s=t._recent||qd,r=t.duration()>=fn?s.endTime(!1):t._dur,o,l,c;return fe(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=r),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Ae(n)?n[0]:n).totalDuration()),o>1?a(t,e.substr(0,o-1),n)+l:r+l)):e==null?r:+e},ir=function(t,e,n){var i=Jn(e[1]),s=(i?2:1)+(t<2?0:1),r=e[s],o,l;if(i&&(r.duration=e[1]),r.parent=n,t){for(o=r,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ye(l.vars.inherit)&&l.parent;r.immediateRender=Ye(o.immediateRender),t<2?r.runBackwards=1:r.startAt=e[s-1]}return new ae(e[0],r,e[s+1])},_i=function(t,e){return t||t===0?e(t):e},ur=function(t,e,n){return n<t?t:n>e?e:n},Se=function(t,e){return!fe(t)||!(e=Od.exec(t))?"":e[1]},Yd=function(t,e,n){return _i(n,function(i){return ur(t,e,i)})},cl=[].slice,qh=function(t,e){return t&&kn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&kn(t[0]))&&!t.nodeType&&t!==Bn},Zd=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return fe(i)&&!e||qh(i,1)?(s=n).push.apply(s,dn(i)):n.push(i)})||n},dn=function(t,e,n){return Yt&&!e&&Yt.selector?Yt.selector(t):fe(t)&&!n&&(ol||!ms())?cl.call((e||_l).querySelectorAll(t),0):Ae(t)?Zd(t,n):qh(t)?cl.call(t,0):t?[t]:[]},hl=function(t){return t=dn(t)[0]||or("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return dn(e,n.querySelectorAll?n:n===t?or("Invalid scope")||_l.createElement("div"):t)}},Yh=function(t){return t.sort(function(){return .5-Math.random()})},Zh=function(t){if(ne(t))return t;var e=kn(t)?t:{each:t},n=Gi(e.ease),i=e.from||0,s=parseFloat(e.base)||0,r={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,f=i;return fe(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],f=i[1]),function(d,u,m){var p=(m||e).length,g=r[p],_,v,M,x,b,E,y,A,C;if(!g){if(C=e.grid==="auto"?0:(e.grid||[1,fn])[1],!C){for(y=-fn;y<(y=m[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(g=r[p]=[],_=l?Math.min(C,p)*h-.5:i%C,v=C===fn?0:l?p*f/C-.5:i/C|0,y=0,A=fn,E=0;E<p;E++)M=E%C-_,x=v-(E/C|0),g[E]=b=c?Math.abs(c==="y"?x:M):Dh(M*M+x*x),b>y&&(y=b),b<A&&(A=b);i==="random"&&Yh(g),g.max=y-A,g.min=A,g.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(C>p?p-1:c?c==="y"?p/C:C:Math.max(C,p/C))||0)*(i==="edges"?-1:1),g.b=p<0?s-p:s,g.u=Se(e.amount||e.each)||0,n=n&&p<0?ap(n):n}return p=(g[d]-g.min)/g.max||0,Kt(g.b+(n?n(p):p)*g.v)+g.u}},ul=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Kt(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Jn(n)?0:Se(n))}},Jh=function(t,e){var n=Ae(t),i,s;return!n&&kn(t)&&(i=n=t.radius||fn,t.values?(t=dn(t.values),(s=!Jn(t[0]))&&(i*=i)):t=ul(t.increment)),_i(e,n?ne(t)?function(r){return s=t(r),Math.abs(s-r)<=i?s:r}:function(r){for(var o=parseFloat(s?r.x:r),l=parseFloat(s?r.y:0),c=fn,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-o,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-o),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:r,s||h===r||Jn(r)?h:h+Se(r)}:ul(t))},Kh=function(t,e,n,i){return _i(Ae(t)?!e:n===!0?!!(n=0):!i,function(){return Ae(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Jd=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,r){return r(s)},i)}},Kd=function(t,e){return function(n){return t(parseFloat(n))+(e||Se(n))}},$d=function(t,e,n){return Qh(t,e,0,1,n)},$h=function(t,e,n){return _i(n,function(i){return t[~~e(i)]})},Qd=function a(t,e,n){var i=e-t;return Ae(t)?$h(t,a(0,t.length),e):_i(n,function(s){return(i+(s-t)%i)%i+t})},jd=function a(t,e,n){var i=e-t,s=i*2;return Ae(t)?$h(t,a(0,t.length-1),e):_i(n,function(r){return r=(s+(r-t)%s)%s||0,t+(r>i?s-r:r)})},gs=function(t){return t.replace(Ld,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Dd);return Kh(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Qh=function(t,e,n,i,s){var r=e-t,o=i-n;return _i(s,function(l){return n+((l-t)/r*o||0)})},tp=function a(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var r=fe(t),o={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),r)t={p:t},e={p:e};else if(Ae(t)&&!Ae(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(a(t[c-1],t[c]));f--,s=function(m){m*=f;var p=Math.min(d,~~m);return h[p](m-p)},n=e}else i||(t=fs(Ae(t)?[]:{},t));if(!h){for(l in e)wl.call(o,t,l,"get",e[l]);s=function(m){return Pl(m,o)||(r?t.p:t)}}}return _i(n,s)},Rh=function(t,e,n){var i=t.labels,s=fn,r,o,l;for(r in i)o=i[r]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=r,s=o);return l},je=function(t,e,n){var i=t.vars,s=i[e],r=Yt,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&pi.length&&uo(),o&&(Yt=o),h=l?s.apply(c,l):s.call(c),Yt=r,h},tr=function(t){return gi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ye),t.progress()<1&&je(t,"onInterrupt"),t},us,jh=[],tu=function(t){if(t)if(t=!t.name&&t.default||t,pl()||t.headless){var e=t.name,n=ne(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ar,render:Pl,add:wl,kill:_p,modifier:gp,rawVars:0},r={targetTest:0,get:0,getSetter:bo,aliases:{},register:0};if(ms(),t!==i){if(Xe[e])return;en(i,en(fo(t,s),r)),fs(i.prototype,fs(s,fo(t,r))),Xe[i.prop=e]=i,t.targetTest&&(lo.push(i),xl[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Fh(e,i),t.register&&t.register(Ce,i,Ue)}else jh.push(t)},Vt=255,er={aqua:[0,Vt,Vt],lime:[0,Vt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Vt],navy:[0,0,128],white:[Vt,Vt,Vt],olive:[128,128,0],yellow:[Vt,Vt,0],orange:[Vt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Vt,0,0],pink:[Vt,192,203],cyan:[0,Vt,Vt],transparent:[Vt,Vt,Vt,0]},tl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Vt+.5|0},eu=function(t,e,n){var i=t?Jn(t)?[t>>16,t>>8&Vt,t&Vt]:0:er.black,s,r,o,l,c,h,f,d,u,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),er[t])i=er[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),r=t.charAt(2),o=t.charAt(3),t="#"+s+s+r+r+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Vt,i&Vt,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Vt,t&Vt]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(Th),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,r=h<=.5?h*(c+1):h+c-h*c,s=h*2-r,i.length>3&&(i[3]*=1),i[0]=tl(l+1/3,s,r),i[1]=tl(l,s,r),i[2]=tl(l-1/3,s,r);else if(~t.indexOf("="))return i=t.match(ml),n&&i.length<4&&(i[3]=1),i}else i=t.match(Th)||er.transparent;i=i.map(Number)}return e&&!m&&(s=i[0]/Vt,r=i[1]/Vt,o=i[2]/Vt,f=Math.max(s,r,o),d=Math.min(s,r,o),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(r-o)/u+(r<o?6:0):f===r?(o-s)/u+2:(s-r)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},nu=function(t){var e=[],n=[],i=-1;return t.split(Zn).forEach(function(s){var r=s.match(Wi)||[];e.push.apply(e,r),n.push(i+=r.length+1)}),e.c=n,e},Ph=function(t,e,n){var i="",s=(t+i).match(Zn),r=e?"hsla(":"rgba(",o=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=eu(d,e,1))&&r+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=nu(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Zn,"1").split(Wi),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||r+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Zn),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},Zn=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in er)a+="|"+t+"\\b";return new RegExp(a+")","gi")})(),ep=/hsl[a]?\(/,bl=function(t){var e=t.join(" "),n;if(Zn.lastIndex=0,Zn.test(e))return n=ep.test(e),t[1]=Ph(t[1],n),t[0]=Ph(t[0],n,nu(t[1])),!0},lr,qe=(function(){var a=Date.now,t=500,e=33,n=a(),i=n,s=1e3/240,r=s,o=[],l,c,h,f,d,u,m=function p(g){var _=a()-i,v=g===!0,M,x,b,E;if((_>t||_<0)&&(n+=_-e),i+=_,b=i-n,M=b-r,(M>0||v)&&(E=++f.frame,d=b-f.time*1e3,f.time=b=b/1e3,r+=M+(M>=s?0:s-M),x=1),v||(l=c(p)),x)for(u=0;u<o.length;u++)o[u](b,d,E,g)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){Oh&&(!ol&&pl()&&(Bn=ol=window,_l=Bn.document||{},tn.gsap=Ce,(Bn.gsapVersions||(Bn.gsapVersions=[])).push(Ce.version),Uh(ho||Bn.GreenSockGlobals||!Bn.gsap&&Bn||{}),jh.forEach(tu)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(g){return setTimeout(g,r-f.time*1e3+1|0)},lr=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),lr=0,c=ar},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){s=1e3/(g||240),r=f.time*1e3+s},add:function(g,_,v){var M=_?function(x,b,E,y){g(x,b,E,y),f.remove(M)}:g;return f.remove(g),o[v?"unshift":"push"](M),ms(),M},remove:function(g,_){~(_=o.indexOf(g))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},f})(),ms=function(){return!lr&&qe.wake()},Pt={},np=/^[\d.\-M][\d.\-,\s]/,ip=/["']/g,sp=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,r=n.length,o,l,c;s<r;s++)l=n[s],o=s!==r-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(ip,"").trim():+c,i=l.substr(o+1).trim();return e},rp=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},op=function(t){var e=(t+"").split("("),n=Pt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[sp(e[1])]:rp(t).split(",").map(kh)):Pt._CE&&np.test(t)?Pt._CE("",t):n},ap=function(t){return function(e){return 1-t(1-e)}},Gi=function(t,e){return t&&(ne(t)?t:Pt[t]||op(t))||e},qi=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},r;return Oe(t,function(o){Pt[o]=tn[o]=s,Pt[r=o.toLowerCase()]=n;for(var l in s)Pt[r+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Pt[o+"."+l]=s[l]}),s},iu=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},el=function a(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),r=s/rl*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*Id((h-r)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:iu(o);return s=rl/s,l.config=function(c,h){return a(t,c,h)},l},nl=function a(t,e){e===void 0&&(e=1.70158);var n=function(r){return r?--r*r*((e+1)*r+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:iu(n);return i.config=function(s){return a(t,s)},i};Oe("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,t){var e=t<5?t+1:t;qi(a+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Pt.Linear.easeNone=Pt.none=Pt.Linear.easeIn;qi("Elastic",el("in"),el("out"),el());(function(a,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?a*o*o:o<n?a*Math.pow(o-1.5/t,2)+.75:o<i?a*(o-=2.25/t)*o+.9375:a*Math.pow(o-2.625/t,2)+.984375};qi("Bounce",function(r){return 1-s(1-r)},s)})(7.5625,2.75);qi("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});qi("Circ",function(a){return-(Dh(1-a*a)-1)});qi("Sine",function(a){return a===1?1:-Pd(a*Cd)+1});qi("Back",nl("in"),nl("out"),nl());Pt.SteppedEase=Pt.steps=tn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,r=1-Bt;return function(o){return((i*ur(0,r,o)|0)+s)*n}}};rr.ease=Pt["quad.out"];Oe("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return vl+=a+","+a+"Params,"});var Tl=function(t,e){this.id=Rd++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Sl,this.set=e?e.getSetter:bo},cr=(function(){function a(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ps(this,+e.duration,1,1),this.data=e.data,Yt&&(this._ctx=Yt,Yt.data.push(this)),lr||qe.wake()}var t=a.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ps(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ms(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Mo(this,n),!s._dp||s.parent||Hh(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&zn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),zh(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ah(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ah(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ds(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?po(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Bt?0:this._rts;var o=this.totalDuration();return(r!==this._rts<0||s>0&&s<o)&&this.totalTime(ur(-Math.abs(this._delay),o,s),i!==!1),So(this),Vd(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ms(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Bt,r;if(s)for(this._tTime-=Bt,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=i+Bt){s=!1;break}r=r._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Kt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&zn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ye(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?po(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Fd);var i=ye;return ye=n,Ml(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ye=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ch(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ch(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(un(this,n),Ye(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ye(i)),this._dur||(this._zTime=-Bt),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Bt:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Bt,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Bt)},t.eventCallback=function(n,i,s){var r=this.vars;return arguments.length>1?(i?(r[n]=i,s&&(r[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete r[n],this):r[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(r){var o=ne(n)?n:Vh,l=function(){var h=i.then;i.then=null,s&&s(),ne(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),r(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){tr(this)},a})();en(cr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Bt,_prom:0,_ps:!1,_rts:1});var Ee=(function(a){Lh(t,a);function t(n,i){var s;return n===void 0&&(n={}),s=a.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ye(n.sortChildren),$t&&zn(n.parent||$t,Yn(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Wh(Yn(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,r){return ir(0,arguments,this),this},e.from=function(i,s,r){return ir(1,arguments,this),this},e.fromTo=function(i,s,r,o){return ir(2,arguments,this),this},e.set=function(i,s,r){return s.duration=0,s.parent=this,nr(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new ae(i,s,un(this,r),1),this},e.call=function(i,s,r){return zn(this,ae.delayedCall(0,i,s),r)},e.staggerTo=function(i,s,r,o,l,c,h){return r.duration=s,r.stagger=r.stagger||o,r.onComplete=c,r.onCompleteParams=h,r.parent=this,new ae(i,r,un(this,l)),this},e.staggerFrom=function(i,s,r,o,l,c,h){return r.runBackwards=1,nr(r).immediateRender=Ye(r.immediateRender),this.staggerTo(i,s,r,o,l,c,h)},e.staggerFromTo=function(i,s,r,o,l,c,h,f){return o.startAt=r,nr(o).immediateRender=Ye(o.immediateRender),this.staggerTo(i,s,o,l,c,h,f)},e.render=function(i,s,r){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Kt(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,m,p,g,_,v,M,x,b,E,y;if(this!==$t&&h>l&&i>=0&&(h=l),h!==this._tTime||r||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),d=h,x=this._start,M=this._ts,_=!M,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,r);if(d=Kt(h%g),h===l?(p=this._repeat,d=c):(b=Kt(h/g),p=~~b,p&&p===b&&(d=c,p--),d>c&&(d=c)),b=ds(this._tTime,g),!o&&this._tTime&&b!==p&&this._tTime-b*g-this._dur<=0&&(b=p),E&&p&1&&(d=c-d,y=1),p!==b&&!this._lock){var A=E&&b&1,C=A===(E&&p&1);if(p<b&&(A=!A),o=A?0:h%c?c:h,this._lock=1,this.render(o||(y?0:Kt(p*g)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&je(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,b=p),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=A?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Xd(this,Kt(o),Kt(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!b&&(je(this,"onStart"),this._tTime!==h))return this;if(d>=o&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,r),d!==this._time||!this._ts&&!_){v=0,m&&(h+=this._zTime=-Bt);break}}u=m}else{u=this._last;for(var S=i<0?i:d;u;){if(m=u._prev,(u._act||S<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(S-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(S-u._start)*u._ts,s,r||ye&&Ml(u)),d!==this._time||!this._ts&&!_){v=0,m&&(h+=this._zTime=S?-Bt:Bt);break}}u=m}}if(v&&!s&&(this.pause(),v.render(d>=o?0:-Bt)._zTime=d>=o?1:-1,this._ts))return this._start=x,So(this),this.render(i,s,r);this._onUpdate&&!s&&je(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&gi(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(je(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var r=this;if(Jn(s)||(s=un(this,s,i)),!(i instanceof cr)){if(Ae(i))return i.forEach(function(o){return r.add(o,s)}),this;if(fe(i))return this.addLabel(i,s);if(ne(i))i=ae.delayedCall(0,i);else return this}return this!==i?zn(this,i,s):this},e.getChildren=function(i,s,r,o){i===void 0&&(i=!0),s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=-fn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof ae?s&&l.push(c):(r&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,r)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),r=s.length;r--;)if(s[r].vars.id===i)return s[r]},e.remove=function(i){return fe(i)?this.removeLabel(i):ne(i)?this.killTweensOf(i):(i.parent===this&&yo(this,i),i===this._recent&&(this._recent=this._last),Vi(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(qe.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=un(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,r){var o=ae.delayedCall(0,s||ar,r);return o.data="isPause",this._hasPause=1,zn(this,o,un(this,i))},e.removePause=function(i){var s=this._first;for(i=un(this,i);s;)s._start===i&&s.data==="isPause"&&gi(s),s=s._next},e.killTweensOf=function(i,s,r){for(var o=this.getTweensOf(i,r),l=o.length;l--;)di!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var r=[],o=dn(i),l=this._first,c=Jn(s),h;l;)l instanceof ae?Bd(l._targets,o)&&(c?(!di||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&r.push(l):(h=l.getTweensOf(o,s)).length&&r.push.apply(r,h),l=l._next;return r},e.tweenTo=function(i,s){s=s||{};var r=this,o=un(r,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,m=ae.to(r,en({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale())||Bt,onStart:function(){if(r.pause(),!u){var g=s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale());m._dur!==g&&ps(m,g,0,1).render(m._time,!0,!0),u=1}h&&h.apply(m,f||[])}},s));return d?m.render(0):m},e.tweenFromTo=function(i,s,r){return this.tweenTo(s,en({startAt:{time:un(this,i)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Rh(this,un(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Rh(this,un(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Bt)},e.shiftChildren=function(i,s,r){r===void 0&&(r=0);var o=this._first,l=this.labels,c;for(i=Kt(i);o;)o._start>=r&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=r&&(l[c]+=i);return Vi(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return a.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,r;s;)r=s._next,this.remove(s),s=r;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Vi(this)},e.totalDuration=function(i){var s=0,r=this,o=r._last,l=fn,c,h,f;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-i:i));if(r._dirty){for(f=r.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&r._sort&&o._ts&&!r._lock?(r._lock=1,zn(r,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!f&&!r._dp||f&&f.smoothChildTiming)&&(r._start+=Kt(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ps(r,r===$t&&r._time>s?r._time:s,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(i){if($t._ts&&(zh($t,po(i,$t)),Bh=qe.frame),qe.frame>=wh){wh+=Ze.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&Ze.autoSleep&&qe._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||qe.sleep()}}},t})(cr);en(Ee.prototype,{_lock:0,_hasPause:0,_forcing:0});var lp=function(t,e,n,i,s,r,o){var l=new Ue(this._pt,t,e,0,1,Rl,null,s),c=0,h=0,f,d,u,m,p,g,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=gs(i)),r&&(v=[n,i],r(v,t,e),n=v[0],i=v[1]),d=n.match(Qa)||[];f=Qa.exec(i);)m=f[0],p=i.substring(c,f.index),u?u=(u+1)%5:p.substr(-5)==="rgba("&&(u=1),m!==d[h++]&&(g=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:p||h===1?p:",",s:g,c:m.charAt(1)==="="?Xi(g,m)-g:parseFloat(m)-g,m:u&&u<4?Math.round:0},c=Qa.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(gl.test(i)||_)&&(l.e=0),this._pt=l,l},wl=function(t,e,n,i,s,r,o,l,c,h){ne(i)&&(i=i(s||0,t,r));var f=t[e],d=n!=="get"?n:ne(f)?c?t[e.indexOf("set")||!ne(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=ne(f)?c?dp:ru:Cl,m;if(fe(i)&&(~i.indexOf("random(")&&(i=gs(i)),i.charAt(1)==="="&&(m=Xi(d,i)+(Se(d)||0),(m||m===0)&&(i=m))),!h||d!==i||fl)return!isNaN(d*i)&&i!==""?(m=new Ue(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?mp:ou,0,u),c&&(m.fp=c),o&&m.modifier(o,this,t),this._pt=m):(!f&&!(e in t)&&vo(e,i),lp.call(this,t,e,d,i,u,l||Ze.stringFilter,c))},cp=function(t,e,n,i,s){if(ne(t)&&(t=sr(t,s,e,n,i)),!kn(t)||t.style&&t.nodeType||Ae(t)||Nh(t))return fe(t)?sr(t,s,e,n,i):t;var r={},o;for(o in t)r[o]=sr(t[o],s,e,n,i);return r},El=function(t,e,n,i,s,r){var o,l,c,h;if(Xe[t]&&(o=new Xe[t]).init(s,o.rawVars?e[t]:cp(e[t],i,s,r,n),n,i,r)!==!1&&(n._pt=l=new Ue(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==us))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},di,fl,Al=function a(t,e,n){var i=t.vars,s=i.ease,r=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,m=t._dur,p=t._startAt,g=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:g,M=t._overwrite==="auto"&&!dl,x=t.timeline,b=i.easeReverse||f,E,y,A,C,S,D,T,k,U,V,K,W,it;if(x&&(!d||!s)&&(s="none"),t._ease=Gi(s,rr.ease),t._rEase=b&&(Gi(b)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||d&&!i.stagger){if(k=g[0]?mi(g[0]).harness:0,W=k&&i[k.prop],E=fo(i,xl),p&&(p._zTime<0&&p.progress(1),e<0&&h&&o&&!u?p.render(-1,!0):p.revert(h&&m?ao:Ud),p._lazy=0),r){if(gi(t._startAt=ae.set(g,en({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!p&&Ye(l),startAt:null,delay:0,onUpdate:c&&function(){return je(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ye||!o&&!u)&&t._startAt.revert(ao),o&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!p){if(e&&(o=!1),A=en({overwrite:!1,data:"isFromStart",lazy:o&&!p&&Ye(l),immediateRender:o,stagger:0,parent:_},E),W&&(A[k.prop]=W),gi(t._startAt=ae.set(g,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ye?t._startAt.revert(ao):t._startAt.render(-1,!0)),t._zTime=e,!o)a(t._startAt,Bt,Bt);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&Ye(l)||l&&!m,y=0;y<g.length;y++){if(S=g[y],T=S._gsap||yl(g)[y]._gsap,t._ptLookup[y]=V={},al[T.id]&&pi.length&&uo(),K=v===g?y:v.indexOf(S),k&&(U=new k).init(S,W||E,t,K,v)!==!1&&(t._pt=C=new Ue(t._pt,S,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(et){V[et]=C}),U.priority&&(D=1)),!k||W)for(A in E)Xe[A]&&(U=El(A,E,t,K,S,v))?U.priority&&(D=1):V[A]=C=wl.call(t,S,A,"get",E[A],K,v,0,i.stringFilter);t._op&&t._op[y]&&t.kill(S,t._op[y]),M&&t._pt&&(di=t,$t.killTweensOf(S,V,t.globalTime(e)),it=!t.parent,di=0),t._pt&&l&&(al[T.id]=1)}D&&Il(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!it,d&&e<=0&&x.render(fn,!0,!0)},hp=function(t,e,n,i,s,r,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return fl=1,t.vars[e]="+=0",Al(t,o),fl=0,l?or(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+r*h.c,h.c=n-h.s,f.e&&(f.e=ie(n)+Se(f.e)),f.b&&(f.b=h.s+Se(f.b))},up=function(t,e){var n=t[0]?mi(t[0]).harness:0,i=n&&n.aliases,s,r,o,l;if(!i)return e;s=fs({},e);for(r in i)if(r in s)for(l=i[r].split(","),o=l.length;o--;)s[l[o]]=s[r];return s},fp=function(t,e,n,i){var s=e.ease||i||"power1.inOut",r,o;if(Ae(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(r in e)o=n[r]||(n[r]=[]),r==="ease"||o.push({t:parseFloat(t),v:e[r],e:s})},sr=function(t,e,n,i,s){return ne(t)?t.call(e,n,i,s):fe(t)&&~t.indexOf("random(")?gs(t):t},go=vl+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",su={};Oe(go+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return su[a]=1});go=go.split(",");var ae=(function(a){Lh(t,a);function t(n,i,s,r){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=a.call(this,r?i:nr(i))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,m=l.keyframes,p=l.defaults,g=l.scrollTrigger,_=i.parent||$t,v=(Ae(n)||Nh(n)?Jn(n[0]):"length"in i)?[n]:dn(n),M,x,b,E,y,A,C,S;if(o._targets=v.length?yl(v):or("GSAP target "+n+" not found. https://gsap.com",!Ze.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,m||d||oo(c)||oo(h)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(M=o.timeline=new Ee({data:"nested",defaults:p||{},targets:_&&_.data==="nested"?_.vars.targets:v}),M.kill(),M.parent=M._dp=Yn(o),M._start=0,d||oo(c)||oo(h)){if(E=v.length,C=d&&Zh(d),kn(d))for(y in d)~go.indexOf(y)&&(S||(S={}),S[y]=d[y]);for(x=0;x<E;x++)b=fo(i,su),b.stagger=0,D&&(b.easeReverse=D),S&&fs(b,S),A=v[x],b.duration=+sr(c,Yn(o),x,A,v),b.delay=(+sr(h,Yn(o),x,A,v)||0)-o._delay,!d&&E===1&&b.delay&&(o._delay=h=b.delay,o._start+=h,b.delay=0),M.to(A,b,C?C(x,A,v):0),M._ease=Pt.none;M.duration()?c=h=0:o.timeline=0}else if(m){nr(en(M.vars.defaults,{ease:"none"})),M._ease=Gi(m.ease||i.ease||"none");var T=0,k,U,V;if(Ae(m))m.forEach(function(K){return M.to(v,K,">")}),M.duration();else{b={};for(y in m)y==="ease"||y==="easeEach"||fp(y,m[y],b,m.easeEach);for(y in b)for(k=b[y].sort(function(K,W){return K.t-W.t}),T=0,x=0;x<k.length;x++)U=k[x],V={ease:U.e,duration:(U.t-(x?k[x-1].t:0))/100*c},V[y]=U.v,M.to(v,V,T),T+=V.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return u===!0&&!dl&&(di=Yn(o),$t.killTweensOf(v),di=0),zn(_,Yn(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!m&&o._start===Kt(_._time)&&Ye(f)&&Gd(Yn(o))&&_.data!=="nested")&&(o._tTime=-Bt,o.render(Math.max(0,-h)||0)),g&&Wh(Yn(o),g),o}var e=t.prototype;return e.render=function(i,s,r){var o=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Bt&&!h?l:i<Bt?0:i,d,u,m,p,g,_,v,M;if(!c)Wd(this,i,s,r);else if(f!==this._tTime||!i||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,M=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(p*100+i,s,r);if(d=Kt(f%p),f===l?(m=this._repeat,d=c):(g=Kt(f/p),m=~~g,m&&m===g?(d=c,m--):d>c&&(d=c)),_=this._yoyo&&m&1,_&&(d=c-d),g=ds(this._tTime,p),d===o&&!r&&this._initted&&m===g)return this._tTime=f,this;m!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==p&&this._initted&&(this._lock=r=1,this.render(Kt(p*m),!0).invalidate()._lock=0)}if(!this._initted){if(Xh(this,h?i:d,r,s,f))return this._tTime=0,this;if(o!==this._time&&!(r&&this.vars.repeatRefresh&&m!==g))return this;if(c!==this._dur)return this.render(i,s,r)}if(this._rEase){var x=d<o;if(x!==this._inv){var b=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(x?-1:1)/b:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!g&&(je(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),s,r)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&ll(this,i,s,r),je(this,"onUpdate")),this._repeat&&m!==g&&this.vars.onRepeat&&!s&&this.parent&&je(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&ll(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&gi(this,1),!s&&!(h&&!o)&&(f||o||_)&&(je(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,r,o,l){lr||qe.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Al(this,c),h=this._ease(c/this._dur),hp(this,i,s,r,o,h,c,l)?this.resetTo(i,s,r,o,1):(Mo(this,0),this.parent||Gh(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?tr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ye),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,di&&di.vars.overwrite!==!0)._first||tr(this),this.parent&&r!==this.timeline.totalDuration()&&ps(this,this._dur*this.timeline._tDur/r,0,1),this}var o=this._targets,l=i?dn(i):o,c=this._ptLookup,h=this._pt,f,d,u,m,p,g,_;if((!s||s==="all")&&kd(o,l))return s==="all"&&(this._pt=0),tr(this);for(f=this._op=this._op||[],s!=="all"&&(fe(s)&&(p={},Oe(s,function(v){return p[v]=1}),s=p),s=up(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],s==="all"?(f[_]=s,m=d,u={}):(u=f[_]=f[_]||{},m=s);for(p in m)g=d&&d[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&yo(this,g,"_pt"),delete d[p]),u!=="all"&&(u[p]=1)}return this._initted&&!this._pt&&h&&tr(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ir(1,arguments)},t.delayedCall=function(i,s,r,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:o})},t.fromTo=function(i,s,r){return ir(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,r){return $t.killTweensOf(i,s,r)},t})(cr);en(ae.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Oe("staggerTo,staggerFrom,staggerFromTo",function(a){ae[a]=function(){var t=new Ee,e=cl.call(arguments,0);return e.splice(a==="staggerFromTo"?5:4,0,0),t[a].apply(t,e)}});var Cl=function(t,e,n){return t[e]=n},ru=function(t,e,n){return t[e](n)},dp=function(t,e,n,i){return t[e](i.fp,n)},pp=function(t,e,n){return t.setAttribute(e,n)},bo=function(t,e){return ne(t[e])?ru:xo(t[e])&&t.setAttribute?pp:Cl},ou=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},mp=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Rl=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Pl=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},gp=function(t,e,n,i){for(var s=this._pt,r;s;)r=s._next,s.p===i&&s.modifier(t,e,n),s=r},_p=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?yo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},xp=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Il=function(t){for(var e=t._pt,n,i,s,r;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:r)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:r=e,e=n}t._pt=s},Ue=(function(){function a(e,n,i,s,r,o,l,c,h){this.t=n,this.s=s,this.c=r,this.p=i,this.r=o||ou,this.d=l||this,this.set=c||Cl,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=a.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=xp,this.m=n,this.mt=s,this.tween=i},a})();Oe(vl+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return xl[a]=1});tn.TweenMax=tn.TweenLite=ae;tn.TimelineLite=tn.TimelineMax=Ee;$t=new Ee({sortChildren:!1,defaults:rr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ze.stringFilter=bl;var Hi=[],co={},vp=[],Ih=0,yp=0,il=function(t){return(co[t]||vp).map(function(e){return e()})},hr=function(){var t=Date.now(),e=[];t-Ih>2&&(il("matchMediaInit"),Hi.forEach(function(n){var i=n.queries,s=n.conditions,r,o,l,c;for(o in i)r=Bn.matchMedia(i[o]).matches,r&&(l=1),r!==s[o]&&(s[o]=r,c=1);c&&(n.revert(),l&&e.push(n))}),il("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ih=t,il("matchMedia"))},au=(function(){function a(e,n){this.selector=n&&hl(n),this.data=[],this._r=[],this.isReverted=!1,this.id=yp++,e&&this.add(e)}var t=a.prototype;return t.add=function(n,i,s){ne(n)&&(s=i,i=n,n=ne);var r=this,o=function(){var c=Yt,h=r.selector,f;return c&&c!==r&&c.data.push(r),s&&(r.selector=hl(s)),Yt=r,f=i.apply(r,arguments),ne(f)&&r._r.push(f),Yt=c,r.selector=h,r.isReverted=!1,f};return r.last=o,n===ne?o(r,function(l){return r.add(null,l)}):n?r[n]=o:o},t.ignore=function(n){var i=Yt;Yt=null,n(this),Yt=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof ae&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ee?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ae)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var r=Hi.length;r--;)Hi[r].id===this.id&&Hi.splice(r,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(hr):o.removeEventListener("change",hr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},a})(),Sp=(function(){function a(e){this.contexts=[],this.scope=e,Yt&&Yt.data.push(this)}var t=a.prototype;return t.add=function(n,i,s){kn(n)||(n={matches:n});var r=new au(0,s||this.scope),o=r.conditions={},l,c,h;Yt&&!r.selector&&(r.selector=Yt.selector),this.contexts.push(r),i=r.add("onMatch",i),r.queries=n;for(c in n)c==="all"?h=1:(l=Bn.matchMedia(n[c]),l&&(Hi.indexOf(r)<0&&Hi.push(r),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(hr):l.addEventListener("change",hr),(r._mqs||(r._mqs=[])).push(l)));return h&&i(r,function(f){return r.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),_o={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return tu(i)})},timeline:function(t){return new Ee(t)},getTweensOf:function(t,e){return $t.getTweensOf(t,e)},getProperty:function(t,e,n,i){fe(t)&&(t=dn(t)[0]);var s=mi(t||{}).get,r=n?Vh:kh;return n==="native"&&(n=""),t&&(e?r((Xe[e]&&Xe[e].get||s)(t,e,n,i)):function(o,l,c){return r((Xe[o]&&Xe[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=dn(t),t.length>1){var i=t.map(function(h){return Ce.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var r=Xe[e],o=mi(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=r?function(h){var f=new r;us._pt=0,f.init(t,n?h+n:h,us,0,[t]),f.render(1,f),us._pt&&Pl(1,us)}:o.set(t,l);return r?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=Ce.to(t,en((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),r=function(l,c,h){return s.resetTo(e,l,c,h)};return r.tween=s,r},isTweening:function(t){return $t.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Gi(t.ease,rr.ease)),Eh(rr,t||{})},config:function(t){return Eh(Ze,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,r=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Xe[o]&&!tn[o]&&or(e+" effect requires "+o+" plugin.")}),ja[e]=function(o,l,c){return n(dn(o),en(l||{},s),c)},r&&(Ee.prototype[e]=function(o,l,c){return this.add(ja[e](o,kn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Pt[t]=Gi(e)},parseEase:function(t,e){return arguments.length?Gi(t,e):Pt},getById:function(t){return $t.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Ee(t),i,s;for(n.smoothChildTiming=Ye(t.smoothChildTiming),$t.remove(n),n._dp=0,n._time=n._tTime=$t._time,i=$t._first;i;)s=i._next,(e||!(!i._dur&&i instanceof ae&&i.vars.onComplete===i._targets[0]))&&zn(n,i,i._start-i._delay),i=s;return zn($t,n,0),n},context:function(t,e){return t?new au(t,e):Yt},matchMedia:function(t){return new Sp(t)},matchMediaRefresh:function(){return Hi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||hr()},addEventListener:function(t,e){var n=co[t]||(co[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=co[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Qd,wrapYoyo:jd,distribute:Zh,random:Kh,snap:Jh,normalize:$d,getUnit:Se,clamp:Yd,splitColor:eu,toArray:dn,selector:hl,mapRange:Qh,pipe:Jd,unitize:Kd,interpolate:tp,shuffle:Yh},install:Uh,effects:ja,ticker:qe,updateRoot:Ee.updateRoot,plugins:Xe,globalTimeline:$t,core:{PropTween:Ue,globals:Fh,Tween:ae,Timeline:Ee,Animation:cr,getCache:mi,_removeLinkedListItem:yo,reverting:function(){return ye},context:function(t){return t&&Yt&&(Yt.data.push(t),t._ctx=Yt),Yt},suppressOverwrites:function(t){return dl=t}}};Oe("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return _o[a]=ae[a]});qe.add(Ee.updateRoot);us=_o.to({},{duration:0});var Mp=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},bp=function(t,e){var n=t._targets,i,s,r;for(i in e)for(s=n.length;s--;)r=t._ptLookup[s][i],r&&(r=r.d)&&(r._pt&&(r=Mp(r,i)),r&&r.modifier&&r.modifier(e[i],t,n[s],i))},sl=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,r){r._onInit=function(o){var l,c;if(fe(s)&&(l={},Oe(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}bp(o,s)}}}},Ce=_o.registerPlugin({name:"attr",init:function(t,e,n,i,s){var r,o,l;this.tween=n;for(r in e)l=t.getAttribute(r)||"",o=this.add(t,"setAttribute",(l||0)+"",e[r],i,s,0,0,r),o.op=r,o.b=l,this._props.push(r)},render:function(t,e){for(var n=e._pt;n;)ye?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},sl("roundProps",ul),sl("modifiers"),sl("snap",Jh))||_o;ae.version=Ee.version=Ce.version="3.15.1";Oh=1;pl()&&ms();var Tp=Pt.Power0,wp=Pt.Power1,Ep=Pt.Power2,Ap=Pt.Power3,Cp=Pt.Power4,Rp=Pt.Linear,Pp=Pt.Quad,Ip=Pt.Cubic,Lp=Pt.Quart,Dp=Pt.Quint,Np=Pt.Strong,Op=Pt.Elastic,Up=Pt.Back,Fp=Pt.SteppedEase,Bp=Pt.Bounce,zp=Pt.Sine,kp=Pt.Expo,Vp=Pt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var lu,xi,xs,Fl,Ki,Gp,cu,Bl,Hp=function(){return typeof window<"u"},$n={},Ji=180/Math.PI,vs=Math.PI/180,_s=Math.atan2,hu=1e8,zl=/([A-Z])/g,Wp=/(left|right|width|margin|padding|x)/i,Xp=/[\s,\(]\S/,Vn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Dl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},qp=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Yp=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Zp=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Jp=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},xu=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},vu=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Kp=function(t,e,n){return t.style[e]=n},$p=function(t,e,n){return t.style.setProperty(e,n)},Qp=function(t,e,n){return t._gsap[e]=n},jp=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},tm=function(t,e,n,i,s){var r=t._gsap;r.scaleX=r.scaleY=n,r.renderTransform(s,r)},em=function(t,e,n,i,s){var r=t._gsap;r[e]=n,r.renderTransform(s,r)},Qt="transform",Je=Qt+"Origin",nm=function a(t,e){var n=this,i=this.target,s=i.style,r=i._gsap;if(t in $n&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Vn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Kn(i,o)}):this.tfm[t]=r.x?r[t]:Kn(i,t),t===Je&&(this.tfm.zOrigin=r.zOrigin);else return Vn.transform.split(",").forEach(function(o){return a.call(n,o,e)});if(this.props.indexOf(Qt)>=0)return;r.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Je,e,"")),t=Qt}(s||e)&&this.props.push(t,e,s[t])},yu=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},im=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,r;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(zl,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)i[r]=this.tfm[r];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Bl(),(!s||!s.isStart)&&!n[Qt]&&(yu(n),i.zOrigin&&n[Je]&&(n[Je]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Su=function(t,e){var n={target:t,props:[],revert:im,save:nm};return t._gsap||Ce.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Mu,Nl=function(t,e){var n=xi.createElementNS?xi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):xi.createElement(t);return n&&n.style?n:xi.createElement(t)},nn=function a(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(zl,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&a(t,ys(e)||e,1)||""},uu="O,Moz,ms,Ms,Webkit".split(","),ys=function(t,e,n){var i=e||Ki,s=i.style,r=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(uu[r]+t in s););return r<0?null:(r===3?"ms":r>=0?uu[r]:"")+t},Ol=function(){Hp()&&window.document&&(lu=window,xi=lu.document,xs=xi.documentElement,Ki=Nl("div")||{style:{}},Gp=Nl("div"),Qt=ys(Qt),Je=Qt+"Origin",Ki.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Mu=!!ys("perspective"),Bl=Ce.core.reverting,Fl=1)},fu=function(t){var e=t.ownerSVGElement,n=Nl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),xs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),xs.removeChild(n),s},du=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},bu=function(t){var e,n;try{e=t.getBBox()}catch{e=fu(t),n=1}return e&&(e.width||e.height)||n||(e=fu(t)),e&&!e.width&&!e.x&&!e.y?{x:+du(t,["x","cx","x1"])||0,y:+du(t,["y","cy","y1"])||0,width:0,height:0}:e},Tu=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&bu(t))},yi=function(t,e){if(e){var n=t.style,i;e in $n&&e!==Je&&(e=Qt),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(zl,"-$1").toLowerCase())):n.removeAttribute(e)}},vi=function(t,e,n,i,s,r){var o=new Ue(t._pt,e,n,0,1,r?vu:xu);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},pu={deg:1,rad:1,turn:1},sm={grid:1,flex:1},Si=function a(t,e,n,i){var s=parseFloat(n)||0,r=(n+"").trim().substr((s+"").length)||"px",o=Ki.style,l=Wp.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",m,p,g,_;if(i===r||!s||pu[i]||pu[r])return s;if(r!=="px"&&!d&&(s=a(t,e,n,"px")),_=t.getCTM&&Tu(t),(u||r==="%")&&($n[e]||~e.indexOf("adius")))return m=_?t.getBBox()[l?"width":"height"]:t[h],ie(u?s/m*f:s/100*m);if(o[l?"width":"height"]=f+(d?r:i),p=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===xi||!p.appendChild)&&(p=xi.body),g=p._gsap,g&&u&&g.width&&l&&g.time===qe.time&&!g.uncache)return ie(s/g.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,m=t[h],v?t.style[e]=v:yi(t,e)}else(u||r==="%")&&!sm[nn(p,"display")]&&(o.position=nn(t,"position")),p===t&&(o.position="static"),p.appendChild(Ki),m=Ki[h],p.removeChild(Ki),o.position="absolute";return l&&u&&(g=mi(p),g.time=qe.time,g.width=p[h]),ie(d?m*s/f:m&&s?f/m*s:0)},Kn=function(t,e,n,i){var s;return Fl||Ol(),e in Vn&&e!=="transform"&&(e=Vn[e],~e.indexOf(",")&&(e=e.split(",")[0])),$n[e]&&e!=="transform"?(s=pr(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:wo(nn(t,Je))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=To[e]&&To[e](t,e,n)||nn(t,e)||Sl(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Si(t,e,s,n)+n:s},rm=function(t,e,n,i){if(!n||n==="none"){var s=ys(e,t,1),r=s&&nn(t,s,1);r&&r!==n?(e=s,n=r):e==="borderColor"&&(n=nn(t,"borderTopColor"))}var o=new Ue(this._pt,t.style,e,0,1,Rl),l=0,c=0,h,f,d,u,m,p,g,_,v,M,x,b;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=nn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=t.style[e],t.style[e]=i,i=nn(t,e)||i,p?t.style[e]=p:yi(t,e)),h=[n,i],bl(h),n=h[0],i=h[1],d=n.match(Wi)||[],b=i.match(Wi)||[],b.length){for(;f=Wi.exec(i);)g=f[0],v=i.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),g!==(p=d[c++]||"")&&(u=parseFloat(p)||0,x=p.substr((u+"").length),g.charAt(1)==="="&&(g=Xi(u,g)+x),_=parseFloat(g),M=g.substr((_+"").length),l=Wi.lastIndex-M.length,M||(M=M||Ze.units[e]||x,l===i.length&&(i+=M,o.e+=M)),x!==M&&(u=Si(t,e,p,M)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:u,c:_-u,m:m&&m<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?vu:xu;return gl.test(i)&&(o.e=0),this._pt=o,o},mu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},om=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=mu[n]||n,e[1]=mu[i]||i,e.join(" ")},am=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,r=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],$n[o]&&(l=1,o=o==="transformOrigin"?Je:Qt),yi(n,o);l&&(yi(n,Qt),r&&(r.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",pr(n,1),r.uncache=1,yu(i)))}},To={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var r=t._pt=new Ue(t._pt,e,n,0,0,am);return r.u=i,r.pr=-10,r.tween=s,t._props.push(n),1}}},dr=[1,0,0,1,0,0],wu={},Eu=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},gu=function(t){var e=nn(t,Qt);return Eu(e)?dr:e.substr(7).match(ml).map(ie)},kl=function(t,e){var n=t._gsap||mi(t),i=t.style,s=gu(t),r,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?dr:s):(s===dr&&!t.offsetParent&&t!==xs&&!n.svg&&(l=i.display,i.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,xs.appendChild(t)),s=gu(t),l?i.display=l:yi(t,"display"),c&&(o?r.insertBefore(t,o):r?r.appendChild(t):xs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ul=function(t,e,n,i,s,r){var o=t._gsap,l=s||kl(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,u=l[0],m=l[1],p=l[2],g=l[3],_=l[4],v=l[5],M=e.split(" "),x=parseFloat(M[0])||0,b=parseFloat(M[1])||0,E,y,A,C;n?l!==dr&&(y=u*g-m*p)&&(A=x*(g/y)+b*(-p/y)+(p*v-g*_)/y,C=x*(-m/y)+b*(u/y)-(u*v-m*_)/y,x=A,b=C):(E=bu(t),x=E.x+(~M[0].indexOf("%")?x/100*E.width:x),b=E.y+(~(M[1]||M[0]).indexOf("%")?b/100*E.height:b)),i||i!==!1&&o.smooth?(_=x-c,v=b-h,o.xOffset=f+(_*u+v*p)-_,o.yOffset=d+(_*m+v*g)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=b,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Je]="0px 0px",r&&(vi(r,o,"xOrigin",c,x),vi(r,o,"yOrigin",h,b),vi(r,o,"xOffset",f,o.xOffset),vi(r,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+b)},pr=function(t,e){var n=t._gsap||new Tl(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,r="px",o="deg",l=getComputedStyle(t),c=nn(t,Je)||"0",h,f,d,u,m,p,g,_,v,M,x,b,E,y,A,C,S,D,T,k,U,V,K,W,it,et,w,X,P,O,z,H;return h=f=d=p=g=_=v=M=x=0,u=m=1,n.svg=!!(t.getCTM&&Tu(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Qt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qt]!=="none"?l[Qt]:"")),i.scale=i.rotate=i.translate="none"),y=kl(t,n.svg),n.svg&&(n.uncache?(it=t.getBBox(),c=n.xOrigin-it.x+"px "+(n.yOrigin-it.y)+"px",W=""):W=!e&&t.getAttribute("data-svg-origin"),Ul(t,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,y)),b=n.xOrigin||0,E=n.yOrigin||0,y!==dr&&(D=y[0],T=y[1],k=y[2],U=y[3],h=V=y[4],f=K=y[5],y.length===6?(u=Math.sqrt(D*D+T*T),m=Math.sqrt(U*U+k*k),p=D||T?_s(T,D)*Ji:0,v=k||U?_s(k,U)*Ji+p:0,v&&(m*=Math.abs(Math.cos(v*vs))),n.svg&&(h-=b-(b*D+E*k),f-=E-(b*T+E*U))):(H=y[6],O=y[7],w=y[8],X=y[9],P=y[10],z=y[11],h=y[12],f=y[13],d=y[14],A=_s(H,P),g=A*Ji,A&&(C=Math.cos(-A),S=Math.sin(-A),W=V*C+w*S,it=K*C+X*S,et=H*C+P*S,w=V*-S+w*C,X=K*-S+X*C,P=H*-S+P*C,z=O*-S+z*C,V=W,K=it,H=et),A=_s(-k,P),_=A*Ji,A&&(C=Math.cos(-A),S=Math.sin(-A),W=D*C-w*S,it=T*C-X*S,et=k*C-P*S,z=U*S+z*C,D=W,T=it,k=et),A=_s(T,D),p=A*Ji,A&&(C=Math.cos(A),S=Math.sin(A),W=D*C+T*S,it=V*C+K*S,T=T*C-D*S,K=K*C-V*S,D=W,V=it),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,_=180-_),u=ie(Math.sqrt(D*D+T*T+k*k)),m=ie(Math.sqrt(K*K+H*H)),A=_s(V,K),v=Math.abs(A)>2e-4?A*Ji:0,x=z?1/(z<0?-z:z):0),n.svg&&(W=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Eu(nn(t,Qt)),W&&t.setAttribute("transform",W))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(u*=-1,v+=p<=0?180:-180,p+=p<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+r,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+r,n.z=d+r,n.scaleX=ie(u),n.scaleY=ie(m),n.rotation=ie(p)+o,n.rotationX=ie(g)+o,n.rotationY=ie(_)+o,n.skewX=v+o,n.skewY=M+o,n.transformPerspective=x+r,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Je]=wo(c)),n.xOffset=n.yOffset=0,n.force3D=Ze.force3D,n.renderTransform=n.svg?cm:Mu?Au:lm,n.uncache=0,n},wo=function(t){return(t=t.split(" "))[0]+" "+t[1]},Ll=function(t,e,n){var i=Se(e);return ie(parseFloat(e)+parseFloat(Si(t,"x",n+"px",i)))+i},lm=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Au(t,e)},Yi="0deg",fr="0px",Zi=") ",Au=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,m=n.scaleX,p=n.scaleY,g=n.transformPerspective,_=n.force3D,v=n.target,M=n.zOrigin,x="",b=_==="auto"&&t&&t!==1||_===!0;if(M&&(f!==Yi||h!==Yi)){var E=parseFloat(h)*vs,y=Math.sin(E),A=Math.cos(E),C;E=parseFloat(f)*vs,C=Math.cos(E),r=Ll(v,r,y*C*-M),o=Ll(v,o,-Math.sin(E)*-M),l=Ll(v,l,A*C*-M+M)}g!==fr&&(x+="perspective("+g+Zi),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(b||r!==fr||o!==fr||l!==fr)&&(x+=l!==fr||b?"translate3d("+r+", "+o+", "+l+") ":"translate("+r+", "+o+Zi),c!==Yi&&(x+="rotate("+c+Zi),h!==Yi&&(x+="rotateY("+h+Zi),f!==Yi&&(x+="rotateX("+f+Zi),(d!==Yi||u!==Yi)&&(x+="skew("+d+", "+u+Zi),(m!==1||p!==1)&&(x+="scale("+m+", "+p+Zi),v.style[Qt]=x||"translate(0, 0)"},cm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,m=n.xOrigin,p=n.yOrigin,g=n.xOffset,_=n.yOffset,v=n.forceCSS,M=parseFloat(r),x=parseFloat(o),b,E,y,A,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=vs,c*=vs,b=Math.cos(l)*f,E=Math.sin(l)*f,y=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=vs,C=Math.tan(c-h),C=Math.sqrt(1+C*C),y*=C,A*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),b*=C,E*=C)),b=ie(b),E=ie(E),y=ie(y),A=ie(A)):(b=f,A=d,E=y=0),(M&&!~(r+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(M=Si(u,"x",r,"px"),x=Si(u,"y",o,"px")),(m||p||g||_)&&(M=ie(M+m-(m*b+p*y)+g),x=ie(x+p-(m*E+p*A)+_)),(i||s)&&(C=u.getBBox(),M=ie(M+i/100*C.width),x=ie(x+s/100*C.height)),C="matrix("+b+","+E+","+y+","+A+","+M+","+x+")",u.setAttribute("transform",C),v&&(u.style[Qt]=C)},hm=function(t,e,n,i,s){var r=360,o=fe(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ji:1),c=l-i,h=i+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=r,c!==c%(r/2)&&(c+=c<0?r:-r)),f==="cw"&&c<0?c=(c+r*hu)%r-~~(c/r)*r:f==="ccw"&&c>0&&(c=(c-r*hu)%r-~~(c/r)*r)),t._pt=d=new Ue(t._pt,e,n,i,c,qp),d.e=h,d.u="deg",t._props.push(n),d},_u=function(t,e){for(var n in e)t[n]=e[n];return t},um=function(t,e,n){var i=_u({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",r=n.style,o,l,c,h,f,d,u,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),r[Qt]=e,o=pr(n,1),yi(n,Qt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Qt],r[Qt]=e,o=pr(n,1),r[Qt]=c);for(l in $n)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(u=Se(c),m=Se(h),f=u!==m?Si(n,l,c,m):parseFloat(c),d=parseFloat(h),t._pt=new Ue(t._pt,o,l,f,d-f,Dl),t._pt.u=m||0,t._props.push(l));_u(o,i)};Oe("padding,margin,Width,Radius",function(a,t){var e="Top",n="Right",i="Bottom",s="Left",r=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?a+o:"border"+o+a});To[t>1?"border"+a:a]=function(o,l,c,h,f){var d,u;if(arguments.length<4)return d=r.map(function(m){return Kn(o,m,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},r.forEach(function(m,p){return u[m]=d[p]=d[p]||d[(p-1)/2|0]}),o.init(l,u,f)}});var Vl={name:"css",register:Ol,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var r=this._props,o=t.style,l=n.vars.startAt,c,h,f,d,u,m,p,g,_,v,M,x,b,E,y,A,C;Fl||Ol(),this.styles=this.styles||Su(t),A=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(h=e[p],!(Xe[p]&&El(p,e,n,i,t,s)))){if(u=typeof h,m=To[p],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=gs(h)),m)m(this,t,p,h,n)&&(y=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),h+="",Zn.lastIndex=0,Zn.test(c)||(g=Se(c),_=Se(h),_?g!==_&&(c=Si(t,p,c,_)+_):g&&(h+=g)),this.add(o,"setProperty",c,h,i,s,0,0,p),r.push(p),A.push(p,0,o[p]);else if(u!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,t,s):l[p],fe(c)&&~c.indexOf("random(")&&(c=gs(c)),Se(c+"")||c==="auto"||(c+=Ze.units[p]||Se(Kn(t,p))||""),(c+"").charAt(1)==="="&&(c=Kn(t,p))):c=Kn(t,p),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),p in Vn&&(p==="autoAlpha"&&(d===1&&Kn(t,"visibility")==="hidden"&&f&&(d=0),A.push("visibility",0,o.visibility),vi(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),p!=="scale"&&p!=="transform"&&(p=Vn[p],~p.indexOf(",")&&(p=p.split(",")[0]))),M=p in $n,M){if(this.styles.save(p),C=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=nn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var S=t.style.perspective;t.style.perspective=h,h=nn(t,"perspective"),S?t.style.perspective=S:yi(t,"perspective")}f=parseFloat(h)}if(x||(b=t._gsap,b.renderTransform&&!e.parseTransform||pr(t,e.parseTransform),E=e.smoothOrigin!==!1&&b.smooth,x=this._pt=new Ue(this._pt,o,Qt,0,1,b.renderTransform,b,0,-1),x.dep=1),p==="scale")this._pt=new Ue(this._pt,b,"scaleY",b.scaleY,(v?Xi(b.scaleY,v+f):f)-b.scaleY||0,Dl),this._pt.u=0,r.push("scaleY",p),p+="X";else if(p==="transformOrigin"){A.push(Je,0,o[Je]),h=om(h),b.svg?Ul(t,h,0,E,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==b.zOrigin&&vi(this,b,"zOrigin",b.zOrigin,_),vi(this,o,p,wo(c),wo(h)));continue}else if(p==="svgOrigin"){Ul(t,h,1,E,0,this);continue}else if(p in wu){hm(this,b,p,d,v?Xi(d,v+h):h);continue}else if(p==="smoothOrigin"){vi(this,b,"smooth",b.smooth,h);continue}else if(p==="force3D"){b[p]=h;continue}else if(p==="transform"){um(this,h,t);continue}}else p in o||(p=ys(p)||p);if(M||(f||f===0)&&(d||d===0)&&!Xp.test(h)&&p in o)g=(c+"").substr((d+"").length),f||(f=0),_=Se(h)||(p in Ze.units?Ze.units[p]:g),g!==_&&(d=Si(t,p,c,_)),this._pt=new Ue(this._pt,M?b:o,p,d,(v?Xi(d,v+f):f)-d,!M&&(_==="px"||p==="zIndex")&&e.autoRound!==!1?Jp:Dl),this._pt.u=_||0,M&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=Zp):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Yp);else if(p in o)rm.call(this,t,p,c,v?v+h:h);else if(p in t)this.add(t,p,c||t[p],v?v+h:h,i,s);else if(p!=="parseTransform"){vo(p,h);continue}M||(p in o?A.push(p,0,o[p]):typeof t[p]=="function"?A.push(p,2,t[p]()):A.push(p,1,c||t[p])),r.push(p)}}y&&Il(this)},render:function(t,e){if(e.tween._time||!Bl())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Kn,aliases:Vn,getSetter:function(t,e,n){var i=Vn[e];return i&&i.indexOf(",")<0&&(e=i),e in $n&&e!==Je&&(t._gsap.x||Kn(t,"x"))?n&&cu===n?e==="scale"?jp:Qp:(cu=n||{})&&(e==="scale"?tm:em):t.style&&!xo(t.style[e])?Kp:~e.indexOf("-")?$p:bo(t,e)},core:{_removeProperty:yi,_getMatrix:kl}};Ce.utils.checkPrefix=ys;Ce.core.getStyleSaver=Su;(function(a,t,e,n){var i=Oe(a+","+t+","+e,function(s){$n[s]=1});Oe(t,function(s){Ze.units[s]="deg",wu[s]=1}),Vn[i[13]]=a+","+t,Oe(n,function(s){var r=s.split(":");Vn[r[1]]=i[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Oe("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){Ze.units[a]="px"});Ce.registerPlugin(Vl);var Ss=Ce.registerPlugin(Vl)||Ce,Px=Ss.core.Tween;function Cu(a,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(a,n.key,n)}}function fm(a,t,e){return t&&Cu(a.prototype,t),e&&Cu(a,e),a}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Me,Co,dm,Ke,Mi,bi,bs,Pu,$i,Ts,Iu,Qn,An,Lu,Du=function(){return Me||typeof window<"u"&&(Me=window.gsap)&&Me.registerPlugin&&Me},Nu=1,Ms=[],yt=[],Cn=[],gr=Date.now,Gl=function(t,e){return e},pm=function(){var t=Ts.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,yt),i.push.apply(i,Cn),yt=n,Cn=i,Gl=function(r,o){return e[r](o)}},ti=function(t,e){return~Cn.indexOf(t)&&Cn[Cn.indexOf(t)+1][e]},_r=function(t){return!!~Iu.indexOf(t)},Be=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Fe=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Eo="scrollLeft",Ao="scrollTop",Hl=function(){return Qn&&Qn.isPressed||yt.cache++},Ro=function(t,e){var n=function i(s){if(s||s===0){Nu&&Ke.history.scrollRestoration!=="manual"&&(Ke.history.scrollRestoration="manual");var r=Qn&&Qn.isPressed;s=i.v=Math.round(s)||(Qn&&Qn.iOS?1:0),t(s),i.cacheID=yt.cache,r&&Gl("ss",s)}else(e||yt.cache!==i.cacheID||Gl("ref"))&&(i.cacheID=yt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Re={s:Eo,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ro(function(a){return arguments.length?Ke.scrollTo(a,le.sc()):Ke.pageXOffset||Mi[Eo]||bi[Eo]||bs[Eo]||0})},le={s:Ao,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Re,sc:Ro(function(a){return arguments.length?Ke.scrollTo(Re.sc(),a):Ke.pageYOffset||Mi[Ao]||bi[Ao]||bs[Ao]||0})},ze=function(t,e){return(e&&e._ctx&&e._ctx.selector||Me.utils.toArray)(t)[0]||(typeof t=="string"&&Me.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},mm=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},jn=function(t,e){var n=e.s,i=e.sc;_r(t)&&(t=Mi.scrollingElement||bi);var s=yt.indexOf(t),r=i===le.sc?1:2;!~s&&(s=yt.push(t)-1),yt[s+r]||Be(t,"scroll",Hl);var o=yt[s+r],l=o||(yt[s+r]=Ro(ti(t,n),!0)||(_r(t)?i:Ro(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=Me.getProperty(t,"scrollBehavior")==="smooth"),l},Po=function(t,e,n){var i=t,s=t,r=gr(),o=r,l=e||50,c=Math.max(500,l*3),h=function(m,p){var g=gr();p||g-r>l?(s=i,i=m,o=r,r=g):n?i+=m:i=s+(m-s)/(g-o)*(r-o)},f=function(){s=i=n?0:i,o=r=0},d=function(m){var p=o,g=s,_=gr();return(m||m===0)&&m!==i&&h(m),r===o||_-o>c?0:(i+(n?g:-g))/((n?_:r)-p)*1e3};return{update:h,reset:f,getVelocity:d}},mr=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Ru=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Ou=function(){Ts=Me.core.globals().ScrollTrigger,Ts&&Ts.core&&pm()},Uu=function(t){return Me=t||Du(),!Co&&Me&&typeof document<"u"&&document.body&&(Ke=window,Mi=document,bi=Mi.documentElement,bs=Mi.body,Iu=[Ke,Mi,bi,bs],dm=Me.utils.clamp,Lu=Me.core.context||function(){},$i="onpointerenter"in bs?"pointer":"mouse",Pu=se.isTouch=Ke.matchMedia&&Ke.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ke||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,An=se.eventTypes=("ontouchstart"in bi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in bi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Nu=0},500),Co=1),Ts||Ou(),Co};Re.op=le;yt.cache=0;var se=(function(){function a(e){this.init(e)}var t=a.prototype;return t.init=function(n){Co||Uu(Me)||console.warn("Please gsap.registerPlugin(Observer)"),Ts||Ou();var i=n.tolerance,s=n.dragMinimum,r=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,m=n.wheelSpeed,p=n.event,g=n.onDragStart,_=n.onDragEnd,v=n.onDrag,M=n.onPress,x=n.onRelease,b=n.onRight,E=n.onLeft,y=n.onUp,A=n.onDown,C=n.onChangeX,S=n.onChangeY,D=n.onChange,T=n.onToggleX,k=n.onToggleY,U=n.onHover,V=n.onHoverEnd,K=n.onMove,W=n.ignoreCheck,it=n.isNormalizer,et=n.onGestureStart,w=n.onGestureEnd,X=n.onWheel,P=n.onEnable,O=n.onDisable,z=n.onClick,H=n.scrollSpeed,R=n.capture,N=n.allowClicks,G=n.lockAxis,ct=n.onLockAxis;this.target=o=ze(o)||bi,this.vars=n,u&&(u=Me.utils.toArray(u)),i=i||1e-9,s=s||0,m=m||1,H=H||1,r=r||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ke.getComputedStyle(bs).lineHeight)||22);var Q,ot,lt,F,J,rt,Ut,L=this,_t=0,wt=0,q=n.passive||!h&&n.passive!==!1,B=jn(o,Re),st=jn(o,le),xt=B(),Gt=st(),At=~r.indexOf("touch")&&!~r.indexOf("pointer")&&An[0]==="pointerdown",Zt=_r(o),Lt=o.ownerDocument||Mi,Ft=[0,0,0],Y=[0,0,0],Z=0,ut=function(){return Z=gr()},St=function(ht,Dt){return(L.event=ht)&&u&&mm(ht.target,u)||Dt&&At&&ht.pointerType!=="touch"||W&&W(ht,Dt)},Ht=function(){L._vx.reset(),L._vy.reset(),ot.pause(),f&&f(L)},zt=function(){var ht=L.deltaX=Ru(Ft),Dt=L.deltaY=Ru(Y),$=Math.abs(ht)>=i,mt=Math.abs(Dt)>=i;D&&($||mt)&&D(L,ht,Dt,Ft,Y),$&&(b&&L.deltaX>0&&b(L),E&&L.deltaX<0&&E(L),C&&C(L),T&&L.deltaX<0!=_t<0&&T(L),_t=L.deltaX,Ft[0]=Ft[1]=Ft[2]=0),mt&&(A&&L.deltaY>0&&A(L),y&&L.deltaY<0&&y(L),S&&S(L),k&&L.deltaY<0!=wt<0&&k(L),wt=L.deltaY,Y[0]=Y[1]=Y[2]=0),(F||lt)&&(K&&K(L),lt&&(g&&lt===1&&g(L),v&&v(L),lt=0),F=!1),rt&&!(rt=!1)&&ct&&ct(L),J&&(X(L),J=!1),Q=0},$e=function(ht,Dt,$){Ft[$]+=ht,Y[$]+=Dt,L._vx.update(ht),L._vy.update(Dt),c?Q||(Q=requestAnimationFrame(zt)):zt()},Nn=function(ht,Dt){G&&!Ut&&(L.axis=Ut=Math.abs(ht)>Math.abs(Dt)?"x":"y",rt=!0),Ut!=="y"&&(Ft[2]+=ht,L._vx.update(ht,!0)),Ut!=="x"&&(Y[2]+=Dt,L._vy.update(Dt,!0)),c?Q||(Q=requestAnimationFrame(zt)):zt()},hn=function(ht){if(!St(ht,1)){ht=mr(ht,h);var Dt=ht.clientX,$=ht.clientY,mt=Dt-L.x,at=$-L.y,gt=L.isDragging;L.x=Dt,L.y=$,(gt||(mt||at)&&(Math.abs(L.startX-Dt)>=s||Math.abs(L.startY-$)>=s))&&(lt||(lt=gt?2:1),gt||(L.isDragging=!0),Nn(mt,at))}},Fi=L.onPress=function(vt){St(vt,1)||vt&&vt.button||(L.axis=Ut=null,ot.pause(),L.isPressed=!0,vt=mr(vt),_t=wt=0,L.startX=L.x=vt.clientX,L.startY=L.y=vt.clientY,L._vx.reset(),L._vy.reset(),Be(it?o:Lt,An[1],hn,q,!0),L.deltaX=L.deltaY=0,M&&M(L))},Et=L.onRelease=function(vt){if(!St(vt,1)){Fe(it?o:Lt,An[1],hn,!0);var ht=!isNaN(L.y-L.startY),Dt=L.isDragging,$=Dt&&(Math.abs(L.x-L.startX)>3||Math.abs(L.y-L.startY)>3),mt=mr(vt);!$&&ht&&(L._vx.reset(),L._vy.reset(),h&&N&&Me.delayedCall(.08,function(){if(gr()-Z>300&&!vt.defaultPrevented){if(vt.target.click)vt.target.click();else if(Lt.createEvent){var at=Lt.createEvent("MouseEvents");at.initMouseEvent("click",!0,!0,Ke,1,mt.screenX,mt.screenY,mt.clientX,mt.clientY,!1,!1,!1,!1,0,null),vt.target.dispatchEvent(at)}}})),L.isDragging=L.isGesturing=L.isPressed=!1,f&&Dt&&!it&&ot.restart(!0),lt&&zt(),_&&Dt&&_(L),x&&x(L,$)}},Bi=function(ht){return ht.touches&&ht.touches.length>1&&(L.isGesturing=!0)&&et(ht,L.isDragging)},bn=function(){return(L.isGesturing=!1)||w(L)},Tn=function(ht){if(!St(ht)){var Dt=B(),$=st();$e((Dt-xt)*H,($-Gt)*H,1),xt=Dt,Gt=$,f&&ot.restart(!0)}},wn=function(ht){if(!St(ht)){ht=mr(ht,h),X&&(J=!0);var Dt=(ht.deltaMode===1?l:ht.deltaMode===2?Ke.innerHeight:1)*m;$e(ht.deltaX*Dt,ht.deltaY*Dt,0),f&&!it&&ot.restart(!0)}},zi=function(ht){if(!St(ht)){var Dt=ht.clientX,$=ht.clientY,mt=Dt-L.x,at=$-L.y;L.x=Dt,L.y=$,F=!0,f&&ot.restart(!0),(mt||at)&&Nn(mt,at)}},hs=function(ht){L.event=ht,U(L)},qn=function(ht){L.event=ht,V(L)},$s=function(ht){return St(ht)||mr(ht,h)&&z(L)};ot=L._dc=Me.delayedCall(d||.25,Ht).pause(),L.deltaX=L.deltaY=0,L._vx=Po(0,50,!0),L._vy=Po(0,50,!0),L.scrollX=B,L.scrollY=st,L.isDragging=L.isGesturing=L.isPressed=!1,Lu(this),L.enable=function(vt){return L.isEnabled||(Be(Zt?Lt:o,"scroll",Hl),r.indexOf("scroll")>=0&&Be(Zt?Lt:o,"scroll",Tn,q,R),r.indexOf("wheel")>=0&&Be(o,"wheel",wn,q,R),(r.indexOf("touch")>=0&&Pu||r.indexOf("pointer")>=0)&&(Be(o,An[0],Fi,q,R),Be(Lt,An[2],Et),Be(Lt,An[3],Et),N&&Be(o,"click",ut,!0,!0),z&&Be(o,"click",$s),et&&Be(Lt,"gesturestart",Bi),w&&Be(Lt,"gestureend",bn),U&&Be(o,$i+"enter",hs),V&&Be(o,$i+"leave",qn),K&&Be(o,$i+"move",zi)),L.isEnabled=!0,L.isDragging=L.isGesturing=L.isPressed=F=lt=!1,L._vx.reset(),L._vy.reset(),xt=B(),Gt=st(),vt&&vt.type&&Fi(vt),P&&P(L)),L},L.disable=function(){L.isEnabled&&(Ms.filter(function(vt){return vt!==L&&_r(vt.target)}).length||Fe(Zt?Lt:o,"scroll",Hl),L.isPressed&&(L._vx.reset(),L._vy.reset(),Fe(it?o:Lt,An[1],hn,!0)),Fe(Zt?Lt:o,"scroll",Tn,R),Fe(o,"wheel",wn,R),Fe(o,An[0],Fi,R),Fe(Lt,An[2],Et),Fe(Lt,An[3],Et),Fe(o,"click",ut,!0),Fe(o,"click",$s),Fe(Lt,"gesturestart",Bi),Fe(Lt,"gestureend",bn),Fe(o,$i+"enter",hs),Fe(o,$i+"leave",qn),Fe(o,$i+"move",zi),L.isEnabled=L.isPressed=L.isDragging=!1,O&&O(L))},L.kill=L.revert=function(){L.disable();var vt=Ms.indexOf(L);vt>=0&&Ms.splice(vt,1),Qn===L&&(Qn=0)},Ms.push(L),it&&_r(o)&&(Qn=L),L.enable(p)},fm(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();se.version="3.15.1";se.create=function(a){return new se(a)};se.register=Uu;se.getAll=function(){return Ms.slice()};se.getById=function(a){return Ms.filter(function(t){return t.vars.id===a})[0]};Du()&&Me.registerPlugin(se);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var nt,Cs,bt,Ot,on,Nt,ic,qo,Pr,Tr,vr,Io,Pe,Jo,Kl,Ve,Fu,Bu,Rs,tf,Wl,ef,ke,$l,nf,sf,Ti,Ql,sc,Ps,rc,wi,jl,Xl,Lo=1,Ie=Date.now,ql=Ie(),gn=0,yr=0,zu=function(t,e,n){var i=rn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},ku=function(t,e){return e&&(!rn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},gm=function a(){return yr&&requestAnimationFrame(a)},Vu=function(){return Jo=1},Gu=function(){return Jo=0},Gn=function(t){return t},Sr=function(t){return Math.round(t*1e5)/1e5||0},rf=function(){return typeof window<"u"},of=function(){return nt||rf()&&(nt=window.gsap)&&nt.registerPlugin&&nt},is=function(t){return!!~ic.indexOf(t)},af=function(t){return(t==="Height"?rc:bt["inner"+t])||on["client"+t]||Nt["client"+t]},lf=function(t){return ti(t,"getBoundingClientRect")||(is(t)?function(){return Xo.width=bt.innerWidth,Xo.height=rc,Xo}:function(){return ei(t)})},_m=function(t,e,n){var i=n.d,s=n.d2,r=n.a;return(r=ti(t,"getBoundingClientRect"))?function(){return r()[i]}:function(){return(e?af(s):t["client"+s])||0}},xm=function(t,e){return!e||~Cn.indexOf(t)?lf(t):function(){return Xo}},Hn=function(t,e){var n=e.s,i=e.d2,s=e.d,r=e.a;return Math.max(0,(n="scroll"+i)&&(r=ti(t,n))?r()-lf(t)()[s]:is(t)?(on[n]||Nt[n])-af(i):t[n]-t["offset"+i])},Do=function(t,e){for(var n=0;n<Rs.length;n+=3)(!e||~e.indexOf(Rs[n+1]))&&t(Rs[n],Rs[n+1],Rs[n+2])},rn=function(t){return typeof t=="string"},Le=function(t){return typeof t=="function"},Mr=function(t){return typeof t=="number"},Qi=function(t){return typeof t=="object"},xr=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},ws=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Es=Math.abs,cf="left",hf="top",oc="right",ac="bottom",ts="width",es="height",wr="Right",Er="Left",Ar="Top",Cr="Bottom",ce="padding",pn="margin",Ls="Width",lc="Height",de="px",mn=function(t){return bt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},vm=function(t){var e=mn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Hu=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ei=function(t,e){var n=e&&mn(t)[Kl]!=="matrix(1, 0, 0, 1, 0, 0)"&&nt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Yo=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},uf=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},ym=function(t){return function(e){return nt.utils.snap(uf(t),e)}},cc=function(t){var e=nt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,r){r===void 0&&(r=.001);var o;if(!s)return e(i);if(s>0){for(i-=r,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=r;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,r){r===void 0&&(r=.001);var o=e(i);return!s||Math.abs(o-i)<r||o-i<0==s<0?o:e(s<0?i-t:i+t)}},Sm=function(t){return function(e,n){return cc(uf(t))(e,n.direction)}},No=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},ge=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},me=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Oo=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Wu={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Uo={toggleActions:"play",anticipatePin:0},Zo={top:0,left:0,center:.5,bottom:1,right:1},Vo=function(t,e){if(rn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Zo?Zo[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fo=function(t,e,n,i,s,r,o,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,m=Ot.createElement("div"),p=is(n)||ti(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,_=p?Nt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,M=v?c:h,x="border-color:"+M+";font-size:"+f+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(x+=(i===le?oc:ac)+":"+(r+parseFloat(d))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=x,m.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],Go(m,0,i,v),m},Go=function(t,e,n,i){var s={display:"block"},r=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+r+Ls]=1,s["border"+o+Ls]=0,s[n.p]=e+"px",nt.set(t,s)},Mt=[],tc={},Ir,Xu=function(){return Ie()-gn>34&&(Ir||(Ir=requestAnimationFrame(ni)))},As=function(){(!ke||!ke.isPressed||ke.startX>Nt.clientWidth)&&(yt.cache++,ke?Ir||(Ir=requestAnimationFrame(ni)):ni(),gn||rs("scrollStart"),gn=Ie())},Yl=function(){sf=bt.innerWidth,nf=bt.innerHeight},br=function(t){yt.cache++,(t===!0||!Pe&&!ef&&!Ot.fullscreenElement&&!Ot.webkitFullscreenElement&&(!$l||sf!==bt.innerWidth||Math.abs(bt.innerHeight-nf)>bt.innerHeight*.25))&&qo.restart(!0)},ss={},Mm=[],ff=function a(){return me(pt,"scrollEnd",a)||ji(!0)},rs=function(t){return ss[t]&&ss[t].map(function(e){return e()})||Mm},sn=[],df=function(t){for(var e=0;e<sn.length;e+=5)(!t||sn[e+4]&&sn[e+4].query===t)&&(sn[e].style.cssText=sn[e+1],sn[e].getBBox&&sn[e].setAttribute("transform",sn[e+2]||""),sn[e+3].uncache=1)},pf=function(){yt.cache++,yt.forEach(function(t){return Le(t)&&(t.rec=t())})},hc=function(t,e){var n;for(Ve=0;Ve<Mt.length;Ve++)n=Mt[Ve],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));wi=!0,e&&df(e),e||rs("revert")},mf=function(t,e){yt.cache++,(e||!Ge)&&yt.forEach(function(n){return Le(n)&&n.cacheID++&&(n.rec=0)}),rn(t)&&(sc=t,bt.history.scrollRestoration!==t&&(bt.history.scrollRestoration=t))},Ge,ns=0,qu,bm=function(){if(qu!==ns){var t=qu=ns;requestAnimationFrame(function(){return t===ns&&ji(!0)})}},gf=function(){Nt.appendChild(Ps),rc=!ke&&Ps.offsetHeight||bt.innerHeight,Nt.removeChild(Ps)},Yu=function(t){return Pr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},ji=function(t,e){if(on=Ot.documentElement,Nt=Ot.body,ic=[bt,Ot,on,Nt],gn&&!t&&!wi){ge(pt,"scrollEnd",ff);return}gf(),Ge=pt.isRefreshing=!0,wi||pf();var n=rs("refreshInit");tf&&pt.sort(),e||hc(),yt.forEach(function(i){Le(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Mt.slice(0).forEach(function(i){return i.refresh()}),wi=!1,Mt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",r=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-r),i.refresh()}}),jl=1,Yu(!0),Mt.forEach(function(i){var s=Hn(i.scroller,i._dir),r=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(r||o)&&i.setPositions(o?s-1:i.start,r?Math.max(o?s:i.start+1,s):i.end,!0)}),Yu(!1),jl=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),yt.forEach(function(i){Le(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),mf(sc,1),qo.pause(),ns++,Ge=2,ni(2),Mt.forEach(function(i){return Le(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Ge=pt.isRefreshing=!1,rs("refresh")},ec=0,Ho=1,Rr,ni=function(t){if(t===2||!Ge&&!wi){pt.isUpdating=!0,Rr&&Rr.update(0);var e=Mt.length,n=Ie(),i=n-ql>=50,s=e&&Mt[0].scroll();if(Ho=ec>s?-1:1,Ge||(ec=s),i&&(gn&&!Jo&&n-gn>200&&(gn=0,rs("scrollEnd")),vr=ql,ql=n),Ho<0){for(Ve=e;Ve-- >0;)Mt[Ve]&&Mt[Ve].update(0,i);Ho=1}else for(Ve=0;Ve<e;Ve++)Mt[Ve]&&Mt[Ve].update(0,i);pt.isUpdating=!1}Ir=0},nc=[cf,hf,ac,oc,pn+Cr,pn+wr,pn+Ar,pn+Er,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Wo=nc.concat([ts,es,"boxSizing","max"+Ls,"max"+lc,"position",pn,ce,ce+Ar,ce+wr,ce+Cr,ce+Er]),Tm=function(t,e,n){Is(n);var i=t._gsap;if(i.spacerIsNative)Is(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Zl=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=nc.length,r=e.style,o=t.style,l;s--;)l=nc[s],r[l]=n[l];r.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(r.display="inline-block"),o[ac]=o[oc]="auto",r.flexBasis=n.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[ts]=Yo(t,Re)+de,r[es]=Yo(t,le)+de,r[ce]=o[pn]=o[hf]=o[cf]="0",Is(i),o[ts]=o["max"+Ls]=n[ts],o[es]=o["max"+lc]=n[es],o[ce]=n[ce],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},wm=/([A-Z])/g,Is=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,r;for((t.t._gsap||nt.core.getCache(t.t)).uncache=1;i<n;i+=2)r=t[i+1],s=t[i],r?e[s]=r:e[s]&&e.removeProperty(s.replace(wm,"-$1").toLowerCase())}},Bo=function(t){for(var e=Wo.length,n=t.style,i=[],s=0;s<e;s++)i.push(Wo[s],n[Wo[s]]);return i.t=t,i},Em=function(t,e,n){for(var i=[],s=t.length,r=n?8:0,o;r<s;r+=2)o=t[r],i.push(o,o in e?e[o]:t[r+1]);return i.t=t.t,i},Xo={left:0,top:0},Zu=function(t,e,n,i,s,r,o,l,c,h,f,d,u,m){Le(t)&&(t=t(l)),rn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Vo("0"+t.substr(3),n):0));var p=u?u.time():0,g,_,v;if(u&&u.seek(0),isNaN(t)||(t=+t),Mr(t))u&&(t=nt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),o&&Go(o,n,i,!0);else{Le(e)&&(e=e(l));var M=(t||"0").split(" "),x,b,E,y;v=ze(e,l)||Nt,x=ei(v)||{},(!x||!x.left&&!x.top)&&mn(v).display==="none"&&(y=v.style.display,v.style.display="block",x=ei(v),y?v.style.display=y:v.style.removeProperty("display")),b=Vo(M[0],x[i.d]),E=Vo(M[1]||"0",n),t=x[i.p]-c[i.p]-h+b+s-E,o&&Go(o,E,i,n-E<20||o._isStart&&E>20),n-=n-E}if(m&&(l[m]=t||-.001,t<0&&(t=0)),r){var A=t+n,C=r._isStart;g="scroll"+i.d2,Go(r,A,i,C&&A>20||!C&&(f?Math.max(Nt[g],on[g]):r.parentNode[g])<=A+1),f&&(c=ei(o),f&&(r.style[i.op.p]=c[i.op.p]-i.op.m-r._offset+de))}return u&&v&&(g=ei(v),u.seek(d),_=ei(v),u._caScrollDist=g[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(p),u?t:Math.round(t)},Am=/(webkit|moz|length|cssText|inset)/i,Ju=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,r,o;if(e===Nt){t._stOrig=s.cssText,o=mn(t);for(r in o)!+r&&!Am.test(r)&&o[r]&&typeof s[r]=="string"&&r!=="0"&&(s[r]=o[r]);s.top=n,s.left=i}else s.cssText=t._stOrig;nt.core.getCache(t).uncache=1,e.appendChild(t)}},_f=function(t,e,n){var i=e,s=i;return function(r){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(r=o,n&&n()),s=i,i=Math.round(r),i}},zo=function(t,e,n){var i={};i[e.p]="+="+n,nt.set(t,i)},Ku=function(t,e){var n=jn(t,e),i="_scroll"+e.p2,s=function r(o,l,c,h,f){var d=r.tween,u=l.onComplete,m={};c=c||n();var p=_f(n,c,function(){d.kill(),r.tween=0});return f=h&&f||0,h=h||o-c,d&&d.kill(),l[i]=o,l.inherit=!1,l.modifiers=m,m[i]=function(){return p(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){yt.cache++,r.tween&&ni()},l.onComplete=function(){r.tween=0,u&&u.call(d)},d=r.tween=nt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},ge(t,"wheel",n.wheelHandler),pt.isTouch&&ge(t,"touchmove",n.wheelHandler),s},pt=(function(){function a(e,n){Cs||a.register(nt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ql(this),this.init(e,n)}var t=a.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yr){this.update=this.refresh=this.kill=Gn;return}n=Hu(rn(n)||Mr(n)||n.nodeType?{trigger:n}:n,Uo);var s=n,r=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,m=s.pinSpacing,p=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,M=s.once,x=s.snap,b=s.pinReparent,E=s.pinSpacer,y=s.containerAnimation,A=s.fastScrollEnd,C=s.preventOverlaps,S=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Re:le,D=!f&&f!==0,T=ze(n.scroller||bt),k=nt.core.getCache(T),U=is(T),V=("pinType"in n?n.pinType:ti(T,"pinType")||U&&"fixed")==="fixed",K=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],W=D&&n.toggleActions.split(" "),it="markers"in n?n.markers:Uo.markers,et=U?0:parseFloat(mn(T)["border"+S.p2+Ls])||0,w=this,X=n.onRefreshInit&&function(){return n.onRefreshInit(w)},P=_m(T,U,S),O=xm(T,U),z=0,H=0,R=0,N=jn(T,S),G,ct,Q,ot,lt,F,J,rt,Ut,L,_t,wt,q,B,st,xt,Gt,At,Zt,Lt,Ft,Y,Z,ut,St,Ht,zt,$e,Nn,hn,Fi,Et,Bi,bn,Tn,wn,zi,hs,qn;if(w._startClamp=w._endClamp=!1,w._dir=S,g*=45,w.scroller=T,w.scroll=y?y.time.bind(y):N,ot=N(),wi&&N.rec==null&&(N.rec=ot),w.vars=n,i=i||n.animation,"refreshPriority"in n&&(tf=1,n.refreshPriority===-9999&&(Rr=w)),k.tweenScroll=k.tweenScroll||{top:Ku(T,le),left:Ku(T,Re)},w.tweenTo=G=k.tweenScroll[S.p],w.scrubDuration=function($){Bi=Mr($)&&$,Bi?Et?Et.duration($):Et=nt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Bi,paused:!0,onComplete:function(){return _&&_(w)}}):(Et&&Et.progress(1).kill(),Et=0)},i&&(i.vars.lazy=!1,i._initted&&!w.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),w.animation=i.pause(),i.scrollTrigger=w,w.scrubDuration(f),hn=0,l||(l=i.vars.id)),x&&((!Qi(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Nt.style&&nt.set(U?[Nt,on]:T,{scrollBehavior:"auto"}),yt.forEach(function($){return Le($)&&$.target===(U?Ot.scrollingElement||on:T)&&($.smooth=!1)}),Q=Le(x.snapTo)?x.snapTo:x.snapTo==="labels"?ym(i):x.snapTo==="labelsDirectional"?Sm(i):x.directional!==!1?function($,mt){return cc(x.snapTo)($,Ie()-H<500?0:mt.direction)}:nt.utils.snap(x.snapTo),bn=x.duration||{min:.1,max:2},bn=Qi(bn)?Tr(bn.min,bn.max):Tr(bn,bn),Tn=nt.delayedCall(x.delay||Bi/2||.1,function(){var $=N(),mt=Ie()-H<500,at=G.tween;if((mt||Math.abs(w.getVelocity())<10)&&!at&&!Jo&&z!==$){var gt=($-F)/B,pe=i&&!D?i.totalProgress():gt,Rt=mt?0:(pe-Fi)/(Ie()-vr)*1e3||0,oe=nt.utils.clamp(-gt,1-gt,Es(Rt/2)*Rt/.185),be=gt+(x.inertia===!1?0:oe),ee,qt,kt=x,En=kt.onStart,Jt=kt.onInterrupt,Qe=kt.onComplete;if(ee=Q(be,w),Mr(ee)||(ee=be),qt=Math.max(0,Math.round(F+ee*B)),$<=J&&$>=F&&qt!==$){if(at&&!at._initted&&at.data<=Es(qt-$))return;x.inertia===!1&&(oe=ee-gt),G(qt,{duration:bn(Es(Math.max(Es(be-pe),Es(ee-pe))*.185/Rt/.05||0)),ease:x.ease||"power3",data:Es(qt-$),onInterrupt:function(){return Tn.restart(!0)&&Jt&&ws(w,Jt)},onComplete:function(){w.update(),z=N(),i&&!D&&(Et?Et.resetTo("totalProgress",ee,i._tTime/i._tDur):i.progress(ee)),hn=Fi=i&&!D?i.totalProgress():w.progress,v&&v(w),Qe&&ws(w,Qe)}},$,oe*B,qt-$-oe*B),En&&ws(w,En,G.tween)}}else w.isActive&&z!==$&&Tn.restart(!0)}).pause()),l&&(tc[l]=w),d=w.trigger=ze(d||u!==!0&&u),qn=d&&d._gsap&&d._gsap.stRevert,qn&&(qn=qn(w)),u=u===!0?d:ze(u),rn(o)&&(o={targets:d,className:o}),u&&(m===!1||m===pn||(m=!m&&u.parentNode&&u.parentNode.style&&mn(u.parentNode).display==="flex"?!1:ce),w.pin=u,ct=nt.core.getCache(u),ct.spacer?st=ct.pinState:(E&&(E=ze(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),ct.spacerIsNative=!!E,E&&(ct.spacerState=Bo(E))),ct.spacer=At=E||Ot.createElement("div"),At.classList.add("pin-spacer"),l&&At.classList.add("pin-spacer-"+l),ct.pinState=st=Bo(u)),n.force3D!==!1&&nt.set(u,{force3D:!0}),w.spacer=At=ct.spacer,Nn=mn(u),ut=Nn[m+S.os2],Lt=nt.getProperty(u),Ft=nt.quickSetter(u,S.a,de),Zl(u,At,Nn),Gt=Bo(u)),it){wt=Qi(it)?Hu(it,Wu):Wu,L=Fo("scroller-start",l,T,S,wt,0),_t=Fo("scroller-end",l,T,S,wt,0,L),Zt=L["offset"+S.op.d2];var $s=ze(ti(T,"content")||T);rt=this.markerStart=Fo("start",l,$s,S,wt,Zt,0,y),Ut=this.markerEnd=Fo("end",l,$s,S,wt,Zt,0,y),y&&(hs=nt.quickSetter([rt,Ut],S.a,de)),!V&&!(Cn.length&&ti(T,"fixedMarkers")===!0)&&(vm(U?Nt:T),nt.set([L,_t],{force3D:!0}),Ht=nt.quickSetter(L,S.a,de),$e=nt.quickSetter(_t,S.a,de))}if(y){var vt=y.vars.onUpdate,ht=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){w.update(0,0,1),vt&&vt.apply(y,ht||[])})}if(w.previous=function(){return Mt[Mt.indexOf(w)-1]},w.next=function(){return Mt[Mt.indexOf(w)+1]},w.revert=function($,mt){if(!mt)return w.kill(!0);var at=$!==!1||!w.enabled,gt=Pe;at!==w.isReverted&&(at&&(wn=Math.max(N(),w.scroll.rec||0),R=w.progress,zi=i&&i.progress()),rt&&[rt,Ut,L,_t].forEach(function(pe){return pe.style.display=at?"none":"block"}),at&&(Pe=w,w.update(at)),u&&(!b||!w.isActive)&&(at?Tm(u,At,st):Zl(u,At,mn(u),St)),at||w.update(at),Pe=gt,w.isReverted=at)},w.refresh=function($,mt,at,gt){if(!((Pe||!w.enabled)&&!mt)){if(u&&$&&gn){ge(a,"scrollEnd",ff);return}!Ge&&X&&X(w),Pe=w,G.tween&&!at&&(G.tween.kill(),G.tween=0),Et&&Et.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(fi){return fi.vars.immediateRender&&fi.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),w.isReverted||w.revert(!0,!0),w._subPinOffset=!1;var pe=P(),Rt=O(),oe=y?y.duration():Hn(T,S),be=B<=.01||!B,ee=0,qt=gt||0,kt=Qi(at)?at.end:n.end,En=n.endTrigger||d,Jt=Qi(at)?at.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Qe=w.pinnedContainer=n.pinnedContainer&&ze(n.pinnedContainer,w),On=d&&Math.max(0,Mt.indexOf(w))||0,xe=On,ve,Te,ki,so,we,ue,Un,$a,Mh,Qs,Fn,js,ro;for(it&&Qi(at)&&(js=nt.getProperty(L,S.p),ro=nt.getProperty(_t,S.p));xe-- >0;)ue=Mt[xe],ue.end||ue.refresh(0,1)||(Pe=w),Un=ue.pin,Un&&(Un===d||Un===u||Un===Qe)&&!ue.isReverted&&(Qs||(Qs=[]),Qs.unshift(ue),ue.revert(!0,!0)),ue!==Mt[xe]&&(On--,xe--);for(Le(Jt)&&(Jt=Jt(w)),Jt=zu(Jt,"start",w),F=Zu(Jt,d,pe,S,N(),rt,L,w,Rt,et,V,oe,y,w._startClamp&&"_startClamp")||(u?-.001:0),Le(kt)&&(kt=kt(w)),rn(kt)&&!kt.indexOf("+=")&&(~kt.indexOf(" ")?kt=(rn(Jt)?Jt.split(" ")[0]:"")+kt:(ee=Vo(kt.substr(2),pe),kt=rn(Jt)?Jt:(y?nt.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,F):F)+ee,En=d)),kt=zu(kt,"end",w),J=Math.max(F,Zu(kt||(En?"100% 0":oe),En,pe,S,N()+ee,Ut,_t,w,Rt,et,V,oe,y,w._endClamp&&"_endClamp"))||-.001,ee=0,xe=On;xe--;)ue=Mt[xe]||{},Un=ue.pin,Un&&ue.start-ue._pinPush<=F&&!y&&ue.end>0&&(ve=ue.end-(w._startClamp?Math.max(0,ue.start):ue.start),(Un===d&&ue.start-ue._pinPush<F||Un===Qe)&&isNaN(Jt)&&(ee+=ve*(1-ue.progress)),Un===u&&(qt+=ve));if(F+=ee,J+=ee,w._startClamp&&(w._startClamp+=ee),w._endClamp&&!Ge&&(w._endClamp=J||-.001,J=Math.min(J,Hn(T,S))),B=J-F||(F-=.01)&&.001,be&&(R=nt.utils.clamp(0,1,nt.utils.normalize(F,J,wn))),w._pinPush=qt,rt&&ee&&(ve={},ve[S.a]="+="+ee,Qe&&(ve[S.p]="-="+N()),nt.set([rt,Ut],ve)),u&&!(jl&&w.end>=Hn(T,S)))ve=mn(u),so=S===le,ki=N(),Y=parseFloat(Lt(S.a))+qt,!oe&&J>1&&(Fn=(U?Ot.scrollingElement||on:T).style,Fn={style:Fn,value:Fn["overflow"+S.a.toUpperCase()]},U&&mn(Nt)["overflow"+S.a.toUpperCase()]!=="scroll"&&(Fn.style["overflow"+S.a.toUpperCase()]="scroll")),Zl(u,At,ve),Gt=Bo(u),Te=ei(u,!0),$a=V&&jn(T,so?Re:le)(),m?(St=[m+S.os2,B+qt+de],St.t=At,xe=m===ce?Yo(u,S)+B+qt:0,xe&&(St.push(S.d,xe+de),At.style.flexBasis!=="auto"&&(At.style.flexBasis=xe+de)),Is(St),Qe&&Mt.forEach(function(fi){fi.pin===Qe&&fi.vars.pinSpacing!==!1&&(fi._subPinOffset=!0)}),V&&N(wn)):(xe=Yo(u,S),xe&&At.style.flexBasis!=="auto"&&(At.style.flexBasis=xe+de)),V&&(we={top:Te.top+(so?ki-F:$a)+de,left:Te.left+(so?$a:ki-F)+de,boxSizing:"border-box",position:"fixed"},we[ts]=we["max"+Ls]=Math.ceil(Te.width)+de,we[es]=we["max"+lc]=Math.ceil(Te.height)+de,we[pn]=we[pn+Ar]=we[pn+wr]=we[pn+Cr]=we[pn+Er]="0",we[ce]=ve[ce],we[ce+Ar]=ve[ce+Ar],we[ce+wr]=ve[ce+wr],we[ce+Cr]=ve[ce+Cr],we[ce+Er]=ve[ce+Er],xt=Em(st,we,b),Ge&&N(0)),i?(Mh=i._initted,Wl(1),i.render(i.duration(),!0,!0),Z=Lt(S.a)-Y+B+qt,zt=Math.abs(B-Z)>1,V&&zt&&xt.splice(xt.length-2,2),i.render(0,!0,!0),Mh||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Wl(0)):Z=B,Fn&&(Fn.value?Fn.style["overflow"+S.a.toUpperCase()]=Fn.value:Fn.style.removeProperty("overflow-"+S.a));else if(d&&N()&&!y)for(Te=d.parentNode;Te&&Te!==Nt;)Te._pinOffset&&(F-=Te._pinOffset,J-=Te._pinOffset),Te=Te.parentNode;Qs&&Qs.forEach(function(fi){return fi.revert(!1,!0)}),w.start=F,w.end=J,ot=lt=Ge?wn:N(),!y&&!Ge&&!wi&&(ot<wn&&N(wn),w.scroll.rec=0),w.revert(!1,!0),H=Ie(),Tn&&(z=-1,Tn.restart(!0)),Pe=0,i&&D&&(i._initted||zi)&&i.progress()!==zi&&i.progress(zi||0,!0).render(i.time(),!0,!0),(be||R!==w.progress||y||p||i&&!i._initted)&&(i&&!D&&(i._initted||R||i.vars.immediateRender!==!1)&&i.totalProgress(y&&F<-.001&&!R?nt.utils.normalize(F,J,0):R,!0),w.progress=be||(ot-F)/B===R?0:R),u&&m&&(At._pinOffset=Math.round(w.progress*Z)),Et&&Et.invalidate(),isNaN(js)||(js-=nt.getProperty(L,S.p),ro-=nt.getProperty(_t,S.p),zo(L,S,js),zo(rt,S,js-(gt||0)),zo(_t,S,ro),zo(Ut,S,ro-(gt||0))),be&&!Ge&&w.update(),h&&!Ge&&!q&&(q=!0,h(w),q=!1)}},w.getVelocity=function(){return(N()-lt)/(Ie()-vr)*1e3||0},w.endAnimation=function(){xr(w.callbackAnimation),i&&(Et?Et.progress(1):i.paused()?D||xr(i,w.direction<0,1):xr(i,i.reversed()))},w.labelToScroll=function($){return i&&i.labels&&(F||w.refresh()||F)+i.labels[$]/i.duration()*B||0},w.getTrailing=function($){var mt=Mt.indexOf(w),at=w.direction>0?Mt.slice(0,mt).reverse():Mt.slice(mt+1);return(rn($)?at.filter(function(gt){return gt.vars.preventOverlaps===$}):at).filter(function(gt){return w.direction>0?gt.end<=F:gt.start>=J})},w.update=function($,mt,at){if(!(y&&!at&&!$)){var gt=Ge===!0?wn:w.scroll(),pe=$?0:(gt-F)/B,Rt=pe<0?0:pe>1?1:pe||0,oe=w.progress,be,ee,qt,kt,En,Jt,Qe,On;if(mt&&(lt=ot,ot=y?N():gt,x&&(Fi=hn,hn=i&&!D?i.totalProgress():Rt)),g&&u&&!Pe&&!Lo&&gn&&(!Rt&&F<gt+(gt-lt)/(Ie()-vr)*g?Rt=1e-4:Rt===1&&J>gt+(gt-lt)/(Ie()-vr)*g&&(Rt=.9999)),Rt!==oe&&w.enabled){if(be=w.isActive=!!Rt&&Rt<1,ee=!!oe&&oe<1,Jt=be!==ee,En=Jt||!!Rt!=!!oe,w.direction=Rt>oe?1:-1,w.progress=Rt,En&&!Pe&&(qt=Rt&&!oe?0:Rt===1?1:oe===1?2:3,D&&(kt=!Jt&&W[qt+1]!=="none"&&W[qt+1]||W[qt],On=i&&(kt==="complete"||kt==="reset"||kt in i))),C&&(Jt||On)&&(On||f||!i)&&(Le(C)?C(w):w.getTrailing(C).forEach(function(ki){return ki.endAnimation()})),D||(Et&&!Pe&&!Lo?(Et._dp._time-Et._start!==Et._time&&Et.render(Et._dp._time-Et._start),Et.resetTo?Et.resetTo("totalProgress",Rt,i._tTime/i._tDur):(Et.vars.totalProgress=Rt,Et.invalidate().restart())):i&&i.totalProgress(Rt,!!(Pe&&(H||$)))),u){if($&&m&&(At.style[m+S.os2]=ut),!V)Ft(Sr(Y+Z*Rt));else if(En){if(Qe=!$&&Rt>oe&&J+1>gt&&gt+1>=Hn(T,S),b)if(!$&&(be||Qe)){var xe=ei(u,!0),ve=gt-F;Ju(u,Nt,xe.top+(S===le?ve:0)+de,xe.left+(S===le?0:ve)+de)}else Ju(u,At);Is(be||Qe?xt:Gt),zt&&Rt<1&&be||Ft(Y+(Rt===1&&!Qe?Z:0))}}x&&!G.tween&&!Pe&&!Lo&&Tn.restart(!0),o&&(Jt||M&&Rt&&(Rt<1||!Xl))&&Pr(o.targets).forEach(function(ki){return ki.classList[be||M?"add":"remove"](o.className)}),r&&!D&&!$&&r(w),En&&!Pe?(D&&(On&&(kt==="complete"?i.pause().totalProgress(1):kt==="reset"?i.restart(!0).pause():kt==="restart"?i.restart(!0):i[kt]()),r&&r(w)),(Jt||!Xl)&&(c&&Jt&&ws(w,c),K[qt]&&ws(w,K[qt]),M&&(Rt===1?w.kill(!1,1):K[qt]=0),Jt||(qt=Rt===1?1:3,K[qt]&&ws(w,K[qt]))),A&&!be&&Math.abs(w.getVelocity())>(Mr(A)?A:2500)&&(xr(w.callbackAnimation),Et?Et.progress(1):xr(i,kt==="reverse"?1:!Rt,1))):D&&r&&!Pe&&r(w)}if($e){var Te=y?gt/y.duration()*(y._caScrollDist||0):gt;Ht(Te+(L._isFlipped?1:0)),$e(Te)}hs&&hs(-gt/y.duration()*(y._caScrollDist||0))}},w.enable=function($,mt){w.enabled||(w.enabled=!0,ge(T,"resize",br),U||ge(T,"scroll",As),X&&ge(a,"refreshInit",X),$!==!1&&(w.progress=R=0,ot=lt=z=N()),mt!==!1&&w.refresh())},w.getTween=function($){return $&&G?G.tween:Et},w.setPositions=function($,mt,at,gt){if(y){var pe=y.scrollTrigger,Rt=y.duration(),oe=pe.end-pe.start;$=pe.start+oe*$/Rt,mt=pe.start+oe*mt/Rt}w.refresh(!1,!1,{start:ku($,at&&!!w._startClamp),end:ku(mt,at&&!!w._endClamp)},gt),w.update()},w.adjustPinSpacing=function($){if(St&&$){var mt=St.indexOf(S.d)+1;St[mt]=parseFloat(St[mt])+$+de,St[1]=parseFloat(St[1])+$+de,Is(St)}},w.disable=function($,mt){if($!==!1&&w.revert(!0,!0),w.enabled&&(w.enabled=w.isActive=!1,mt||Et&&Et.pause(),wn=0,ct&&(ct.uncache=1),X&&me(a,"refreshInit",X),Tn&&(Tn.pause(),G.tween&&G.tween.kill()&&(G.tween=0)),!U)){for(var at=Mt.length;at--;)if(Mt[at].scroller===T&&Mt[at]!==w)return;me(T,"resize",br),U||me(T,"scroll",As)}},w.kill=function($,mt){w.disable($,mt),Et&&!mt&&Et.kill(),l&&delete tc[l];var at=Mt.indexOf(w);at>=0&&Mt.splice(at,1),at===Ve&&Ho>0&&Ve--,at=0,Mt.forEach(function(gt){return gt.scroller===w.scroller&&(at=1)}),at||Ge||wi||(w.scroll.rec=0),i&&(i.scrollTrigger=null,$&&i.revert({kill:!1}),mt||i.kill()),rt&&[rt,Ut,L,_t].forEach(function(gt){return gt.parentNode&&gt.parentNode.removeChild(gt)}),Rr===w&&(Rr=0),u&&(ct&&(ct.uncache=1),at=0,Mt.forEach(function(gt){return gt.pin===u&&at++}),at||(ct.spacer=0)),n.onKill&&n.onKill(w)},Mt.push(w),w.enable(!1,!1),qn&&qn(w),i&&i.add&&!B){var Dt=w.update;w.update=function(){w.update=Dt,yt.cache++,F||J||w.refresh()},nt.delayedCall(.01,w.update),B=.01,F=J=0}else w.refresh();u&&bm()},a.register=function(n){return Cs||(nt=n||of(),rf()&&window.document&&a.enable(),Cs=yr),Cs},a.defaults=function(n){if(n)for(var i in n)Uo[i]=n[i];return Uo},a.disable=function(n,i){yr=0,Mt.forEach(function(r){return r[i?"kill":"disable"](n)}),me(bt,"wheel",As),me(Ot,"scroll",As),clearInterval(Io),me(Ot,"touchcancel",Gn),me(Nt,"touchstart",Gn),No(me,Ot,"pointerdown,touchstart,mousedown",Vu),No(me,Ot,"pointerup,touchend,mouseup",Gu),qo.kill(),Do(me);for(var s=0;s<yt.length;s+=3)Oo(me,yt[s],yt[s+1]),Oo(me,yt[s],yt[s+2])},a.enable=function(){if(bt=window,Ot=document,on=Ot.documentElement,Nt=Ot.body,nt){if(Pr=nt.utils.toArray,Tr=nt.utils.clamp,Ql=nt.core.context||Gn,Wl=nt.core.suppressOverwrites||Gn,sc=bt.history.scrollRestoration||"auto",ec=bt.pageYOffset||0,nt.core.globals("ScrollTrigger",a),Nt){yr=1,Ps=document.createElement("div"),Ps.style.height="100vh",Ps.style.position="absolute",gf(),gm(),se.register(nt),a.isTouch=se.isTouch,Ti=se.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),$l=se.isTouch===1,ge(bt,"wheel",As),ic=[bt,Ot,on,Nt],nt.matchMedia?(a.matchMedia=function(h){var f=nt.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},nt.addEventListener("matchMediaInit",function(){pf(),hc()}),nt.addEventListener("matchMediaRevert",function(){return df()}),nt.addEventListener("matchMedia",function(){ji(0,1),rs("matchMedia")}),nt.matchMedia().add("(orientation: portrait)",function(){return Yl(),Yl})):console.warn("Requires GSAP 3.11.0 or later"),Yl(),ge(Ot,"scroll",As);var n=Nt.hasAttribute("style"),i=Nt.style,s=i.borderTopStyle,r=nt.core.Animation.prototype,o,l;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=ei(Nt),le.m=Math.round(o.top+le.sc())||0,Re.m=Math.round(o.left+Re.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Nt.setAttribute("style",""),Nt.removeAttribute("style")),Io=setInterval(Xu,250),nt.delayedCall(.5,function(){return Lo=0}),ge(Ot,"touchcancel",Gn),ge(Nt,"touchstart",Gn),No(ge,Ot,"pointerdown,touchstart,mousedown",Vu),No(ge,Ot,"pointerup,touchend,mouseup",Gu),Kl=nt.utils.checkPrefix("transform"),Wo.push(Kl),Cs=Ie(),qo=nt.delayedCall(.2,ji).pause(),Rs=[Ot,"visibilitychange",function(){var h=bt.innerWidth,f=bt.innerHeight;Ot.hidden?(Fu=h,Bu=f):(Fu!==h||Bu!==f)&&br()},Ot,"DOMContentLoaded",ji,bt,"load",ji,bt,"resize",br],Do(ge),Mt.forEach(function(h){return h.enable(0,1)}),l=0;l<yt.length;l+=3)Oo(me,yt[l],yt[l+1]),Oo(me,yt[l],yt[l+2])}else if(Ot){var c=function h(){a.enable(),Ot.removeEventListener("DOMContentLoaded",h)};Ot.addEventListener("DOMContentLoaded",c)}}},a.config=function(n){"limitCallbacks"in n&&(Xl=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Io)||(Io=i)&&setInterval(Xu,i),"ignoreMobileResize"in n&&($l=a.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Do(me)||Do(ge,n.autoRefreshEvents||"none"),ef=(n.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(n,i){var s=ze(n),r=yt.indexOf(s),o=is(s);~r&&yt.splice(r,o?6:2),i&&(o?Cn.unshift(bt,i,Nt,i,on,i):Cn.unshift(s,i))},a.clearMatchMedia=function(n){Mt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},a.isInViewport=function(n,i,s){var r=(rn(n)?ze(n):n).getBoundingClientRect(),o=r[s?ts:es]*i||0;return s?r.right-o>0&&r.left+o<bt.innerWidth:r.bottom-o>0&&r.top+o<bt.innerHeight},a.positionInViewport=function(n,i,s){rn(n)&&(n=ze(n));var r=n.getBoundingClientRect(),o=r[s?ts:es],l=i==null?o/2:i in Zo?Zo[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(r.left+l)/bt.innerWidth:(r.top+l)/bt.innerHeight},a.killAll=function(n){if(Mt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ss.killAll||[];ss={},i.forEach(function(s){return s()})}},a})();pt.version="3.15.1";pt.saveStyles=function(a){return a?Pr(a).forEach(function(t){if(t&&t.style){var e=sn.indexOf(t);e>=0&&sn.splice(e,5),sn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),nt.core.getCache(t),Ql())}}):sn};pt.revert=function(a,t){return hc(!a,t)};pt.create=function(a,t){return new pt(a,t)};pt.refresh=function(a){return a?br(!0):(Cs||pt.register())&&ji(!0)};pt.update=function(a){return++yt.cache&&ni(a===!0?2:0)};pt.clearScrollMemory=mf;pt.maxScroll=function(a,t){return Hn(a,t?Re:le)};pt.getScrollFunc=function(a,t){return jn(ze(a),t?Re:le)};pt.getById=function(a){return tc[a]};pt.getAll=function(){return Mt.filter(function(a){return a.vars.id!=="ScrollSmoother"})};pt.isScrolling=function(){return!!gn};pt.snapDirectional=cc;pt.addEventListener=function(a,t){var e=ss[a]||(ss[a]=[]);~e.indexOf(t)||e.push(t)};pt.removeEventListener=function(a,t){var e=ss[a],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};pt.batch=function(a,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,r=function(c,h){var f=[],d=[],u=nt.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(m){f.length||u.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Le(t[o])&&o!=="onRefreshInit"?r(o,t[o]):t[o];return Le(s)&&(s=s(),ge(pt,"refresh",function(){return s=t.batchMax()})),Pr(a).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(pt.create(c))}),e};var $u=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Jl=function a(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(se.isTouch?" pinch-zoom":""):"none",t===on&&a(Nt,e)},ko={auto:1,scroll:1},Cm=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,r=s._gsap||nt.core.getCache(s),o=Ie(),l;if(!r._isScrollT||o-r._isScrollT>2e3){for(;s&&s!==Nt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ko[(l=mn(s)).overflowY]||ko[l.overflowX]));)s=s.parentNode;r._isScroll=s&&s!==n&&!is(s)&&(ko[(l=mn(s)).overflowY]||ko[l.overflowX]),r._isScrollT=o}(r._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},xf=function(t,e,n,i){return se.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Cm,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&ge(Ot,se.eventTypes[0],ju,!1,!0)},onDisable:function(){return me(Ot,se.eventTypes[0],ju,!0)}})},Rm=/(input|label|select|textarea)/i,Qu,ju=function(t){var e=Rm.test(t.target.tagName);(e||Qu)&&(t._gsapAllow=!0,Qu=e)},Pm=function(t){Qi(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,r=e.onRelease,o,l,c=ze(t.target)||on,h=nt.core.globals().ScrollSmoother,f=h&&h.get(),d=Ti&&(t.content&&ze(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=jn(c,le),m=jn(c,Re),p=1,g=(se.isTouch&&bt.visualViewport?bt.visualViewport.scale*bt.visualViewport.width:bt.outerWidth)/bt.innerWidth,_=0,v=Le(i)?function(){return i(o)}:function(){return i||2.8},M,x,b=xf(c,t.type,!0,s),E=function(){return x=!1},y=Gn,A=Gn,C=function(){l=Hn(c,le),A=Tr(Ti?1:0,l),n&&(y=Tr(0,Hn(c,Re))),M=ns},S=function(){d._gsap.y=Sr(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(x){requestAnimationFrame(E);var it=Sr(o.deltaY/2),et=A(u.v-it);if(d&&et!==u.v+u.offset){u.offset=et-u.v;var w=Sr((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+w+", 0, 1)",d._gsap.y=w+"px",u.cacheID=yt.cache,ni()}return!0}u.offset&&S(),x=!0},T,k,U,V,K=function(){C(),T.isActive()&&T.vars.scrollY>l&&(u()>l?T.progress(1)&&u(l):T.resetTo("scrollY",l))};return d&&nt.set(d,{y:"+=0"}),t.ignoreCheck=function(W){return Ti&&W.type==="touchmove"&&D(W)||p>1.05&&W.type!=="touchstart"||o.isGesturing||W.touches&&W.touches.length>1},t.onPress=function(){x=!1;var W=p;p=Sr((bt.visualViewport&&bt.visualViewport.scale||1)/g),T.pause(),W!==p&&Jl(c,p>1.01?!0:n?!1:"x"),k=m(),U=u(),C(),M=ns},t.onRelease=t.onGestureStart=function(W,it){if(u.offset&&S(),!it)V.restart(!0);else{yt.cache++;var et=v(),w,X;n&&(w=m(),X=w+et*.05*-W.velocityX/.227,et*=$u(m,w,X,Hn(c,Re)),T.vars.scrollX=y(X)),w=u(),X=w+et*.05*-W.velocityY/.227,et*=$u(u,w,X,Hn(c,le)),T.vars.scrollY=A(X),T.invalidate().duration(et).play(.01),(Ti&&T.vars.scrollY>=l||w>=l-1)&&nt.to({},{onUpdate:K,duration:et})}r&&r(W)},t.onWheel=function(){T._ts&&T.pause(),Ie()-_>1e3&&(M=0,_=Ie())},t.onChange=function(W,it,et,w,X){if(ns!==M&&C(),it&&n&&m(y(w[2]===it?k+(W.startX-W.x):m()+it-w[1])),et){u.offset&&S();var P=X[2]===et,O=P?U+W.startY-W.y:u()+et-X[1],z=A(O);P&&O!==z&&(U+=z-O),u(z)}(et||it)&&ni()},t.onEnable=function(){Jl(c,n?!1:"x"),pt.addEventListener("refresh",K),ge(bt,"resize",K),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),b.enable()},t.onDisable=function(){Jl(c,!0),me(bt,"resize",K),pt.removeEventListener("refresh",K),b.kill()},t.lockAxis=t.lockAxis!==!1,o=new se(t),o.iOS=Ti,Ti&&!u()&&u(1),Ti&&nt.ticker.add(Gn),V=o._dc,T=nt.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:_f(u,u(),function(){return T.pause()})},onUpdate:ni,onComplete:V.vars.onComplete}),o};pt.sort=function(a){if(Le(a))return Mt.sort(a);var t=bt.pageYOffset||0;return pt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+bt.innerHeight}),Mt.sort(a||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};pt.observe=function(a){return new se(a)};pt.normalizeScroll=function(a){if(typeof a>"u")return ke;if(a===!0&&ke)return ke.enable();if(a===!1){ke&&ke.kill(),ke=a;return}var t=a instanceof se?a:Pm(a);return ke&&ke.target===t.target&&ke.kill(),is(t.target)&&(ke=t),t};pt.core={_getVelocityProp:Po,_inputObserver:xf,_scrollers:yt,_proxies:Cn,bridge:{ss:function(){gn||rs("scrollStart"),gn=Ie()},ref:function(){return Pe}}};of()&&nt.registerPlugin(pt);var vf="1.3.30";function Mf(a,t,e){return Math.max(a,Math.min(t,e))}function Im(a,t,e){return(1-e)*a+e*t}function Lm(a,t,e,n){return Im(a,t,1-Math.exp(-e*n))}function Dm(a,t){return(a%t+t)%t}var Nm=.05,Om=class{constructor(){tt(this,"isRunning",!1);tt(this,"value",0);tt(this,"from",0);tt(this,"to",0);tt(this,"currentTime",0);tt(this,"lerp");tt(this,"duration");tt(this,"easing");tt(this,"onUpdate")}advance(a){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=a;let e=Mf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=Lm(this.value,this.to,this.lerp*60,a),Math.abs(this.to-this.value)<Nm&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(a,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:r}){this.from=this.value=a,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=r}};function Um(a,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,a.apply(this,n)},t)}}var Fm=class{constructor(a,t,{autoResize:e=!0,debounce:n=250}={}){tt(this,"wrapper");tt(this,"content");tt(this,"width",0);tt(this,"height",0);tt(this,"scrollHeight",0);tt(this,"scrollWidth",0);tt(this,"debouncedResize");tt(this,"wrapperResizeObserver");tt(this,"contentResizeObserver");tt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});tt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});tt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=a,this.content=t,e&&(this.debouncedResize=Um(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},bf=class{constructor(){tt(this,"events",{})}emit(a,...t){let e=this.events[a]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(a,t){return this.events[a]?this.events[a].push(t):this.events[a]=[t],()=>{this.events[a]=this.events[a]?.filter(e=>t!==e)}}off(a,t){this.events[a]=this.events[a]?.filter(e=>t!==e)}destroy(){this.events={}}},Bm=100/6,Ei={passive:!1};function yf(a,t){return a===1?Bm:a===2?t:1}var zm=class{constructor(a,t={wheelMultiplier:1,touchMultiplier:1}){tt(this,"element");tt(this,"options");tt(this,"touchStart",{x:0,y:0});tt(this,"lastDelta",{x:0,y:0});tt(this,"window",{width:0,height:0});tt(this,"emitter",new bf);tt(this,"onTouchStart",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:a})});tt(this,"onTouchMove",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:a})});tt(this,"onTouchEnd",a=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:a})});tt(this,"onWheel",a=>{let{deltaX:t,deltaY:e,deltaMode:n}=a,i=yf(n,this.window.width),s=yf(n,this.window.height);t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:a})});tt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=a,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ei),this.element.addEventListener("touchstart",this.onTouchStart,Ei),this.element.addEventListener("touchmove",this.onTouchMove,Ei),this.element.addEventListener("touchend",this.onTouchEnd,Ei)}on(a,t){return this.emitter.on(a,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ei),this.element.removeEventListener("touchstart",this.onTouchStart,Ei),this.element.removeEventListener("touchmove",this.onTouchMove,Ei),this.element.removeEventListener("touchend",this.onTouchEnd,Ei)}},Sf=a=>Math.min(1,1.001-2**(-10*a)),Lr=new WeakMap,Tf=class wf{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:p=1,autoResize:g=!0,prevent:_,virtualScroll:v,overscroll:M=!0,autoRaf:x=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:y=!1,__experimental__naiveDimensions:A=!1,naiveDimensions:C=A,stopInertiaOnNavigate:S=!1,respectReducedMotion:D=!0}={}){tt(this,"_isScrolling",!1);tt(this,"_isStopped",!1);tt(this,"_isLocked",!1);tt(this,"_isManuallyLocked",!1);tt(this,"_preventNextNativeScrollEvent",!1);tt(this,"_resetVelocityTimeout",null);tt(this,"_rafId",null);tt(this,"_isDraggingSelection",!1);tt(this,"nestedInstances",new Set);tt(this,"_nestedSweepFrame",0);tt(this,"_adopter",null);tt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));tt(this,"isTouching");tt(this,"isIos");tt(this,"time",0);tt(this,"userData",{});tt(this,"lastVelocity",0);tt(this,"velocity",0);tt(this,"direction",0);tt(this,"options");tt(this,"targetScroll");tt(this,"animatedScroll");tt(this,"animate",new Om);tt(this,"emitter",new bf);tt(this,"dimensions");tt(this,"virtualScroll");tt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});tt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});tt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});tt(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(i.hash);this.scrollTo(r,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});tt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});tt(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let s=i.type.includes("touch"),r=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=e===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=x=>typeof d=="function"&&d?.(x)||x.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||s&&x.hasAttribute?.("data-lenis-prevent-touch")||r&&x.hasAttribute?.("data-lenis-prevent-wheel"),m=f.find(x=>x instanceof HTMLElement&&(u(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:e,deltaY:n})));if(m){c&&(r&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(x=>x instanceof HTMLElement&&u(x))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(l)return;let p=this.options.syncTouch&&s||this.options.smoothWheel&&r,g=!p&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!g){i.cancelable&&i.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=n;this.options.gestureOrientation==="both"?_=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(_=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:n)>0||this.animatedScroll===this.limit&&(this._adopter?_:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let v=s&&this.options.syncTouch,M=s&&i.type==="touchend";M&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...v?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});tt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});tt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=vf,window.lenis||(window.lenis={}),window.lenis.version=vf,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Sf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:m,wheelMultiplier:p,autoResize:g,prevent:_,virtualScroll:v,overscroll:M,autoRaf:x,anchors:b,autoToggle:E,allowNestedScroll:y,naiveDimensions:C,stopInertiaOnNavigate:S,respectReducedMotion:D},this.dimensions=new Fm(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new zm(n,{touchMultiplier:m,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Lr.set(this.rootElement,this)}static get(t){return Lr.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Lr.get(this.rootElement)===this&&Lr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],r=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:r=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,m=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let p=null;if(typeof u=="string"?(p=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),p||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(p=u),p){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?b.left:b.top}let g=p.getBoundingClientRect(),_=getComputedStyle(p),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),M=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);u=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof u=="number"){if(u+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let p=u-this.animatedScroll;p>this.limit/2?u-=this.limit:p<-this.limit/2&&(u+=this.limit)}}else u=Mf(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof o=="number"&&typeof l!="function"?l=Sf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,u,{duration:o,easing:l,lerp:r,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(p,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),s&&(this.targetScroll=p),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Lr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,r=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new wf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,r,o,l,c,h,f,d,u,m,p;if(i-(s.time??0)>2e3){s.time=Date.now();let y=window.getComputedStyle(t);if(s.computedStyle=y,r=["auto","overlay","scroll"].includes(y.overflowX),o=["auto","overlay","scroll"].includes(y.overflowY),h=["auto"].includes(y.overscrollBehaviorX),f=["auto"].includes(y.overscrollBehaviorY),s.hasOverflowX=r,s.hasOverflowY=o,!(r||o))return!1;d=t.scrollWidth,u=t.scrollHeight,m=t.clientWidth,p=t.clientHeight,l=d>m,c=u>p,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=u,s.clientWidth=m,s.clientHeight=p,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,r=s.hasOverflowX,o=s.hasOverflowY,d=s.scrollWidth,u=s.scrollHeight,m=s.clientWidth,p=s.clientHeight,h=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(r&&l||o&&c))return!1;let g=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,v,M,x,b,E;if(g==="horizontal")_=Math.round(t.scrollLeft),v=d-m,M=e,x=r,b=l,E=h;else if(g==="vertical")_=Math.round(t.scrollTop),v=u-p,M=n,x=o,b=c,E=f;else return!1;return!E&&(_>=v||_<=0)?!0:(M>0?_<v:_>0)&&x&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Dm(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zf=1;var Jf=3,Qc=0,Kf=1;var $f=1;var Qf=100;var jf=204,td=205;var Dc=0,Nc=1,Oc=2,va=3,Uc=4,Fc=5,Bc=6,zc=7,jc=0,ed=1,nd=2;var th=1,eh=2,nh=3,ih=4,sh=5,rh=6,oh=7;var ah=300;var id=302;var kc=1e3,Fr=1001,Vc=1002;var sd=1006;var rd=1008;var od=1009;var ad=1015;var ld=1023;var Vr=2300,ya=2301,ma=2302,Gc=2303,Hc=2400,Wc=2401,Xc=2402;var cd=0;var lh="",vn="srgb",qc="srgb-linear",Yc="linear",ga="srgb";var _a=7680;var hd=519;var ud=35044;var Ws=2e3,Zc=2001;function km(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Vm(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Jc(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Ef={},Sa=null;function fd(a){let t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function re(...a){a=fd(a);let t="THREE."+a.shift();if(Sa)Sa("warn",t,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function jt(...a){a=fd(a);let t="THREE."+a.shift();if(Sa)Sa("error",t,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function xa(...a){let t=a.join(" ");t in Ef||(Ef[t]=!0,re(...a))}var Gm={[Dc]:Dc,[Oc]:Bc,[Uc]:Uc,[va]:Fc,[Nc]:Nc,[Bc]:Oc,[zc]:zc,[Fc]:va},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,dd=Math.PI/180,ch=180/Math.PI;function Ks(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[a&255]+De[a>>8&255]+De[a>>16&255]+De[a>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Tt(a,t,e){return Math.max(t,Math.min(e,a))}function hh(a,t){return(a%t+t)%t}function Hm(a,t,e,n,i){return n+(a-t)*(i-n)/(e-t)}function Wm(a,t,e){return a!==t?(e-a)/(t-a):0}function Br(a,t,e){return(1-e)*a+e*t}function Xm(a,t,e,n){return Br(a,t,1-Math.exp(-e*n))}function qm(a,t=1){return t-Math.abs(hh(a,t*2)-t)}function Ym(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Zm(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Jm(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Km(a,t){return a+Math.random()*(t-a)}function $m(a){return a*(.5-Math.random())}function Qm(a){a!==void 0&&(Af=a);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jm(a){return a*dd}function tg(a){return a*ch}function eg(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function ng(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function pd(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function ig(a,t,e,n,i){let s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),f=s((t-n)/2),d=r((t-n)/2),u=s((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":a.set(o*h,l*f,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*f,o*c);break;case"ZXZ":a.set(l*f,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*m,l*u,o*c);break;case"YXY":a.set(l*u,o*h,l*m,o*c);break;case"ZYZ":a.set(l*m,l*u,o*h,o*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uh(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(a,t){if(t.constructor===Float32Array)return a;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function gd(a,t){if(t.constructor===Float32Array)return a;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}var fh={DEG2RAD:dd,RAD2DEG:ch,generateUUID:Ks,clamp:Tt,euclideanModulo:hh,mapLinear:Hm,inverseLerp:Wm,lerp:Br,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:Zm,randInt:Jm,randFloat:Km,randFloatSpread:$m,seededRandom:Qm,degToRad:jm,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:pd,setQuaternionFromProperEuler:ig,normalize:gd,denormalize:md},gh=class gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;var ft=gh,Xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],p=s[r+3];if(f!==p||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*p;g<0&&(d=-d,u=-u,m=-m,p=-p,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);_=Math.sin(_*v)/M,o=Math.sin(o*v)/M,l=l*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+p*o}else{l=l*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+p*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),d=l(n/2),u=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_h=class _h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),f=2*(s*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this.z=Tt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this.z=Tt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_h.prototype.isVector3=!0;var I=_h,uc=new I,Cf=new Xn,xh=class xh{constructor(t,e,n,i,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],p=i[0],g=i[3],_=i[6],v=i[1],M=i[4],x=i[7],b=i[2],E=i[5],y=i[8];return s[0]=r*p+o*v+l*b,s[3]=r*g+o*M+l*E,s[6]=r*_+o*x+l*y,s[1]=c*p+h*v+f*b,s[4]=c*g+h*M+f*E,s[7]=c*_+h*x+f*y,s[2]=d*p+u*v+m*b,s[5]=d*g+u*M+m*E,s[8]=d*_+u*x+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*l-h*s,u=c*s-r*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return t[0]=f*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*r)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*s-o*e)*p,t[6]=u*p,t[7]=(n*l-c*e)*p,t[8]=(r*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;var dt=xh,fc=new dt,Rf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let a={enabled:!0,workingColorSpace:qc,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ga&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ga&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===lh?Yc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[qc]:{primaries:t,whitePoint:n,transfer:Yc,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),a}var xn=sg();function li(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Xs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ds,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Jc("canvas")),Ds.width=t.width,Ds.height=t.height;let i=Ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=li(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rg=0,ba=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(dc(i[r].image)):s.push(dc(i[r]))}else s=dc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function dc(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Ma.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var og=0,pc=new I,qs=class a extends Li{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=Fr,i=Fr,s=sd,r=rd,o=ld,l=od,c=a.DEFAULT_ANISOTROPY,h=lh){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ks(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kc:t.x=t.x-Math.floor(t.x);break;case Fr:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kc:t.y=t.y-Math.floor(t.y);break;case Fr:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qs.DEFAULT_IMAGE=null;qs.DEFAULT_MAPPING=ah;qs.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],p=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(u+1)/2,b=(_+1)/2,E=(h+d)/4,y=(f+p)/4,A=(m+g)/4;return M>x&&M>b?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=y/n):x>b?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=A/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=y/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-p)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this.z=Tt(this.z,t.z,e.z),this.w=Tt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this.z=Tt(this.z,t,e),this.w=Tt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var Ys=vh;var Za=class Za{constructor(t,e,n,i,s,r,o,l,c,h,f,d,u,m,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,f,d,u,m,p,g)}set(t,e,n,i,s,r,o,l,c,h,f,d,u,m,p,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=m,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ns.setFromMatrixColumn(t,0).length(),s=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*h,u=r*f,m=o*h,p=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,p=c*f;e[0]=d+p*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=u*o-m,e[6]=p+d*o,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,p=c*f;e[0]=d-p*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*h,e[9]=p-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,m=o*h,p=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+p,e[1]=l*f,e[5]=p*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,m=o*l,p=o*c;e[0]=l*h,e[4]=p-d*f,e[8]=m*f+u,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-p*f}else if(t.order==="XZY"){let d=r*l,u=r*c,m=o*l,p=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+p,e[5]=r*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=p*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),Ai.crossVectors(n,an),Ai.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ai.crossVectors(n,an)),Ai.normalize(),Ko.crossVectors(an,Ai),i[0]=Ai.x,i[4]=Ko.x,i[8]=an.x,i[1]=Ai.y,i[5]=Ko.y,i[9]=an.y,i[2]=Ai.z,i[6]=Ko.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],p=n[6],g=n[10],_=n[14],v=n[3],M=n[7],x=n[11],b=n[15],E=i[0],y=i[4],A=i[8],C=i[12],S=i[1],D=i[5],T=i[9],k=i[13],U=i[2],V=i[6],K=i[10],W=i[14],it=i[3],et=i[7],w=i[11],X=i[15];return s[0]=r*E+o*S+l*U+c*it,s[4]=r*y+o*D+l*V+c*et,s[8]=r*A+o*T+l*K+c*w,s[12]=r*C+o*k+l*W+c*X,s[1]=h*E+f*S+d*U+u*it,s[5]=h*y+f*D+d*V+u*et,s[9]=h*A+f*T+d*K+u*w,s[13]=h*C+f*k+d*W+u*X,s[2]=m*E+p*S+g*U+_*it,s[6]=m*y+p*D+g*V+_*et,s[10]=m*A+p*T+g*K+_*w,s[14]=m*C+p*k+g*W+_*X,s[3]=v*E+M*S+x*U+b*it,s[7]=v*y+M*D+x*V+b*et,s[11]=v*A+M*T+x*K+b*w,s[15]=v*C+M*k+x*W+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],p=t[7],g=t[11],_=t[15],v=l*u-c*d,M=o*u-c*f,x=o*d-l*f,b=r*u-c*h,E=r*d-l*h,y=r*f-o*h;return e*(p*v-g*M+_*x)-n*(m*v-g*b+_*E)+i*(m*M-p*b+_*y)-s*(m*x-p*E+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(s*h-o*l)+i*(s*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],p=t[13],g=t[14],_=t[15],v=e*o-n*r,M=e*l-i*r,x=e*c-s*r,b=n*l-i*o,E=n*c-s*o,y=i*c-s*l,A=h*p-f*m,C=h*g-d*m,S=h*_-u*m,D=f*g-d*p,T=f*_-u*p,k=d*_-u*g,U=v*k-M*T+x*D+b*S-E*C+y*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*k-l*T+c*D)*V,t[1]=(i*T-n*k-s*D)*V,t[2]=(p*y-g*E+_*b)*V,t[3]=(d*E-f*y-u*b)*V,t[4]=(l*S-r*k-c*C)*V,t[5]=(e*k-i*S+s*C)*V,t[6]=(g*x-m*y-_*M)*V,t[7]=(h*y-d*x+u*M)*V,t[8]=(r*T-o*S+c*A)*V,t[9]=(n*S-e*T-s*A)*V,t[10]=(m*E-p*x+_*v)*V,t[11]=(f*x-h*E-u*v)*V,t[12]=(o*C-r*D-l*A)*V,t[13]=(e*D-n*C+i*A)*V,t[14]=(p*M-m*b-g*v)*V,t[15]=(h*b-f*M+d*v)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,f=o+o,d=s*c,u=s*h,m=s*f,p=r*h,g=r*f,_=o*f,v=l*c,M=l*h,x=l*f,b=n.x,E=n.y,y=n.z;return i[0]=(1-(p+_))*b,i[1]=(u+x)*b,i[2]=(m-M)*b,i[3]=0,i[4]=(u-x)*E,i[5]=(1-(d+_))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+M)*y,i[9]=(g-v)*y,i[10]=(1-(d+p))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ns.set(i[0],i[1],i[2]).length(),o=Ns.set(i[4],i[5],i[6]).length(),l=Ns.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Rn.copy(this);let c=1/r,h=1/o,f=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,r,o=Ws,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,p;if(l)m=s/(r-s),p=r*s/(r-s);else if(o===Ws)m=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===Zc)m=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Ws,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,p;if(l)m=1/(r-s),p=r/(r-s);else if(o===Ws)m=-2/(r-s),p=-(r+s)/(r-s);else if(o===Zc)m=-1/(r-s),p=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Za.prototype.isMatrix4=!0;var He=Za,Ns=new I,Rn=new He,ag=new I(0,0,0),lg=new I(1,1,1),Ai=new I,Ko=new I,an=new I,If=new He,Lf=new Xn,hi=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0,Df=new I,Os=new Xn,ii=new He,$o=new I,Dr=new I,hg=new I,ug=new Xn,Nf=new I(1,0,0),Of=new I(0,1,0),Uf=new I(0,0,1),Ff={type:"added"},fg={type:"removed"},Us={type:"childadded",child:null},mc={type:"childremoved",child:null},Ln=class a extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new I,e=new hi,n=new Xn,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new dt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Uf,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Dr,$o,this.up):ii.lookAt($o,Dr,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(ii),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),Us.child=t,this.dispatchEvent(Us),Us.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new I(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gr=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function gc(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xn.workingColorSpace){if(t=hh(t,1),e=Tt(e,0,1),n=Tt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=gc(r,s,t+1/3),this.g=gc(r,s,t),this.b=gc(r,s,t-1/3)}return xn.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(s){s!==void 0&&parseFloat(s)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=_d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return xn.workingToColorSpace(Ne.copy(this),t),Math.round(Tt(Ne.r*255,0,255))*65536+Math.round(Tt(Ne.g*255,0,255))*256+Math.round(Tt(Ne.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,i=Ne.g,s=Ne.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=vn){xn.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,i=Ne.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Qo);let n=Br(Ci.h,Qo.h,e),i=Br(Ci.s,Qo.s,e),s=Br(Ci.l,Qo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new te;te.NAMES=_d;var Hr=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new I,si=new I,_c=new I,ri=new I,Fs=new I,Bs=new I,Bf=new I,xc=new I,vc=new I,yc=new I,Sc=new Ys,Mc=new Ys,bc=new Ys,Ii=class a{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Pn.subVectors(i,e),si.subVectors(n,e),_c.subVectors(t,e);let r=Pn.dot(Pn),o=Pn.dot(si),l=Pn.dot(_c),c=si.dot(si),h=si.dot(_c),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(r*h-o*l)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(r,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Sc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),Sc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Sc,s.x),r.addScaledVector(Mc,s.y),r.addScaledVector(bc,s.z),r}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),si.subVectors(t,e),Pn.cross(si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Pn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return a.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Fs.subVectors(i,n),Bs.subVectors(s,n),xc.subVectors(t,n);let l=Fs.dot(xc),c=Bs.dot(xc);if(l<=0&&c<=0)return e.copy(n);vc.subVectors(t,i);let h=Fs.dot(vc),f=Bs.dot(vc);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Fs,r);yc.subVectors(t,s);let u=Fs.dot(yc),m=Bs.dot(yc);if(m>=0&&u<=m)return e.copy(s);let p=u*c-l*m;if(p<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Bs,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Bf.subVectors(s,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Bf,o);let _=1/(g+p+d);return r=p*_,o=d*_,e.copy(n).addScaledVector(Fs,r).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,In):In.fromBufferAttribute(s,r),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),ta.subVectors(this.max,Nr),zs.subVectors(t.a,Nr),ks.subVectors(t.b,Nr),Vs.subVectors(t.c,Nr),Ri.subVectors(ks,zs),Pi.subVectors(Vs,ks),os.subVectors(zs,Vs);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-os.z,os.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,os.z,0,-os.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-os.y,os.x,0];return!Tc(e,zs,ks,Vs,ta)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,zs,ks,Vs,ta))?!1:(ea.crossVectors(Ri,Pi),e=[ea.x,ea.y,ea.z],Tc(e,zs,ks,Vs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,jo=new Di,zs=new I,ks=new I,Vs=new I,Ri=new I,Pi=new I,os=new I,Nr=new I,ta=new I,ea=new I,as=new I;function Tc(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){as.fromArray(a,s);let o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var he=new I,na=new ft,dg=0,ci=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=ad,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var wa=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ea=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},pg=new Di,Or=new I,wc=new I,Wr=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(wc)),this.expandByPoint(Or.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mg=0,_n=new He,Ec=new Ln,Gs=new I,ln=new Di,Ur=new Di,_e=new I,Dn=class a extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(km(t)?Ea:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new dt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(ln.min,Ur.min),ln.expandByPoint(_e),_e.addVectors(ln.max,Ur.max),ln.expandByPoint(_e)):(ln.expandByPoint(Ur.min),ln.expandByPoint(Ur.max))}ln.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)_e.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(_e));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_e.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),_e.add(Gs)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,f=new I,d=new I,u=new ft,m=new ft,p=new ft,g=new I,_=new I;function v(C,S,D){c[C]=c[S]=c[D]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,S),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,C),m.fromBufferAttribute(s,S),p.fromBufferAttribute(s,D),f.sub(h),d.sub(h),m.sub(u),p.sub(u);let T=1/(m.x*p.y-p.x*m.y);isFinite(T)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(T),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(T),o[C].add(g),o[S].add(g),o[D].add(g),l[C].add(_),l[S].add(_),l[D].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){let D=M[C],T=D.start,k=D.count;for(let U=T,V=T+k;U<V;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let x=new I,b=new I,E=new I,y=new I;function A(C){E.fromBufferAttribute(i,C),y.copy(E);let S=o[C];x.copy(S),x.sub(E.multiplyScalar(E.dot(S))).normalize(),b.crossVectors(y,S);let T=b.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,T)}for(let C=0,S=n.count;C<S;++C)c[C]&&A(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,r=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?u=l[p]*o.data.stride+o.offset:u=l[p]*h;for(let _=0;_<h;_++)d[m++]=c[u++]}return new ci(d,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new I,gg=new I,_g=new dt,Aa=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ac.subVectors(n,e).cross(gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ac),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_g.getNormalMatrix(t),i=this.coplanarPoint(Ac).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xg=0,Xr=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=$f,this.side=Qc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=td,this.blendEquation=Qf,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Aa().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new I,Cc=new I,ia=new I,sa=new I,Ca=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Cc);let s=t.distanceTo(e)*.5,r=-this.direction.dot(ia),o=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-r*r),f,d,u,m;if(h>0)if(f=r*l-o,d=r*o-l,m=s*h,f>=0)if(d>=-m)if(d<=m){let p=1/h;f*=p,d*=p,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-r*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(r*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=r>0?-s:s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Cc).addScaledVector(ia,d),u}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,p=e.y-r.y,g=e.z-r.z,_=n.x-r.x,v=n.y-r.y,M=n.z-r.z,x=Math.abs(l),b=Math.abs(c),E=Math.abs(h),y,A,C,S,D,T,k,U,V,K,W,it;if(x>=b&&x>=E?(C=l,T=f,V=m,it=_,l>=0?(y=c,A=h,S=d,D=u,k=p,U=g,K=v,W=M):(y=h,A=c,S=u,D=d,k=g,U=p,K=M,W=v)):b>=E?(C=c,T=d,V=p,it=v,c>=0?(y=h,A=l,S=u,D=f,k=g,U=m,K=M,W=_):(y=l,A=h,S=f,D=u,k=m,U=g,K=_,W=M)):(C=h,T=u,V=g,it=M,h>=0?(y=l,A=c,S=f,D=d,k=m,U=p,K=_,W=v):(y=c,A=l,S=d,D=f,k=p,U=m,K=v,W=_)),C===0)return null;let et=y/C,w=A/C,X=1/C,P=S-et*T,O=D-w*T,z=k-et*V,H=U-w*V,R=K-et*it,N=W-w*it,G=R*H-N*z,ct=P*N-O*R,Q=z*O-H*P;if(i){if(G<0||ct<0||Q<0)return null}else if((G<0||ct<0||Q<0)&&(G>0||ct>0||Q>0))return null;let ot=G+ct+Q;if(ot===0)return null;let lt=X*(G*T+ct*V+Q*it);return(ot>0?lt<0:lt>0)?null:this.at(lt/ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends Xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zf=new He,ls=new Ca,ra=new Wr,kf=new I,oa=new I,aa=new I,la=new I,Rc=new I,ca=new I,Vf=new I,ha=new I,qr=class extends Ln{constructor(t=new Dn,e=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(Rc.fromBufferAttribute(f,t),r?ca.addScaledVector(Rc,h):ca.addScaledVector(Rc.sub(e),h))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ls.copy(t.ray).recast(t.near),!(ra.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ra,kf)===null||ls.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(zf.copy(s).invert(),ls.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){let g=d[m],_=r[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,b=M;x<b;x+=3){let E=o.getX(x),y=o.getX(x+1),A=o.getX(x+2);i=ua(this,_,t,n,c,h,f,E,y,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let g=m,_=p;g<_;g+=3){let v=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);i=ua(this,r,t,n,c,h,f,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){let g=d[m],_=r[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,b=M;x<b;x+=3){let E=x,y=x+1,A=x+2;i=ua(this,_,t,n,c,h,f,E,y,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let g=m,_=p;g<_;g+=3){let v=g,M=g+1,x=g+2;i=ua(this,r,t,n,c,h,f,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function vg(a,t,e,n,i,s,r,o){let l;if(t.side===Kf?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===Qc,o),l===null)return null;ha.copy(o),ha.applyMatrix4(a.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:a}}function ua(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,oa),a.getVertexPosition(l,aa),a.getVertexPosition(c,la);let h=vg(a,t,e,n,oa,aa,la,Vf);if(h){let f=new I;Ii.getBarycoord(Vf,oa,aa,la,f),i&&(h.uv=Ii.getInterpolatedAttribute(i,o,l,c,f,new ft)),s&&(h.uv1=Ii.getInterpolatedAttribute(s,o,l,c,f,new ft)),r&&(h.normal=Ii.getInterpolatedAttribute(r,o,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Ii.getNormal(oa,aa,la,d.normal),h.face=d,h.barycoord=f}return h}var Yr=class a extends Dn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function m(p,g,_,v,M,x,b,E,y,A,C){let S=x/y,D=b/A,T=x/2,k=b/2,U=E/2,V=y+1,K=A+1,W=0,it=0,et=new I;for(let w=0;w<K;w++){let X=w*D-k;for(let P=0;P<V;P++){let O=P*S-T;et[p]=O*v,et[g]=X*M,et[_]=U,c.push(et.x,et.y,et.z),et[p]=0,et[g]=0,et[_]=E>0?1:-1,h.push(et.x,et.y,et.z),f.push(P/y),f.push(1-w/A),W+=1}}for(let w=0;w<A;w++)for(let X=0;X<y;X++){let P=d+X+V*w,O=d+X+V*(w+1),z=d+(X+1)+V*(w+1),H=d+(X+1)+V*w;l.push(P,O,H),l.push(O,z,H),it+=6}o.addGroup(u,it,C),u+=it,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zr=class a extends Dn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],m=0,p=[],g=n/2,_=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2));function v(){let x=new I,b=new I,E=0,y=(e-t)/n;for(let A=0;A<=s;A++){let C=[],S=A/s,D=S*(e-t)+t;for(let T=0;T<=i;T++){let k=T/i,U=k*l+o,V=Math.sin(U),K=Math.cos(U);b.x=D*V,b.y=-S*n+g,b.z=D*K,f.push(b.x,b.y,b.z),x.set(V,y,K).normalize(),d.push(x.x,x.y,x.z),u.push(k,1-S),C.push(m++)}p.push(C)}for(let A=0;A<i;A++)for(let C=0;C<s;C++){let S=p[C][A],D=p[C+1][A],T=p[C+1][A+1],k=p[C][A+1];(t>0||C!==0)&&(h.push(S,D,k),E+=3),(e>0||C!==s-1)&&(h.push(D,T,k),E+=3)}c.addGroup(_,E,0),_+=E}function M(x){let b=m,E=new ft,y=new I,A=0,C=x===!0?t:e,S=x===!0?1:-1;for(let T=1;T<=i;T++)f.push(0,g*S,0),d.push(0,S,0),u.push(.5,.5),m++;let D=m;for(let T=0;T<=i;T++){let U=T/i*l+o,V=Math.cos(U),K=Math.sin(U);y.x=C*K,y.y=g*S,y.z=C*V,f.push(y.x,y.y,y.z),d.push(0,S,0),E.x=V*.5+.5,E.y=K*.5*S+.5,u.push(E.x,E.y),m++}for(let T=0;T<i;T++){let k=b+T,U=D+T;x===!0?h.push(U,U+1,k):h.push(U+1,U,k),A+=3}c.addGroup(_,A,x===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(r-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=e||(r.isVector2?new ft:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],s=[],r=[],o=new I,l=new He;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new I)}s[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Tt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(Tt(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends yn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends Jr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let a=0,t=0,e=0,n=0;function i(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,f){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(l-r)/(h+f)+(l-o)/f;d*=h,u*=h,i(r,o,d,u)},calc:function(s){let r=s*s,o=r*s;return a+t*s+e*r+n*o}}}var Gf=new I,Hf=new I,Pc=new dh,Ic=new dh,Lc=new dh,Zs=class extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Hf.subVectors(i[0],i[1]).add(i[0]),c=Hf);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Gf.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Gf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Pc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,p,g),Ic.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,p,g),Lc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,p,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ic.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Lc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wf(a,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*a+e}function yg(a,t){let e=1-a;return e*e*t}function Sg(a,t){return 2*(1-a)*a*t}function Mg(a,t){return a*a*t}function zr(a,t,e,n){return yg(a,t)+Sg(a,e)+Mg(a,n)}function bg(a,t){let e=1-a;return e*e*e*t}function Tg(a,t){let e=1-a;return 3*e*e*a*t}function wg(a,t){return 3*(1-a)*a*a*t}function Eg(a,t){return a*a*a*t}function kr(a,t,e,n,i){return bg(a,t)+Tg(a,e)+wg(a,n)+Eg(a,i)}var Ia=class extends yn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(kr(t,i.x,s.x,r.x,o.x),kr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends yn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(kr(t,i.x,s.x,r.x,o.x),kr(t,i.y,s.y,r.y,o.y),kr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends yn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends yn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends yn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zr(t,i.x,s.x,r.x),zr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends yn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zr(t,i.x,s.x,r.x),zr(t,i.y,s.y,r.y),zr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(Wf(o,l.x,c.x,h.x,f.x),Wf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},Ag=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Zs,CubicBezierCurve:Ia,CubicBezierCurve3:La,EllipseCurve:Jr,LineCurve:Da,LineCurve3:Na,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Kr,SplineCurve:Ua});var $r=class a extends Dn{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Tt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],c=[],h=1/e,f=new I,d=new ft,u=new I,m=new I,p=new I,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,p.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),l.push(u.x,u.y,u.z),p.copy(m)}for(let v=0;v<=e;v++){let M=n+v*h*i,x=Math.sin(M),b=Math.cos(M);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*x,f.y=t[E].y,f.z=t[E].x*b,r.push(f.x,f.y,f.z),d.x=v/e,d.y=E/(t.length-1),o.push(d.x,d.y);let y=l[3*E+0]*x,A=l[3*E+1],C=l[3*E+0]*b;c.push(y,A,C)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let x=M+v*t.length,b=x,E=x+t.length,y=x+t.length+1,A=x+1;s.push(b,E,A),s.push(y,A,E)}this.setIndex(s),this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.points,t.segments,t.phiStart,t.phiLength)}};var Js=class a extends Dn{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new I,m=new ft;for(let p=0;p<=i;p++){for(let g=0;g<=n;g++){let _=s+g/n*r;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let p=0;p<i;p++){let g=p*(n+1);for(let _=0;_<n;_++){let v=_+g,M=v,x=v+n+1,b=v+n+2,E=v+1;o.push(M,x,E),o.push(x,b,E)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cs=class a extends Dn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new I,d=new I,u=[],m=[],p=[],g=[];for(let _=0;_<=n;_++){let v=[],M=_/n,x=r+M*o,b=t*Math.cos(x),E=Math.sqrt(t*t-b*b),y=0;_===0&&r===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let C=A/e,S=i+C*s;f.x=-E*Math.cos(S),f.y=b,f.z=E*Math.sin(S),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),g.push(C+y,1-M),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let M=h[_][v+1],x=h[_][v],b=h[_+1][v],E=h[_+1][v+1];(_!==0||r>0)&&u.push(M,x,E),(_!==n-1||l<Math.PI)&&u.push(x,b,E)}this.setIndex(u),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qr=class a extends Dn{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new I,u=new I,m=new I;for(let p=0;p<=n;p++){let g=r+p/n*o;for(let _=0;_<=i;_++){let v=_/i*s;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(_/i),f.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,v=(i+1)*(p-1)+g-1,M=(i+1)*(p-1)+g,x=(i+1)*p+g;l.push(_,v,x),l.push(v,M,x)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var jr=class a extends Dn{constructor(t=new Kr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new I,l=new I,c=new ft,h=new I,f=[],d=[],u=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2));function p(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),v(),_()}function g(M){h=t.getPointAt(M/e,h);let x=r.normals[M],b=r.binormals[M];for(let E=0;E<=i;E++){let y=E/i*Math.PI*2,A=Math.sin(y),C=-Math.cos(y);l.x=C*x.x+A*b.x,l.y=C*x.y+A*b.y,l.z=C*x.z+A*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let M=1;M<=e;M++)for(let x=1;x<=i;x++){let b=(i+1)*(M-1)+(x-1),E=(i+1)*M+(x-1),y=(i+1)*M+x,A=(i+1)*(M-1)+x;m.push(b,E,A),m.push(E,y,A)}}function v(){for(let M=0;M<=e;M++)for(let x=0;x<=i;x++)c.x=M/e,c.y=x/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new a(new Ag[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xd(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];if(Xf(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Xf(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function We(a){let t={};for(let e=0;e<a.length;e++){let n=xd(a[e]);for(let i in n)t[i]=n[i]}return t}function Xf(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}var to=class extends Xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hs(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function fa(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var Ni=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Ni{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:s=t,o=2*e-n;break;case Xc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:r=t,l=2*n-e;break;case Xc:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),p=m*m,g=p*m,_=-d*g+2*d*p-d*m,v=(1+d)*g+(-1.5-2*d)*p+(-.5+d)*m+1,M=(-1-u)*g+(1.5+u)*p+.5*m,x=u*g-u*p;for(let b=0;b!==o;++b)s[b]=_*r[h+b]+v*r[c+b]+M*r[l+b]+x*r[f+b];return s}},Ba=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*f+r[l+d]*h;return s}},za=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Ni{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),p=1-m;for(let g=0;g!==o;++g)s[g]=r[c+g]*p+r[l+g]*m;return s}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let p=r[c+m],g=r[l+m],_=u*d+m*2,v=f[_],M=f[_+1],x=t*d+m*2,b=h[x],E=h[x+1],y=Rg(n,e,v,b,i);s[m]=vd(y,p,M,E,g)}return s}};function vd(a,t,e,n,i){let s=1-a;return s*s*s*t+3*s*s*a*e+3*s*a*a*n+a*a*a*i}function Cg(a,t,e,n,i){let s=1-a;return 3*s*s*(e-t)+6*s*a*(n-e)+3*a*a*(i-n)}function Rg(a,t,e,n,i){let s=(a-t)/(i-t);for(let r=0;r<8;r++){let o=vd(s,t,e,n,i)-a;if(Math.abs(o)<1e-10)break;let l=Cg(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fa(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fa(this.settings)&&(qf(this.settings.inTangents,t),qf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fa(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){jt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(i!==void 0&&Vm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ma,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let p=e[f+m];if(p!==e[d+m]||p!==e[u+m]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function qf(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]+=t}function Yf(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]*=t}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=ya;var Oi=class extends cn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Vr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}};Va.prototype.ValueTypeName="color";var Ga=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}};Ga.prototype.ValueTypeName="number";var Ha=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(s,0,r,c-o,r,c,l);return s}},eo=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends cn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Vr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends cn{constructor(t,e,n,i){super(t,e,n,i)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new I,pa=new Xn,Wn=new I,Ya=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ws,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,pa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(da,pa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var no=class extends Ya{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ph="\\[\\]\\.:\\/",Pg=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Ig="[^"+ph.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",mh),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Ug=new RegExp("^"+Lg+Dg+Ng+Og+"$"),Fg=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let i=n||Wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Wt=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Fg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Kc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var yh=class yh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};yh.prototype.isMatrix2=!0;var $c=yh;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Vg,alphatest_fragment:Gg,alphatest_pars_fragment:Hg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:$g,bumpmap_pars_fragment:Qg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:_0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:S0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:A0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:O0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:H0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:$0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:t_,normal_fragment_begin:e_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:s_,normal_vertex:r_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:h_,opaque_fragment:u_,packing:f_,premultiplied_alpha_fragment:d_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:__,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:y_,shadowmap_vertex:S_,shadowmask_pars_fragment:M_,skinbase_vertex:b_,skinning_pars_vertex:T_,skinning_vertex:w_,skinnormal_vertex:E_,specularmap_fragment:A_,specularmap_pars_fragment:C_,tonemapping_fragment:R_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:L_,uv_pars_fragment:D_,uv_pars_vertex:N_,uv_vertex:O_,worldpos_vertex:U_,background_vert:F_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:k_,cube_vert:V_,cube_frag:G_,depth_vert:H_,depth_frag:W_,distance_vert:X_,distance_frag:q_,equirect_vert:Y_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:K_,meshbasic_vert:$_,meshbasic_frag:Q_,meshlambert_vert:j_,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},j={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Sd={basic:{uniforms:We([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:We([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:We([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:We([j.common,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.roughnessmap,j.metalnessmap,j.fog,j.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:We([j.common,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.gradientmap,j.fog,j.lights,{emissive:{value:new te(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:We([j.common,j.bumpmap,j.normalmap,j.displacementmap,j.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:We([j.points,j.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:We([j.common,j.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:We([j.common,j.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:We([j.common,j.bumpmap,j.normalmap,j.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:We([j.sprite,j.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:We([j.common,j.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:We([j.lights,j.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Sd.physical={uniforms:We([Sd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var _x=new dt;_x.set(-1,0,0,0,1,0,0,0,1);var Lb={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};var Db=new Float32Array(16),Nb=new Float32Array(9),Ob=new Float32Array(4);var Ub={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[oh]:"Neutral",[sh]:"Custom"};var Fb={[Zf]:"SHADOWMAP_TYPE_PCF",[Jf]:"SHADOWMAP_TYPE_VSM"};var Bb={[id]:"ENVMAP_MODE_REFRACTION"};var zb={[jc]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};var xx=new dt;xx.set(-1,0,0,0,1,0,0,0,1);var kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ui=a=>Math.min(255,Math.max(0,a)),It=(a,t)=>Math.exp(-a*a/(t*t));var Sh=new Map;function yx(a){if(Sh.has(a))return Sh.get(a);let t=new Uint32Array(256*256);for(let e=0;e<256;e++)for(let n=0;n<256;n++){let i=n/127.5-1,s=e/127.5-1,r=Math.sqrt(Math.max(0,1-i*i-s*s)),o=Math.max(0,.55*r-.56*i+.62*s),l=Math.max(0,-.65*i+.68*s+.32*r),c=Math.max(0,i*.93+s*.24-.16*r),h=It(i+.47+.16*s,.29)*It(s-.24,.95),f=It(i+.18,.54)*It(s-.6,.33),d=It(i-.81+s*.09,.085)*It(s-.08,.87),u=(1-r)**3,m=It(s-.82,.18),p=It(i+.42+.09*s,.055)*It(s-.16,.73),g=h*29+f*25+d*78+m*36+u*21+p*21,_=(A,C,S)=>1/(1+Math.exp((Math.abs(A)-C)/S)),v=_(i+.39+.18*s,.105,.018)*_(s-.16,.52,.04),M=_(i-.77+.13*s,.048,.012)*_(s-.12,.78,.06),x=It(i+.91,.04)*It(s,.59),b,E,y;if(a==="ABS"||a==="silicone"){let A=.54*r-.62*i+.58*s,C=Math.sqrt(Math.max(0,(A+.61)/1.61)),S=135+C*91+s*20+16*c+11*u,D=14*h+f*8+It(i-.86+s*.09,.16)*It(s,.85)*19+x*7,T=a==="silicone"?87+C*66+6*s:S+D;b=T-6+C*7,E=T-2+C*2,y=T+6-6*C}else if(a==="alloy"||a==="reflector"){let A=i*.78+s*.69,C=26+v*84+M*148+x*109+o*49+g*1.21+It(A+.52,.088)*113+It(A-.43,.15)*105+It(s+.67,.048)*105+It(A+.74,.02)*75;b=C*.95,E=C,y=C*1.07+9}else if(a==="graphite"||a==="rubber"||a==="ink"){let A=a==="graphite"?1:a==="ink"?.23:.44,C=(6+o*12+v*11+M*30+x*19+g*.32+p*5+u*27)*A;b=C,E=C+2,y=C+6+d*11}else if(a==="optical"){let A=Math.sqrt(i*i+s*s),C=It(A-.65,.14),S=It(A-.4,.052),D=It(i*.53+s-.42,.092)*It(i+.3,.32),T=It(i*.62+s+.53,.045)*It(i-.21,.33),k=It(i+.22,.061)*It(s-.25,.058);b=4+C*12+D*105+T*112+k*215,E=7+C*54+D*185+S*38+T*54+k*238,y=15+C*96+D*216+S*35+T*174+k*253}else if(a==="cell"){let A=4+o*6+f*18+h*8+m*25+d*28;b=A,E=A+8,y=A+20}else if(a==="brass"||a==="emitter"){let A=a==="brass"?108+o*99+g:194+o*42+g;b=A+19,E=A*.87,y=A*.49}else a==="sensor"?(b=34+f*39,E=62+g,y=84+g):(b=8+g*.2,E=36+o*24,y=38+g*.22);t[e*256+n]=255<<24|ui(y)<<16|ui(E)<<8|ui(b)}return Sh.set(a,t),t}function Md(a){let t=a.getContext("2d",{alpha:!0});a.dataset.engine="cpu";let e=document.createElement("canvas"),n=e.getContext("2d"),i=1,s,r,o,l,c,h,f,d,u=document.createElement("canvas");u.width=320,u.height=64;let m=u.getContext("2d");m.fillStyle="white",m.font="bold 56px Arial",m.textAlign="center",m.fillText("ANBIUX",160,53);let p=m.getImageData(0,0,320,64).data,g=new dt,_=new WeakMap;function v(x,b){let E=x.geometry,y=E.attributes.position.array,A=E.attributes.normal.array,C=E.index?.array,S=x.matrixWorld.elements,D=g.getNormalMatrix(x.matrixWorld).elements,T=_.get(E);T||(T=new Float32Array(y.length*2),_.set(E,T));let k=x.material.name,U=yx(k),V=k==="ABS",K=k==="graphite",W=x.name==="GEO-wordmark",it=k==="optical",et=k==="cell";for(let P=0,O=0;P<y.length;P+=3,O+=6){let z=y[P],H=y[P+1],R=y[P+2];T[O]=o/2+(z*S[0]+H*S[4]+R*S[8]+S[12])*b,T[O+1]=l/2-(z*S[1]+H*S[5]+R*S[9]+S[13])*b,T[O+2]=z*S[2]+H*S[6]+R*S[10]+S[14],z=A[P],H=A[P+1],R=A[P+2];let N=z*D[0]+H*D[3]+R*D[6],G=z*D[1]+H*D[4]+R*D[7],ct=z*D[2]+H*D[5]+R*D[8],Q=1/Math.sqrt(N*N+G*G+ct*ct||1);N*=Q,G*=Q,ct*=Q,T[O+3]=N,T[O+4]=G,T[O+5]=ct}let w=C?C.length:y.length/3,X=s.data;for(let P=0;P<w;P+=3){let O=6*(C?C[P]:P),z=6*(C?C[P+1]:P+1),H=6*(C?C[P+2]:P+2),R=T[O],N=T[O+1],G=T[z]-R,ct=T[z+1]-N,Q=T[H]-R,ot=T[H+1]-N,lt=G*ot-ct*Q;if(lt>=-1e-5)continue;let F=Math.max(0,Math.ceil(Math.min(R,T[z],T[H]))),J=Math.min(o-1,Math.floor(Math.max(R,T[z],T[H]))),rt=Math.max(0,Math.ceil(Math.min(N,T[z+1],T[H+1]))),Ut=Math.min(l-1,Math.floor(Math.max(N,T[z+1],T[H+1]))),L=ot/lt,_t=-ct/lt;for(let wt=rt;wt<=Ut;wt++){let q=((F-R)*ot-(wt-N)*Q)/lt,B=((wt-N)*G-(F-R)*ct)/lt,st=wt*o+F;for(let xt=F;xt<=J;xt++,q+=L,B+=_t,st++){let Gt=1-q-B;if(q<-5e-5||B<-5e-5||Gt<-5e-5)continue;let At=Gt*T[O+2]+q*T[z+2]+B*T[H+2];if(At<=r[st])continue;r[st]=At;let Zt=Gt*T[O+3]+q*T[z+3]+B*T[H+3],Lt=Gt*T[O+4]+q*T[z+4]+B*T[H+4];h[st]=Zt*127,f[st]=Lt*127;let Ft=U[(127.5+Lt*127.4|0)*256+(127.5+Zt*127.4|0)];if(V||K){let Y=(xt-o*.5)/b,Z=(l*.5-wt)/b,ut=Zt+.21*Lt+.16*Y+.09*Z-.09*At,St=Math.max(0,1-Math.abs(ut+.16)*8),Ht=Math.max(-1,Math.min(1,Z*.48+Y*.2)),zt=K?26*St*St+Ht*8:Ht*9;Ft=4278190080|ui((Ft&255)+zt)|ui((Ft>>8&255)+zt)<<8|ui((Ft>>16&255)+zt*1.06)<<16}if(et||it||W){let Y=Gt*y[O/2]+q*y[z/2]+B*y[H/2],Z=Gt*y[O/2+1]+q*y[z/2+1]+B*y[H/2+1];if(W){if(Gt*y[O/2+2]+q*y[z/2+2]+B*y[H/2+2]>.8&&Math.abs(Y)<.399&&Math.abs(Z)<.079){let St=160+Y*400|0,Ht=32-Z*400|0;p[4*(St+Ht*320)+3]>95&&(Ft=4286674799)}}else if(et){let ut=Math.abs(Y*2.7-Math.round(Y*2.7)),St=Math.abs(Z*18-Math.round(Z*18)),Ht=Math.max(0,1-Math.abs(Y+Z*.37+S[12]*.48+S[2]*.36)*4),zt=(ut<.009?34:St<.12?7:0)+Math.floor(Ht*Ht*49);Ft+=zt*65793}else{let ut=Math.hypot(Y,Z),St=It(ut-.88,.025)*44+It(ut-.75,.012)*35,Ht=It(ut-.44,.084)*(1-Z)*.72+It(ut-.28,.02)*.49,zt=It(Zt+.29,.13)*It(Lt-.24-.37*Zt,.039)*197,$e=It(Lt+.32-.49*Zt,.072)*It(Zt-.18,.19),Nn=ut<.22?.21:.61,hn=zt+St;Ft=4278190080|ui((Ft&255)*Nn+hn+Ht*8+$e*108)|ui((Ft>>8&255)*Nn+hn+Ht*45+$e*51)<<8|ui((Ft>>16&255)*Nn+hn+Ht*64+$e*150)<<16}}c[st]=Ft}}}}function M(x){let b=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,-.707],[-.707,.707],[.707,-.707]],E=[];for(let A=0;A<(d?24:4);A++){let C=b[A%8],S=x*(A<8?.046:A<16?.117:.224),D=Math.round(C[0]*S),T=Math.round(C[1]*S);E.push([D+T*o,D/x,-T/x,x/S])}let y=s.data;for(let A=0;A<o*l;A++){let C=r[A];if(C===-1/0)continue;let S=h[A]/127,D=f[A]/127,T=Math.sqrt(Math.max(0,1-S*S-D*D)),k=0;for(let W=0;W<E.length;W++){let it=E[W],et=r[A+it[0]]-C;if(et<-.25||et>.85||!Number.isFinite(et))continue;let w=et*T+it[1]*S+it[2]*D;w>.006&&(k+=Math.min(1,(w-.006)*it[3])*(1-Math.abs(et)*1.1))}let U=1-Math.min(.56,k*(d?.029:.14)),V=A*4,K=d?((Math.imul(A^A>>>11,19239653)>>>22&7)-3.5)*.36:0;y[V]=y[V]*U+K,y[V+1]=y[V+1]*U+K,y[V+2]=y[V+2]*(U*.94+.06)+K}}return{getPixelRatio:()=>i,setPixelRatio:x=>i=x,setSize(x,b){o=Math.max(1,Math.floor(x*i)),l=Math.max(1,Math.floor(b*i));let E=Math.min(devicePixelRatio,i);a.width=Math.floor(x*E),a.height=Math.floor(b*E),o>a.width&&(e.width=o,e.height=l),s=t.createImageData(o,l),r=new Float32Array(o*l),c=new Uint32Array(s.data.buffer),h=new Int8Array(o*l),f=new Int8Array(o*l)},render(x,b,E){d=E,x.updateMatrixWorld(!0),s.data.fill(0),r.fill(-1/0);let y=l/(b.top-b.bottom);x.traverseVisible(A=>{A.isMesh&&v(A,y)}),M(y),o>a.width?(n.putImageData(s,0,0),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",t.drawImage(e,0,0,a.width,a.height)):t.putImageData(s,0,0)},dispose(){s=r=null}}}var io=new I;function Sn(a,t,e,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;io.copy(t),io[n]=0,io.normalize();let c=.5*r/(r+o),h=1-io.angleTo(a)/l;return Math.sign(io[e])===1?h*c:o/(r+o)+c+c*(1-h)}var Ja=class a extends Yr{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,p=new I,g=.5/r;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*s,f[_+1]=h.y*Math.sign(l.y)+c.y*s,f[_+2]=h.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/m)){case 0:p.set(1,0,0),u[v+0]=Sn(p,c,"z","y",s,n),u[v+1]=1-Sn(p,c,"y","z",s,e);break;case 1:p.set(-1,0,0),u[v+0]=1-Sn(p,c,"z","y",s,n),u[v+1]=1-Sn(p,c,"y","z",s,e);break;case 2:p.set(0,1,0),u[v+0]=1-Sn(p,c,"x","z",s,t),u[v+1]=Sn(p,c,"z","x",s,n);break;case 3:p.set(0,-1,0),u[v+0]=1-Sn(p,c,"x","z",s,t),u[v+1]=1-Sn(p,c,"z","x",s,n);break;case 4:p.set(0,0,1),u[v+0]=1-Sn(p,c,"x","y",s,t),u[v+1]=1-Sn(p,c,"y","x",s,e);break;case 5:p.set(0,0,-1),u[v+0]=Sn(p,c,"x","y",s,t),u[v+1]=1-Sn(p,c,"y","x",s,e);break}}static fromJSON(t){return new a(t.width,t.height,t.depth,t.segments,t.radius)}};function bd(a){let t=a?Md(a):null,e=new Hr,n=new no(-3,3,3,-3,.1,100);n.position.set(0,0,15);function i(P,O,z,H){let R=new to({color:O,metalness:z,roughness:H});return R.name=P,R}let s=i("ABS",15987697,0,.54),r=i("alloy",11252157,1,.26),o=i("graphite",2237482,0,.27),l=i("rubber",1052951,0,.52),c=i("board",1195065,0,.42),h=i("brass",11770207,1,.26),f=i("sensor",2509206,0,.2),d=i("optical",1057098,0,.075),u=i("emitter",16768896,0,.27),m=i("reflector",14606312,1,.14),p=i("cell",1055795,0,.22),g=i("ink",526864,0,.15),_=i("silicone",9805738,0,.5),v=new Map,M=(P,O)=>(v.has(P)||v.set(P,O()),v.get(P)),x,b=[],E,y;function A(P,O=0,z=0,H=0,R="assembly"){let N=new Gr;return N.name="GEO-"+R,P.add(N),N.position.set(O,z,H),N}function C(P,O,z,H,R,N){let G=new qr(O,z);return G.position.set(H,R,N),P.add(G),G}function S(P,O,z,H,R,N,G,ct,Q=.04){return C(P,M([O,z,H,Q].join(),()=>new Ja(O,z,H,O>.5?3:1,Q)),R,N,G,ct)}function D(P,O,z,H,R,N,G,ct){let Q=C(P,M("ball",()=>new cs(1,72,46)),R,N,G,ct);return Q.scale.set(O,z,H),Q}function T(P,O,z,H,R,N,G,ct=!1){let Q=C(P,M("d"+O+":"+z,()=>{if(O<.16)return new Zr(O,O,z,20);let ot=Math.min(O*.083,z*.29,.072),lt=[new ft(0,-z/2)];for(let F of[-1,1])for(let J=0;J<=5;J++){let rt=(J/5+(F===-1?-1:0))*Math.PI/2;lt.push(new ft(O-ot+ot*Math.cos(rt),F*(z/2-ot)+ot*Math.sin(rt)))}return lt.push(new ft(0,z/2)),new $r(lt,O>.42?72:40)}),H,R,N,G);return ct||(Q.rotation.x=Math.PI/2),Q}function k(P,O,z,H,R,N,G){return C(P,M("t"+O+":"+z,()=>new Qr(O,z,8,O>.25?64:24)),H,R,N,G)}function U(P,O,z,H,R=0){return b.push([P,P.position.clone(),new I(O,z,H),R]),P}function V(P,O,z,H,R,N,G=!0){let ct=G&&["D8Q","D31","D20","A22QQ"].includes(y),Q=G&&{K5:.73,K6Q:.75,A13:.78,A8:.79,D21:.72,K3:.82,A9Q:.79,K10Q:.88}[y]||1,ot=q=>G?q/R:q/.33,lt=A(P,O,z,H,"optics");lt.scale.setScalar(R);let F=U(A(lt,0,0,0,"LED carrier"),0,0,ot(G?1.05:.26),.18),J=G&&y==="K10Q",rt=J||G&&["A8","A13","A22QQ"].includes(y),Ut=C(F,M("ringCarrier",()=>new Js(.43,.99,72)),rt?s:o,0,0,.046),L=U(A(lt,0,0,.01,"lens seal"),0,0,ot(G?1.47:.46),.115);if(k(L,.474,.033,r,0,0,.027),k(L,.415,.031,l,0,0,.021),k(F,.969,.033,rt?s:o,0,0,0),k(F,.961,.016,rt?s:o,0,0,.056),G&&(y==="A8"||y==="A13"))for(let q of[-1,1])D(F,.206,.665,.062,g,.65*q,y==="A8"?0:-.13,.061).rotation.z=-q*(y==="A8"?0:.17);if(J){for(let q of[-1,1]){S(F,.347,.594,.062,g,.71*q,0,.075,.03);for(let B of[-1,1])T(F,.174,.062,g,.71*q,B*.296,.075)}S(F,.308,.346,.062,g,0,-.706,.075,.03);for(let q of[-1,1])T(F,.173,.062,g,.154*q,-.706,.075)}for(let q=0;q<N;q++){let B=(q/N+.5/N)*Math.PI*2,st=Math.cos(B)*.733,xt=Math.sin(B)*.733;if(G&&y==="K6Q"){let Zt=-Math.PI/2+(q-1.5)*.37;st=.748*Math.cos(Zt),xt=.748*Math.sin(Zt)}G&&y==="K5"&&(st=q?.71:-.71,xt=0),G&&y==="A8"&&(st=(q<4?-1:1)*(q%4===0||q%4===3?.56:.68),xt=(q%4-1.5)*.29),G&&y==="D20"&&(st=q<3?-.67:.67,xt=(q%3-1)*.39),J&&([st,xt]=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]][q]),G&&y==="A13"&&(q<3?(st=(q-1)*.329,xt=.665):(st=q<6?-.695:.695,xt=.12-q%3*.272)),G&&y==="D31"&&(st=(q-1.5)*.342,xt=.828),G&&y==="D21"&&(st=q<2?-.62:.62,xt=q%2?-.25:.25);let Gt=J?q<6&&q%3!==1:G&&(y==="A13"||y==="K6Q"||["K3","A9Q"].includes(y)&&[1,2,5,6].includes(q)||y==="A8"&&(q%4===0||q%4===3)),At=G&&{K10Q:.134,K5:.18,D21:.187,K3:.157,A9Q:.154,A8:.135,A13:.133,K6Q:.122}[y]||.145;W(F,st,xt,.116,At,Gt)}let _t=U(A(lt,0,0,.12,"lens barrel"),0,0,ot(G?1.91:.68),.06);T(_t,.483,.18,l,0,0,0),k(_t,.432,.025,r,0,0,.093),T(_t,.38,.12,o,0,0,.09),k(_t,.33,.018,f,0,0,.16);let wt=U(A(lt,0,0,.28,"front glass"),0,0,ot(G?2.53:.91));T(wt,.316,.034,g,0,0,0),D(wt,.289,.289,.183,d,0,0,.014);for(let q=0;q<3;q++)k(_t,.48,.009,q===0?r:o,0,0,-.045+q*.039);k(wt,.305,.009,m,0,0,.042);for(let q of[wt,_t,L])q.scale.setScalar(Q);if((ct||Q<1)&&T(F,.433,.036,l,0,0,.023),G&&y==="D20"&&(T(F,.266,.09,l,0,-.39,.085),D(F,.241,.241,.05,o,0,-.39,.133)),G&&y==="D21"&&T(F,.066,.055,_,0,.8,.065),G&&y==="K6Q"){let q=C(F,M("lamp-arc",()=>new Js(.546,.91,42,1,-2.33,1.52)),_,0,0,.062)}if(G&&y==="A8"){for(let q=0;q<3;q++)S(F,.21-q*.044,.026,.04,g,0,.81-.059*q,.074);T(F,.079,.044,g,0,-.76,.075)}if(G&&y==="A13")for(let q of[-1,1])T(F,.044,.046,g,q*.18,-.68,.072);if(G&&y==="D20")for(let q of[wt,L,_t])q.position.y=.345,b.find(B=>B[0]===q)[1].y=.345,q.scale.setScalar(.56)}function K(P,O,z,H,R){T(P,R,.018,l,O,z,H),T(P,R*.76,.021,r,O,z,H+.006),S(P,R*1.01,R*.2,.008,g,O,z,H+.017,.001).rotation.z=.61,S(P,R*.2,R*1.01,.008,g,O,z,H+.017,.001).rotation.z=.61}function W(P,O,z,H,R,N=!1){let G=A(P,O,z,H,"reflector");G.scale.setScalar(R),T(G,1,.32,g,0,0,0),k(G,.82,.095,m,0,0,.152),T(G,.72,.21,r,0,0,.136),k(G,.56,.076,m,0,0,.24),T(G,.52,.072,N?_:u,0,0,.236),T(G,.3,.07,N?o:s,0,0,.289),S(G,.24,.24,.06,N?_:u,0,0,.329,.023)}function it(P,O,z,H,R){let N=U(A(x,P*O,z,H,"antenna"),P*.64,.27,-.27,.13);D(N,.088,.09,.088,s,0,.004,0),O>.9&&(T(N,.088,.19,s,-P*.072,.004,0).rotation.z=Math.PI/2,T(N,.049,.012,_,P*.028,.004,0).rotation.z=Math.PI/2,T(N,.037,.014,s,P*.031,.004,0).rotation.z=Math.PI/2),T(N,.069,R,s,0,R/2,0,!0),D(N,.069,.074,.069,s,0,R,0),T(N,.088,.217,s,0,.11,0,!0),T(N,.076,.023,_,0,.231,0,!0),T(N,.08,.045,s,0,.254,0,!0)}function et(P){x&&e.remove(x),x=A(e),b=[],y=P;let O=P.startsWith("D"),z=P==="K5",H=P==="K6Q",R=P==="A8"||P==="A13",N=P==="A22QQ",G=["A13","A8","K3","D31","D21"].includes(P),ct=!G&&!z,Q=U(A(x,0,0,0,"housing"),0,.86,-.45,.14);if(E=U(A(x,0,H?-1.095:P==="D31"?-.98:N?-1.015:-1.045,0,"tilting head"),0,-.24,0),z){T(Q,.97,1.11,s,0,.403,0,!0),D(Q,.97,.91,.97,s,0,.905,0);let F=U(A(x,0,-.6,0,"call button pedestal"),0,-.78,0,.12);T(F,.986,.82,s,0,0,0,!0).name="GEO-wordmark",T(F,.962,.068,o,0,.425,0,!0),T(F,.948,.045,_,0,-.415,0,!0),S(F,.194,.326,.077,_,0,-.17,.965,.038),S(F,.168,.302,.08,s,0,-.17,.974,.04),S(F,.035,.117,.012,_,0,-.17,1.014,.006).rotation.z=.61,E.position.y=.802,b.find(J=>J[0]===E)[1].y=.802,S(E,1.262,1.544,.865,s,0,-.015,.497,.425),S(E,1.179,1.47,.793,g,0,0,.56,.39),T(E,.55,.13,l,0,.092,.928),V(E,0,.095,1.001,.513,2)}else{let F=U(A(x,0,.31,-1.32,"wall plate"),0,.37,-1.12,.06);if(S(F,1.35,1.29,.18,s,0,0,0,.085),(R||P==="A9Q")&&(F.position.z=-1.76,b.find(B=>B[0]===F)[1].z=-1.76,S(F,.67,.65,1.38,s,0,.36,.72,.199)),P==="K10Q"||P==="K3")for(let B of[-.51,.51])for(let st of[-.43,.43])S(F,.102,.229,.017,_,B,st,.094,.008);S(F,.64,.49,.87,s,0,0,.46,.11);for(let B of[-.51,.51])for(let st of[-.43,.43])K(F,B,st,.099,.067);if(R||P==="A9Q")C(Q,M("a8-top",()=>new cs(1,64,32,0,2*Math.PI,0,Math.PI*.5)),s,0,.21,0).scale.y=P==="A9Q"?.855:1.03,T(Q,1,.39,s,0,.07,0,!0),T(Q,1.004,.017,_,0,.241,0,!0),T(Q,1.018,.041,s,0,-.115,0,!0);else{let B=P==="K3"?1.16:P==="D31"?.94:P==="D21"?.92:1.15,st=T(Q,.985,B,s,0,B/2-.155,0,!0);["K3","D8Q","D21","D31"].includes(P)&&(st.name="GEO-wordmark"),!O&&P!=="K3"&&(k(Q,.985,.005,_,0,.86,0).rotation.x=Math.PI/2);let xt=U(A(Q,0,B-.102,0,"top cap"),0,.43,0,.04);T(xt,.665,.154,s,0,0,0,!0),T(xt,.61,.04,_,0,-.078,0,!0);for(let Gt of[-.51,.51])for(let At of[-.32,.32])T(xt,.024,.014,r,Gt,.066,At,!0);T(Q,.962,.042,_,0,-.15,0,!0),T(Q,.941,.041,s,0,-.184,0,!0)}if(!H)for(let B of[-1,1])it(B,R?.59:1.01,.25,R?-1.53:-.34,R?2.16:P==="D31"?1.94:O?1.42:P==="A9Q"?2.06:P==="K3"?2.09:1.83);if(ct)if(N){T(Q,1.039,.83,o,0,.45,0,!0),T(Q,1.136,.21,s,0,.915,0,!0);for(let B of[-1,1]){let st=U(A(Q,B*.55,.45,.914,"angled optic"),B*.36,0,.4,.12);st.rotation.y=B*.49,S(st,.966,.65,.22,g,0,0,.014,.103),V(st,.154*B,0,.145,.242,0,!1);for(let xt of[-1,1])W(st,-B*.243,xt*.132,.137,.124)}}else if(H){T(Q,1.012,.839,o,0,.441,0,!0);for(let B of[-.59,.59])T(Q,.194,.08,r,B,.46,.843),k(Q,.152,.047,u,B,.46,.892),S(Q,.39,.09,.06,o,B,.46,.918);V(Q,0,.47,1,.35,0,!1)}else if(P==="D8Q"){let B=U(A(Q,0,1.47,.81,"aux camera pod"),0,.36,.43);T(B,.605,.62,s,0,0,0),k(B,.511,.051,s,0,0,.32),D(B,.158,.158,.1,g,0,-.201,.323),V(B,0,.148,.344,.154,0,!1)}else{let B=U(A(Q,0,.48,1.14,"upper window"),0,0,.49,.24),st=P==="A9Q";if(B.rotation.x=st?.16:0,P==="K10Q"&&B.scale.set(.96,1.045,1),st&&B.scale.set(.965,.947,1),st&&(B.position.z=1.21,b[b.length-1][1].z=1.21),S(Q,1.43,.94,.6,s,0,.48,.81,.164),st){let xt=S(Q,1.405,.94,.225,s,0,.487,1.062,.11);xt.rotation.x=.16}P==="D20"&&(T(B,.323,.15,o,0,.39,-.03),T(B,.189,.07,l,0,.423,.051),B.scale.x=.935);for(let xt of[-.585,.585])for(let Gt of[-.35,.35])K(B,xt,Gt,.017,.032);S(B,1.332,.862,.206,g,0,0,-.095,.102),S(B,1.358,.882,.208,_,0,0,-.111,.104);for(let xt of[-.436,.436])for(let Gt of[.305,.648])W(B,xt,Gt-.48,.042,.126);V(B,0,0,.02,P==="D20"?.195:.224,0,!1)}for(let B of[-1,1]){let st=U(A(Q,.835*B,-.633,.015,"side pivot"),.46*B,-.18,0,.08);S(st,.254,1.115,1.008,s,0,0,0,.126),T(st,.502,.25,s,0,-.43,0).rotation.set(0,0,Math.PI/2),T(st,.124,.166,_,0,-.43,0).rotation.set(0,0,Math.PI/2)}let J=U(A(E,0,0,0,"gimbal shell"),0,.09,-.19,.23),rt=H?.62:.79,Ut=M("open"+rt,()=>new cs(.852,88,44,0,Math.PI*2,rt,Math.PI-rt));C(J,Ut,H||P==="D31"?o:s,0,0,0).rotation.x=Math.PI/2;let L=.852*Math.sin(rt),_t=.852*Math.cos(rt);k(J,L,.012,H?o:s,0,0,_t),T(J,L*.985,.04,l,0,0,_t-.043),k(J,L*.78,.052,o,0,0,_t-.013);let wt=U(A(E,0,0,_t+.06,"retainer"),0,0,.32,.19);T(wt,L+.014,.136,H||P==="D31"?o:s,0,0,0),T(wt,.49,.14,H||P==="D31"?o:s,0,0,.08),k(wt,.461,.013,H?o:s,0,0,.16);for(let B=0;B<4;B++){let st=Math.cos(B*Math.PI*.5)*.525,xt=Math.sin(B*Math.PI*.5)*.525;H||T(wt,.032,.024,s,st,xt,.078)}for(let B=-2;B<=2;B++)S(J,.035,.128,.024,l,B*.092,-.687,.504-B*B*.009,.011).rotation.x=-.91;if(N){let B=U(A(E,0,-.34,.897,"flood light"),0,-.32,.96,.11);S(B,1.022,.414,.071,o,0,0,0);for(let st=-3;st<=3;st++)for(let xt of[-1,0,1])S(B,.122,.124,.034,m,st*.136,xt*.126,.037,.012),S(B,.063,.066,.017,u,st*.136,xt*.126,.059,.007);S(E,.891,.383,.184,g,0,.128,.824,.091)}let q={A22QQ:.163,K10Q:.586,K6Q:.555,D31:.23,D21:.718,K3:.634,A9Q:.691,A8:.661,A13:.651,D20:.694,D8Q:.164}[P]||.613;if(P==="A13"&&S(F,.85,.72,1.5,s,0,.056,.67,.22),R){S(F,.59,.28,1.32,s,0,.45,.65,.13);for(let B of[-.35,.35])S(E,.057,.38,.016,o,B,-.48,.7)}if(P==="D8Q"&&(D(E,.151,.151,.133,g,0,.254,.873),S(E,.775,.296,.142,o,0,-.159,.882,.071),k(E,.544,.035,s,0,0,.855)),H&&(T(E,.56,.49,o,0,0,.618),k(E,.521,.01,l,0,0,.765),k(E,.487,.012,r,0,0,.849)),P==="D31"){S(E,1.31,1.46,.64,o,0,-.016,.565,.25),S(E,.793,.327,.052,l,0,-.43,.903,.025);let B=U(A(E,0,.423,.89,"four lamp rail"),0,.47,.85,.19);for(let st=0;st<4;st++)S(B,.149,.18,.064,_,(st-1.5)*.178,0,.016,.03),S(B,.091,.119,.042,u,(st-1.5)*.178,0,.061,.019);T(E,.028,.052,f,.451,-.455,.91)}V(E,0,N?.129:P==="D8Q"?-.157:0,N?.927:H?.873:P==="D31"?.906:P==="D8Q"?.965:.832,q,{A22QQ:0,A13:9,D21:4,K6Q:4,D31:0,D8Q:0,D20:6}[P]??8)}let ot=U(A(E,0,N?.129:P==="D8Q"?-.157:P==="D20"?.239:z?.095:0,z?.48:.3,"sensor board"),0,0,z?1.05:.94,.1);S(ot,.85,.84,.06,c,0,0,0),S(ot,.42,.42,.068,l,0,0,.04),S(ot,.28,.28,.045,f,0,0,.09);for(let F=0;F<8;F++)for(let J of[-1,1])S(ot,.04,.074,.012,h,(F-3.5)*.087,J*.338,.035,.003);let lt=U(A(E,0,0,.01,"processor"),0,-.18,-2.12,.11);S(lt,.72,.7,.055,c,0,0,0),S(lt,.42,.42,.08,o,0,0,.06);for(let F=0;F<6;F++)S(lt,.03,.14,.018,h,(F-2.5)*.09,.245,.05);if(P!=="D20"){let F=U(A(E,.04,-.4,-.13,"memory slot"),1.12,-.64,.1,.1);S(F,.46,.09,.4,r,0,0,0),S(F,.38,.05,.12,l,0,.005,.18);let J=U(A(F,0,0,0,"microSD"),0,0,.81);S(J,.315,.04,.398,o,0,0,.11);for(let rt=0;rt<6;rt++)S(J,.029,.012,.13,h,(rt-2.5)*.044,.024,.085)}if(O){let F=U(A(Q,0,.36,0,"battery module"),.18,0,-1.56,.13);for(let _t of[-.21,0,.21])T(F,.098,.63,c,_t,0,0,!0),T(F,.077,.062,h,_t,.314,0,!0);let J=U(A(x,0,2.239,-.38,"solar array"),0,1.16,-.52),rt=P==="D20"?[3.37,1.93]:P==="D21"?[2.92,1.63]:P==="D8Q"?[2.49,2.16]:[1.816,2.867];J.rotation.x=P==="D20"?-.79:P==="D8Q"?-.35:-.77;let[Ut,L]=rt;S(J,Ut,L,.105,r,0,0,0,.047),S(J,Ut-.044,L-.044,.057,g,0,0,.036,.024),S(J,Ut-.11,L-.11,.016,p,0,0,.065,.007),S(J,.51,.51,.19,s,0,0,-.124,.07);for(let _t of[-1,1])S(J,.061,.29,.25,_,.125*_t,0,-.26);T(J,.091,.414,r,0,0,-.32).rotation.set(0,0,Math.PI/2),P==="D31"?(J.position.x=-2.112,J.position.y=1.265,J.position.z=-.43,J.rotation.x=-.354,J.rotation.y=.22,S(x,2.02,.112,.112,s,-1.036,.63,-1.066),b.find(_t=>_t[0]===J)[1].copy(J.position)):P==="D8Q"?(J.position.set(1.762,1.161,-1.319),J.rotation.y=-.18,b.find(_t=>_t[0]===J)[1].copy(J.position),S(x,1.65,.115,.136,s,.853,.91,-1.43)):T(x,.095,1.26,s,0,1.51,-.48,!0)}if(!O&&!z){let F=U(A(x,0,0,-1,"power lead"),-.71,0,-.34),J=new Zs([[0,.23,0],[-.21,-.06,-.35],[-.24,-.72,-.43],[-.38,-.89,-.43],[-.52,-.76,-.43],[-.52,-.62,-.43]].map(rt=>new I(...rt)));C(F,M("cable",()=>new jr(J,32,.022,8,!1)),s,0,0,0),T(F,.055,.19,s,-.52,-.54,-.43,!0),T(F,.041,.016,l,-.52,-.44,-.43,!0)}}function w(P){return P.startsWith("D")?.22:0}function X(P,O,z=!1){O!==y&&et(O);let{turn:H,scale:R,explode:N,tilt:G,lift:ct,yaw:Q}=P;x.rotation.set(G,H,0),E.rotation.y=Q,x.position.y=ct-w(O)*N-(O==="K5"?.46:O==="D31"||O==="D8Q"?.36:O.startsWith("D")?.56:.105);for(let[rt,Ut,L,_t]of b){let wt=rt.name.includes("front glass")?.69:rt.name.includes("barrel")?.8:rt.name.includes("lens seal")?.89:1,q=rt.name.includes("sensor board")?.315:rt.name.includes("memory slot")?.23:_t,B=fh.clamp((N-q)/(wt-q),0,1),st=B*B*(3-2*B);rt.position.copy(Ut).addScaledVector(L,st)}if(!t)return;let ot=a.clientWidth,lt=a.clientHeight;if(!ot||!lt)return;let F=z?Math.min(3,1560/Math.max(ot,lt)):Math.min(1.5,720/Math.max(ot,lt));(t.getPixelRatio()!==F||a.width!==Math.floor(ot*Math.min(F,devicePixelRatio))||a.height!==Math.floor(lt*Math.min(F,devicePixelRatio)))&&(t.setPixelRatio(F),t.setSize(ot,lt,!1));let J=(innerWidth>760?1.23:1)*(O==="A8"||O==="A13"||O==="K3"?1.095:O==="A9Q"?1.05:1)*(1+N*(O==="K5"?.55:O==="D31"||O==="D8Q"?.245:.15))*(O==="K5"?3.55:O.startsWith("D")?5.82:5.01)/R*Math.max(1,lt/ot*.89);n.top=J/2,n.bottom=-J/2,n.right=J*ot/lt/2,n.left=-n.right,n.updateProjectionMatrix(),t.render(e,n,z)}return{draw:X,modelRoot:()=>x,dispose(){v.forEach(P=>P.dispose()),[s,r,o,l,c,h,f,u,m,g,_,d,p].forEach(P=>P.dispose()),t?.dispose()}}}Ss.registerPlugin(pt);var Ka=matchMedia("(prefers-reduced-motion: reduce)"),Mn;function Td(){Mn?.destroy(),Mn=null,!Ka.matches&&!Sx()&&matchMedia("(pointer:fine)").matches&&(Mn=new Tf({lerp:.135,smoothWheel:!0,anchors:!0,autoRaf:!0}),Mn.on("scroll",pt.update))}function Sx(){return!!window.Shopify?.designMode}Td();function wd(a){let t=a.querySelector(".motion");if(!t||t.dataset.on)return;t.dataset.on="1";let e=R=>a.querySelector(R),n=R=>[...a.querySelectorAll(R)],i=n(".model"),s=n(".motion-steps button"),r=e(".screen"),o=e(".motion-steps i"),l=e(".visual canvas"),c=e(".visual"),h=e(".aura"),f=0,d=null,u=0,m,p=i[0],g=-1,_,v,M={},x,b=[0,.255,.53,.835,1],E=["overview","close","inside","assembly","scene"],y=R=>window.anbText?.(R)||R;function A(){let R=p.dataset,N=Math.max(0,g);r.classList.toggle("long-title",!!R.title),e(".opt-product").textContent=R.title||R.id,l.setAttribute("aria-label",R.id+" \xB7 3D");let G=[R.id,R.type,(R.id==="K5","core"),R.feature,R.mode==="solar"?"remote":R.mode==="indoor"?"room":"outside"][N],ct=[R.brand,R.title||R.id,R.res==="Dual"?"":R.res,R.net].filter(Boolean).join("  \xB7  ");e(".badge").textContent=N===0?R.brand+"  /  "+R.net:ct,e(".narrative h1").textContent=N===0?R.title||R.id:y(G),e(".phrase").textContent=[(R.title?"":y(R.type)+" \xB7 ")+(R.res==="Dual"?"":R.res+" \xB7 ")+y(R.feature),y(R.type+"Story"),y(R.id==="D20"?"partsLite":"parts"),y(R.feature+"Story"),y(R.mode==="solar"?"solarStory2":R.mode+"Story")][N];let Q=e(".action-buy"),ot=p.querySelector(".internal")||p.querySelector(".market");Q.href=ot.href,Q.textContent=y(p.querySelector(".internal")?"details":"amazon")+" \u2197",N===4&&R.id==="K10Q"&&(Q.href="#footage",Q.textContent=y("watch")+" \u2198"),r.dataset.phase=N,s.forEach((lt,F)=>lt.setAttribute("aria-current",String(F===N)))}function C(){x=0;let R=M.p||0,N=e(".scrub-model");N!==document.activeElement&&(N.value=Math.round(R*1e3));let G=R<.145?0:R<.365?1:R<.665?2:R<.873?3:4;if(g!==G&&(g=G,A()),o.style.transform="scaleX("+R+")",m){let ct={...M,turn:M.turn+f},Q=p.dataset.id;clearTimeout(u),m.draw(ct,Q),u=setTimeout(()=>{t.isConnected&&t.getBoundingClientRect().bottom>0&&m.draw(ct,Q,!0)},160)}}function S(){x||(x=requestAnimationFrame(C))}function D(){v?.kill(),v=null,_?.kill(),Ss.set(e(".orb"),{opacity:1}),Ss.set(h,{opacity:0,scale:1.15}),M={turn:-.46,tilt:.16,yaw:.09,lift:0,scale:1,explode:0,p:0},_=Ss.timeline({paused:!0,onUpdate:C,defaults:{ease:"power2.inOut"}}).to(M,{turn:.02,lift:.18,scale:1.065,duration:.095},0).to(M,{turn:.18,tilt:.045,yaw:-.19,lift:p.dataset.id==="K5"?-.25:p.dataset.id.startsWith("D")?1.05:.75,scale:1.61,duration:.149},.095).to(M,{turn:-.98,tilt:.24,scale:.735,yaw:0,lift:0,duration:.16},.268).to(M,{explode:1,duration:.165},.365).to(M,{turn:-1.23,tilt:.33,duration:.1},.53).to(M,{explode:0,duration:.135},.63).to(M,{turn:-.08,tilt:.12,scale:.98,yaw:.25,duration:.18},.715).to(M,{turn:-.32,tilt:.085,scale:.84,lift:-.04,yaw:.16,duration:.105},.895).to(M,{p:1,ease:"none",duration:1},0).fromTo(e(".orb"),{scale:1,rotation:0},{scale:1.48,rotation:50,duration:.26},0).to(e(".orb"),{scale:.94,rotation:130,duration:.27},.26).to(e(".orb"),{rotation:210,duration:.35},.53).to(h,{opacity:1,scale:1,duration:.15},.85).to(e(".orb"),{opacity:0,duration:.15},.85),Ka.matches||(v=pt.create({trigger:t,start:"top top",end:()=>"+="+Math.round(innerHeight*3.3),pin:r,scrub:.38,animation:_,anticipatePin:1,invalidateOnRefresh:!0})),C()}function T(R){if(v){let N=v.start+b[R]*(v.end-v.start);Mn?Mn.scrollTo(N,{duration:.85}):scrollTo({top:N,behavior:"smooth"})}else _.progress(b[R]),C()}function k(R,N=!0){p=R,e(".model-select").value=R.dataset.id,g=-1,f=0,v?Mn?Mn.scrollTo(v.start,{immediate:!0}):scrollTo({top:v.start,behavior:"instant"}):t.scrollIntoView({behavior:"instant"}),D(),pt.refresh(),Mn?.resize(),N&&requestAnimationFrame(()=>T(2))}m=bd(l),c.classList.add("live-model"),l.onpointerdown=R=>{d={x:R.clientX,a:f},l.setPointerCapture(R.pointerId)},l.onpointermove=R=>{d&&(f=d.a+(R.clientX-d.x)*.011,S())},l.onpointerup=l.onpointercancel=()=>{d=null},l.ondblclick=()=>{f=0,S()},l.onkeydown=R=>{(R.key==="ArrowRight"||R.key==="ArrowLeft")&&(R.preventDefault(),f+=R.key==="ArrowRight"?.24:-.24,S())},e(".spin-reset").onclick=()=>{f=0,S()},e(".breakdown").onclick=()=>T(2);let U=e(".scrub-model");U.oninput=()=>{let R=Number(U.value)/1e3;if(v){let N=v.start+(v.end-v.start)*R;Mn?Mn.scrollTo(N,{immediate:!0}):scrollTo({top:N,behavior:"instant"}),pt.update(),v.getTween()?.progress(1)}_.progress(R),C()},U.onchange=()=>U.blur(),D(),s.forEach((R,N)=>R.onclick=()=>T(N)),i.forEach(R=>R.querySelectorAll("button").forEach(N=>N.onclick=()=>k(R))),n("[data-filter]").forEach(R=>R.onclick=()=>{n("[data-filter]").forEach(N=>N.setAttribute("aria-pressed",String(R===N))),i.forEach(N=>N.hidden=!(R.dataset.filter==="all"||R.dataset.filter===N.dataset.mode||R.dataset.filter==="outdoor"&&N.dataset.mode==="solar")),pt.refresh(),Mn?.resize()});let V=e(".model-select");i.forEach(R=>V.add(new Option(R.dataset.title||R.dataset.id,R.dataset.id))),V.onchange=()=>k(i[V.selectedIndex],!1);let K=e(".house input"),W=n(".places button"),it=n(".pin"),et=n(".match");K&&(K.oninput=()=>e(".house").style.setProperty("--divide",K.value+"%"));function w(R){et.forEach((N,G)=>{N.hidden=G!==R,W[G].setAttribute("aria-pressed",String(G===R)),it[G].setAttribute("aria-pressed",String(G===R))})}W.forEach((R,N)=>R.onclick=it[N].onclick=()=>w(N)),w(0);function X(){Td(),D(),pt.refresh()}function P(){A(),S()}addEventListener("resize",S),addEventListener("anbiux-language",P),Ka.addEventListener("change",X);let O=e("#footage video"),z=new IntersectionObserver(([R])=>{if(!R.isIntersecting||!O.dataset.clip||O.src)return;z.disconnect();let N=document.createElement("script");N.src=O.dataset.clip,document.head.appendChild(N)},{rootMargin:"400px"});z.observe(O);let H=new IntersectionObserver(([R])=>{R.isIntersecting||O.pause()});H.observe(O),t.cleanup=()=>{clearTimeout(u),H.disconnect(),z.disconnect(),removeEventListener("resize",S),removeEventListener("anbiux-language",P),Ka.removeEventListener("change",X),v?.kill(),_.kill(),m?.dispose(),cancelAnimationFrame(x)}}wd(document);document.addEventListener("shopify:section:load",a=>wd(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".motion")?.cleanup?.());})();
