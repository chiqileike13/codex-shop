(()=>{var $d=Object.defineProperty;var Qd=(a,t,e)=>t in a?$d(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var mt=(a,t,e)=>Qd(a,typeof t!="symbol"?t+"":t,e);function Vh(a){let t=a.querySelector(".optic");if(!t||t.dataset.mounted)return;let e=t.querySelector("canvas"),n=e.getContext("2d");if(!n)return;t.hidden=!1,t.dataset.mounted="1";let i=matchMedia("(prefers-reduced-motion: reduce)"),s=[...t.querySelectorAll(".opt-steps button")],r=[["Inside the lens.","Scroll to take the optical assembly apart."],["Layer by layer.","Follow the light path from the front glass to the sensor."],["Light path.","Watch incoming rays bend through the glass and meet at the sensor."],["The sensor.","The sensor sits behind the lens and turns incoming light into an electrical signal."],["Glass in motion.","The lens elements align along a shared optical axis."],["Aperture.","A smaller opening lets less light through. Scroll to see the blades close and reopen."],["In focus.","The front ring seats against the barrel, completing the assembly."]],o={en:["Overview","Layers","Light","Sensor","Glass","Iris","Focus"],zh:["\u6982\u89C8","\u62C6\u89E3","\u5149\u8DEF","\u4F20\u611F\u5668","\u955C\u7247","\u5149\u5708","\u5408\u7126"],es:["Inicio","Capas","Luz","Sensor","Lentes","Iris","Foco"],de:["Start","Teile","Licht","Sensor","Linsen","Blende","Fokus"],fr:["D\xE9but","Pi\xE8ces","Lumi\xE8re","Capteur","Verres","Iris","Focus"],pt:["In\xEDcio","Pe\xE7as","Luz","Sensor","Lentes","\xCDris","Foco"]},l=[["\u955C\u5934\u5185\u90E8","\u6EDA\u52A8\u62C6\u5F00\u955C\u7B52\u3001\u955C\u7247\u548C\u611F\u5149\u7EC4\u4EF6\u3002"],["\u9010\u5C42\u5C55\u5F00","\u6CBF\u5149\u8F74\u5206\u79BB\u524D\u73AF\u3001\u4E09\u7247\u5149\u5B66\u5143\u4EF6\u548C\u540E\u5EA7\u3002"],["\u5149\u7EBF\u6C47\u805A","\u5149\u7EBF\u7A7F\u8FC7\u955C\u7247\uFF0C\u6C47\u805A\u5230\u611F\u5149\u9762\u4E0A\u3002"],["\u611F\u5149\u7EC4\u4EF6","\u5B9A\u4F4D\u9488\u4E0E\u540E\u5EA7\u5BF9\u9F50\uFF0C\u611F\u5149\u677F\u968F\u955C\u7B52\u5165\u4F4D\u3002"],["\u955C\u7247\u5165\u4F4D","\u5404\u5C42\u955C\u7247\u6CBF\u540C\u4E00\u5149\u8F74\uFF0C\u4F9D\u6B21\u88C5\u5165\u955C\u7B52\u3002"],["\u5149\u5708\u5F00\u5408","\u89C2\u5BDF\u53F6\u7247\u6536\u62E2\u548C\u6253\u5F00\u65F6\u901A\u5149\u5B54\u5F84\u7684\u53D8\u5316\u3002"],["\u91CD\u65B0\u5408\u7126","\u524D\u73AF\u9501\u5B9A\uFF0C\u955C\u7EC4\u56DE\u5230\u5B8C\u6574\u72B6\u6001\u3002"]],c=[0,.205,.32,.46,.63,.84,1],h=Math.PI*2,f=T=>Math.min(1,Math.max(0,T)),d=(T,Z,dt)=>{let ot=f((T-Z)/(dt-Z));return ot*ot*(3-2*ot)},u,p,m,g,_=-1,v=0,S=!0,x=-1,M=["#080e1d","#41516c","#111a29","#8798ae","#293853","#101526","#050713","#405273","#1a263e"],C=["#253043","#d9edff","#76849b","#f1f9ff","#9badc6","#435269","#233044","#92a9c4"],y=["#68431c","#ffe7a0","#bb7a34","#ffe3a4","#9b642c"];function E(T,Z){return Z.forEach((dt,ot)=>T.addColorStop(ot/(Z.length-1),dt)),T}function b(T,Z,dt,ot,pt){return E(n.createLinearGradient(T,Z,dt,ot),pt)}function w(T,Z,dt,ot){return E(n.createRadialGradient(T,Z,0,T,Z,dt),ot)}function L(T,Z,dt,ot=1){n.beginPath(),n.arc(0,0,T,0,h),Z&&(n.fillStyle=Z,n.fill()),dt&&(n.lineWidth=ot,n.strokeStyle=dt,n.stroke())}function A(T,Z,dt,ot,pt){n.fillStyle=pt,n.fillRect(T,Z,dt,ot)}function j(T,Z,dt){n.beginPath(),n.arc(0,0,T,0,h),n.arc(0,0,Z,0,h,!0),n.fillStyle=dt,n.fill("evenodd")}function X(T){let Z=T<.21?T*.29/.21:T<.406?.29+(T-.21)*.095/.196:T<.78?.385+(T-.406)*.57/.374:.955+(T-.78)*.045/.22,dt=u<=p,ot=d(Z,.01,.29),pt=d(Z,.77,.99),xt=.19+.94*ot-.99*pt+.055*Math.sin(Z*12),U=Math.cos(xt),tt=Math.sin(xt),I=ot*(1-pt),z=1+.08*Math.sin(Z*Math.PI*2)**2+.08*pt,nt=390+540*I,J=Math.min(u*(dt?.91:.6)/nt,p*(dt?.43:.63)/(380+250*I))*z,et=-.12-.32*I-.11*Math.sin(Z*6.28),G=Z*2.5;n.setTransform(m,0,0,m,0,0),n.clearRect(0,0,u,p),n.save(),n.translate(u*(dt?.5:.665),p*(dt?.577:.465)),n.scale(J,J),n.rotate(et);function P(B,K,O){n.save(),n.translate(B*tt,0),n.scale(U,1),n.rotate(K),O(),n.restore()}function H(B,K,O,Q=M){let St=B*tt,bt=(B-K)*tt;n.beginPath(),n.ellipse(bt,0,O*U,O,0,Math.PI/2,Math.PI*1.5),n.lineTo(St,-O),n.ellipse(St,0,O*U,O,0,-Math.PI/2,Math.PI/2,!0),n.closePath(),n.fillStyle=b(0,-O,0,O,Q),n.fill()}function F(B,K,O,Q=M){P(B,0,()=>{j(K,O,b(-K,-K,K,K,Q)),L(K,null,"#d5edff88",1.2),L(O,null,"#090d1c",3)})}function R(B,K,O,Q,St){n.save(),n.rotate(Q);for(let bt=0;bt<K;bt++)A(-.8,-B,1.6,bt%5?O:O*1.7,St),n.rotate(h/K);n.restore()}function q(B,K,O,Q){P(B,O,()=>{n.globalAlpha=Q,L(K,w(0,0,K,["#010613","#03071c","#0a193b","#12395a","#2987ac","#112652","#070b1a","#385884","#050b18"]),"#92dfff",1.4),L(K*.74,null,"#82e8ff66",1.4),L(K*.56,w(-K*.23,-K*.25,K*.82,["#629df9","#192761","#030818","#01030c","#285c88"]),"#718fdc",1.2),L(K*.31,w(0,0,K*.31,["#000108","#030715","#152446"])),n.save(),n.rotate(-.49-O*.65),n.beginPath(),n.ellipse(0,-K*.59,K*.61,K*.19,0,0,h),n.fillStyle=b(0,-K*.8,0,-K*.4,["#d5faffcf","#73d8ff55","#4e64ff00"]),n.fill(),n.beginPath(),n.ellipse(K*.16,K*.71,K*.4,K*.08,0,0,h),n.fillStyle="#9677ff99",n.fill(),n.translate(-K*.23,-K*.3),L(.16*K,w(0,0,.16*K,["white","#82edff96","#72bbff00"])),n.restore()})}n.save(),n.globalAlpha=.22+.42*I;for(let B of[174,191])n.setLineDash(B===174?[28,9,2,9]:[1,6]),L(B,null,"#83cfff",1);n.setLineDash([]),R(200,80,4,G,"#7ebdf2"),n.restore();let W=(B,K)=>ot*(1-d(Z,B,K)),k=-39-149*W(.53,.64),st=k-51-136*W(.37,.535),gt=-13-35*W(.59,.69),rt=17+78*W(.62,.735),at=46+181*W(.66,.78),it=85+301*W(.73,.91);n.save(),n.globalAlpha=I,A(-475,-.8,950,1.6,b(-475,0,475,0,["#4ddfff00","#81fcff","#4ddfff00"]));for(let B of[-103,103])n.beginPath(),n.moveTo(-411,B),n.lineTo(407,B),n.setLineDash([7,8]),n.lineWidth=.9,n.strokeStyle="#93d9ff69",n.stroke();n.restore(),P(st,G,()=>{n.beginPath(),n.roundRect(-98,-98,196,196,18),n.fillStyle=b(-99,-99,99,99,["#397483","#102f41","#091525","#255867"]),n.fill(),n.strokeStyle="#9bc6d5",n.lineWidth=3,n.stroke();for(let B=0;B<4;B++){n.rotate(h/4);for(let K=-6;K<=6;K++)A(K*10-2,-93,5,9,b(0,-93,0,-84,y)),A(K*10,-83,1,23,"#53aaa2"),K%2===0&&A(K*10-5,-76,10,7,"#060e1b");n.save(),n.translate(82,82),L(8,"#020812","#c8a766",3),n.restore()}A(-60,-60,120,120,"#090e1a"),A(-50,-49,100,98,b(-50,-48,50,49,C)),A(-43,-42,86,84,b(-40,-42,40,42,["#0df3ea","#29418e","#6544ad","#1d3267","#4dcbd7"]));for(let B=-40;B<=40;B+=4)A(B,-41,.5,82,"#d7fdff66"),A(-41,B,82,.5,"#d7fdff66")});for(let B=0;B<4;B++){let K=G+Math.PI*.25+B*h/4;n.save(),n.translate(109*Math.cos(K)*U,109*Math.sin(K)),H(st+34,34,4,y),P(st+34,0,()=>L(4,"#ffda94")),n.restore()}H(k,44,137),H(k-35,6,138,C);for(let B=0;B<7;B++)H(k-B*4,1.6,138,C);F(k,138,87),P(k,G,()=>{R(131,90,6,0,"#c6d9ff");for(let B=0;B<4;B++)n.rotate(h/4),n.save(),n.translate(77,77),L(8,"#090c15","#a9c1d9",1.7),n.restore()});for(let[B,K,O]of[[gt,91,G],[rt,99,-G],[at,111,G]])H(B,12,K),H(B-5,3,K+1,C),F(B,K,K-9,C),q(B+.5,K-10,O,.92);H(it,35,135),H(it-30,4,136,C);for(let B=0;B<11;B++)H(it-B*2.3,1,135.6,["#34415a","#b4d6fa","#465670","#13203a"]);F(it,135,89),P(it,G*2.4,()=>{R(130,120,5,0,"#bcd3ee"),L(113,null,"#101829",9),L(112,null,"#6596b9",1),L(98,null,"#77d7ff",2);for(let B=0;B<3;B++)n.rotate(h/3),A(-8,-119,16,6,"#9cefff")}),q(it+1,88,G*.25,1-.66*W(.77,.9));let Y=d(T,.225,.296)*(1-d(T,.355,.415));if(Y>0){n.save(),n.globalAlpha=Y,n.globalCompositeOperation="source-over";let B=st*tt,K=at*tt,O=it*tt+89,Q=f((T-.225)/.17);for(let St=-3;St<=3;St++){let bt=St*22;n.beginPath(),n.moveTo(O,bt),n.lineTo(K,bt),n.lineTo(B,0),n.strokeStyle=St===0?"#126494":"#4682a8b5",n.lineWidth=1.6,n.stroke(),n.save();let qt=O+(B-O)*Q;n.translate(qt,bt*f((qt-B)/(K-B))),L(5,w(0,0,5,["#ffffff","#56eaff00"])),n.restore()}n.translate(B,0),L(30,w(0,0,30,["#fff","#48caff70","#118dff00"])),n.restore()}let yt=d(T,.747,.815)*(1-d(T,.882,.953));yt>0&&P(it+2,0,()=>{n.globalAlpha=yt,n.save(),L(86,null),n.clip();let B=84-63*yt;n.rotate(-.85*yt);for(let K=0;K<10;K++){let O=h/10;n.rotate(O),n.beginPath(),n.moveTo(B,0),n.lineTo(B*Math.cos(O),B*Math.sin(O)),n.lineTo(108*Math.cos(O+1),108*Math.sin(O+1)),n.arc(0,0,108,O+1,1,!0),n.closePath(),n.fillStyle=b(0,0,80,80,["#091321","#415578","#12213e","#5d7292"]),n.fill(),n.strokeStyle="#80bfe594",n.lineWidth=1,n.stroke()}n.restore(),L(86,null,"#90d9ff",1.5)});let vt=d(T,.915,.99);vt>0&&P(it+2,0,()=>{n.shadowColor="#5befff",n.shadowBlur=12,n.strokeStyle="#26749a",n.lineWidth=2,n.beginPath(),n.arc(0,0,98,-Math.PI/2,h*vt-Math.PI/2),n.stroke(),n.globalAlpha=Math.sin(vt*Math.PI),L(100+vt*67,null,"#63edff",1.5)}),n.restore()}function N(){if(g=0,!S||!t.isConnected)return;let T=t.getBoundingClientRect(),Z=i.matches?c[v]:f(-T.top/Math.max(1,T.height-p));if(Z===x)return;x=Z;let dt=Z<.106?0:Z<.248?1:Z<.397?2:Z<.535?3:Z<.76?4:Z<.918?5:6;if(dt!==_){_=dt,t.querySelector(".opt-label").textContent="0"+(dt+1)+"  /  07";let ot=document.documentElement.lang.split("-")[0],pt=o[ot]||o.en,xt=ot==="zh"?l[dt]:ot==="en"?r[dt]:[pt[dt],window.anbText("lensCaption")];t.querySelector("h2").textContent=xt[0],t.querySelector("p").textContent=xt[1],s.forEach((U,tt)=>{U.textContent=pt[tt],U.setAttribute("aria-current",String(dt===tt))})}t.querySelector(".opt-track i").style.transform="scaleX("+Z+")",X(Z)}function $(){!g&&S&&(g=requestAnimationFrame(N))}function V(){u=e.clientWidth,p=e.clientHeight,m=Math.min(devicePixelRatio||1,2,2400/Math.max(u,p)),e.width=Math.round(u*m),e.height=Math.round(p*m),x=_=-1,$()}s.forEach((T,Z)=>T.addEventListener("click",()=>{if(v=Z,i.matches){$();return}let dt=t.getBoundingClientRect();window.scrollTo({top:scrollY+dt.top+(dt.height-p)*c[Z],behavior:"smooth"})}));let ut=new IntersectionObserver(([T])=>{S=T.isIntersecting,$()},{rootMargin:"250px"});ut.observe(t);let ft=new ResizeObserver(V);ft.observe(e),i.addEventListener("change",V),addEventListener("scroll",$,{passive:!0}),V(),addEventListener("anbiux-language",V),t.disposeOptics=()=>{removeEventListener("anbiux-language",V),ut.disconnect(),ft.disconnect(),cancelAnimationFrame(g),i.removeEventListener("change",V),removeEventListener("scroll",$)}}Vh(document);document.addEventListener("shopify:section:load",a=>Vh(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".optic")?.disposeOptics?.());function Kn(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function Kh(a,t){a.prototype=Object.create(t.prototype),a.prototype.constructor=a,a.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var je={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},gr={duration:.5,overwrite:!1,delay:0},Rl,be,Kt,gn=1e8,Ht=1/gn,Sl=Math.PI*2,jd=Sl/4,tp=0,$h=Math.sqrt,ep=Math.cos,np=Math.sin,me=function(t){return typeof t=="string"},re=function(t){return typeof t=="function"},Qn=function(t){return typeof t=="number"},No=function(t){return typeof t>"u"},Hn=function(t){return typeof t=="object"},Qe=function(t){return t!==!1},Pl=function(){return typeof window<"u"},bo=function(t){return re(t)||me(t)},Qh=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ie=Array.isArray,ip=/random\([^)]+\)/g,sp=/,\s*/g,Gh=/(?:-?\.?\d|\.)+/gi,Il=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Yi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Dl=/[+-]=-?[.\d]+/,rp=/[^,'"\[\]\s]+/gi,op=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,te,Vn,Ml,Ll,rn={},Ao={},jh,tu=function(t){return(Ao=ys(t,rn))&&De},Oo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},_r=function(t,e){return!e&&console.warn(t)},eu=function(t,e){return t&&(rn[t]=e)&&Ao&&(Ao[t]=e)||rn},xr=function(){return 0},ap={suppressEvents:!0,isStart:!0,kill:!1},To={suppressEvents:!0,kill:!1},lp={suppressEvents:!0},Nl={},gi=[],bl={},nu,Ke={},ml={},Hh=30,wo=[],Ol="",Ul=function(t){var e=t[0],n,i;if(Hn(e)||re(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=wo.length;i--&&!wo[i].targetTest(e););n=wo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new kl(t[i],n)))||t.splice(i,1);return t},_i=function(t){return t._gsap||Ul(_n(t))[0]._gsap},Fl=function(t,e,n){return(n=t[e])&&re(n)?t[e]():No(n)&&t.getAttribute&&t.getAttribute(e)||n},ze=function(t,e){return(t=t.split(",")).forEach(e)||t},oe=function(t){return Math.round(t*1e5)/1e5||0},jt=function(t){return Math.round(t*1e7)/1e7||0},Zi=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},cp=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Co=function(){var t=gi.length,e=gi.slice(0),n,i;for(bl={},gi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Bl=function(t){return!!(t._initted||t._startAt||t.add)},iu=function(t,e,n,i){gi.length&&!be&&Co(),t.render(e,n,i||!!(be&&e<0&&Bl(t))),gi.length&&!be&&Co()},su=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(rp).length<2?e:me(t)?t.trim():t},ru=function(t){return t},on=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},hp=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ys=function(t,e){for(var n in e)t[n]=e[n];return t},Wh=function a(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Hn(e[n])?a(t[n]||(t[n]={}),e[n]):e[n]);return t},Ro=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},dr=function(t){var e=t.parent||te,n=t.keyframes?hp(Ie(t.keyframes)):on;if(Qe(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},up=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ou=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t[i],o;if(s)for(o=e[s];r&&r[s]>o;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=r,e.parent=e._dp=t,e},Uo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,r=e._next;s?s._next=r:t[n]===e&&(t[n]=r),r?r._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},xi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Wi=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},fp=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Tl=function(t,e,n,i){return t._startAt&&(be?t._startAt.revert(To):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},dp=function a(t){return!t||t._ts&&a(t.parent)},Xh=function(t){return t._repeat?Ss(t._tTime,t=t.duration()+t._rDelay)*t:0},Ss=function(t,e){var n=Math.floor(t=jt(t/e));return t&&n===t?n-1:n},Po=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Fo=function(t){return t._end=jt(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ht)||0))},Bo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=jt(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Fo(t),n._dirty||Wi(n,t)),t},au=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Po(t.rawTime(),e),(!e._dur||Mr(0,e.totalDuration(),n)-e._tTime>Ht)&&e.render(n,!0)),Wi(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ht}},Gn=function(t,e,n,i){return e.parent&&xi(e),e._start=jt((Qn(n)?n:!n&&Io(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==te?mn(t,n,e):t._time)+e._delay),e._end=jt(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ou(t,e,"_first","_last",t._sort?"_start":0),Io(e)||(t._recent=e),i||au(t,e),t._ts<0&&Bo(t,t._tTime),t},lu=function(t,e){return(rn.ScrollTrigger||Oo("scrollTrigger",e))&&rn.ScrollTrigger.create(e,t)},cu=function(t,e,n,i,s){if(Hl(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!be&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&nu!==$e.frame)return gi.push(t),t._lazy=[s,i],1},pp=function a(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||a(e))},Io=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},mp=function(t,e,n,i){var s=t.ratio,r=e<0||!e&&(!t._start&&pp(t)&&!(!t._initted&&Io(t))||(t._ts<0||t._dp._ts<0)&&!Io(t))?0:1,o=t._rDelay,l=0,c,h,f;if(o&&t._repeat&&(l=Mr(0,t._tDur,e),h=Ss(l,o),t._yoyo&&h&1&&(r=1-r),h!==Ss(t._tTime,o)&&(s=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==s||be||i||t._zTime===Ht||!e&&t._zTime){if(!t._initted&&cu(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Ht:0),n||(n=e&&!f),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=l,c=t._pt;c;)c.r(r,c.d),c=c._next;e<0&&Tl(t,e,n,!0),t._onUpdate&&!n&&sn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&sn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&xi(t,1),!n&&!be&&(sn(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},gp=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ms=function(t,e,n,i){var s=t._repeat,r=jt(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=r/t._dur),t._dur=r,t._tDur=s?s<0?1e10:jt(r*(s+1)+t._rDelay*s):r,o>0&&!i&&Bo(t,t._tTime=t._tDur*o),t.parent&&Fo(t),n||Wi(t.parent,t),t},qh=function(t){return t instanceof Pe?Wi(t):Ms(t,t._dur)},_p={_start:0,endTime:xr,totalDuration:xr},mn=function a(t,e,n){var i=t.labels,s=t._recent||_p,r=t.duration()>=gn?s.endTime(!1):t._dur,o,l,c;return me(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=r),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Ie(n)?n[0]:n).totalDuration()),o>1?a(t,e.substr(0,o-1),n)+l:r+l)):e==null?r:+e},pr=function(t,e,n){var i=Qn(e[1]),s=(i?2:1)+(t<2?0:1),r=e[s],o,l;if(i&&(r.duration=e[1]),r.parent=n,t){for(o=r,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Qe(l.vars.inherit)&&l.parent;r.immediateRender=Qe(o.immediateRender),t<2?r.runBackwards=1:r.startAt=e[s-1]}return new he(e[0],r,e[s+1])},vi=function(t,e){return t||t===0?e(t):e},Mr=function(t,e,n){return n<t?t:n>e?e:n},Te=function(t,e){return!me(t)||!(e=op.exec(t))?"":e[1]},xp=function(t,e,n){return vi(n,function(i){return Mr(t,e,i)})},wl=[].slice,hu=function(t,e){return t&&Hn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Hn(t[0]))&&!t.nodeType&&t!==Vn},vp=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return me(i)&&!e||hu(i,1)?(s=n).push.apply(s,_n(i)):n.push(i)})||n},_n=function(t,e,n){return Kt&&!e&&Kt.selector?Kt.selector(t):me(t)&&!n&&(Ml||!bs())?wl.call((e||Ll).querySelectorAll(t),0):Ie(t)?vp(t,n):hu(t)?wl.call(t,0):t?[t]:[]},El=function(t){return t=_n(t)[0]||_r("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return _n(e,n.querySelectorAll?n:n===t?_r("Invalid scope")||Ll.createElement("div"):t)}},uu=function(t){return t.sort(function(){return .5-Math.random()})},fu=function(t){if(re(t))return t;var e=Hn(t)?t:{each:t},n=Xi(e.ease),i=e.from||0,s=parseFloat(e.base)||0,r={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,f=i;return me(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],f=i[1]),function(d,u,p){var m=(p||e).length,g=r[m],_,v,S,x,M,C,y,E,b;if(!g){if(b=e.grid==="auto"?0:(e.grid||[1,gn])[1],!b){for(y=-gn;y<(y=p[b++].getBoundingClientRect().left)&&b<m;);b<m&&b--}for(g=r[m]=[],_=l?Math.min(b,m)*h-.5:i%b,v=b===gn?0:l?m*f/b-.5:i/b|0,y=0,E=gn,C=0;C<m;C++)S=C%b-_,x=v-(C/b|0),g[C]=M=c?Math.abs(c==="y"?x:S):$h(S*S+x*x),M>y&&(y=M),M<E&&(E=M);i==="random"&&uu(g),g.max=y-E,g.min=E,g.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(b>m?m-1:c?c==="y"?m/b:b:Math.max(b,m/b))||0)*(i==="edges"?-1:1),g.b=m<0?s-m:s,g.u=Te(e.amount||e.each)||0,n=n&&m<0?Dp(n):n}return m=(g[d]-g.min)/g.max||0,jt(g.b+(n?n(m):m)*g.v)+g.u}},Al=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=jt(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Qn(n)?0:Te(n))}},du=function(t,e){var n=Ie(t),i,s;return!n&&Hn(t)&&(i=n=t.radius||gn,t.values?(t=_n(t.values),(s=!Qn(t[0]))&&(i*=i)):t=Al(t.increment)),vi(e,n?re(t)?function(r){return s=t(r),Math.abs(s-r)<=i?s:r}:function(r){for(var o=parseFloat(s?r.x:r),l=parseFloat(s?r.y:0),c=gn,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-o,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-o),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:r,s||h===r||Qn(r)?h:h+Te(r)}:Al(t))},pu=function(t,e,n,i){return vi(Ie(t)?!e:n===!0?!!(n=0):!i,function(){return Ie(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},yp=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,r){return r(s)},i)}},Sp=function(t,e){return function(n){return t(parseFloat(n))+(e||Te(n))}},Mp=function(t,e,n){return gu(t,e,0,1,n)},mu=function(t,e,n){return vi(n,function(i){return t[~~e(i)]})},bp=function a(t,e,n){var i=e-t;return Ie(t)?mu(t,a(0,t.length),e):vi(n,function(s){return(i+(s-t)%i)%i+t})},Tp=function a(t,e,n){var i=e-t,s=i*2;return Ie(t)?mu(t,a(0,t.length-1),e):vi(n,function(r){return r=(s+(r-t)%s)%s||0,t+(r>i?s-r:r)})},Ts=function(t){return t.replace(ip,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(sp);return pu(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},gu=function(t,e,n,i,s){var r=e-t,o=i-n;return vi(s,function(l){return n+((l-t)/r*o||0)})},wp=function a(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var r=me(t),o={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),r)t={p:t},e={p:e};else if(Ie(t)&&!Ie(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(a(t[c-1],t[c]));f--,s=function(p){p*=f;var m=Math.min(d,~~p);return h[m](p-m)},n=e}else i||(t=ys(Ie(t)?[]:{},t));if(!h){for(l in e)Vl.call(o,t,l,"get",e[l]);s=function(p){return ql(p,o)||(r?t.p:t)}}}return vi(n,s)},Yh=function(t,e,n){var i=t.labels,s=gn,r,o,l;for(r in i)o=i[r]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=r,s=o);return l},sn=function(t,e,n){var i=t.vars,s=i[e],r=Kt,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&gi.length&&Co(),o&&(Kt=o),h=l?s.apply(c,l):s.call(c),Kt=r,h},ur=function(t){return xi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!be),t.progress()<1&&sn(t,"onInterrupt"),t},vs,_u=[],xu=function(t){if(t)if(t=!t.name&&t.default||t,Pl()||t.headless){var e=t.name,n=re(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:xr,render:ql,add:Vl,kill:Gp,modifier:Vp,rawVars:0},r={targetTest:0,get:0,getSetter:zo,aliases:{},register:0};if(bs(),t!==i){if(Ke[e])return;on(i,on(Ro(t,s),r)),ys(i.prototype,ys(s,Ro(t,r))),Ke[i.prop=e]=i,t.targetTest&&(wo.push(i),Nl[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}eu(e,i),t.register&&t.register(De,i,ke)}else _u.push(t)},Xt=255,fr={aqua:[0,Xt,Xt],lime:[0,Xt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xt],navy:[0,0,128],white:[Xt,Xt,Xt],olive:[128,128,0],yellow:[Xt,Xt,0],orange:[Xt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xt,0,0],pink:[Xt,192,203],cyan:[0,Xt,Xt],transparent:[Xt,Xt,Xt,0]},gl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Xt+.5|0},vu=function(t,e,n){var i=t?Qn(t)?[t>>16,t>>8&Xt,t&Xt]:0:fr.black,s,r,o,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),fr[t])i=fr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),r=t.charAt(2),o=t.charAt(3),t="#"+s+s+r+r+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Xt,i&Xt,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Xt,t&Xt]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Gh),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,r=h<=.5?h*(c+1):h+c-h*c,s=h*2-r,i.length>3&&(i[3]*=1),i[0]=gl(l+1/3,s,r),i[1]=gl(l,s,r),i[2]=gl(l-1/3,s,r);else if(~t.indexOf("="))return i=t.match(Il),n&&i.length<4&&(i[3]=1),i}else i=t.match(Gh)||fr.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Xt,r=i[1]/Xt,o=i[2]/Xt,f=Math.max(s,r,o),d=Math.min(s,r,o),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(r-o)/u+(r<o?6:0):f===r?(o-s)/u+2:(s-r)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},yu=function(t){var e=[],n=[],i=-1;return t.split($n).forEach(function(s){var r=s.match(Yi)||[];e.push.apply(e,r),n.push(i+=r.length+1)}),e.c=n,e},Zh=function(t,e,n){var i="",s=(t+i).match($n),r=e?"hsla(":"rgba(",o=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=vu(d,e,1))&&r+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=yu(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace($n,"1").split(Yi),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||r+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split($n),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},$n=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in fr)a+="|"+t+"\\b";return new RegExp(a+")","gi")})(),Ep=/hsl[a]?\(/,zl=function(t){var e=t.join(" "),n;if($n.lastIndex=0,$n.test(e))return n=Ep.test(e),t[1]=Zh(t[1],n),t[0]=Zh(t[0],n,yu(t[1])),!0},vr,$e=(function(){var a=Date.now,t=500,e=33,n=a(),i=n,s=1e3/240,r=s,o=[],l,c,h,f,d,u,p=function m(g){var _=a()-i,v=g===!0,S,x,M,C;if((_>t||_<0)&&(n+=_-e),i+=_,M=i-n,S=M-r,(S>0||v)&&(C=++f.frame,d=M-f.time*1e3,f.time=M=M/1e3,r+=S+(S>=s?0:s-S),x=1),v||(l=c(m)),x)for(u=0;u<o.length;u++)o[u](M,d,C,g)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){jh&&(!Ml&&Pl()&&(Vn=Ml=window,Ll=Vn.document||{},rn.gsap=De,(Vn.gsapVersions||(Vn.gsapVersions=[])).push(De.version),tu(Ao||Vn.GreenSockGlobals||!Vn.gsap&&Vn||{}),_u.forEach(xu)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(g){return setTimeout(g,r-f.time*1e3+1|0)},vr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),vr=0,c=xr},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){s=1e3/(g||240),r=f.time*1e3+s},add:function(g,_,v){var S=_?function(x,M,C,y){g(x,M,C,y),f.remove(S)}:g;return f.remove(g),o[v?"unshift":"push"](S),bs(),S},remove:function(g,_){~(_=o.indexOf(g))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},f})(),bs=function(){return!vr&&$e.wake()},Bt={},Ap=/^[\d.\-M][\d.\-,\s]/,Cp=/["']/g,Rp=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,r=n.length,o,l,c;s<r;s++)l=n[s],o=s!==r-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(Cp,"").trim():+c,i=l.substr(o+1).trim();return e},Pp=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Ip=function(t){var e=(t+"").split("("),n=Bt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Rp(e[1])]:Pp(t).split(",").map(su)):Bt._CE&&Ap.test(t)?Bt._CE("",t):n},Dp=function(t){return function(e){return 1-t(1-e)}},Xi=function(t,e){return t&&(re(t)?t:Bt[t]||Ip(t))||e},Ji=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},r;return ze(t,function(o){Bt[o]=rn[o]=s,Bt[r=o.toLowerCase()]=n;for(var l in s)Bt[r+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=s[l]}),s},Su=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},_l=function a(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),r=s/Sl*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*np((h-r)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Su(o);return s=Sl/s,l.config=function(c,h){return a(t,c,h)},l},xl=function a(t,e){e===void 0&&(e=1.70158);var n=function(r){return r?--r*r*((e+1)*r+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Su(n);return i.config=function(s){return a(t,s)},i};ze("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,t){var e=t<5?t+1:t;Ji(a+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;Ji("Elastic",_l("in"),_l("out"),_l());(function(a,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?a*o*o:o<n?a*Math.pow(o-1.5/t,2)+.75:o<i?a*(o-=2.25/t)*o+.9375:a*Math.pow(o-2.625/t,2)+.984375};Ji("Bounce",function(r){return 1-s(1-r)},s)})(7.5625,2.75);Ji("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});Ji("Circ",function(a){return-($h(1-a*a)-1)});Ji("Sine",function(a){return a===1?1:-ep(a*jd)+1});Ji("Back",xl("in"),xl("out"),xl());Bt.SteppedEase=Bt.steps=rn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,r=1-Ht;return function(o){return((i*Mr(0,r,o)|0)+s)*n}}};gr.ease=Bt["quad.out"];ze("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return Ol+=a+","+a+"Params,"});var kl=function(t,e){this.id=tp++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Fl,this.set=e?e.getSetter:zo},yr=(function(){function a(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ms(this,+e.duration,1,1),this.data=e.data,Kt&&(this._ctx=Kt,Kt.data.push(this)),vr||$e.wake()}var t=a.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ms(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(bs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Bo(this,n),!s._dp||s.parent||au(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Gn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ht||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),iu(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Xh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Xh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ss(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ht?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Po(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ht?0:this._rts;var o=this.totalDuration();return(r!==this._rts<0||s>0&&s<o)&&this.totalTime(Mr(-Math.abs(this._delay),o,s),i!==!1),Fo(this),fp(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{bs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ht,r;if(s)for(this._tTime-=Ht,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=i+Ht){s=!1;break}r=r._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=jt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Gn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Qe(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Po(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=lp);var i=be;return be=n,Bl(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),be=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,qh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,qh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(mn(this,n),Qe(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Qe(i)),this._dur||(this._zTime=-Ht),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ht:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ht,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ht)},t.eventCallback=function(n,i,s){var r=this.vars;return arguments.length>1?(i?(r[n]=i,s&&(r[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete r[n],this):r[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(r){var o=re(n)?n:ru,l=function(){var h=i.then;i.then=null,s&&s(),re(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),r(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){ur(this)},a})();on(yr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ht,_prom:0,_ps:!1,_rts:1});var Pe=(function(a){Kh(t,a);function t(n,i){var s;return n===void 0&&(n={}),s=a.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Qe(n.sortChildren),te&&Gn(n.parent||te,Kn(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&lu(Kn(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,r){return pr(0,arguments,this),this},e.from=function(i,s,r){return pr(1,arguments,this),this},e.fromTo=function(i,s,r,o){return pr(2,arguments,this),this},e.set=function(i,s,r){return s.duration=0,s.parent=this,dr(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new he(i,s,mn(this,r),1),this},e.call=function(i,s,r){return Gn(this,he.delayedCall(0,i,s),r)},e.staggerTo=function(i,s,r,o,l,c,h){return r.duration=s,r.stagger=r.stagger||o,r.onComplete=c,r.onCompleteParams=h,r.parent=this,new he(i,r,mn(this,l)),this},e.staggerFrom=function(i,s,r,o,l,c,h){return r.runBackwards=1,dr(r).immediateRender=Qe(r.immediateRender),this.staggerTo(i,s,r,o,l,c,h)},e.staggerFromTo=function(i,s,r,o,l,c,h,f){return o.startAt=r,dr(o).immediateRender=Qe(o.immediateRender),this.staggerTo(i,s,o,l,c,h,f)},e.render=function(i,s,r){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:jt(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,m,g,_,v,S,x,M,C,y;if(this!==te&&h>l&&i>=0&&(h=l),h!==this._tTime||r||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),d=h,x=this._start,S=this._ts,_=!S,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(C=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,r);if(d=jt(h%g),h===l?(m=this._repeat,d=c):(M=jt(h/g),m=~~M,m&&m===M&&(d=c,m--),d>c&&(d=c)),M=Ss(this._tTime,g),!o&&this._tTime&&M!==m&&this._tTime-M*g-this._dur<=0&&(M=m),C&&m&1&&(d=c-d,y=1),m!==M&&!this._lock){var E=C&&M&1,b=E===(C&&m&1);if(m<M&&(E=!E),o=E?0:h%c?c:h,this._lock=1,this.render(o||(y?0:jt(m*g)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&sn(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,M=m),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=E?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=gp(this,jt(o),jt(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!M&&(sn(this,"onStart"),this._tTime!==h))return this;if(d>=o&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,r),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-Ht);break}}u=p}else{u=this._last;for(var w=i<0?i:d;u;){if(p=u._prev,(u._act||w<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(w-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(w-u._start)*u._ts,s,r||be&&Bl(u)),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=w?-Ht:Ht);break}}u=p}}if(v&&!s&&(this.pause(),v.render(d>=o?0:-Ht)._zTime=d>=o?1:-1,this._ts))return this._start=x,Fo(this),this.render(i,s,r);this._onUpdate&&!s&&sn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&xi(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(sn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var r=this;if(Qn(s)||(s=mn(this,s,i)),!(i instanceof yr)){if(Ie(i))return i.forEach(function(o){return r.add(o,s)}),this;if(me(i))return this.addLabel(i,s);if(re(i))i=he.delayedCall(0,i);else return this}return this!==i?Gn(this,i,s):this},e.getChildren=function(i,s,r,o){i===void 0&&(i=!0),s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=-gn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof he?s&&l.push(c):(r&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,r)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),r=s.length;r--;)if(s[r].vars.id===i)return s[r]},e.remove=function(i){return me(i)?this.removeLabel(i):re(i)?this.killTweensOf(i):(i.parent===this&&Uo(this,i),i===this._recent&&(this._recent=this._last),Wi(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=jt($e.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=mn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,r){var o=he.delayedCall(0,s||xr,r);return o.data="isPause",this._hasPause=1,Gn(this,o,mn(this,i))},e.removePause=function(i){var s=this._first;for(i=mn(this,i);s;)s._start===i&&s.data==="isPause"&&xi(s),s=s._next},e.killTweensOf=function(i,s,r){for(var o=this.getTweensOf(i,r),l=o.length;l--;)mi!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var r=[],o=_n(i),l=this._first,c=Qn(s),h;l;)l instanceof he?cp(l._targets,o)&&(c?(!mi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&r.push(l):(h=l.getTweensOf(o,s)).length&&r.push.apply(r,h),l=l._next;return r},e.tweenTo=function(i,s){s=s||{};var r=this,o=mn(r,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=he.to(r,on({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale())||Ht,onStart:function(){if(r.pause(),!u){var g=s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale());p._dur!==g&&Ms(p,g,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,r){return this.tweenTo(s,on({startAt:{time:mn(this,i)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Yh(this,mn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Yh(this,mn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ht)},e.shiftChildren=function(i,s,r){r===void 0&&(r=0);var o=this._first,l=this.labels,c;for(i=jt(i);o;)o._start>=r&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=r&&(l[c]+=i);return Wi(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return a.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,r;s;)r=s._next,this.remove(s),s=r;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Wi(this)},e.totalDuration=function(i){var s=0,r=this,o=r._last,l=gn,c,h,f;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-i:i));if(r._dirty){for(f=r.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&r._sort&&o._ts&&!r._lock?(r._lock=1,Gn(r,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!f&&!r._dp||f&&f.smoothChildTiming)&&(r._start+=jt(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Ms(r,r===te&&r._time>s?r._time:s,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(i){if(te._ts&&(iu(te,Po(i,te)),nu=$e.frame),$e.frame>=Hh){Hh+=je.autoSleep||120;var s=te._first;if((!s||!s._ts)&&je.autoSleep&&$e._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||$e.sleep()}}},t})(yr);on(Pe.prototype,{_lock:0,_hasPause:0,_forcing:0});var Lp=function(t,e,n,i,s,r,o){var l=new ke(this._pt,t,e,0,1,Xl,null,s),c=0,h=0,f,d,u,p,m,g,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Ts(i)),r&&(v=[n,i],r(v,t,e),n=v[0],i=v[1]),d=n.match(pl)||[];f=pl.exec(i);)p=f[0],m=i.substring(c,f.index),u?u=(u+1)%5:m.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(g=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:m||h===1?m:",",s:g,c:p.charAt(1)==="="?Zi(g,p)-g:parseFloat(p)-g,m:u&&u<4?Math.round:0},c=pl.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Dl.test(i)||_)&&(l.e=0),this._pt=l,l},Vl=function(t,e,n,i,s,r,o,l,c,h){re(i)&&(i=i(s||0,t,r));var f=t[e],d=n!=="get"?n:re(f)?c?t[e.indexOf("set")||!re(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=re(f)?c?Bp:bu:Wl,p;if(me(i)&&(~i.indexOf("random(")&&(i=Ts(i)),i.charAt(1)==="="&&(p=Zi(d,i)+(Te(d)||0),(p||p===0)&&(i=p))),!h||d!==i||Cl)return!isNaN(d*i)&&i!==""?(p=new ke(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?kp:Tu,0,u),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!f&&!(e in t)&&Oo(e,i),Lp.call(this,t,e,d,i,u,l||je.stringFilter,c))},Np=function(t,e,n,i,s){if(re(t)&&(t=mr(t,s,e,n,i)),!Hn(t)||t.style&&t.nodeType||Ie(t)||Qh(t))return me(t)?mr(t,s,e,n,i):t;var r={},o;for(o in t)r[o]=mr(t[o],s,e,n,i);return r},Gl=function(t,e,n,i,s,r){var o,l,c,h;if(Ke[t]&&(o=new Ke[t]).init(s,o.rawVars?e[t]:Np(e[t],i,s,r,n),n,i,r)!==!1&&(n._pt=l=new ke(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==vs))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},mi,Cl,Hl=function a(t,e,n){var i=t.vars,s=i.ease,r=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,m=t._startAt,g=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:g,S=t._overwrite==="auto"&&!Rl,x=t.timeline,M=i.easeReverse||f,C,y,E,b,w,L,A,j,X,N,$,V,ut;if(x&&(!d||!s)&&(s="none"),t._ease=Xi(s,gr.ease),t._rEase=M&&(Xi(M)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||d&&!i.stagger){if(j=g[0]?_i(g[0]).harness:0,V=j&&i[j.prop],C=Ro(i,Nl),m&&(m._zTime<0&&m.progress(1),e<0&&h&&o&&!u?m.render(-1,!0):m.revert(h&&p?To:ap),m._lazy=0),r){if(xi(t._startAt=he.set(g,on({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!m&&Qe(l),startAt:null,delay:0,onUpdate:c&&function(){return sn(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(be||!o&&!u)&&t._startAt.revert(To),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!m){if(e&&(o=!1),E=on({overwrite:!1,data:"isFromStart",lazy:o&&!m&&Qe(l),immediateRender:o,stagger:0,parent:_},C),V&&(E[j.prop]=V),xi(t._startAt=he.set(g,E)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(be?t._startAt.revert(To):t._startAt.render(-1,!0)),t._zTime=e,!o)a(t._startAt,Ht,Ht);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Qe(l)||l&&!p,y=0;y<g.length;y++){if(w=g[y],A=w._gsap||Ul(g)[y]._gsap,t._ptLookup[y]=N={},bl[A.id]&&gi.length&&Co(),$=v===g?y:v.indexOf(w),j&&(X=new j).init(w,V||C,t,$,v)!==!1&&(t._pt=b=new ke(t._pt,w,X.name,0,1,X.render,X,0,X.priority),X._props.forEach(function(ft){N[ft]=b}),X.priority&&(L=1)),!j||V)for(E in C)Ke[E]&&(X=Gl(E,C,t,$,w,v))?X.priority&&(L=1):N[E]=b=Vl.call(t,w,E,"get",C[E],$,v,0,i.stringFilter);t._op&&t._op[y]&&t.kill(w,t._op[y]),S&&t._pt&&(mi=t,te.killTweensOf(w,N,t.globalTime(e)),ut=!t.parent,mi=0),t._pt&&l&&(bl[A.id]=1)}L&&Yl(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ut,d&&e<=0&&x.render(gn,!0,!0)},Op=function(t,e,n,i,s,r,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Cl=1,t.vars[e]="+=0",Hl(t,o),Cl=0,l?_r(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+r*h.c,h.c=n-h.s,f.e&&(f.e=oe(n)+Te(f.e)),f.b&&(f.b=h.s+Te(f.b))},Up=function(t,e){var n=t[0]?_i(t[0]).harness:0,i=n&&n.aliases,s,r,o,l;if(!i)return e;s=ys({},e);for(r in i)if(r in s)for(l=i[r].split(","),o=l.length;o--;)s[l[o]]=s[r];return s},Fp=function(t,e,n,i){var s=e.ease||i||"power1.inOut",r,o;if(Ie(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(r in e)o=n[r]||(n[r]=[]),r==="ease"||o.push({t:parseFloat(t),v:e[r],e:s})},mr=function(t,e,n,i,s){return re(t)?t.call(e,n,i,s):me(t)&&~t.indexOf("random(")?Ts(t):t},Do=Ol+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Mu={};ze(Do+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Mu[a]=1});Do=Do.split(",");var he=(function(a){Kh(t,a);function t(n,i,s,r){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=a.call(this,r?i:dr(i))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,m=l.defaults,g=l.scrollTrigger,_=i.parent||te,v=(Ie(n)||Qh(n)?Qn(n[0]):"length"in i)?[n]:_n(n),S,x,M,C,y,E,b,w;if(o._targets=v.length?Ul(v):_r("GSAP target "+n+" not found. https://gsap.com",!je.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,p||d||bo(c)||bo(h)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(S=o.timeline=new Pe({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:v}),S.kill(),S.parent=S._dp=Kn(o),S._start=0,d||bo(c)||bo(h)){if(C=v.length,b=d&&fu(d),Hn(d))for(y in d)~Do.indexOf(y)&&(w||(w={}),w[y]=d[y]);for(x=0;x<C;x++)M=Ro(i,Mu),M.stagger=0,L&&(M.easeReverse=L),w&&ys(M,w),E=v[x],M.duration=+mr(c,Kn(o),x,E,v),M.delay=(+mr(h,Kn(o),x,E,v)||0)-o._delay,!d&&C===1&&M.delay&&(o._delay=h=M.delay,o._start+=h,M.delay=0),S.to(E,M,b?b(x,E,v):0),S._ease=Bt.none;S.duration()?c=h=0:o.timeline=0}else if(p){dr(on(S.vars.defaults,{ease:"none"})),S._ease=Xi(p.ease||i.ease||"none");var A=0,j,X,N;if(Ie(p))p.forEach(function($){return S.to(v,$,">")}),S.duration();else{M={};for(y in p)y==="ease"||y==="easeEach"||Fp(y,p[y],M,p.easeEach);for(y in M)for(j=M[y].sort(function($,V){return $.t-V.t}),A=0,x=0;x<j.length;x++)X=j[x],N={ease:X.e,duration:(X.t-(x?j[x-1].t:0))/100*c},N[y]=X.v,S.to(v,N,A),A+=N.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return u===!0&&!Rl&&(mi=Kn(o),te.killTweensOf(v),mi=0),Gn(_,Kn(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!p&&o._start===jt(_._time)&&Qe(f)&&dp(Kn(o))&&_.data!=="nested")&&(o._tTime=-Ht,o.render(Math.max(0,-h)||0)),g&&lu(Kn(o),g),o}var e=t.prototype;return e.render=function(i,s,r){var o=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Ht&&!h?l:i<Ht?0:i,d,u,p,m,g,_,v,S;if(!c)mp(this,i,s,r);else if(f!==this._tTime||!i||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,S=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(m*100+i,s,r);if(d=jt(f%m),f===l?(p=this._repeat,d=c):(g=jt(f/m),p=~~g,p&&p===g?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),g=Ss(this._tTime,m),d===o&&!r&&this._initted&&p===g)return this._tTime=f,this;p!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==m&&this._initted&&(this._lock=r=1,this.render(jt(m*p),!0).invalidate()._lock=0)}if(!this._initted){if(cu(this,h?i:d,r,s,f))return this._tTime=0,this;if(o!==this._time&&!(r&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(i,s,r)}if(this._rEase){var x=d<o;if(x!==this._inv){var M=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(x?-1:1)/M:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!g&&(sn(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(d/this._dur),s,r)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Tl(this,i,s,r),sn(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!s&&this.parent&&sn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Tl(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&xi(this,1),!s&&!(h&&!o)&&(f||o||_)&&(sn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,r,o,l){vr||$e.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Hl(this,c),h=this._ease(c/this._dur),Op(this,i,s,r,o,h,c,l)?this.resetTo(i,s,r,o,1):(Bo(this,0),this.parent||ou(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ur(this):this.scrollTrigger&&this.scrollTrigger.kill(!!be),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,mi&&mi.vars.overwrite!==!0)._first||ur(this),this.parent&&r!==this.timeline.totalDuration()&&Ms(this,this._dur*this.timeline._tDur/r,0,1),this}var o=this._targets,l=i?_n(i):o,c=this._ptLookup,h=this._pt,f,d,u,p,m,g,_;if((!s||s==="all")&&up(o,l))return s==="all"&&(this._pt=0),ur(this);for(f=this._op=this._op||[],s!=="all"&&(me(s)&&(m={},ze(s,function(v){return m[v]=1}),s=m),s=Up(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],s==="all"?(f[_]=s,p=d,u={}):(u=f[_]=f[_]||{},p=s);for(m in p)g=d&&d[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&Uo(this,g,"_pt"),delete d[m]),u!=="all"&&(u[m]=1)}return this._initted&&!this._pt&&h&&ur(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return pr(1,arguments)},t.delayedCall=function(i,s,r,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:o})},t.fromTo=function(i,s,r){return pr(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,r){return te.killTweensOf(i,s,r)},t})(yr);on(he.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ze("staggerTo,staggerFrom,staggerFromTo",function(a){he[a]=function(){var t=new Pe,e=wl.call(arguments,0);return e.splice(a==="staggerFromTo"?5:4,0,0),t[a].apply(t,e)}});var Wl=function(t,e,n){return t[e]=n},bu=function(t,e,n){return t[e](n)},Bp=function(t,e,n,i){return t[e](i.fp,n)},zp=function(t,e,n){return t.setAttribute(e,n)},zo=function(t,e){return re(t[e])?bu:No(t[e])&&t.setAttribute?zp:Wl},Tu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},kp=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Xl=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},ql=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Vp=function(t,e,n,i){for(var s=this._pt,r;s;)r=s._next,s.p===i&&s.modifier(t,e,n),s=r},Gp=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Uo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Hp=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Yl=function(t){for(var e=t._pt,n,i,s,r;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:r)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:r=e,e=n}t._pt=s},ke=(function(){function a(e,n,i,s,r,o,l,c,h){this.t=n,this.s=s,this.c=r,this.p=i,this.r=o||Tu,this.d=l||this,this.set=c||Wl,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=a.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Hp,this.m=n,this.mt=s,this.tween=i},a})();ze(Ol+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Nl[a]=1});rn.TweenMax=rn.TweenLite=he;rn.TimelineLite=rn.TimelineMax=Pe;te=new Pe({sortChildren:!1,defaults:gr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});je.stringFilter=zl;var qi=[],Eo={},Wp=[],Jh=0,Xp=0,vl=function(t){return(Eo[t]||Wp).map(function(e){return e()})},Sr=function(){var t=Date.now(),e=[];t-Jh>2&&(vl("matchMediaInit"),qi.forEach(function(n){var i=n.queries,s=n.conditions,r,o,l,c;for(o in i)r=Vn.matchMedia(i[o]).matches,r&&(l=1),r!==s[o]&&(s[o]=r,c=1);c&&(n.revert(),l&&e.push(n))}),vl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Jh=t,vl("matchMedia"))},wu=(function(){function a(e,n){this.selector=n&&El(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Xp++,e&&this.add(e)}var t=a.prototype;return t.add=function(n,i,s){re(n)&&(s=i,i=n,n=re);var r=this,o=function(){var c=Kt,h=r.selector,f;return c&&c!==r&&c.data.push(r),s&&(r.selector=El(s)),Kt=r,f=i.apply(r,arguments),re(f)&&r._r.push(f),Kt=c,r.selector=h,r.isReverted=!1,f};return r.last=o,n===re?o(r,function(l){return r.add(null,l)}):n?r[n]=o:o},t.ignore=function(n){var i=Kt;Kt=null,n(this),Kt=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof he&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Pe?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof he)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var r=qi.length;r--;)qi[r].id===this.id&&qi.splice(r,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Sr):o.removeEventListener("change",Sr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},a})(),qp=(function(){function a(e){this.contexts=[],this.scope=e,Kt&&Kt.data.push(this)}var t=a.prototype;return t.add=function(n,i,s){Hn(n)||(n={matches:n});var r=new wu(0,s||this.scope),o=r.conditions={},l,c,h;Kt&&!r.selector&&(r.selector=Kt.selector),this.contexts.push(r),i=r.add("onMatch",i),r.queries=n;for(c in n)c==="all"?h=1:(l=Vn.matchMedia(n[c]),l&&(qi.indexOf(r)<0&&qi.push(r),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Sr):l.addEventListener("change",Sr),(r._mqs||(r._mqs=[])).push(l)));return h&&i(r,function(f){return r.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),Lo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return xu(i)})},timeline:function(t){return new Pe(t)},getTweensOf:function(t,e){return te.getTweensOf(t,e)},getProperty:function(t,e,n,i){me(t)&&(t=_n(t)[0]);var s=_i(t||{}).get,r=n?ru:su;return n==="native"&&(n=""),t&&(e?r((Ke[e]&&Ke[e].get||s)(t,e,n,i)):function(o,l,c){return r((Ke[o]&&Ke[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=_n(t),t.length>1){var i=t.map(function(h){return De.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var r=Ke[e],o=_i(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=r?function(h){var f=new r;vs._pt=0,f.init(t,n?h+n:h,vs,0,[t]),f.render(1,f),vs._pt&&ql(1,vs)}:o.set(t,l);return r?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=De.to(t,on((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),r=function(l,c,h){return s.resetTo(e,l,c,h)};return r.tween=s,r},isTweening:function(t){return te.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Xi(t.ease,gr.ease)),Wh(gr,t||{})},config:function(t){return Wh(je,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,r=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Ke[o]&&!rn[o]&&_r(e+" effect requires "+o+" plugin.")}),ml[e]=function(o,l,c){return n(_n(o),on(l||{},s),c)},r&&(Pe.prototype[e]=function(o,l,c){return this.add(ml[e](o,Hn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Bt[t]=Xi(e)},parseEase:function(t,e){return arguments.length?Xi(t,e):Bt},getById:function(t){return te.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Pe(t),i,s;for(n.smoothChildTiming=Qe(t.smoothChildTiming),te.remove(n),n._dp=0,n._time=n._tTime=te._time,i=te._first;i;)s=i._next,(e||!(!i._dur&&i instanceof he&&i.vars.onComplete===i._targets[0]))&&Gn(n,i,i._start-i._delay),i=s;return Gn(te,n,0),n},context:function(t,e){return t?new wu(t,e):Kt},matchMedia:function(t){return new qp(t)},matchMediaRefresh:function(){return qi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Sr()},addEventListener:function(t,e){var n=Eo[t]||(Eo[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Eo[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:bp,wrapYoyo:Tp,distribute:fu,random:pu,snap:du,normalize:Mp,getUnit:Te,clamp:xp,splitColor:vu,toArray:_n,selector:El,mapRange:gu,pipe:yp,unitize:Sp,interpolate:wp,shuffle:uu},install:tu,effects:ml,ticker:$e,updateRoot:Pe.updateRoot,plugins:Ke,globalTimeline:te,core:{PropTween:ke,globals:eu,Tween:he,Timeline:Pe,Animation:yr,getCache:_i,_removeLinkedListItem:Uo,reverting:function(){return be},context:function(t){return t&&Kt&&(Kt.data.push(t),t._ctx=Kt),Kt},suppressOverwrites:function(t){return Rl=t}}};ze("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Lo[a]=he[a]});$e.add(Pe.updateRoot);vs=Lo.to({},{duration:0});var Yp=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Zp=function(t,e){var n=t._targets,i,s,r;for(i in e)for(s=n.length;s--;)r=t._ptLookup[s][i],r&&(r=r.d)&&(r._pt&&(r=Yp(r,i)),r&&r.modifier&&r.modifier(e[i],t,n[s],i))},yl=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,r){r._onInit=function(o){var l,c;if(me(s)&&(l={},ze(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Zp(o,s)}}}},De=Lo.registerPlugin({name:"attr",init:function(t,e,n,i,s){var r,o,l;this.tween=n;for(r in e)l=t.getAttribute(r)||"",o=this.add(t,"setAttribute",(l||0)+"",e[r],i,s,0,0,r),o.op=r,o.b=l,this._props.push(r)},render:function(t,e){for(var n=e._pt;n;)be?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},yl("roundProps",Al),yl("modifiers"),yl("snap",du))||Lo;he.version=Pe.version=De.version="3.15.1";jh=1;Pl()&&bs();var Jp=Bt.Power0,Kp=Bt.Power1,$p=Bt.Power2,Qp=Bt.Power3,jp=Bt.Power4,tm=Bt.Linear,em=Bt.Quad,nm=Bt.Cubic,im=Bt.Quart,sm=Bt.Quint,rm=Bt.Strong,om=Bt.Elastic,am=Bt.Back,lm=Bt.SteppedEase,cm=Bt.Bounce,hm=Bt.Sine,um=Bt.Expo,fm=Bt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Eu,yi,Es,jl,ji,dm,Au,tc,pm=function(){return typeof window<"u"},ti={},Qi=180/Math.PI,As=Math.PI/180,ws=Math.atan2,Cu=1e8,ec=/([A-Z])/g,mm=/(left|right|width|margin|padding|x)/i,gm=/[\s,\(]\S/,Wn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Jl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},_m=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},xm=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},vm=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ym=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Uu=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Fu=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Sm=function(t,e,n){return t.style[e]=n},Mm=function(t,e,n){return t.style.setProperty(e,n)},bm=function(t,e,n){return t._gsap[e]=n},Tm=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},wm=function(t,e,n,i,s){var r=t._gsap;r.scaleX=r.scaleY=n,r.renderTransform(s,r)},Em=function(t,e,n,i,s){var r=t._gsap;r[e]=n,r.renderTransform(s,r)},ee="transform",tn=ee+"Origin",Am=function a(t,e){var n=this,i=this.target,s=i.style,r=i._gsap;if(t in ti&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Wn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=jn(i,o)}):this.tfm[t]=r.x?r[t]:jn(i,t),t===tn&&(this.tfm.zOrigin=r.zOrigin);else return Wn.transform.split(",").forEach(function(o){return a.call(n,o,e)});if(this.props.indexOf(ee)>=0)return;r.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(tn,e,"")),t=ee}(s||e)&&this.props.push(t,e,s[t])},Bu=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Cm=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,r;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(ec,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)i[r]=this.tfm[r];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=tc(),(!s||!s.isStart)&&!n[ee]&&(Bu(n),i.zOrigin&&n[tn]&&(n[tn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},zu=function(t,e){var n={target:t,props:[],revert:Cm,save:Am};return t._gsap||De.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},ku,Kl=function(t,e){var n=yi.createElementNS?yi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):yi.createElement(t);return n&&n.style?n:yi.createElement(t)},an=function a(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ec,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&a(t,Cs(e)||e,1)||""},Ru="O,Moz,ms,Ms,Webkit".split(","),Cs=function(t,e,n){var i=e||ji,s=i.style,r=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(Ru[r]+t in s););return r<0?null:(r===3?"ms":r>=0?Ru[r]:"")+t},$l=function(){pm()&&window.document&&(Eu=window,yi=Eu.document,Es=yi.documentElement,ji=Kl("div")||{style:{}},dm=Kl("div"),ee=Cs(ee),tn=ee+"Origin",ji.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ku=!!Cs("perspective"),tc=De.core.reverting,jl=1)},Pu=function(t){var e=t.ownerSVGElement,n=Kl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Es.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Es.removeChild(n),s},Iu=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Vu=function(t){var e,n;try{e=t.getBBox()}catch{e=Pu(t),n=1}return e&&(e.width||e.height)||n||(e=Pu(t)),e&&!e.width&&!e.x&&!e.y?{x:+Iu(t,["x","cx","x1"])||0,y:+Iu(t,["y","cy","y1"])||0,width:0,height:0}:e},Gu=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Vu(t))},Mi=function(t,e){if(e){var n=t.style,i;e in ti&&e!==tn&&(e=ee),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ec,"-$1").toLowerCase())):n.removeAttribute(e)}},Si=function(t,e,n,i,s,r){var o=new ke(t._pt,e,n,0,1,r?Fu:Uu);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},Du={deg:1,rad:1,turn:1},Rm={grid:1,flex:1},bi=function a(t,e,n,i){var s=parseFloat(n)||0,r=(n+"").trim().substr((s+"").length)||"px",o=ji.style,l=mm.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,m,g,_;if(i===r||!s||Du[i]||Du[r])return s;if(r!=="px"&&!d&&(s=a(t,e,n,"px")),_=t.getCTM&&Gu(t),(u||r==="%")&&(ti[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],oe(u?s/p*f:s/100*p);if(o[l?"width":"height"]=f+(d?r:i),m=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===yi||!m.appendChild)&&(m=yi.body),g=m._gsap,g&&u&&g.width&&l&&g.time===$e.time&&!g.uncache)return oe(s/g.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,p=t[h],v?t.style[e]=v:Mi(t,e)}else(u||r==="%")&&!Rm[an(m,"display")]&&(o.position=an(t,"position")),m===t&&(o.position="static"),m.appendChild(ji),p=ji[h],m.removeChild(ji),o.position="absolute";return l&&u&&(g=_i(m),g.time=$e.time,g.width=m[h]),oe(d?p*s/f:p&&s?f/p*s:0)},jn=function(t,e,n,i){var s;return jl||$l(),e in Wn&&e!=="transform"&&(e=Wn[e],~e.indexOf(",")&&(e=e.split(",")[0])),ti[e]&&e!=="transform"?(s=wr(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Vo(an(t,tn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ko[e]&&ko[e](t,e,n)||an(t,e)||Fl(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?bi(t,e,s,n)+n:s},Pm=function(t,e,n,i){if(!n||n==="none"){var s=Cs(e,t,1),r=s&&an(t,s,1);r&&r!==n?(e=s,n=r):e==="borderColor"&&(n=an(t,"borderTopColor"))}var o=new ke(this._pt,t.style,e,0,1,Xl),l=0,c=0,h,f,d,u,p,m,g,_,v,S,x,M;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=an(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=t.style[e],t.style[e]=i,i=an(t,e)||i,m?t.style[e]=m:Mi(t,e)),h=[n,i],zl(h),n=h[0],i=h[1],d=n.match(Yi)||[],M=i.match(Yi)||[],M.length){for(;f=Yi.exec(i);)g=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),g!==(m=d[c++]||"")&&(u=parseFloat(m)||0,x=m.substr((u+"").length),g.charAt(1)==="="&&(g=Zi(u,g)+x),_=parseFloat(g),S=g.substr((_+"").length),l=Yi.lastIndex-S.length,S||(S=S||je.units[e]||x,l===i.length&&(i+=S,o.e+=S)),x!==S&&(u=bi(t,e,m,S)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:u,c:_-u,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?Fu:Uu;return Dl.test(i)&&(o.e=0),this._pt=o,o},Lu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Im=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Lu[n]||n,e[1]=Lu[i]||i,e.join(" ")},Dm=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,r=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],ti[o]&&(l=1,o=o==="transformOrigin"?tn:ee),Mi(n,o);l&&(Mi(n,ee),r&&(r.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",wr(n,1),r.uncache=1,Bu(i)))}},ko={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var r=t._pt=new ke(t._pt,e,n,0,0,Dm);return r.u=i,r.pr=-10,r.tween=s,t._props.push(n),1}}},Tr=[1,0,0,1,0,0],Hu={},Wu=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Nu=function(t){var e=an(t,ee);return Wu(e)?Tr:e.substr(7).match(Il).map(oe)},nc=function(t,e){var n=t._gsap||_i(t),i=t.style,s=Nu(t),r,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Tr:s):(s===Tr&&!t.offsetParent&&t!==Es&&!n.svg&&(l=i.display,i.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Es.appendChild(t)),s=Nu(t),l?i.display=l:Mi(t,"display"),c&&(o?r.insertBefore(t,o):r?r.appendChild(t):Es.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ql=function(t,e,n,i,s,r){var o=t._gsap,l=s||nc(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,u=l[0],p=l[1],m=l[2],g=l[3],_=l[4],v=l[5],S=e.split(" "),x=parseFloat(S[0])||0,M=parseFloat(S[1])||0,C,y,E,b;n?l!==Tr&&(y=u*g-p*m)&&(E=x*(g/y)+M*(-m/y)+(m*v-g*_)/y,b=x*(-p/y)+M*(u/y)-(u*v-p*_)/y,x=E,M=b):(C=Vu(t),x=C.x+(~S[0].indexOf("%")?x/100*C.width:x),M=C.y+(~(S[1]||S[0]).indexOf("%")?M/100*C.height:M)),i||i!==!1&&o.smooth?(_=x-c,v=M-h,o.xOffset=f+(_*u+v*m)-_,o.yOffset=d+(_*p+v*g)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=M,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[tn]="0px 0px",r&&(Si(r,o,"xOrigin",c,x),Si(r,o,"yOrigin",h,M),Si(r,o,"xOffset",f,o.xOffset),Si(r,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+M)},wr=function(t,e){var n=t._gsap||new kl(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,r="px",o="deg",l=getComputedStyle(t),c=an(t,tn)||"0",h,f,d,u,p,m,g,_,v,S,x,M,C,y,E,b,w,L,A,j,X,N,$,V,ut,ft,T,Z,dt,ot,pt,xt;return h=f=d=m=g=_=v=S=x=0,u=p=1,n.svg=!!(t.getCTM&&Gu(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ee]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ee]!=="none"?l[ee]:"")),i.scale=i.rotate=i.translate="none"),y=nc(t,n.svg),n.svg&&(n.uncache?(ut=t.getBBox(),c=n.xOrigin-ut.x+"px "+(n.yOrigin-ut.y)+"px",V=""):V=!e&&t.getAttribute("data-svg-origin"),Ql(t,V||c,!!V||n.originIsAbsolute,n.smooth!==!1,y)),M=n.xOrigin||0,C=n.yOrigin||0,y!==Tr&&(L=y[0],A=y[1],j=y[2],X=y[3],h=N=y[4],f=$=y[5],y.length===6?(u=Math.sqrt(L*L+A*A),p=Math.sqrt(X*X+j*j),m=L||A?ws(A,L)*Qi:0,v=j||X?ws(j,X)*Qi+m:0,v&&(p*=Math.abs(Math.cos(v*As))),n.svg&&(h-=M-(M*L+C*j),f-=C-(M*A+C*X))):(xt=y[6],ot=y[7],T=y[8],Z=y[9],dt=y[10],pt=y[11],h=y[12],f=y[13],d=y[14],E=ws(xt,dt),g=E*Qi,E&&(b=Math.cos(-E),w=Math.sin(-E),V=N*b+T*w,ut=$*b+Z*w,ft=xt*b+dt*w,T=N*-w+T*b,Z=$*-w+Z*b,dt=xt*-w+dt*b,pt=ot*-w+pt*b,N=V,$=ut,xt=ft),E=ws(-j,dt),_=E*Qi,E&&(b=Math.cos(-E),w=Math.sin(-E),V=L*b-T*w,ut=A*b-Z*w,ft=j*b-dt*w,pt=X*w+pt*b,L=V,A=ut,j=ft),E=ws(A,L),m=E*Qi,E&&(b=Math.cos(E),w=Math.sin(E),V=L*b+A*w,ut=N*b+$*w,A=A*b-L*w,$=$*b-N*w,L=V,N=ut),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,_=180-_),u=oe(Math.sqrt(L*L+A*A+j*j)),p=oe(Math.sqrt($*$+xt*xt)),E=ws(N,$),v=Math.abs(E)>2e-4?E*Qi:0,x=pt?1/(pt<0?-pt:pt):0),n.svg&&(V=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Wu(an(t,ee)),V&&t.setAttribute("transform",V))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(u*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+r,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+r,n.z=d+r,n.scaleX=oe(u),n.scaleY=oe(p),n.rotation=oe(m)+o,n.rotationX=oe(g)+o,n.rotationY=oe(_)+o,n.skewX=v+o,n.skewY=S+o,n.transformPerspective=x+r,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[tn]=Vo(c)),n.xOffset=n.yOffset=0,n.force3D=je.force3D,n.renderTransform=n.svg?Nm:ku?Xu:Lm,n.uncache=0,n},Vo=function(t){return(t=t.split(" "))[0]+" "+t[1]},Zl=function(t,e,n){var i=Te(e);return oe(parseFloat(e)+parseFloat(bi(t,"x",n+"px",i)))+i},Lm=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Xu(t,e)},Ki="0deg",br="0px",$i=") ",Xu=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,m=n.scaleY,g=n.transformPerspective,_=n.force3D,v=n.target,S=n.zOrigin,x="",M=_==="auto"&&t&&t!==1||_===!0;if(S&&(f!==Ki||h!==Ki)){var C=parseFloat(h)*As,y=Math.sin(C),E=Math.cos(C),b;C=parseFloat(f)*As,b=Math.cos(C),r=Zl(v,r,y*b*-S),o=Zl(v,o,-Math.sin(C)*-S),l=Zl(v,l,E*b*-S+S)}g!==br&&(x+="perspective("+g+$i),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(M||r!==br||o!==br||l!==br)&&(x+=l!==br||M?"translate3d("+r+", "+o+", "+l+") ":"translate("+r+", "+o+$i),c!==Ki&&(x+="rotate("+c+$i),h!==Ki&&(x+="rotateY("+h+$i),f!==Ki&&(x+="rotateX("+f+$i),(d!==Ki||u!==Ki)&&(x+="skew("+d+", "+u+$i),(p!==1||m!==1)&&(x+="scale("+p+", "+m+$i),v.style[ee]=x||"translate(0, 0)"},Nm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,m=n.yOrigin,g=n.xOffset,_=n.yOffset,v=n.forceCSS,S=parseFloat(r),x=parseFloat(o),M,C,y,E,b;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=As,c*=As,M=Math.cos(l)*f,C=Math.sin(l)*f,y=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(h*=As,b=Math.tan(c-h),b=Math.sqrt(1+b*b),y*=b,E*=b,h&&(b=Math.tan(h),b=Math.sqrt(1+b*b),M*=b,C*=b)),M=oe(M),C=oe(C),y=oe(y),E=oe(E)):(M=f,E=d,C=y=0),(S&&!~(r+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(S=bi(u,"x",r,"px"),x=bi(u,"y",o,"px")),(p||m||g||_)&&(S=oe(S+p-(p*M+m*y)+g),x=oe(x+m-(p*C+m*E)+_)),(i||s)&&(b=u.getBBox(),S=oe(S+i/100*b.width),x=oe(x+s/100*b.height)),b="matrix("+M+","+C+","+y+","+E+","+S+","+x+")",u.setAttribute("transform",b),v&&(u.style[ee]=b)},Om=function(t,e,n,i,s){var r=360,o=me(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Qi:1),c=l-i,h=i+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=r,c!==c%(r/2)&&(c+=c<0?r:-r)),f==="cw"&&c<0?c=(c+r*Cu)%r-~~(c/r)*r:f==="ccw"&&c>0&&(c=(c-r*Cu)%r-~~(c/r)*r)),t._pt=d=new ke(t._pt,e,n,i,c,_m),d.e=h,d.u="deg",t._props.push(n),d},Ou=function(t,e){for(var n in e)t[n]=e[n];return t},Um=function(t,e,n){var i=Ou({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",r=n.style,o,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),r[ee]=e,o=wr(n,1),Mi(n,ee),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ee],r[ee]=e,o=wr(n,1),r[ee]=c);for(l in ti)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(u=Te(c),p=Te(h),f=u!==p?bi(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new ke(t._pt,o,l,f,d-f,Jl),t._pt.u=p||0,t._props.push(l));Ou(o,i)};ze("padding,margin,Width,Radius",function(a,t){var e="Top",n="Right",i="Bottom",s="Left",r=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?a+o:"border"+o+a});ko[t>1?"border"+a:a]=function(o,l,c,h,f){var d,u;if(arguments.length<4)return d=r.map(function(p){return jn(o,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},r.forEach(function(p,m){return u[p]=d[m]=d[m]||d[(m-1)/2|0]}),o.init(l,u,f)}});var ic={name:"css",register:$l,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var r=this._props,o=t.style,l=n.vars.startAt,c,h,f,d,u,p,m,g,_,v,S,x,M,C,y,E,b;jl||$l(),this.styles=this.styles||zu(t),E=this.styles.props,this.tween=n;for(m in e)if(m!=="autoRound"&&(h=e[m],!(Ke[m]&&Gl(m,e,n,i,t,s)))){if(u=typeof h,p=ko[m],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Ts(h)),p)p(this,t,m,h,n)&&(y=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),h+="",$n.lastIndex=0,$n.test(c)||(g=Te(c),_=Te(h),_?g!==_&&(c=bi(t,m,c,_)+_):g&&(h+=g)),this.add(o,"setProperty",c,h,i,s,0,0,m),r.push(m),E.push(m,0,o[m]);else if(u!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,t,s):l[m],me(c)&&~c.indexOf("random(")&&(c=Ts(c)),Te(c+"")||c==="auto"||(c+=je.units[m]||Te(jn(t,m))||""),(c+"").charAt(1)==="="&&(c=jn(t,m))):c=jn(t,m),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),m in Wn&&(m==="autoAlpha"&&(d===1&&jn(t,"visibility")==="hidden"&&f&&(d=0),E.push("visibility",0,o.visibility),Si(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),m!=="scale"&&m!=="transform"&&(m=Wn[m],~m.indexOf(",")&&(m=m.split(",")[0]))),S=m in ti,S){if(this.styles.save(m),b=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=an(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=h,h=an(t,"perspective"),w?t.style.perspective=w:Mi(t,"perspective")}f=parseFloat(h)}if(x||(M=t._gsap,M.renderTransform&&!e.parseTransform||wr(t,e.parseTransform),C=e.smoothOrigin!==!1&&M.smooth,x=this._pt=new ke(this._pt,o,ee,0,1,M.renderTransform,M,0,-1),x.dep=1),m==="scale")this._pt=new ke(this._pt,M,"scaleY",M.scaleY,(v?Zi(M.scaleY,v+f):f)-M.scaleY||0,Jl),this._pt.u=0,r.push("scaleY",m),m+="X";else if(m==="transformOrigin"){E.push(tn,0,o[tn]),h=Im(h),M.svg?Ql(t,h,0,C,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==M.zOrigin&&Si(this,M,"zOrigin",M.zOrigin,_),Si(this,o,m,Vo(c),Vo(h)));continue}else if(m==="svgOrigin"){Ql(t,h,1,C,0,this);continue}else if(m in Hu){Om(this,M,m,d,v?Zi(d,v+h):h);continue}else if(m==="smoothOrigin"){Si(this,M,"smooth",M.smooth,h);continue}else if(m==="force3D"){M[m]=h;continue}else if(m==="transform"){Um(this,h,t);continue}}else m in o||(m=Cs(m)||m);if(S||(f||f===0)&&(d||d===0)&&!gm.test(h)&&m in o)g=(c+"").substr((d+"").length),f||(f=0),_=Te(h)||(m in je.units?je.units[m]:g),g!==_&&(d=bi(t,m,c,_)),this._pt=new ke(this._pt,S?M:o,m,d,(v?Zi(d,v+f):f)-d,!S&&(_==="px"||m==="zIndex")&&e.autoRound!==!1?ym:Jl),this._pt.u=_||0,S&&b!==h?(this._pt.b=c,this._pt.e=b,this._pt.r=vm):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=xm);else if(m in o)Pm.call(this,t,m,c,v?v+h:h);else if(m in t)this.add(t,m,c||t[m],v?v+h:h,i,s);else if(m!=="parseTransform"){Oo(m,h);continue}S||(m in o?E.push(m,0,o[m]):typeof t[m]=="function"?E.push(m,2,t[m]()):E.push(m,1,c||t[m])),r.push(m)}}y&&Yl(this)},render:function(t,e){if(e.tween._time||!tc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:jn,aliases:Wn,getSetter:function(t,e,n){var i=Wn[e];return i&&i.indexOf(",")<0&&(e=i),e in ti&&e!==tn&&(t._gsap.x||jn(t,"x"))?n&&Au===n?e==="scale"?Tm:bm:(Au=n||{})&&(e==="scale"?wm:Em):t.style&&!No(t.style[e])?Sm:~e.indexOf("-")?Mm:zo(t,e)},core:{_removeProperty:Mi,_getMatrix:nc}};De.utils.checkPrefix=Cs;De.core.getStyleSaver=zu;(function(a,t,e,n){var i=ze(a+","+t+","+e,function(s){ti[s]=1});ze(t,function(s){je.units[s]="deg",Hu[s]=1}),Wn[i[13]]=a+","+t,ze(n,function(s){var r=s.split(":");Wn[r[1]]=i[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ze("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){je.units[a]="px"});De.registerPlugin(ic);var Rs=De.registerPlugin(ic)||De,vv=Rs.core.Tween;function qu(a,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(a,n.key,n)}}function Fm(a,t,e){return t&&qu(a.prototype,t),e&&qu(a,e),a}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var we,Wo,Bm,en,Ti,wi,Is,Zu,ts,Ds,Ju,ei,Dn,Ku,$u=function(){return we||typeof window<"u"&&(we=window.gsap)&&we.registerPlugin&&we},Qu=1,Ps=[],Pt=[],Ln=[],Ar=Date.now,sc=function(t,e){return e},zm=function(){var t=Ds.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Pt),i.push.apply(i,Ln),Pt=n,Ln=i,sc=function(r,o){return e[r](o)}},ii=function(t,e){return~Ln.indexOf(t)&&Ln[Ln.indexOf(t)+1][e]},Cr=function(t){return!!~Ju.indexOf(t)},Ge=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Ve=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Go="scrollLeft",Ho="scrollTop",rc=function(){return ei&&ei.isPressed||Pt.cache++},Xo=function(t,e){var n=function i(s){if(s||s===0){Qu&&en.history.scrollRestoration!=="manual"&&(en.history.scrollRestoration="manual");var r=ei&&ei.isPressed;s=i.v=Math.round(s)||(ei&&ei.iOS?1:0),t(s),i.cacheID=Pt.cache,r&&sc("ss",s)}else(e||Pt.cache!==i.cacheID||sc("ref"))&&(i.cacheID=Pt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Le={s:Go,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Xo(function(a){return arguments.length?en.scrollTo(a,ue.sc()):en.pageXOffset||Ti[Go]||wi[Go]||Is[Go]||0})},ue={s:Ho,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Le,sc:Xo(function(a){return arguments.length?en.scrollTo(Le.sc(),a):en.pageYOffset||Ti[Ho]||wi[Ho]||Is[Ho]||0})},He=function(t,e){return(e&&e._ctx&&e._ctx.selector||we.utils.toArray)(t)[0]||(typeof t=="string"&&we.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},km=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},ni=function(t,e){var n=e.s,i=e.sc;Cr(t)&&(t=Ti.scrollingElement||wi);var s=Pt.indexOf(t),r=i===ue.sc?1:2;!~s&&(s=Pt.push(t)-1),Pt[s+r]||Ge(t,"scroll",rc);var o=Pt[s+r],l=o||(Pt[s+r]=Xo(ii(t,n),!0)||(Cr(t)?i:Xo(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=we.getProperty(t,"scrollBehavior")==="smooth"),l},qo=function(t,e,n){var i=t,s=t,r=Ar(),o=r,l=e||50,c=Math.max(500,l*3),h=function(p,m){var g=Ar();m||g-r>l?(s=i,i=p,o=r,r=g):n?i+=p:i=s+(p-s)/(g-o)*(r-o)},f=function(){s=i=n?0:i,o=r=0},d=function(p){var m=o,g=s,_=Ar();return(p||p===0)&&p!==i&&h(p),r===o||_-o>c?0:(i+(n?g:-g))/((n?_:r)-m)*1e3};return{update:h,reset:f,getVelocity:d}},Er=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Yu=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},ju=function(){Ds=we.core.globals().ScrollTrigger,Ds&&Ds.core&&zm()},tf=function(t){return we=t||$u(),!Wo&&we&&typeof document<"u"&&document.body&&(en=window,Ti=document,wi=Ti.documentElement,Is=Ti.body,Ju=[en,Ti,wi,Is],Bm=we.utils.clamp,Ku=we.core.context||function(){},ts="onpointerenter"in Is?"pointer":"mouse",Zu=ae.isTouch=en.matchMedia&&en.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in en||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Dn=ae.eventTypes=("ontouchstart"in wi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in wi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Qu=0},500),Wo=1),Ds||ju(),Wo};Le.op=ue;Pt.cache=0;var ae=(function(){function a(e){this.init(e)}var t=a.prototype;return t.init=function(n){Wo||tf(we)||console.warn("Please gsap.registerPlugin(Observer)"),Ds||ju();var i=n.tolerance,s=n.dragMinimum,r=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,m=n.event,g=n.onDragStart,_=n.onDragEnd,v=n.onDrag,S=n.onPress,x=n.onRelease,M=n.onRight,C=n.onLeft,y=n.onUp,E=n.onDown,b=n.onChangeX,w=n.onChangeY,L=n.onChange,A=n.onToggleX,j=n.onToggleY,X=n.onHover,N=n.onHoverEnd,$=n.onMove,V=n.ignoreCheck,ut=n.isNormalizer,ft=n.onGestureStart,T=n.onGestureEnd,Z=n.onWheel,dt=n.onEnable,ot=n.onDisable,pt=n.onClick,xt=n.scrollSpeed,U=n.capture,tt=n.allowClicks,I=n.lockAxis,z=n.onLockAxis;this.target=o=He(o)||wi,this.vars=n,u&&(u=we.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,xt=xt||1,r=r||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(en.getComputedStyle(Is).lineHeight)||22);var nt,J,et,G,P,H,F,R=this,q=0,W=0,k=n.passive||!h&&n.passive!==!1,st=ni(o,Le),gt=ni(o,ue),rt=st(),at=gt(),it=~r.indexOf("touch")&&!~r.indexOf("pointer")&&Dn[0]==="pointerdown",Y=Cr(o),yt=o.ownerDocument||Ti,vt=[0,0,0],B=[0,0,0],K=0,O=function(){return K=Ar()},Q=function(Tt,zt){return(R.event=Tt)&&u&&km(Tt.target,u)||zt&&it&&Tt.pointerType!=="touch"||V&&V(Tt,zt)},St=function(){R._vx.reset(),R._vy.reset(),J.pause(),f&&f(R)},bt=function(){var Tt=R.deltaX=Yu(vt),zt=R.deltaY=Yu(B),lt=Math.abs(Tt)>=i,At=Math.abs(zt)>=i;L&&(lt||At)&&L(R,Tt,zt,vt,B),lt&&(M&&R.deltaX>0&&M(R),C&&R.deltaX<0&&C(R),b&&b(R),A&&R.deltaX<0!=q<0&&A(R),q=R.deltaX,vt[0]=vt[1]=vt[2]=0),At&&(E&&R.deltaY>0&&E(R),y&&R.deltaY<0&&y(R),w&&w(R),j&&R.deltaY<0!=W<0&&j(R),W=R.deltaY,B[0]=B[1]=B[2]=0),(G||et)&&($&&$(R),et&&(g&&et===1&&g(R),v&&v(R),et=0),G=!1),H&&!(H=!1)&&z&&z(R),P&&(Z(R),P=!1),nt=0},qt=function(Tt,zt,lt){vt[lt]+=Tt,B[lt]+=zt,R._vx.update(Tt),R._vy.update(zt),c?nt||(nt=requestAnimationFrame(bt)):bt()},Zt=function(Tt,zt){I&&!F&&(R.axis=F=Math.abs(Tt)>Math.abs(zt)?"x":"y",H=!0),F!=="y"&&(vt[2]+=Tt,R._vx.update(Tt,!0)),F!=="x"&&(B[2]+=zt,R._vy.update(zt,!0)),c?nt||(nt=requestAnimationFrame(bt)):bt()},Ee=function(Tt){if(!Q(Tt,1)){Tt=Er(Tt,h);var zt=Tt.clientX,lt=Tt.clientY,At=zt-R.x,Mt=lt-R.y,Ct=R.isDragging;R.x=zt,R.y=lt,(Ct||(At||Mt)&&(Math.abs(R.startX-zt)>=s||Math.abs(R.startY-lt)>=s))&&(et||(et=Ct?2:1),Ct||(R.isDragging=!0),Zt(At,Mt))}},An=R.onPress=function(Rt){Q(Rt,1)||Rt&&Rt.button||(R.axis=F=null,J.pause(),R.isPressed=!0,Rt=Er(Rt),q=W=0,R.startX=R.x=Rt.clientX,R.startY=R.y=Rt.clientY,R._vx.reset(),R._vy.reset(),Ge(ut?o:yt,Dn[1],Ee,k,!0),R.deltaX=R.deltaY=0,S&&S(R))},Nt=R.onRelease=function(Rt){if(!Q(Rt,1)){Ve(ut?o:yt,Dn[1],Ee,!0);var Tt=!isNaN(R.y-R.startY),zt=R.isDragging,lt=zt&&(Math.abs(R.x-R.startX)>3||Math.abs(R.y-R.startY)>3),At=Er(Rt);!lt&&Tt&&(R._vx.reset(),R._vy.reset(),h&&tt&&we.delayedCall(.08,function(){if(Ar()-K>300&&!Rt.defaultPrevented){if(Rt.target.click)Rt.target.click();else if(yt.createEvent){var Mt=yt.createEvent("MouseEvents");Mt.initMouseEvent("click",!0,!0,en,1,At.screenX,At.screenY,At.clientX,At.clientY,!1,!1,!1,!1,0,null),Rt.target.dispatchEvent(Mt)}}})),R.isDragging=R.isGesturing=R.isPressed=!1,f&&zt&&!ut&&J.restart(!0),et&&bt(),_&&zt&&_(R),x&&x(R,lt)}},Vi=function(Tt){return Tt.touches&&Tt.touches.length>1&&(R.isGesturing=!0)&&ft(Tt,R.isDragging)},Cn=function(){return(R.isGesturing=!1)||T(R)},Rn=function(Tt){if(!Q(Tt)){var zt=st(),lt=gt();qt((zt-rt)*xt,(lt-at)*xt,1),rt=zt,at=lt,f&&J.restart(!0)}},Pn=function(Tt){if(!Q(Tt)){Tt=Er(Tt,h),Z&&(P=!0);var zt=(Tt.deltaMode===1?l:Tt.deltaMode===2?en.innerHeight:1)*p;qt(Tt.deltaX*zt,Tt.deltaY*zt,0),f&&!ut&&J.restart(!0)}},Gi=function(Tt){if(!Q(Tt)){var zt=Tt.clientX,lt=Tt.clientY,At=zt-R.x,Mt=lt-R.y;R.x=zt,R.y=lt,G=!0,f&&J.restart(!0),(At||Mt)&&Zt(At,Mt)}},xs=function(Tt){R.event=Tt,X(R)},Jn=function(Tt){R.event=Tt,N(R)},lr=function(Tt){return Q(Tt)||Er(Tt,h)&&pt(R)};J=R._dc=we.delayedCall(d||.25,St).pause(),R.deltaX=R.deltaY=0,R._vx=qo(0,50,!0),R._vy=qo(0,50,!0),R.scrollX=st,R.scrollY=gt,R.isDragging=R.isGesturing=R.isPressed=!1,Ku(this),R.enable=function(Rt){return R.isEnabled||(Ge(Y?yt:o,"scroll",rc),r.indexOf("scroll")>=0&&Ge(Y?yt:o,"scroll",Rn,k,U),r.indexOf("wheel")>=0&&Ge(o,"wheel",Pn,k,U),(r.indexOf("touch")>=0&&Zu||r.indexOf("pointer")>=0)&&(Ge(o,Dn[0],An,k,U),Ge(yt,Dn[2],Nt),Ge(yt,Dn[3],Nt),tt&&Ge(o,"click",O,!0,!0),pt&&Ge(o,"click",lr),ft&&Ge(yt,"gesturestart",Vi),T&&Ge(yt,"gestureend",Cn),X&&Ge(o,ts+"enter",xs),N&&Ge(o,ts+"leave",Jn),$&&Ge(o,ts+"move",Gi)),R.isEnabled=!0,R.isDragging=R.isGesturing=R.isPressed=G=et=!1,R._vx.reset(),R._vy.reset(),rt=st(),at=gt(),Rt&&Rt.type&&An(Rt),dt&&dt(R)),R},R.disable=function(){R.isEnabled&&(Ps.filter(function(Rt){return Rt!==R&&Cr(Rt.target)}).length||Ve(Y?yt:o,"scroll",rc),R.isPressed&&(R._vx.reset(),R._vy.reset(),Ve(ut?o:yt,Dn[1],Ee,!0)),Ve(Y?yt:o,"scroll",Rn,U),Ve(o,"wheel",Pn,U),Ve(o,Dn[0],An,U),Ve(yt,Dn[2],Nt),Ve(yt,Dn[3],Nt),Ve(o,"click",O,!0),Ve(o,"click",lr),Ve(yt,"gesturestart",Vi),Ve(yt,"gestureend",Cn),Ve(o,ts+"enter",xs),Ve(o,ts+"leave",Jn),Ve(o,ts+"move",Gi),R.isEnabled=R.isPressed=R.isDragging=!1,ot&&ot(R))},R.kill=R.revert=function(){R.disable();var Rt=Ps.indexOf(R);Rt>=0&&Ps.splice(Rt,1),ei===R&&(ei=0)},Ps.push(R),ut&&Cr(o)&&(ei=R),R.enable(m)},Fm(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();ae.version="3.15.1";ae.create=function(a){return new ae(a)};ae.register=tf;ae.getAll=function(){return Ps.slice()};ae.getById=function(a){return Ps.filter(function(t){return t.vars.id===a})[0]};$u()&&we.registerPlugin(ae);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var _t,Us,Dt,Gt,hn,kt,vc,la,Vr,Or,Pr,Yo,Ne,ua,fc,Xe,ef,nf,Fs,vf,oc,yf,We,dc,Sf,Mf,Ei,pc,yc,Bs,Sc,Ai,mc,ac,Zo=1,Oe=Date.now,lc=Oe(),yn=0,Ir=0,sf=function(t,e,n){var i=cn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},rf=function(t,e){return e&&(!cn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Vm=function a(){return Ir&&requestAnimationFrame(a)},of=function(){return ua=1},af=function(){return ua=0},Xn=function(t){return t},Dr=function(t){return Math.round(t*1e5)/1e5||0},bf=function(){return typeof window<"u"},Tf=function(){return _t||bf()&&(_t=window.gsap)&&_t.registerPlugin&&_t},os=function(t){return!!~vc.indexOf(t)},wf=function(t){return(t==="Height"?Sc:Dt["inner"+t])||hn["client"+t]||kt["client"+t]},Ef=function(t){return ii(t,"getBoundingClientRect")||(os(t)?function(){return aa.width=Dt.innerWidth,aa.height=Sc,aa}:function(){return si(t)})},Gm=function(t,e,n){var i=n.d,s=n.d2,r=n.a;return(r=ii(t,"getBoundingClientRect"))?function(){return r()[i]}:function(){return(e?wf(s):t["client"+s])||0}},Hm=function(t,e){return!e||~Ln.indexOf(t)?Ef(t):function(){return aa}},qn=function(t,e){var n=e.s,i=e.d2,s=e.d,r=e.a;return Math.max(0,(n="scroll"+i)&&(r=ii(t,n))?r()-Ef(t)()[s]:os(t)?(hn[n]||kt[n])-wf(i):t[n]-t["offset"+i])},Jo=function(t,e){for(var n=0;n<Fs.length;n+=3)(!e||~e.indexOf(Fs[n+1]))&&t(Fs[n],Fs[n+1],Fs[n+2])},cn=function(t){return typeof t=="string"},Ue=function(t){return typeof t=="function"},Lr=function(t){return typeof t=="number"},es=function(t){return typeof t=="object"},Rr=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Ls=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Ns=Math.abs,Af="left",Cf="top",Mc="right",bc="bottom",is="width",ss="height",Ur="Right",Fr="Left",Br="Top",zr="Bottom",fe="padding",xn="margin",ks="Width",Tc="Height",ge="px",vn=function(t){return Dt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Wm=function(t){var e=vn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},lf=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},si=function(t,e){var n=e&&vn(t)[fc]!=="matrix(1, 0, 0, 1, 0, 0)"&&_t.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},ca=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Rf=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Xm=function(t){return function(e){return _t.utils.snap(Rf(t),e)}},wc=function(t){var e=_t.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,r){r===void 0&&(r=.001);var o;if(!s)return e(i);if(s>0){for(i-=r,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=r;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,r){r===void 0&&(r=.001);var o=e(i);return!s||Math.abs(o-i)<r||o-i<0==s<0?o:e(s<0?i-t:i+t)}},qm=function(t){return function(e,n){return wc(Rf(t))(e,n.direction)}},Ko=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},ve=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},xe=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},$o=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},cf={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Qo={toggleActions:"play",anticipatePin:0},ha={top:0,left:0,center:.5,bottom:1,right:1},ia=function(t,e){if(cn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in ha?ha[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},jo=function(t,e,n,i,s,r,o,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,p=Gt.createElement("div"),m=os(n)||ii(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,_=m?kt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,S=v?c:h,x="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((g||l)&&m?"fixed;":"absolute;"),(g||l||!m)&&(x+=(i===ue?Mc:bc)+":"+(r+parseFloat(d))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=x,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],sa(p,0,i,v),p},sa=function(t,e,n,i){var s={display:"block"},r=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+r+ks]=1,s["border"+o+ks]=0,s[n.p]=e+"px",_t.set(t,s)},It=[],gc={},Gr,hf=function(){return Oe()-yn>34&&(Gr||(Gr=requestAnimationFrame(ri)))},Os=function(){(!We||!We.isPressed||We.startX>kt.clientWidth)&&(Pt.cache++,We?Gr||(Gr=requestAnimationFrame(ri)):ri(),yn||ls("scrollStart"),yn=Oe())},cc=function(){Mf=Dt.innerWidth,Sf=Dt.innerHeight},Nr=function(t){Pt.cache++,(t===!0||!Ne&&!yf&&!Gt.fullscreenElement&&!Gt.webkitFullscreenElement&&(!dc||Mf!==Dt.innerWidth||Math.abs(Dt.innerHeight-Sf)>Dt.innerHeight*.25))&&la.restart(!0)},as={},Ym=[],Pf=function a(){return xe(Et,"scrollEnd",a)||ns(!0)},ls=function(t){return as[t]&&as[t].map(function(e){return e()})||Ym},ln=[],If=function(t){for(var e=0;e<ln.length;e+=5)(!t||ln[e+4]&&ln[e+4].query===t)&&(ln[e].style.cssText=ln[e+1],ln[e].getBBox&&ln[e].setAttribute("transform",ln[e+2]||""),ln[e+3].uncache=1)},Df=function(){Pt.cache++,Pt.forEach(function(t){return Ue(t)&&(t.rec=t())})},Ec=function(t,e){var n;for(Xe=0;Xe<It.length;Xe++)n=It[Xe],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Ai=!0,e&&If(e),e||ls("revert")},Lf=function(t,e){Pt.cache++,(e||!qe)&&Pt.forEach(function(n){return Ue(n)&&n.cacheID++&&(n.rec=0)}),cn(t)&&(yc=t,Dt.history.scrollRestoration!==t&&(Dt.history.scrollRestoration=t))},qe,rs=0,uf,Zm=function(){if(uf!==rs){var t=uf=rs;requestAnimationFrame(function(){return t===rs&&ns(!0)})}},Nf=function(){kt.appendChild(Bs),Sc=!We&&Bs.offsetHeight||Dt.innerHeight,kt.removeChild(Bs)},ff=function(t){return Vr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},ns=function(t,e){if(hn=Gt.documentElement,kt=Gt.body,vc=[Dt,Gt,hn,kt],yn&&!t&&!Ai){ve(Et,"scrollEnd",Pf);return}Nf(),qe=Et.isRefreshing=!0,Ai||Df();var n=ls("refreshInit");vf&&Et.sort(),e||Ec(),Pt.forEach(function(i){Ue(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),It.slice(0).forEach(function(i){return i.refresh()}),Ai=!1,It.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",r=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-r),i.refresh()}}),mc=1,ff(!0),It.forEach(function(i){var s=qn(i.scroller,i._dir),r=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(r||o)&&i.setPositions(o?s-1:i.start,r?Math.max(o?s:i.start+1,s):i.end,!0)}),ff(!1),mc=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Pt.forEach(function(i){Ue(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Lf(yc,1),la.pause(),rs++,qe=2,ri(2),It.forEach(function(i){return Ue(i.vars.onRefresh)&&i.vars.onRefresh(i)}),qe=Et.isRefreshing=!1,ls("refresh")},_c=0,ra=1,kr,ri=function(t){if(t===2||!qe&&!Ai){Et.isUpdating=!0,kr&&kr.update(0);var e=It.length,n=Oe(),i=n-lc>=50,s=e&&It[0].scroll();if(ra=_c>s?-1:1,qe||(_c=s),i&&(yn&&!ua&&n-yn>200&&(yn=0,ls("scrollEnd")),Pr=lc,lc=n),ra<0){for(Xe=e;Xe-- >0;)It[Xe]&&It[Xe].update(0,i);ra=1}else for(Xe=0;Xe<e;Xe++)It[Xe]&&It[Xe].update(0,i);Et.isUpdating=!1}Gr=0},xc=[Af,Cf,bc,Mc,xn+zr,xn+Ur,xn+Br,xn+Fr,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],oa=xc.concat([is,ss,"boxSizing","max"+ks,"max"+Tc,"position",xn,fe,fe+Br,fe+Ur,fe+zr,fe+Fr]),Jm=function(t,e,n){zs(n);var i=t._gsap;if(i.spacerIsNative)zs(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},hc=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=xc.length,r=e.style,o=t.style,l;s--;)l=xc[s],r[l]=n[l];r.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(r.display="inline-block"),o[bc]=o[Mc]="auto",r.flexBasis=n.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[is]=ca(t,Le)+ge,r[ss]=ca(t,ue)+ge,r[fe]=o[xn]=o[Cf]=o[Af]="0",zs(i),o[is]=o["max"+ks]=n[is],o[ss]=o["max"+Tc]=n[ss],o[fe]=n[fe],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Km=/([A-Z])/g,zs=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,r;for((t.t._gsap||_t.core.getCache(t.t)).uncache=1;i<n;i+=2)r=t[i+1],s=t[i],r?e[s]=r:e[s]&&e.removeProperty(s.replace(Km,"-$1").toLowerCase())}},ta=function(t){for(var e=oa.length,n=t.style,i=[],s=0;s<e;s++)i.push(oa[s],n[oa[s]]);return i.t=t,i},$m=function(t,e,n){for(var i=[],s=t.length,r=n?8:0,o;r<s;r+=2)o=t[r],i.push(o,o in e?e[o]:t[r+1]);return i.t=t.t,i},aa={left:0,top:0},df=function(t,e,n,i,s,r,o,l,c,h,f,d,u,p){Ue(t)&&(t=t(l)),cn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?ia("0"+t.substr(3),n):0));var m=u?u.time():0,g,_,v;if(u&&u.seek(0),isNaN(t)||(t=+t),Lr(t))u&&(t=_t.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),o&&sa(o,n,i,!0);else{Ue(e)&&(e=e(l));var S=(t||"0").split(" "),x,M,C,y;v=He(e,l)||kt,x=si(v)||{},(!x||!x.left&&!x.top)&&vn(v).display==="none"&&(y=v.style.display,v.style.display="block",x=si(v),y?v.style.display=y:v.style.removeProperty("display")),M=ia(S[0],x[i.d]),C=ia(S[1]||"0",n),t=x[i.p]-c[i.p]-h+M+s-C,o&&sa(o,C,i,n-C<20||o._isStart&&C>20),n-=n-C}if(p&&(l[p]=t||-.001,t<0&&(t=0)),r){var E=t+n,b=r._isStart;g="scroll"+i.d2,sa(r,E,i,b&&E>20||!b&&(f?Math.max(kt[g],hn[g]):r.parentNode[g])<=E+1),f&&(c=si(o),f&&(r.style[i.op.p]=c[i.op.p]-i.op.m-r._offset+ge))}return u&&v&&(g=si(v),u.seek(d),_=si(v),u._caScrollDist=g[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(m),u?t:Math.round(t)},Qm=/(webkit|moz|length|cssText|inset)/i,pf=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,r,o;if(e===kt){t._stOrig=s.cssText,o=vn(t);for(r in o)!+r&&!Qm.test(r)&&o[r]&&typeof s[r]=="string"&&r!=="0"&&(s[r]=o[r]);s.top=n,s.left=i}else s.cssText=t._stOrig;_t.core.getCache(t).uncache=1,e.appendChild(t)}},Of=function(t,e,n){var i=e,s=i;return function(r){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(r=o,n&&n()),s=i,i=Math.round(r),i}},ea=function(t,e,n){var i={};i[e.p]="+="+n,_t.set(t,i)},mf=function(t,e){var n=ni(t,e),i="_scroll"+e.p2,s=function r(o,l,c,h,f){var d=r.tween,u=l.onComplete,p={};c=c||n();var m=Of(n,c,function(){d.kill(),r.tween=0});return f=h&&f||0,h=h||o-c,d&&d.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return m(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){Pt.cache++,r.tween&&ri()},l.onComplete=function(){r.tween=0,u&&u.call(d)},d=r.tween=_t.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},ve(t,"wheel",n.wheelHandler),Et.isTouch&&ve(t,"touchmove",n.wheelHandler),s},Et=(function(){function a(e,n){Us||a.register(_t)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),pc(this),this.init(e,n)}var t=a.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ir){this.update=this.refresh=this.kill=Xn;return}n=lf(cn(n)||Lr(n)||n.nodeType?{trigger:n}:n,Qo);var s=n,r=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,p=s.pinSpacing,m=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,S=s.once,x=s.snap,M=s.pinReparent,C=s.pinSpacer,y=s.containerAnimation,E=s.fastScrollEnd,b=s.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Le:ue,L=!f&&f!==0,A=He(n.scroller||Dt),j=_t.core.getCache(A),X=os(A),N=("pinType"in n?n.pinType:ii(A,"pinType")||X&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],V=L&&n.toggleActions.split(" "),ut="markers"in n?n.markers:Qo.markers,ft=X?0:parseFloat(vn(A)["border"+w.p2+ks])||0,T=this,Z=n.onRefreshInit&&function(){return n.onRefreshInit(T)},dt=Gm(A,X,w),ot=Hm(A,X),pt=0,xt=0,U=0,tt=ni(A,w),I,z,nt,J,et,G,P,H,F,R,q,W,k,st,gt,rt,at,it,Y,yt,vt,B,K,O,Q,St,bt,qt,Zt,Ee,An,Nt,Vi,Cn,Rn,Pn,Gi,xs,Jn;if(T._startClamp=T._endClamp=!1,T._dir=w,g*=45,T.scroller=A,T.scroll=y?y.time.bind(y):tt,J=tt(),Ai&&tt.rec==null&&(tt.rec=J),T.vars=n,i=i||n.animation,"refreshPriority"in n&&(vf=1,n.refreshPriority===-9999&&(kr=T)),j.tweenScroll=j.tweenScroll||{top:mf(A,ue),left:mf(A,Le)},T.tweenTo=I=j.tweenScroll[w.p],T.scrubDuration=function(lt){Vi=Lr(lt)&&lt,Vi?Nt?Nt.duration(lt):Nt=_t.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Vi,paused:!0,onComplete:function(){return _&&_(T)}}):(Nt&&Nt.progress(1).kill(),Nt=0)},i&&(i.vars.lazy=!1,i._initted&&!T.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),T.animation=i.pause(),i.scrollTrigger=T,T.scrubDuration(f),Ee=0,l||(l=i.vars.id)),x&&((!es(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in kt.style&&_t.set(X?[kt,hn]:A,{scrollBehavior:"auto"}),Pt.forEach(function(lt){return Ue(lt)&&lt.target===(X?Gt.scrollingElement||hn:A)&&(lt.smooth=!1)}),nt=Ue(x.snapTo)?x.snapTo:x.snapTo==="labels"?Xm(i):x.snapTo==="labelsDirectional"?qm(i):x.directional!==!1?function(lt,At){return wc(x.snapTo)(lt,Oe()-xt<500?0:At.direction)}:_t.utils.snap(x.snapTo),Cn=x.duration||{min:.1,max:2},Cn=es(Cn)?Or(Cn.min,Cn.max):Or(Cn,Cn),Rn=_t.delayedCall(x.delay||Vi/2||.1,function(){var lt=tt(),At=Oe()-xt<500,Mt=I.tween;if((At||Math.abs(T.getVelocity())<10)&&!Mt&&!ua&&pt!==lt){var Ct=(lt-G)/st,_e=i&&!L?i.totalProgress():Ct,Ft=At?0:(_e-An)/(Oe()-Pr)*1e3||0,ce=_t.utils.clamp(-Ct,1-Ct,Ns(Ft/2)*Ft/.185),Ae=Ct+(x.inertia===!1?0:ce),se,Jt,Wt=x,In=Wt.onStart,Qt=Wt.onInterrupt,nn=Wt.onComplete;if(se=nt(Ae,T),Lr(se)||(se=Ae),Jt=Math.max(0,Math.round(G+se*st)),lt<=P&&lt>=G&&Jt!==lt){if(Mt&&!Mt._initted&&Mt.data<=Ns(Jt-lt))return;x.inertia===!1&&(ce=se-Ct),I(Jt,{duration:Cn(Ns(Math.max(Ns(Ae-_e),Ns(se-_e))*.185/Ft/.05||0)),ease:x.ease||"power3",data:Ns(Jt-lt),onInterrupt:function(){return Rn.restart(!0)&&Qt&&Ls(T,Qt)},onComplete:function(){T.update(),pt=tt(),i&&!L&&(Nt?Nt.resetTo("totalProgress",se,i._tTime/i._tDur):i.progress(se)),Ee=An=i&&!L?i.totalProgress():T.progress,v&&v(T),nn&&Ls(T,nn)}},lt,ce*st,Jt-lt-ce*st),In&&Ls(T,In,I.tween)}}else T.isActive&&pt!==lt&&Rn.restart(!0)}).pause()),l&&(gc[l]=T),d=T.trigger=He(d||u!==!0&&u),Jn=d&&d._gsap&&d._gsap.stRevert,Jn&&(Jn=Jn(T)),u=u===!0?d:He(u),cn(o)&&(o={targets:d,className:o}),u&&(p===!1||p===xn||(p=!p&&u.parentNode&&u.parentNode.style&&vn(u.parentNode).display==="flex"?!1:fe),T.pin=u,z=_t.core.getCache(u),z.spacer?gt=z.pinState:(C&&(C=He(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),z.spacerIsNative=!!C,C&&(z.spacerState=ta(C))),z.spacer=it=C||Gt.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),z.pinState=gt=ta(u)),n.force3D!==!1&&_t.set(u,{force3D:!0}),T.spacer=it=z.spacer,Zt=vn(u),O=Zt[p+w.os2],yt=_t.getProperty(u),vt=_t.quickSetter(u,w.a,ge),hc(u,it,Zt),at=ta(u)),ut){W=es(ut)?lf(ut,cf):cf,R=jo("scroller-start",l,A,w,W,0),q=jo("scroller-end",l,A,w,W,0,R),Y=R["offset"+w.op.d2];var lr=He(ii(A,"content")||A);H=this.markerStart=jo("start",l,lr,w,W,Y,0,y),F=this.markerEnd=jo("end",l,lr,w,W,Y,0,y),y&&(xs=_t.quickSetter([H,F],w.a,ge)),!N&&!(Ln.length&&ii(A,"fixedMarkers")===!0)&&(Wm(X?kt:A),_t.set([R,q],{force3D:!0}),St=_t.quickSetter(R,w.a,ge),qt=_t.quickSetter(q,w.a,ge))}if(y){var Rt=y.vars.onUpdate,Tt=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){T.update(0,0,1),Rt&&Rt.apply(y,Tt||[])})}if(T.previous=function(){return It[It.indexOf(T)-1]},T.next=function(){return It[It.indexOf(T)+1]},T.revert=function(lt,At){if(!At)return T.kill(!0);var Mt=lt!==!1||!T.enabled,Ct=Ne;Mt!==T.isReverted&&(Mt&&(Pn=Math.max(tt(),T.scroll.rec||0),U=T.progress,Gi=i&&i.progress()),H&&[H,F,R,q].forEach(function(_e){return _e.style.display=Mt?"none":"block"}),Mt&&(Ne=T,T.update(Mt)),u&&(!M||!T.isActive)&&(Mt?Jm(u,it,gt):hc(u,it,vn(u),Q)),Mt||T.update(Mt),Ne=Ct,T.isReverted=Mt)},T.refresh=function(lt,At,Mt,Ct){if(!((Ne||!T.enabled)&&!At)){if(u&&lt&&yn){ve(a,"scrollEnd",Pf);return}!qe&&Z&&Z(T),Ne=T,I.tween&&!Mt&&(I.tween.kill(),I.tween=0),Nt&&Nt.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(pi){return pi.vars.immediateRender&&pi.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var _e=dt(),Ft=ot(),ce=y?y.duration():qn(A,w),Ae=st<=.01||!st,se=0,Jt=Ct||0,Wt=es(Mt)?Mt.end:n.end,In=n.endTrigger||d,Qt=es(Mt)?Mt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),nn=T.pinnedContainer=n.pinnedContainer&&He(n.pinnedContainer,T),Bn=d&&Math.max(0,It.indexOf(T))||0,Se=Bn,Me,Ce,Hi,So,Re,pe,zn,dl,kh,cr,kn,hr,Mo;for(ut&&es(Mt)&&(hr=_t.getProperty(R,w.p),Mo=_t.getProperty(q,w.p));Se-- >0;)pe=It[Se],pe.end||pe.refresh(0,1)||(Ne=T),zn=pe.pin,zn&&(zn===d||zn===u||zn===nn)&&!pe.isReverted&&(cr||(cr=[]),cr.unshift(pe),pe.revert(!0,!0)),pe!==It[Se]&&(Bn--,Se--);for(Ue(Qt)&&(Qt=Qt(T)),Qt=sf(Qt,"start",T),G=df(Qt,d,_e,w,tt(),H,R,T,Ft,ft,N,ce,y,T._startClamp&&"_startClamp")||(u?-.001:0),Ue(Wt)&&(Wt=Wt(T)),cn(Wt)&&!Wt.indexOf("+=")&&(~Wt.indexOf(" ")?Wt=(cn(Qt)?Qt.split(" ")[0]:"")+Wt:(se=ia(Wt.substr(2),_e),Wt=cn(Qt)?Qt:(y?_t.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,G):G)+se,In=d)),Wt=sf(Wt,"end",T),P=Math.max(G,df(Wt||(In?"100% 0":ce),In,_e,w,tt()+se,F,q,T,Ft,ft,N,ce,y,T._endClamp&&"_endClamp"))||-.001,se=0,Se=Bn;Se--;)pe=It[Se]||{},zn=pe.pin,zn&&pe.start-pe._pinPush<=G&&!y&&pe.end>0&&(Me=pe.end-(T._startClamp?Math.max(0,pe.start):pe.start),(zn===d&&pe.start-pe._pinPush<G||zn===nn)&&isNaN(Qt)&&(se+=Me*(1-pe.progress)),zn===u&&(Jt+=Me));if(G+=se,P+=se,T._startClamp&&(T._startClamp+=se),T._endClamp&&!qe&&(T._endClamp=P||-.001,P=Math.min(P,qn(A,w))),st=P-G||(G-=.01)&&.001,Ae&&(U=_t.utils.clamp(0,1,_t.utils.normalize(G,P,Pn))),T._pinPush=Jt,H&&se&&(Me={},Me[w.a]="+="+se,nn&&(Me[w.p]="-="+tt()),_t.set([H,F],Me)),u&&!(mc&&T.end>=qn(A,w)))Me=vn(u),So=w===ue,Hi=tt(),B=parseFloat(yt(w.a))+Jt,!ce&&P>1&&(kn=(X?Gt.scrollingElement||hn:A).style,kn={style:kn,value:kn["overflow"+w.a.toUpperCase()]},X&&vn(kt)["overflow"+w.a.toUpperCase()]!=="scroll"&&(kn.style["overflow"+w.a.toUpperCase()]="scroll")),hc(u,it,Me),at=ta(u),Ce=si(u,!0),dl=N&&ni(A,So?Le:ue)(),p?(Q=[p+w.os2,st+Jt+ge],Q.t=it,Se=p===fe?ca(u,w)+st+Jt:0,Se&&(Q.push(w.d,Se+ge),it.style.flexBasis!=="auto"&&(it.style.flexBasis=Se+ge)),zs(Q),nn&&It.forEach(function(pi){pi.pin===nn&&pi.vars.pinSpacing!==!1&&(pi._subPinOffset=!0)}),N&&tt(Pn)):(Se=ca(u,w),Se&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=Se+ge)),N&&(Re={top:Ce.top+(So?Hi-G:dl)+ge,left:Ce.left+(So?dl:Hi-G)+ge,boxSizing:"border-box",position:"fixed"},Re[is]=Re["max"+ks]=Math.ceil(Ce.width)+ge,Re[ss]=Re["max"+Tc]=Math.ceil(Ce.height)+ge,Re[xn]=Re[xn+Br]=Re[xn+Ur]=Re[xn+zr]=Re[xn+Fr]="0",Re[fe]=Me[fe],Re[fe+Br]=Me[fe+Br],Re[fe+Ur]=Me[fe+Ur],Re[fe+zr]=Me[fe+zr],Re[fe+Fr]=Me[fe+Fr],rt=$m(gt,Re,M),qe&&tt(0)),i?(kh=i._initted,oc(1),i.render(i.duration(),!0,!0),K=yt(w.a)-B+st+Jt,bt=Math.abs(st-K)>1,N&&bt&&rt.splice(rt.length-2,2),i.render(0,!0,!0),kh||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),oc(0)):K=st,kn&&(kn.value?kn.style["overflow"+w.a.toUpperCase()]=kn.value:kn.style.removeProperty("overflow-"+w.a));else if(d&&tt()&&!y)for(Ce=d.parentNode;Ce&&Ce!==kt;)Ce._pinOffset&&(G-=Ce._pinOffset,P-=Ce._pinOffset),Ce=Ce.parentNode;cr&&cr.forEach(function(pi){return pi.revert(!1,!0)}),T.start=G,T.end=P,J=et=qe?Pn:tt(),!y&&!qe&&!Ai&&(J<Pn&&tt(Pn),T.scroll.rec=0),T.revert(!1,!0),xt=Oe(),Rn&&(pt=-1,Rn.restart(!0)),Ne=0,i&&L&&(i._initted||Gi)&&i.progress()!==Gi&&i.progress(Gi||0,!0).render(i.time(),!0,!0),(Ae||U!==T.progress||y||m||i&&!i._initted)&&(i&&!L&&(i._initted||U||i.vars.immediateRender!==!1)&&i.totalProgress(y&&G<-.001&&!U?_t.utils.normalize(G,P,0):U,!0),T.progress=Ae||(J-G)/st===U?0:U),u&&p&&(it._pinOffset=Math.round(T.progress*K)),Nt&&Nt.invalidate(),isNaN(hr)||(hr-=_t.getProperty(R,w.p),Mo-=_t.getProperty(q,w.p),ea(R,w,hr),ea(H,w,hr-(Ct||0)),ea(q,w,Mo),ea(F,w,Mo-(Ct||0))),Ae&&!qe&&T.update(),h&&!qe&&!k&&(k=!0,h(T),k=!1)}},T.getVelocity=function(){return(tt()-et)/(Oe()-Pr)*1e3||0},T.endAnimation=function(){Rr(T.callbackAnimation),i&&(Nt?Nt.progress(1):i.paused()?L||Rr(i,T.direction<0,1):Rr(i,i.reversed()))},T.labelToScroll=function(lt){return i&&i.labels&&(G||T.refresh()||G)+i.labels[lt]/i.duration()*st||0},T.getTrailing=function(lt){var At=It.indexOf(T),Mt=T.direction>0?It.slice(0,At).reverse():It.slice(At+1);return(cn(lt)?Mt.filter(function(Ct){return Ct.vars.preventOverlaps===lt}):Mt).filter(function(Ct){return T.direction>0?Ct.end<=G:Ct.start>=P})},T.update=function(lt,At,Mt){if(!(y&&!Mt&&!lt)){var Ct=qe===!0?Pn:T.scroll(),_e=lt?0:(Ct-G)/st,Ft=_e<0?0:_e>1?1:_e||0,ce=T.progress,Ae,se,Jt,Wt,In,Qt,nn,Bn;if(At&&(et=J,J=y?tt():Ct,x&&(An=Ee,Ee=i&&!L?i.totalProgress():Ft)),g&&u&&!Ne&&!Zo&&yn&&(!Ft&&G<Ct+(Ct-et)/(Oe()-Pr)*g?Ft=1e-4:Ft===1&&P>Ct+(Ct-et)/(Oe()-Pr)*g&&(Ft=.9999)),Ft!==ce&&T.enabled){if(Ae=T.isActive=!!Ft&&Ft<1,se=!!ce&&ce<1,Qt=Ae!==se,In=Qt||!!Ft!=!!ce,T.direction=Ft>ce?1:-1,T.progress=Ft,In&&!Ne&&(Jt=Ft&&!ce?0:Ft===1?1:ce===1?2:3,L&&(Wt=!Qt&&V[Jt+1]!=="none"&&V[Jt+1]||V[Jt],Bn=i&&(Wt==="complete"||Wt==="reset"||Wt in i))),b&&(Qt||Bn)&&(Bn||f||!i)&&(Ue(b)?b(T):T.getTrailing(b).forEach(function(Hi){return Hi.endAnimation()})),L||(Nt&&!Ne&&!Zo?(Nt._dp._time-Nt._start!==Nt._time&&Nt.render(Nt._dp._time-Nt._start),Nt.resetTo?Nt.resetTo("totalProgress",Ft,i._tTime/i._tDur):(Nt.vars.totalProgress=Ft,Nt.invalidate().restart())):i&&i.totalProgress(Ft,!!(Ne&&(xt||lt)))),u){if(lt&&p&&(it.style[p+w.os2]=O),!N)vt(Dr(B+K*Ft));else if(In){if(nn=!lt&&Ft>ce&&P+1>Ct&&Ct+1>=qn(A,w),M)if(!lt&&(Ae||nn)){var Se=si(u,!0),Me=Ct-G;pf(u,kt,Se.top+(w===ue?Me:0)+ge,Se.left+(w===ue?0:Me)+ge)}else pf(u,it);zs(Ae||nn?rt:at),bt&&Ft<1&&Ae||vt(B+(Ft===1&&!nn?K:0))}}x&&!I.tween&&!Ne&&!Zo&&Rn.restart(!0),o&&(Qt||S&&Ft&&(Ft<1||!ac))&&Vr(o.targets).forEach(function(Hi){return Hi.classList[Ae||S?"add":"remove"](o.className)}),r&&!L&&!lt&&r(T),In&&!Ne?(L&&(Bn&&(Wt==="complete"?i.pause().totalProgress(1):Wt==="reset"?i.restart(!0).pause():Wt==="restart"?i.restart(!0):i[Wt]()),r&&r(T)),(Qt||!ac)&&(c&&Qt&&Ls(T,c),$[Jt]&&Ls(T,$[Jt]),S&&(Ft===1?T.kill(!1,1):$[Jt]=0),Qt||(Jt=Ft===1?1:3,$[Jt]&&Ls(T,$[Jt]))),E&&!Ae&&Math.abs(T.getVelocity())>(Lr(E)?E:2500)&&(Rr(T.callbackAnimation),Nt?Nt.progress(1):Rr(i,Wt==="reverse"?1:!Ft,1))):L&&r&&!Ne&&r(T)}if(qt){var Ce=y?Ct/y.duration()*(y._caScrollDist||0):Ct;St(Ce+(R._isFlipped?1:0)),qt(Ce)}xs&&xs(-Ct/y.duration()*(y._caScrollDist||0))}},T.enable=function(lt,At){T.enabled||(T.enabled=!0,ve(A,"resize",Nr),X||ve(A,"scroll",Os),Z&&ve(a,"refreshInit",Z),lt!==!1&&(T.progress=U=0,J=et=pt=tt()),At!==!1&&T.refresh())},T.getTween=function(lt){return lt&&I?I.tween:Nt},T.setPositions=function(lt,At,Mt,Ct){if(y){var _e=y.scrollTrigger,Ft=y.duration(),ce=_e.end-_e.start;lt=_e.start+ce*lt/Ft,At=_e.start+ce*At/Ft}T.refresh(!1,!1,{start:rf(lt,Mt&&!!T._startClamp),end:rf(At,Mt&&!!T._endClamp)},Ct),T.update()},T.adjustPinSpacing=function(lt){if(Q&&lt){var At=Q.indexOf(w.d)+1;Q[At]=parseFloat(Q[At])+lt+ge,Q[1]=parseFloat(Q[1])+lt+ge,zs(Q)}},T.disable=function(lt,At){if(lt!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,At||Nt&&Nt.pause(),Pn=0,z&&(z.uncache=1),Z&&xe(a,"refreshInit",Z),Rn&&(Rn.pause(),I.tween&&I.tween.kill()&&(I.tween=0)),!X)){for(var Mt=It.length;Mt--;)if(It[Mt].scroller===A&&It[Mt]!==T)return;xe(A,"resize",Nr),X||xe(A,"scroll",Os)}},T.kill=function(lt,At){T.disable(lt,At),Nt&&!At&&Nt.kill(),l&&delete gc[l];var Mt=It.indexOf(T);Mt>=0&&It.splice(Mt,1),Mt===Xe&&ra>0&&Xe--,Mt=0,It.forEach(function(Ct){return Ct.scroller===T.scroller&&(Mt=1)}),Mt||qe||Ai||(T.scroll.rec=0),i&&(i.scrollTrigger=null,lt&&i.revert({kill:!1}),At||i.kill()),H&&[H,F,R,q].forEach(function(Ct){return Ct.parentNode&&Ct.parentNode.removeChild(Ct)}),kr===T&&(kr=0),u&&(z&&(z.uncache=1),Mt=0,It.forEach(function(Ct){return Ct.pin===u&&Mt++}),Mt||(z.spacer=0)),n.onKill&&n.onKill(T)},It.push(T),T.enable(!1,!1),Jn&&Jn(T),i&&i.add&&!st){var zt=T.update;T.update=function(){T.update=zt,Pt.cache++,G||P||T.refresh()},_t.delayedCall(.01,T.update),st=.01,G=P=0}else T.refresh();u&&Zm()},a.register=function(n){return Us||(_t=n||Tf(),bf()&&window.document&&a.enable(),Us=Ir),Us},a.defaults=function(n){if(n)for(var i in n)Qo[i]=n[i];return Qo},a.disable=function(n,i){Ir=0,It.forEach(function(r){return r[i?"kill":"disable"](n)}),xe(Dt,"wheel",Os),xe(Gt,"scroll",Os),clearInterval(Yo),xe(Gt,"touchcancel",Xn),xe(kt,"touchstart",Xn),Ko(xe,Gt,"pointerdown,touchstart,mousedown",of),Ko(xe,Gt,"pointerup,touchend,mouseup",af),la.kill(),Jo(xe);for(var s=0;s<Pt.length;s+=3)$o(xe,Pt[s],Pt[s+1]),$o(xe,Pt[s],Pt[s+2])},a.enable=function(){if(Dt=window,Gt=document,hn=Gt.documentElement,kt=Gt.body,_t){if(Vr=_t.utils.toArray,Or=_t.utils.clamp,pc=_t.core.context||Xn,oc=_t.core.suppressOverwrites||Xn,yc=Dt.history.scrollRestoration||"auto",_c=Dt.pageYOffset||0,_t.core.globals("ScrollTrigger",a),kt){Ir=1,Bs=document.createElement("div"),Bs.style.height="100vh",Bs.style.position="absolute",Nf(),Vm(),ae.register(_t),a.isTouch=ae.isTouch,Ei=ae.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),dc=ae.isTouch===1,ve(Dt,"wheel",Os),vc=[Dt,Gt,hn,kt],_t.matchMedia?(a.matchMedia=function(h){var f=_t.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},_t.addEventListener("matchMediaInit",function(){Df(),Ec()}),_t.addEventListener("matchMediaRevert",function(){return If()}),_t.addEventListener("matchMedia",function(){ns(0,1),ls("matchMedia")}),_t.matchMedia().add("(orientation: portrait)",function(){return cc(),cc})):console.warn("Requires GSAP 3.11.0 or later"),cc(),ve(Gt,"scroll",Os);var n=kt.hasAttribute("style"),i=kt.style,s=i.borderTopStyle,r=_t.core.Animation.prototype,o,l;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=si(kt),ue.m=Math.round(o.top+ue.sc())||0,Le.m=Math.round(o.left+Le.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(kt.setAttribute("style",""),kt.removeAttribute("style")),Yo=setInterval(hf,250),_t.delayedCall(.5,function(){return Zo=0}),ve(Gt,"touchcancel",Xn),ve(kt,"touchstart",Xn),Ko(ve,Gt,"pointerdown,touchstart,mousedown",of),Ko(ve,Gt,"pointerup,touchend,mouseup",af),fc=_t.utils.checkPrefix("transform"),oa.push(fc),Us=Oe(),la=_t.delayedCall(.2,ns).pause(),Fs=[Gt,"visibilitychange",function(){var h=Dt.innerWidth,f=Dt.innerHeight;Gt.hidden?(ef=h,nf=f):(ef!==h||nf!==f)&&Nr()},Gt,"DOMContentLoaded",ns,Dt,"load",ns,Dt,"resize",Nr],Jo(ve),It.forEach(function(h){return h.enable(0,1)}),l=0;l<Pt.length;l+=3)$o(xe,Pt[l],Pt[l+1]),$o(xe,Pt[l],Pt[l+2])}else if(Gt){var c=function h(){a.enable(),Gt.removeEventListener("DOMContentLoaded",h)};Gt.addEventListener("DOMContentLoaded",c)}}},a.config=function(n){"limitCallbacks"in n&&(ac=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Yo)||(Yo=i)&&setInterval(hf,i),"ignoreMobileResize"in n&&(dc=a.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Jo(xe)||Jo(ve,n.autoRefreshEvents||"none"),yf=(n.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(n,i){var s=He(n),r=Pt.indexOf(s),o=os(s);~r&&Pt.splice(r,o?6:2),i&&(o?Ln.unshift(Dt,i,kt,i,hn,i):Ln.unshift(s,i))},a.clearMatchMedia=function(n){It.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},a.isInViewport=function(n,i,s){var r=(cn(n)?He(n):n).getBoundingClientRect(),o=r[s?is:ss]*i||0;return s?r.right-o>0&&r.left+o<Dt.innerWidth:r.bottom-o>0&&r.top+o<Dt.innerHeight},a.positionInViewport=function(n,i,s){cn(n)&&(n=He(n));var r=n.getBoundingClientRect(),o=r[s?is:ss],l=i==null?o/2:i in ha?ha[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(r.left+l)/Dt.innerWidth:(r.top+l)/Dt.innerHeight},a.killAll=function(n){if(It.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=as.killAll||[];as={},i.forEach(function(s){return s()})}},a})();Et.version="3.15.1";Et.saveStyles=function(a){return a?Vr(a).forEach(function(t){if(t&&t.style){var e=ln.indexOf(t);e>=0&&ln.splice(e,5),ln.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),_t.core.getCache(t),pc())}}):ln};Et.revert=function(a,t){return Ec(!a,t)};Et.create=function(a,t){return new Et(a,t)};Et.refresh=function(a){return a?Nr(!0):(Us||Et.register())&&ns(!0)};Et.update=function(a){return++Pt.cache&&ri(a===!0?2:0)};Et.clearScrollMemory=Lf;Et.maxScroll=function(a,t){return qn(a,t?Le:ue)};Et.getScrollFunc=function(a,t){return ni(He(a),t?Le:ue)};Et.getById=function(a){return gc[a]};Et.getAll=function(){return It.filter(function(a){return a.vars.id!=="ScrollSmoother"})};Et.isScrolling=function(){return!!yn};Et.snapDirectional=wc;Et.addEventListener=function(a,t){var e=as[a]||(as[a]=[]);~e.indexOf(t)||e.push(t)};Et.removeEventListener=function(a,t){var e=as[a],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Et.batch=function(a,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,r=function(c,h){var f=[],d=[],u=_t.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Ue(t[o])&&o!=="onRefreshInit"?r(o,t[o]):t[o];return Ue(s)&&(s=s(),ve(Et,"refresh",function(){return s=t.batchMax()})),Vr(a).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(Et.create(c))}),e};var gf=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},uc=function a(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(ae.isTouch?" pinch-zoom":""):"none",t===hn&&a(kt,e)},na={auto:1,scroll:1},jm=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,r=s._gsap||_t.core.getCache(s),o=Oe(),l;if(!r._isScrollT||o-r._isScrollT>2e3){for(;s&&s!==kt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(na[(l=vn(s)).overflowY]||na[l.overflowX]));)s=s.parentNode;r._isScroll=s&&s!==n&&!os(s)&&(na[(l=vn(s)).overflowY]||na[l.overflowX]),r._isScrollT=o}(r._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Uf=function(t,e,n,i){return ae.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&jm,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&ve(Gt,ae.eventTypes[0],xf,!1,!0)},onDisable:function(){return xe(Gt,ae.eventTypes[0],xf,!0)}})},tg=/(input|label|select|textarea)/i,_f,xf=function(t){var e=tg.test(t.target.tagName);(e||_f)&&(t._gsapAllow=!0,_f=e)},eg=function(t){es(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,r=e.onRelease,o,l,c=He(t.target)||hn,h=_t.core.globals().ScrollSmoother,f=h&&h.get(),d=Ei&&(t.content&&He(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=ni(c,ue),p=ni(c,Le),m=1,g=(ae.isTouch&&Dt.visualViewport?Dt.visualViewport.scale*Dt.visualViewport.width:Dt.outerWidth)/Dt.innerWidth,_=0,v=Ue(i)?function(){return i(o)}:function(){return i||2.8},S,x,M=Uf(c,t.type,!0,s),C=function(){return x=!1},y=Xn,E=Xn,b=function(){l=qn(c,ue),E=Or(Ei?1:0,l),n&&(y=Or(0,qn(c,Le))),S=rs},w=function(){d._gsap.y=Dr(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},L=function(){if(x){requestAnimationFrame(C);var ut=Dr(o.deltaY/2),ft=E(u.v-ut);if(d&&ft!==u.v+u.offset){u.offset=ft-u.v;var T=Dr((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",d._gsap.y=T+"px",u.cacheID=Pt.cache,ri()}return!0}u.offset&&w(),x=!0},A,j,X,N,$=function(){b(),A.isActive()&&A.vars.scrollY>l&&(u()>l?A.progress(1)&&u(l):A.resetTo("scrollY",l))};return d&&_t.set(d,{y:"+=0"}),t.ignoreCheck=function(V){return Ei&&V.type==="touchmove"&&L(V)||m>1.05&&V.type!=="touchstart"||o.isGesturing||V.touches&&V.touches.length>1},t.onPress=function(){x=!1;var V=m;m=Dr((Dt.visualViewport&&Dt.visualViewport.scale||1)/g),A.pause(),V!==m&&uc(c,m>1.01?!0:n?!1:"x"),j=p(),X=u(),b(),S=rs},t.onRelease=t.onGestureStart=function(V,ut){if(u.offset&&w(),!ut)N.restart(!0);else{Pt.cache++;var ft=v(),T,Z;n&&(T=p(),Z=T+ft*.05*-V.velocityX/.227,ft*=gf(p,T,Z,qn(c,Le)),A.vars.scrollX=y(Z)),T=u(),Z=T+ft*.05*-V.velocityY/.227,ft*=gf(u,T,Z,qn(c,ue)),A.vars.scrollY=E(Z),A.invalidate().duration(ft).play(.01),(Ei&&A.vars.scrollY>=l||T>=l-1)&&_t.to({},{onUpdate:$,duration:ft})}r&&r(V)},t.onWheel=function(){A._ts&&A.pause(),Oe()-_>1e3&&(S=0,_=Oe())},t.onChange=function(V,ut,ft,T,Z){if(rs!==S&&b(),ut&&n&&p(y(T[2]===ut?j+(V.startX-V.x):p()+ut-T[1])),ft){u.offset&&w();var dt=Z[2]===ft,ot=dt?X+V.startY-V.y:u()+ft-Z[1],pt=E(ot);dt&&ot!==pt&&(X+=pt-ot),u(pt)}(ft||ut)&&ri()},t.onEnable=function(){uc(c,n?!1:"x"),Et.addEventListener("refresh",$),ve(Dt,"resize",$),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),M.enable()},t.onDisable=function(){uc(c,!0),xe(Dt,"resize",$),Et.removeEventListener("refresh",$),M.kill()},t.lockAxis=t.lockAxis!==!1,o=new ae(t),o.iOS=Ei,Ei&&!u()&&u(1),Ei&&_t.ticker.add(Xn),N=o._dc,A=_t.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Of(u,u(),function(){return A.pause()})},onUpdate:ri,onComplete:N.vars.onComplete}),o};Et.sort=function(a){if(Ue(a))return It.sort(a);var t=Dt.pageYOffset||0;return Et.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Dt.innerHeight}),It.sort(a||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Et.observe=function(a){return new ae(a)};Et.normalizeScroll=function(a){if(typeof a>"u")return We;if(a===!0&&We)return We.enable();if(a===!1){We&&We.kill(),We=a;return}var t=a instanceof ae?a:eg(a);return We&&We.target===t.target&&We.kill(),os(t.target)&&(We=t),t};Et.core={_getVelocityProp:qo,_inputObserver:Uf,_scrollers:Pt,_proxies:Ln,bridge:{ss:function(){yn||ls("scrollStart"),yn=Oe()},ref:function(){return Ne}}};Tf()&&_t.registerPlugin(Et);var Ff="1.3.30";function kf(a,t,e){return Math.max(a,Math.min(t,e))}function ng(a,t,e){return(1-e)*a+e*t}function ig(a,t,e,n){return ng(a,t,1-Math.exp(-e*n))}function sg(a,t){return(a%t+t)%t}var rg=.05,og=class{constructor(){mt(this,"isRunning",!1);mt(this,"value",0);mt(this,"from",0);mt(this,"to",0);mt(this,"currentTime",0);mt(this,"lerp");mt(this,"duration");mt(this,"easing");mt(this,"onUpdate")}advance(a){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=a;let e=kf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=ig(this.value,this.to,this.lerp*60,a),Math.abs(this.to-this.value)<rg&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(a,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:r}){this.from=this.value=a,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=r}};function ag(a,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,a.apply(this,n)},t)}}var lg=class{constructor(a,t,{autoResize:e=!0,debounce:n=250}={}){mt(this,"wrapper");mt(this,"content");mt(this,"width",0);mt(this,"height",0);mt(this,"scrollHeight",0);mt(this,"scrollWidth",0);mt(this,"debouncedResize");mt(this,"wrapperResizeObserver");mt(this,"contentResizeObserver");mt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});mt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});mt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=a,this.content=t,e&&(this.debouncedResize=ag(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Vf=class{constructor(){mt(this,"events",{})}emit(a,...t){let e=this.events[a]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(a,t){return this.events[a]?this.events[a].push(t):this.events[a]=[t],()=>{this.events[a]=this.events[a]?.filter(e=>t!==e)}}off(a,t){this.events[a]=this.events[a]?.filter(e=>t!==e)}destroy(){this.events={}}},cg=100/6,Ci={passive:!1};function Bf(a,t){return a===1?cg:a===2?t:1}var hg=class{constructor(a,t={wheelMultiplier:1,touchMultiplier:1}){mt(this,"element");mt(this,"options");mt(this,"touchStart",{x:0,y:0});mt(this,"lastDelta",{x:0,y:0});mt(this,"window",{width:0,height:0});mt(this,"emitter",new Vf);mt(this,"onTouchStart",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:a})});mt(this,"onTouchMove",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:a})});mt(this,"onTouchEnd",a=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:a})});mt(this,"onWheel",a=>{let{deltaX:t,deltaY:e,deltaMode:n}=a,i=Bf(n,this.window.width),s=Bf(n,this.window.height);t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:a})});mt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=a,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ci),this.element.addEventListener("touchstart",this.onTouchStart,Ci),this.element.addEventListener("touchmove",this.onTouchMove,Ci),this.element.addEventListener("touchend",this.onTouchEnd,Ci)}on(a,t){return this.emitter.on(a,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ci),this.element.removeEventListener("touchstart",this.onTouchStart,Ci),this.element.removeEventListener("touchmove",this.onTouchMove,Ci),this.element.removeEventListener("touchend",this.onTouchEnd,Ci)}},zf=a=>Math.min(1,1.001-2**(-10*a)),Hr=new WeakMap,Gf=class Hf{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:g=!0,prevent:_,virtualScroll:v,overscroll:S=!0,autoRaf:x=!1,anchors:M=!1,autoToggle:C=!1,allowNestedScroll:y=!1,__experimental__naiveDimensions:E=!1,naiveDimensions:b=E,stopInertiaOnNavigate:w=!1,respectReducedMotion:L=!0}={}){mt(this,"_isScrolling",!1);mt(this,"_isStopped",!1);mt(this,"_isLocked",!1);mt(this,"_isManuallyLocked",!1);mt(this,"_preventNextNativeScrollEvent",!1);mt(this,"_resetVelocityTimeout",null);mt(this,"_rafId",null);mt(this,"_isDraggingSelection",!1);mt(this,"nestedInstances",new Set);mt(this,"_nestedSweepFrame",0);mt(this,"_adopter",null);mt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));mt(this,"isTouching");mt(this,"isIos");mt(this,"time",0);mt(this,"userData",{});mt(this,"lastVelocity",0);mt(this,"velocity",0);mt(this,"direction",0);mt(this,"options");mt(this,"targetScroll");mt(this,"animatedScroll");mt(this,"animate",new og);mt(this,"emitter",new Vf);mt(this,"dimensions");mt(this,"virtualScroll");mt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});mt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});mt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});mt(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(i.hash);this.scrollTo(r,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});mt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});mt(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let s=i.type.includes("touch"),r=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=e===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=x=>typeof d=="function"&&d?.(x)||x.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||s&&x.hasAttribute?.("data-lenis-prevent-touch")||r&&x.hasAttribute?.("data-lenis-prevent-wheel"),p=f.find(x=>x instanceof HTMLElement&&(u(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:e,deltaY:n})));if(p){c&&(r&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(x=>x instanceof HTMLElement&&u(x))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(l)return;let m=this.options.syncTouch&&s||this.options.smoothWheel&&r,g=!m&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!g){i.cancelable&&i.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=n;this.options.gestureOrientation==="both"?_=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(_=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:n)>0||this.animatedScroll===this.limit&&(this._adopter?_:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let v=s&&this.options.syncTouch,S=s&&i.type==="touchend";S&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...v?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});mt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});mt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Ff,window.lenis||(window.lenis={}),window.lenis.version=Ff,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=zf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:g,prevent:_,virtualScroll:v,overscroll:S,autoRaf:x,anchors:M,autoToggle:C,allowNestedScroll:y,naiveDimensions:b,stopInertiaOnNavigate:w,respectReducedMotion:L},this.dimensions=new lg(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new hg(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Hr.set(this.rootElement,this)}static get(t){return Hr.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Hr.get(this.rootElement)===this&&Hr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],r=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:r=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,p=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let m=null;if(typeof u=="string"?(m=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),m||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(m=u),m){if(this.options.wrapper!==window){let M=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?M.left:M.top}let g=m.getBoundingClientRect(),_=getComputedStyle(m),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);u=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let m=u-this.animatedScroll;m>this.limit/2?u-=this.limit:m<-this.limit/2&&(u+=this.limit)}}else u=kf(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof o=="number"&&typeof l!="function"?l=zf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,u,{duration:o,easing:l,lerp:r,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(m,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=m-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=m,this.setScroll(this.scroll),s&&(this.targetScroll=m),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Hr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,r=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Hf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,r,o,l,c,h,f,d,u,p,m;if(i-(s.time??0)>2e3){s.time=Date.now();let y=window.getComputedStyle(t);if(s.computedStyle=y,r=["auto","overlay","scroll"].includes(y.overflowX),o=["auto","overlay","scroll"].includes(y.overflowY),h=["auto"].includes(y.overscrollBehaviorX),f=["auto"].includes(y.overscrollBehaviorY),s.hasOverflowX=r,s.hasOverflowY=o,!(r||o))return!1;d=t.scrollWidth,u=t.scrollHeight,p=t.clientWidth,m=t.clientHeight,l=d>p,c=u>m,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=u,s.clientWidth=p,s.clientHeight=m,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,r=s.hasOverflowX,o=s.hasOverflowY,d=s.scrollWidth,u=s.scrollHeight,p=s.clientWidth,m=s.clientHeight,h=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(r&&l||o&&c))return!1;let g=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,v,S,x,M,C;if(g==="horizontal")_=Math.round(t.scrollLeft),v=d-p,S=e,x=r,M=l,C=h;else if(g==="vertical")_=Math.round(t.scrollTop),v=u-m,S=n,x=o,M=c,C=f;else return!1;return!C&&(_>=v||_<=0)?!0:(S>0?_<v:_>0)&&x&&M}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?sg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var md=1;var gd=3,_h=0,_d=1;var xd=1;var vd=100;var yd=204,Sd=205;var Jc=0,Kc=1,$c=2,Fa=3,Qc=4,jc=5,th=6,eh=7,xh=0,Md=1,bd=2;var vh=1,yh=2,Sh=3,Mh=4,bh=5,Th=6,wh=7;var Eh=300;var Td=302;var nh=1e3,Zr=1001,ih=1002;var wd=1006;var Ed=1008;var Ad=1009;var Cd=1015;var Rd=1023;var jr=2300,Ba=2301,La=2302,sh=2303,rh=2400,oh=2401,ah=2402;var Pd=0;var Ah="",bn="srgb",lh="srgb-linear",ch="linear",Na="srgb";var Oa=7680;var Id=519;var Dd=35044;var Qs=2e3,hh=2001;function ug(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function fg(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function uh(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Wf={},za=null;function Ld(a){let t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function le(...a){a=Ld(a);let t="THREE."+a.shift();if(za)za("warn",t,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function $t(...a){a=Ld(a);let t="THREE."+a.shift();if(za)za("error",t,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Ua(...a){let t=a.join(" ");t in Wf||(Wf[t]=!0,le(...a))}var dg={[Jc]:Jc,[$c]:th,[Qc]:Qc,[Fa]:jc,[Kc]:Kc,[th]:$c,[eh]:eh,[jc]:Fa},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Nd=Math.PI/180,Ch=180/Math.PI;function _s(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[a&255]+Fe[a>>8&255]+Fe[a>>16&255]+Fe[a>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Lt(a,t,e){return Math.max(t,Math.min(e,a))}function Rh(a,t){return(a%t+t)%t}function pg(a,t,e,n,i){return n+(a-t)*(i-n)/(e-t)}function mg(a,t,e){return a!==t?(e-a)/(t-a):0}function Kr(a,t,e){return(1-e)*a+e*t}function gg(a,t,e,n){return Kr(a,t,1-Math.exp(-e*n))}function _g(a,t=1){return t-Math.abs(Rh(a,t*2)-t)}function xg(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function vg(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function yg(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Sg(a,t){return a+Math.random()*(t-a)}function Mg(a){return a*(.5-Math.random())}function bg(a){a!==void 0&&(Xf=a);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tg(a){return a*Nd}function wg(a){return a*Ch}function Eg(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Ag(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Od(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Cg(a,t,e,n,i){let s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),f=s((t-n)/2),d=r((t-n)/2),u=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":a.set(o*h,l*f,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*f,o*c);break;case"ZXZ":a.set(l*f,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*p,l*u,o*c);break;case"YXY":a.set(l*u,o*h,l*p,o*c);break;case"ZYZ":a.set(l*p,l*u,o*h,o*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ph(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(a,t){if(t.constructor===Float32Array)return a;let e=Ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function Fd(a,t){if(t.constructor===Float32Array)return a;let e=Ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}var vo={DEG2RAD:Nd,RAD2DEG:Ch,generateUUID:_s,clamp:Lt,euclideanModulo:Rh,mapLinear:pg,inverseLerp:mg,lerp:Kr,damp:gg,pingpong:_g,smoothstep:xg,smootherstep:vg,randInt:yg,randFloat:Sg,randFloatSpread:Mg,seededRandom:bg,degToRad:Tg,radToDeg:wg,isPowerOfTwo:Eg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Od,setQuaternionFromProperEuler:Cg,normalize:Fd,denormalize:Ud},Nh=class Nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var ct=Nh,Zn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(f!==m||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*m;g<0&&(d=-d,u=-u,p=-p,m=-m,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);_=Math.sin(_*v)/S,o=Math.sin(o*v)/S,l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+m*o}else{l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+m*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),d=l(n/2),u=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),f=2*(s*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Lt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var D=Oh,Ac=new D,qf=new Zn,Uh=class Uh{constructor(t,e,n,i,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],m=i[0],g=i[3],_=i[6],v=i[1],S=i[4],x=i[7],M=i[2],C=i[5],y=i[8];return s[0]=r*m+o*v+l*M,s[3]=r*g+o*S+l*C,s[6]=r*_+o*x+l*y,s[1]=c*m+h*v+f*M,s[4]=c*g+h*S+f*C,s[7]=c*_+h*x+f*y,s[2]=d*m+u*v+p*M,s[5]=d*g+u*S+p*C,s[8]=d*_+u*x+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*l-h*s,u=c*s-r*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=f*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*r)*m,t[3]=d*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return Ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return Ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;var wt=Uh,Cc=new wt,Yf=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let a={enabled:!0,workingColorSpace:lh,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Na&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Na&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ah?ch:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[lh]:{primaries:t,whitePoint:n,transfer:ch,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),a}var Mn=Rg();function ui(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function js(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Vs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=uh("canvas")),Vs.width=t.width,Vs.height=t.height;let i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ui(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pg=0,Va=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Rc(i[r].image)):s.push(Rc(i[r]))}else s=Rc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Rc(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ka.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Ig=0,Pc=new D,tr=class a extends Ni{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=Zr,i=Zr,s=wd,r=Ed,o=Rd,l=Ad,c=a.DEFAULT_ANISOTROPY,h=Ah){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=_s(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nh:t.x=t.x-Math.floor(t.x);break;case Zr:t.x=t.x<0?0:1;break;case ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nh:t.y=t.y-Math.floor(t.y);break;case Zr:t.y=t.y<0?0:1;break;case ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null;tr.DEFAULT_MAPPING=Eh;tr.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],m=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(u+1)/2,M=(_+1)/2,C=(h+d)/4,y=(f+m)/4,E=(p+g)/4;return S>x&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=C/n,s=y/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=C/i,s=E/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=y/s,i=E/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-m)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Lt(this.x,t.x,e.x),this.y=Lt(this.y,t.y,e.y),this.z=Lt(this.z,t.z,e.z),this.w=Lt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Lt(this.x,t,e),this.y=Lt(this.y,t,e),this.z=Lt(this.z,t,e),this.w=Lt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var er=Fh;var hl=class hl{constructor(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g)}set(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gs.setFromMatrixColumn(t,0).length(),s=1/Gs.setFromMatrixColumn(t,1).length(),r=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*h,u=r*f,p=o*h,m=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-m*c,e[9]=-o*l,e[2]=m-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,m=c*f;e[0]=d+m*o,e[4]=p*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=u*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,m=c*f;e[0]=d-m*o,e[4]=-r*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=r*h,e[9]=m-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=o*h,m=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+m,e[1]=l*f,e[5]=m*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=m-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-m*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+m,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dg,t,Lg)}lookAt(t,e,n){let i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ri.crossVectors(n,un),Ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ri.crossVectors(n,un)),Ri.normalize(),fa.crossVectors(un,Ri),i[0]=Ri.x,i[4]=fa.x,i[8]=un.x,i[1]=Ri.y,i[5]=fa.y,i[9]=un.y,i[2]=Ri.z,i[6]=fa.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],_=n[14],v=n[3],S=n[7],x=n[11],M=n[15],C=i[0],y=i[4],E=i[8],b=i[12],w=i[1],L=i[5],A=i[9],j=i[13],X=i[2],N=i[6],$=i[10],V=i[14],ut=i[3],ft=i[7],T=i[11],Z=i[15];return s[0]=r*C+o*w+l*X+c*ut,s[4]=r*y+o*L+l*N+c*ft,s[8]=r*E+o*A+l*$+c*T,s[12]=r*b+o*j+l*V+c*Z,s[1]=h*C+f*w+d*X+u*ut,s[5]=h*y+f*L+d*N+u*ft,s[9]=h*E+f*A+d*$+u*T,s[13]=h*b+f*j+d*V+u*Z,s[2]=p*C+m*w+g*X+_*ut,s[6]=p*y+m*L+g*N+_*ft,s[10]=p*E+m*A+g*$+_*T,s[14]=p*b+m*j+g*V+_*Z,s[3]=v*C+S*w+x*X+M*ut,s[7]=v*y+S*L+x*N+M*ft,s[11]=v*E+S*A+x*$+M*T,s[15]=v*b+S*j+x*V+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],m=t[7],g=t[11],_=t[15],v=l*u-c*d,S=o*u-c*f,x=o*d-l*f,M=r*u-c*h,C=r*d-l*h,y=r*f-o*h;return e*(m*v-g*S+_*x)-n*(p*v-g*M+_*C)+i*(p*S-m*M+_*y)-s*(p*x-m*C+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(s*h-o*l)+i*(s*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],m=t[13],g=t[14],_=t[15],v=e*o-n*r,S=e*l-i*r,x=e*c-s*r,M=n*l-i*o,C=n*c-s*o,y=i*c-s*l,E=h*m-f*p,b=h*g-d*p,w=h*_-u*p,L=f*g-d*m,A=f*_-u*m,j=d*_-u*g,X=v*j-S*A+x*L+M*w-C*b+y*E;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/X;return t[0]=(o*j-l*A+c*L)*N,t[1]=(i*A-n*j-s*L)*N,t[2]=(m*y-g*C+_*M)*N,t[3]=(d*C-f*y-u*M)*N,t[4]=(l*w-r*j-c*b)*N,t[5]=(e*j-i*w+s*b)*N,t[6]=(g*x-p*y-_*S)*N,t[7]=(h*y-d*x+u*S)*N,t[8]=(r*A-o*w+c*E)*N,t[9]=(n*w-e*A-s*E)*N,t[10]=(p*C-m*x+_*v)*N,t[11]=(f*x-h*C-u*v)*N,t[12]=(o*b-r*L-l*E)*N,t[13]=(e*L-n*b+i*E)*N,t[14]=(m*S-p*M-g*v)*N,t[15]=(h*M-f*S+d*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,f=o+o,d=s*c,u=s*h,p=s*f,m=r*h,g=r*f,_=o*f,v=l*c,S=l*h,x=l*f,M=n.x,C=n.y,y=n.z;return i[0]=(1-(m+_))*M,i[1]=(u+x)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(u-x)*C,i[5]=(1-(d+_))*C,i[6]=(g+v)*C,i[7]=0,i[8]=(p+S)*y,i[9]=(g-v)*y,i[10]=(1-(d+m))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),l=Gs.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Nn.copy(this);let c=1/r,h=1/o,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,r,o=Qs,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===Qs)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===hh)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Qs,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===Qs)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===hh)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;var Ye=hl,Gs=new D,Nn=new Ye,Dg=new D(0,0,0),Lg=new D(1,1,1),Ri=new D,fa=new D,un=new D,Jf=new Ye,Kf=new Zn,di=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Lt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ng=0,$f=new D,Hs=new Zn,oi=new Ye,da=new D,Wr=new D,Og=new D,Ug=new Zn,Qf=new D(1,0,0),jf=new D(0,1,0),td=new D(0,0,1),ed={type:"added"},Fg={type:"removed"},Ws={type:"childadded",child:null},Ic={type:"childremoved",child:null},Fn=class a extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new D,e=new di,n=new Zn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new wt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Qf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Wr,da,this.up):oi.lookAt(da,Wr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(oi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fg),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fn.DEFAULT_UP=new D(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var to=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Dc(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Mn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Mn.workingColorSpace){if(t=Rh(t,1),e=Lt(e,0,1),n=Lt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Dc(r,s,t+1/3),this.g=Dc(r,s,t),this.b=Dc(r,s,t-1/3)}return Mn.colorSpaceToWorking(this,i),this}setStyle(t,e=bn){function n(s){s!==void 0&&parseFloat(s)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=Bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Mn.workingToColorSpace(Be.copy(this),t),Math.round(Lt(Be.r*255,0,255))*65536+Math.round(Lt(Be.g*255,0,255))*256+Math.round(Lt(Be.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Mn.workingColorSpace){Mn.workingToColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,s=Be.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Mn.workingColorSpace){return Mn.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=bn){Mn.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(pa);let n=Kr(Pi.h,pa.h,e),i=Kr(Pi.s,pa.s,e),s=Kr(Pi.l,pa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new ie;ie.NAMES=Bd;var eo=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new D,ai=new D,Lc=new D,li=new D,Xs=new D,qs=new D,nd=new D,Nc=new D,Oc=new D,Uc=new D,Fc=new er,Bc=new er,zc=new er,Li=class a{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){On.subVectors(i,e),ai.subVectors(n,e),Lc.subVectors(t,e);let r=On.dot(On),o=On.dot(ai),l=On.dot(Lc),c=ai.dot(ai),h=ai.dot(Lc),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(r*h-o*l)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(r,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Fc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fc,s.x),r.addScaledVector(Bc,s.y),r.addScaledVector(zc,s.z),r}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ai.subVectors(t,e),On.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return a.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Xs.subVectors(i,n),qs.subVectors(s,n),Nc.subVectors(t,n);let l=Xs.dot(Nc),c=qs.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,i);let h=Xs.dot(Oc),f=qs.dot(Oc);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Xs,r);Uc.subVectors(t,s);let u=Xs.dot(Uc),p=qs.dot(Uc);if(p>=0&&u<=p)return e.copy(s);let m=u*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(qs,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return nd.subVectors(s,i),o=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(nd,o);let _=1/(g+m+d);return r=m*_,o=d*_,e.copy(n).addScaledVector(Xs,r).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(s,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),ga.subVectors(this.max,Xr),Ys.subVectors(t.a,Xr),Zs.subVectors(t.b,Xr),Js.subVectors(t.c,Xr),Ii.subVectors(Zs,Ys),Di.subVectors(Js,Zs),cs.subVectors(Ys,Js);let e=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-cs.z,cs.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,cs.z,0,-cs.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-cs.y,cs.x,0];return!kc(e,Ys,Zs,Js,ga)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Ys,Zs,Js,ga))?!1:(_a.crossVectors(Ii,Di),e=[_a.x,_a.y,_a.z],kc(e,Ys,Zs,Js,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,ma=new Oi,Ys=new D,Zs=new D,Js=new D,Ii=new D,Di=new D,cs=new D,Xr=new D,ga=new D,_a=new D,hs=new D;function kc(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){hs.fromArray(a,s);let o=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var de=new D,xa=new ct,Bg=0,fi=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dd,this.updateRanges=[],this.gpuType=Cd,this.version=0,this._normalizationScale=t!==void 0?Ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fd(t,this.array)}};var Ha=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},zg=new Oi,qr=new D,Vc=new D,no=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Vc)),this.expandByPoint(qr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kg=0,Sn=new Ye,Gc=new Fn,Ks=new D,fn=new Oi,Yr=new Oi,ye=new D,Ze=class a extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ug(t)?Wa:Ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(fn.min,Yr.min),fn.expandByPoint(ye),ye.addVectors(fn.max,Yr.max),fn.expandByPoint(ye)):(fn.expandByPoint(Yr.min),fn.expandByPoint(Yr.max))}fn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),ye.add(Ks)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new D,l[b]=new D;let h=new D,f=new D,d=new D,u=new ct,p=new ct,m=new ct,g=new D,_=new D;function v(b,w,L){c[b]=c[w]=c[L]=1,h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,L),u.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,L),f.sub(h),d.sub(h),p.sub(u),m.sub(u);let A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(A),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(A),o[b].add(g),o[w].add(g),o[L].add(g),l[b].add(_),l[w].add(_),l[L].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let b=0,w=S.length;b<w;++b){let L=S[b],A=L.start,j=L.count;for(let X=A,N=A+j;X<N;X+=3)v(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let x=new D,M=new D,C=new D,y=new D;function E(b){C.fromBufferAttribute(i,b),y.copy(C);let w=o[b];x.copy(w),x.sub(C.multiplyScalar(C.dot(w))).normalize(),M.crossVectors(y,w);let A=M.dot(l[b])<0?-1:1;r.setXYZW(b,x.x,x.y,x.z,A)}for(let b=0,w=n.count;b<w;++b)c[b]&&E(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?u=l[m]*o.data.stride+o.offset:u=l[m]*h;for(let _=0;_<h;_++)d[p++]=c[u++]}return new fi(d,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new D,Vg=new D,Gg=new wt,Xa=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hc.subVectors(n,e).cross(Vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gg.getNormalMatrix(t),i=this.coplanarPoint(Hc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hg=0,io=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=xd,this.side=_h,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Sd,this.blendEquation=vd,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xa().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new D,Wc=new D,va=new D,ya=new D,qa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Wc);let s=t.distanceTo(e)*.5,r=-this.direction.dot(va),o=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-o,d=r*o-l,p=s*h,f>=0)if(d>=-p)if(d<=p){let m=1/h;f*=m,d*=m,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(r*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=r>0?-s:s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Wc).addScaledVector(va,d),u}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,m=e.y-r.y,g=e.z-r.z,_=n.x-r.x,v=n.y-r.y,S=n.z-r.z,x=Math.abs(l),M=Math.abs(c),C=Math.abs(h),y,E,b,w,L,A,j,X,N,$,V,ut;if(x>=M&&x>=C?(b=l,A=f,N=p,ut=_,l>=0?(y=c,E=h,w=d,L=u,j=m,X=g,$=v,V=S):(y=h,E=c,w=u,L=d,j=g,X=m,$=S,V=v)):M>=C?(b=c,A=d,N=m,ut=v,c>=0?(y=h,E=l,w=u,L=f,j=g,X=p,$=S,V=_):(y=l,E=h,w=f,L=u,j=p,X=g,$=_,V=S)):(b=h,A=u,N=g,ut=S,h>=0?(y=l,E=c,w=f,L=d,j=p,X=m,$=_,V=v):(y=c,E=l,w=d,L=f,j=m,X=p,$=v,V=_)),b===0)return null;let ft=y/b,T=E/b,Z=1/b,dt=w-ft*A,ot=L-T*A,pt=j-ft*N,xt=X-T*N,U=$-ft*ut,tt=V-T*ut,I=U*xt-tt*pt,z=dt*tt-ot*U,nt=pt*ot-xt*dt;if(i){if(I<0||z<0||nt<0)return null}else if((I<0||z<0||nt<0)&&(I>0||z>0||nt>0))return null;let J=I+z+nt;if(J===0)return null;let et=Z*(I*A+z*N+nt*ut);return(J>0?et<0:et>0)?null:this.at(et/J,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ya=class extends io{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new Ye,us=new qa,Sa=new no,sd=new D,Ma=new D,ba=new D,Ta=new D,Xc=new D,wa=new D,rd=new D,Ea=new D,so=class extends Fn{constructor(t=new Ze,e=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(Xc.fromBufferAttribute(f,t),r?wa.addScaledVector(Xc,h):wa.addScaledVector(Xc.sub(e),h))}e.add(wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),us.copy(t.ray).recast(t.near),!(Sa.containsPoint(us.origin)===!1&&(us.intersectSphere(Sa,sd)===null||us.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(s).invert(),us.copy(t.ray).applyMatrix4(id),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],_=r[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,M=S;x<M;x+=3){let C=o.getX(x),y=o.getX(x+1),E=o.getX(x+2);i=Aa(this,_,t,n,c,h,f,C,y,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let g=p,_=m;g<_;g+=3){let v=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);i=Aa(this,r,t,n,c,h,f,v,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],_=r[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,M=S;x<M;x+=3){let C=x,y=x+1,E=x+2;i=Aa(this,_,t,n,c,h,f,C,y,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=p,_=m;g<_;g+=3){let v=g,S=g+1,x=g+2;i=Aa(this,r,t,n,c,h,f,v,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Wg(a,t,e,n,i,s,r,o){let l;if(t.side===_d?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===_h,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(a.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:a}}function Aa(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,Ma),a.getVertexPosition(l,ba),a.getVertexPosition(c,Ta);let h=Wg(a,t,e,n,Ma,ba,Ta,rd);if(h){let f=new D;Li.getBarycoord(rd,Ma,ba,Ta,f),i&&(h.uv=Li.getInterpolatedAttribute(i,o,l,c,f,new ct)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,l,c,f,new ct)),r&&(h.normal=Li.getInterpolatedAttribute(r,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Li.getNormal(Ma,ba,Ta,d.normal),h.face=d,h.barycoord=f}return h}var ro=class a extends Ze{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function p(m,g,_,v,S,x,M,C,y,E,b){let w=x/y,L=M/E,A=x/2,j=M/2,X=C/2,N=y+1,$=E+1,V=0,ut=0,ft=new D;for(let T=0;T<$;T++){let Z=T*L-j;for(let dt=0;dt<N;dt++){let ot=dt*w-A;ft[m]=ot*v,ft[g]=Z*S,ft[_]=X,c.push(ft.x,ft.y,ft.z),ft[m]=0,ft[g]=0,ft[_]=C>0?1:-1,h.push(ft.x,ft.y,ft.z),f.push(dt/y),f.push(1-T/E),V+=1}}for(let T=0;T<E;T++)for(let Z=0;Z<y;Z++){let dt=d+Z+N*T,ot=d+Z+N*(T+1),pt=d+(Z+1)+N*(T+1),xt=d+(Z+1)+N*T;l.push(dt,ot,xt),l.push(ot,pt,xt),ut+=6}o.addGroup(u,ut,b),u+=ut,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class a extends Ze{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,m=[],g=n/2,_=0;v(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(u,2));function v(){let x=new D,M=new D,C=0,y=(e-t)/n;for(let E=0;E<=s;E++){let b=[],w=E/s,L=w*(e-t)+t;for(let A=0;A<=i;A++){let j=A/i,X=j*l+o,N=Math.sin(X),$=Math.cos(X);M.x=L*N,M.y=-w*n+g,M.z=L*$,f.push(M.x,M.y,M.z),x.set(N,y,$).normalize(),d.push(x.x,x.y,x.z),u.push(j,1-w),b.push(p++)}m.push(b)}for(let E=0;E<i;E++)for(let b=0;b<s;b++){let w=m[b][E],L=m[b+1][E],A=m[b+1][E+1],j=m[b][E+1];(t>0||b!==0)&&(h.push(w,L,j),C+=3),(e>0||b!==s-1)&&(h.push(L,A,j),C+=3)}c.addGroup(_,C,0),_+=C}function S(x){let M=p,C=new ct,y=new D,E=0,b=x===!0?t:e,w=x===!0?1:-1;for(let A=1;A<=i;A++)f.push(0,g*w,0),d.push(0,w,0),u.push(.5,.5),p++;let L=p;for(let A=0;A<=i;A++){let X=A/i*l+o,N=Math.cos(X),$=Math.sin(X);y.x=b*$,y.y=g*w,y.z=b*N,f.push(y.x,y.y,y.z),d.push(0,w,0),C.x=N*.5+.5,C.y=$*.5*w+.5,u.push(C.x,C.y),p++}for(let A=0;A<i;A++){let j=M+A,X=L+A;x===!0?h.push(X,X+1,j):h.push(X+1,X,j),E+=3}c.addGroup(_,E,x===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(r-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=e||(r.isVector2?new ct:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],s=[],r=[],o=new D,l=new Ye;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new D)}s[0]=new D,r[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Lt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(Lt(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends dn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Za=class extends ir{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let a=0,t=0,e=0,n=0;function i(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,f){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(l-r)/(h+f)+(l-o)/f;d*=h,u*=h,i(r,o,d,u)},calc:function(s){let r=s*s,o=r*s;return a+t*s+e*r+n*o}}}var od=new D,ad=new D,qc=new Ih,Yc=new Ih,Zc=new Ih,Ui=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(ad.subVectors(i[0],i[1]).add(i[0]),c=ad);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(od.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),qc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,m,g),Yc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,m,g),Zc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Yc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Zc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(qc.calc(l),Yc.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(a,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*a+e}function Xg(a,t){let e=1-a;return e*e*t}function qg(a,t){return 2*(1-a)*a*t}function Yg(a,t){return a*a*t}function $r(a,t,e,n){return Xg(a,t)+qg(a,e)+Yg(a,n)}function Zg(a,t){let e=1-a;return e*e*e*t}function Jg(a,t){let e=1-a;return 3*e*e*a*t}function Kg(a,t){return 3*(1-a)*a*a*t}function $g(a,t){return a*a*a*t}function Qr(a,t,e,n,i){return Zg(a,t)+Jg(a,e)+Kg(a,n)+$g(a,i)}var oo=class extends dn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qr(t,i.x,s.x,r.x,o.x),Qr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends dn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qr(t,i.x,s.x,r.x,o.x),Qr(t,i.y,s.y,r.y,o.y),Qr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends dn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends dn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set($r(t,i.x,s.x,r.x),$r(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ds=class extends dn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set($r(t,i.x,s.x,r.x),$r(t,i.y,s.y,r.y),$r(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(ld(o,l.x,c.x,h.x,f.x),ld(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:Ui,CubicBezierCurve:oo,CubicBezierCurve3:Ja,EllipseCurve:ir,LineCurve:ao,LineCurve3:Ka,QuadraticBezierCurve:lo,QuadraticBezierCurve3:ds,SplineCurve:co}),Qa=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new $a[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ho=class extends Qa{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new lo(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new oo(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,o,l),this}absellipse(t,e,n,i,s,r,o,l){let c=new ir(t,e,n,i,s,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ps=class extends ho{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ho().fromJSON(i))}return this}};function Qg(a,t,e=2){let n=t&&t.length,i=n?t[0]*e:a.length,s=zd(a,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=i0(a,t,s,e)),a.length>80*e){o=a[0],l=a[1];let h=o,f=l;for(let d=e;d<i;d+=e){let u=a[d],p=a[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return uo(s,r,e,o,l,c,0),r}function zd(a,t,e,n,i){let s;if(i===p0(a,t,e,n)>0)for(let r=t;r<e;r+=n)s=cd(r/n|0,a[r],a[r+1],s);else for(let r=e-n;r>=t;r-=n)s=cd(r/n|0,a[r],a[r+1],s);return s&&sr(s,s.next)&&(po(s),s=s.next),s}function ms(a,t){if(!a)return a;t||(t=a);let e=a,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||ne(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(a,t,e,n,i,s,r){if(!a)return;!r&&s&&l0(a,n,i,s);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(s?t0(a,n,i,s):jg(a)){t.push(l.i,a.i,c.i),po(a),a=c.next,o=c.next;continue}if(a=c,a===o){r?r===1?(a=e0(ms(a),t),uo(a,t,e,n,i,s,2)):r===2&&n0(a,t,e,n,i,s):uo(ms(a),t,e,n,i,s,1);break}}}function jg(a){let t=a.prev,e=a,n=a.next;if(ne(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,r),f=Math.min(o,l,c),d=Math.max(i,s,r),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Jr(i,o,s,l,r,c,p.x,p.y)&&ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t0(a,t,e,n){let i=a.prev,s=a,r=a.next;if(ne(i,s,r)>=0)return!1;let o=i.x,l=s.x,c=r.x,h=i.y,f=s.y,d=r.y,u=Math.min(o,l,c),p=Math.min(h,f,d),m=Math.max(o,l,c),g=Math.max(h,f,d),_=fh(u,p,t,e,n),v=fh(m,g,t,e,n),S=a.prevZ,x=a.nextZ;for(;S&&S.z>=_&&x&&x.z<=v;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==r&&Jr(o,h,l,f,c,d,S.x,S.y)&&ne(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Jr(o,h,l,f,c,d,x.x,x.y)&&ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=_;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==r&&Jr(o,h,l,f,c,d,S.x,S.y)&&ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Jr(o,h,l,f,c,d,x.x,x.y)&&ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function e0(a,t){let e=a;do{let n=e.prev,i=e.next.next;!sr(n,i)&&Vd(n,e,e.next,i)&&fo(n,i)&&fo(i,n)&&(t.push(n.i,e.i,i.i),po(e),po(e.next),e=a=i),e=e.next}while(e!==a);return ms(e)}function n0(a,t,e,n,i,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&u0(r,o)){let l=Gd(r,o);r=ms(r,r.next),l=ms(l,l.next),uo(r,t,e,n,i,s,0),uo(l,t,e,n,i,s,0);return}o=o.next}r=r.next}while(r!==a)}function i0(a,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s]*n,l=s<r-1?t[s+1]*n:a.length,c=zd(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(h0(c))}i.sort(s0);for(let s=0;s<i.length;s++)e=r0(i[s],e);return e}function s0(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function r0(a,t){let e=o0(a,t);if(!e)return t;let n=Gd(e,a);return ms(n,n.next),ms(e,e.next)}function o0(a,t){let e=t,n=a.x,i=a.y,s=-1/0,r;if(sr(a,e))return e;do{if(sr(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kd(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);fo(e,a)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&a0(r,e)))&&(r=e,h=f)}e=e.next}while(e!==o);return r}function a0(a,t){return ne(a.prev,a,t.prev)<0&&ne(t.next,a,a.next)<0}function l0(a,t,e,n){let i=a;do i.z===0&&(i.z=fh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,c0(i)}function c0(a){let t,e=1;do{let n=a,i;a=null;let s=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:a=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return a}function fh(a,t,e,n,i){return a=(a-e)*i|0,t=(t-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function h0(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function kd(a,t,e,n,i,s,r,o){return(i-r)*(t-o)>=(a-r)*(s-o)&&(a-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(i-r)*(n-o)}function Jr(a,t,e,n,i,s,r,o){return!(a===r&&t===o)&&kd(a,t,e,n,i,s,r,o)}function u0(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!f0(a,t)&&(fo(a,t)&&fo(t,a)&&d0(a,t)&&(ne(a.prev,a,t.prev)||ne(a,t.prev,t))||sr(a,t)&&ne(a.prev,a,a.next)>0&&ne(t.prev,t,t.next)>0)}function ne(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function sr(a,t){return a.x===t.x&&a.y===t.y}function Vd(a,t,e,n){let i=Ra(ne(a,t,e)),s=Ra(ne(a,t,n)),r=Ra(ne(e,n,a)),o=Ra(ne(e,n,t));return!!(i!==s&&r!==o||i===0&&Ca(a,e,t)||s===0&&Ca(a,n,t)||r===0&&Ca(e,a,n)||o===0&&Ca(e,t,n))}function Ca(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Ra(a){return a>0?1:a<0?-1:0}function f0(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&Vd(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function fo(a,t){return ne(a.prev,a,a.next)<0?ne(a,t,a.next)>=0&&ne(a,a.prev,t)>=0:ne(a,t,a.prev)<0||ne(a,a.next,t)<0}function d0(a,t){let e=a,n=!1,i=(a.x+t.x)/2,s=(a.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==a);return n}function Gd(a,t){let e=dh(a.i,a.x,a.y),n=dh(t.i,t.x,t.y),i=a.next,s=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cd(a,t,e,n){let i=dh(a,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function po(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function dh(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(a,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return i}var ph=class{static triangulate(t,e,n=2){return Qg(t,e,n)}},fs=class a{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];hd(t),ud(n,t);let r=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,ud(n,e[l]);let o=ph.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hd(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function ud(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}var rr=class a extends Ze{constructor(t=new ps([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(s,2)),this.computeVertexNormals();function r(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:m0,S,x=!1,M,C,y,E;if(_){S=_.getSpacedPoints(h),x=!0,d=!1;let P=_.isCatmullRomCurve3?_.closed:!1;M=_.computeFrenetFrames(h,P),C=new D,y=new D,E=new D}d||(g=0,u=0,p=0,m=0);let b=o.extractPoints(c),w=b.shape,L=b.holes;if(!fs.isClockWise(w)){w=w.reverse();for(let P=0,H=L.length;P<H;P++){let F=L[P];fs.isClockWise(F)&&(L[P]=F.reverse())}}function j(P){let F=10000000000000001e-36,R=P[0];for(let q=1;q<=P.length;q++){let W=q%P.length,k=P[W],st=k.x-R.x,gt=k.y-R.y,rt=st*st+gt*gt,at=Math.max(Math.abs(k.x),Math.abs(k.y),Math.abs(R.x),Math.abs(R.y)),it=F*at*at;if(rt<=it){P.splice(W,1),q--;continue}R=k}}j(w),L.forEach(j);let X=L.length,N=w;for(let P=0;P<X;P++){let H=L[P];w=w.concat(H)}function $(P,H,F){return H||$t("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(H,F)}let V=w.length;function ut(P,H,F){let R,q,W,k=P.x-H.x,st=P.y-H.y,gt=F.x-P.x,rt=F.y-P.y,at=k*k+st*st,it=k*rt-st*gt;if(Math.abs(it)>Number.EPSILON){let Y=Math.sqrt(at),yt=Math.sqrt(gt*gt+rt*rt),vt=H.x-st/Y,B=H.y+k/Y,K=F.x-rt/yt,O=F.y+gt/yt,Q=((K-vt)*rt-(O-B)*gt)/(k*rt-st*gt);R=vt+k*Q-P.x,q=B+st*Q-P.y;let St=R*R+q*q;if(St<=2)return new ct(R,q);W=Math.sqrt(St/2)}else{let Y=!1;k>Number.EPSILON?gt>Number.EPSILON&&(Y=!0):k<-Number.EPSILON?gt<-Number.EPSILON&&(Y=!0):Math.sign(st)===Math.sign(rt)&&(Y=!0),Y?(R=-st,q=k,W=Math.sqrt(at)):(R=k,q=st,W=Math.sqrt(at/2))}return new ct(R/W,q/W)}let ft=[];for(let P=0,H=N.length,F=H-1,R=P+1;P<H;P++,F++,R++)F===H&&(F=0),R===H&&(R=0),ft[P]=ut(N[P],N[F],N[R]);let T=[],Z,dt=ft.concat();for(let P=0,H=X;P<H;P++){let F=L[P];Z=[];for(let R=0,q=F.length,W=q-1,k=R+1;R<q;R++,W++,k++)W===q&&(W=0),k===q&&(k=0),Z[R]=ut(F[R],F[W],F[k]);T.push(Z),dt=dt.concat(Z)}let ot;if(g===0)ot=fs.triangulateShape(N,L);else{let P=[],H=[];for(let F=0;F<g;F++){let R=F/g,q=u*Math.cos(R*Math.PI/2),W=p*Math.sin(R*Math.PI/2)+m;for(let k=0,st=N.length;k<st;k++){let gt=$(N[k],ft[k],W);z(gt.x,gt.y,-q),R===0&&P.push(gt)}for(let k=0,st=X;k<st;k++){let gt=L[k];Z=T[k];let rt=[];for(let at=0,it=gt.length;at<it;at++){let Y=$(gt[at],Z[at],W);z(Y.x,Y.y,-q),R===0&&rt.push(Y)}R===0&&H.push(rt)}}ot=fs.triangulateShape(P,H)}let pt=ot.length,xt=p+m;for(let P=0;P<V;P++){let H=d?$(w[P],dt[P],xt):w[P];x?(y.copy(M.normals[0]).multiplyScalar(H.x),C.copy(M.binormals[0]).multiplyScalar(H.y),E.copy(S[0]).add(y).add(C),z(E.x,E.y,E.z)):z(H.x,H.y,0)}for(let P=1;P<=h;P++)for(let H=0;H<V;H++){let F=d?$(w[H],dt[H],xt):w[H];x?(y.copy(M.normals[P]).multiplyScalar(F.x),C.copy(M.binormals[P]).multiplyScalar(F.y),E.copy(S[P]).add(y).add(C),z(E.x,E.y,E.z)):z(F.x,F.y,f/h*P)}for(let P=g-1;P>=0;P--){let H=P/g,F=u*Math.cos(H*Math.PI/2),R=p*Math.sin(H*Math.PI/2)+m;for(let q=0,W=N.length;q<W;q++){let k=$(N[q],ft[q],R);z(k.x,k.y,f+F)}for(let q=0,W=L.length;q<W;q++){let k=L[q];Z=T[q];for(let st=0,gt=k.length;st<gt;st++){let rt=$(k[st],Z[st],R);x?z(rt.x,rt.y+S[h-1].y,S[h-1].x+F):z(rt.x,rt.y,f+F)}}}U(),tt();function U(){let P=i.length/3;if(d){let H=0,F=V*H;for(let R=0;R<pt;R++){let q=ot[R];nt(q[2]+F,q[1]+F,q[0]+F)}H=h+g*2,F=V*H;for(let R=0;R<pt;R++){let q=ot[R];nt(q[0]+F,q[1]+F,q[2]+F)}}else{for(let H=0;H<pt;H++){let F=ot[H];nt(F[2],F[1],F[0])}for(let H=0;H<pt;H++){let F=ot[H];nt(F[0]+V*h,F[1]+V*h,F[2]+V*h)}}n.addGroup(P,i.length/3-P,0)}function tt(){let P=i.length/3,H=0;I(N,H),H+=N.length;for(let F=0,R=L.length;F<R;F++){let q=L[F];I(q,H),H+=q.length}n.addGroup(P,i.length/3-P,1)}function I(P,H){let F=P.length;for(;--F>=0;){let R=F,q=F-1;q<0&&(q=P.length-1);for(let W=0,k=h+g*2;W<k;W++){let st=V*W,gt=V*(W+1),rt=H+R+st,at=H+q+st,it=H+q+gt,Y=H+R+gt;J(rt,at,it,Y)}}}function z(P,H,F){l.push(P),l.push(H),l.push(F)}function nt(P,H,F){et(P),et(H),et(F);let R=i.length/3,q=v.generateTopUV(n,i,R-3,R-2,R-1);G(q[0]),G(q[1]),G(q[2])}function J(P,H,F,R){et(P),et(H),et(R),et(H),et(F),et(R);let q=i.length/3,W=v.generateSideWallUV(n,i,q-6,q-3,q-2,q-1);G(W[0]),G(W[1]),G(W[3]),G(W[1]),G(W[2]),G(W[3])}function et(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function G(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return g0(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $a[i.type]().fromJSON(i)),new a(n,t.options)}},m0={generateTopUV:function(a,t,e,n,i){let s=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(s,r),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(a,t,e,n,i,s){let r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],m=t[s*3],g=t[s*3+1],_=t[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ct(r,1-l),new ct(c,1-f),new ct(d,1-p),new ct(m,1-_)]:[new ct(o,1-l),new ct(h,1-f),new ct(u,1-p),new ct(g,1-_)]}};function g0(a,t,e){if(e.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){let s=a[n];e.shapes.push(s.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class a extends Ze{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Lt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],c=[],h=1/e,f=new D,d=new ct,u=new D,p=new D,m=new D,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,p.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*i,x=Math.sin(S),M=Math.cos(S);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*x,f.y=t[C].y,f.z=t[C].x*M,r.push(f.x,f.y,f.z),d.x=v/e,d.y=C/(t.length-1),o.push(d.x,d.y);let y=l[3*C+0]*x,E=l[3*C+1],b=l[3*C+0]*M;c.push(y,E,b)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let x=S+v*t.length,M=x,C=x+t.length,y=x+t.length+1,E=x+1;s.push(M,C,E),s.push(y,E,C)}this.setIndex(s),this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.points,t.segments,t.phiStart,t.phiLength)}};var ar=class a extends Ze{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new D,p=new ct;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let _=s+g/n*r;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let m=0;m<i;m++){let g=m*(n+1);for(let _=0;_<n;_++){let v=_+g,S=v,x=v+n+1,M=v+n+2,C=v+1;o.push(S,x,C),o.push(x,M,C)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gs=class a extends Ze{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new D,d=new D,u=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let v=[],S=_/n,x=r+S*o,M=t*Math.cos(x),C=Math.sqrt(t*t-M*M),y=0;_===0&&r===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let b=E/e,w=i+b*s;f.x=-C*Math.cos(w),f.y=M,f.z=C*Math.sin(w),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(b+y,1-S),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let S=h[_][v+1],x=h[_][v],M=h[_+1][v],C=h[_+1][v+1];(_!==0||r>0)&&u.push(S,x,C),(_!==n-1||l<Math.PI)&&u.push(x,M,C)}this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class a extends Ze{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new D,u=new D,p=new D;for(let m=0;m<=n;m++){let g=r+m/n*o;for(let _=0;_<=i;_++){let v=_/i*s;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(_/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let _=(i+1)*m+g-1,v=(i+1)*(m-1)+g-1,S=(i+1)*(m-1)+g,x=(i+1)*m+g;l.push(_,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fi=class a extends Ze{constructor(t=new ds(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,l=new D,c=new ct,h=new D,f=[],d=[],u=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(u,2));function m(){for(let S=0;S<e;S++)g(S);g(s===!1?e:0),v(),_()}function g(S){h=t.getPointAt(S/e,h);let x=r.normals[S],M=r.binormals[S];for(let C=0;C<=i;C++){let y=C/i*Math.PI*2,E=Math.sin(y),b=-Math.cos(y);l.x=b*x.x+E*M.x,l.y=b*x.y+E*M.y,l.z=b*x.z+E*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let S=1;S<=e;S++)for(let x=1;x<=i;x++){let M=(i+1)*(S-1)+(x-1),C=(i+1)*S+(x-1),y=(i+1)*S+x,E=(i+1)*(S-1)+x;p.push(M,C,E),p.push(C,y,E)}}function v(){for(let S=0;S<=e;S++)for(let x=0;x<=i;x++)c.x=S/e,c.y=x/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new a(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hd(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];if(fd(i))i.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fd(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Je(a){let t={};for(let e=0;e<a.length;e++){let n=Hd(a[e]);for(let i in n)t[i]=n[i]}return t}function fd(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}var go=class extends io{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $s(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Pa(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var Bi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Bi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case oh:s=t,o=2*e-n;break;case ah:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:r=t,l=2*n-e;break;case ah:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-d*g+2*d*m-d*p,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-u)*g+(1.5+u)*m+.5*p,x=u*g-u*m;for(let M=0;M!==o;++M)s[M]=_*r[h+M]+v*r[c+M]+S*r[l+M]+x*r[f+M];return s}},tl=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*f+r[l+d]*h;return s}},el=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends Bi{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==o;++g)s[g]=r[c+g]*m+r[l+g]*p;return s}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let m=r[c+p],g=r[l+p],_=u*d+p*2,v=f[_],S=f[_+1],x=t*d+p*2,M=h[x],C=h[x+1],y=x0(n,e,v,M,i);s[p]=Wd(y,m,S,C,g)}return s}};function Wd(a,t,e,n,i){let s=1-a;return s*s*s*t+3*s*s*a*e+3*s*a*a*n+a*a*a*i}function _0(a,t,e,n,i){let s=1-a;return 3*s*s*(e-t)+6*s*a*(n-e)+3*a*a*(i-n)}function x0(a,t,e,n,i){let s=(a-t)/(i-t);for(let r=0;r<8;r++){let o=Wd(s,t,e,n,i)-a;if(Math.abs(o)<1e-10)break;let l=_0(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Pa(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Pa(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Pa(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){$t("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(i!==void 0&&fg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let m=e[f+p];if(m!==e[d+p]||m!==e[u+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function dd(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]+=t}function pd(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ba;var zi=class extends pn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=jr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};il.prototype.ValueTypeName="color";var sl=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};sl.prototype.ValueTypeName="number";var rl=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(s,0,r,c-o,r,c,l);return s}},_o=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends pn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=jr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new al,ll=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new D,Da=new Zn,Yn=new D,cl=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Qs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,Da,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Da,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ia,Da,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Da,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var xo=class extends cl{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Dh="\\[\\]\\.:\\/",v0=new RegExp("["+Dh+"]","g"),Lh="[^"+Dh+"]",y0="[^"+Dh.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",Lh),M0=/(WCOD+)?/.source.replace("WCOD",y0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),w0=new RegExp("^"+S0+M0+b0+T0+"$"),E0=["material","materials","bones","map"],mh=class{constructor(t,e,n){let i=n||Yt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Yt=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);E0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=mh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Bh=class Bh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Bh.prototype.isMatrix2=!0;var gh=Bh;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,T_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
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
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Qx=`#define TOON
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
}`,jx=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:A0,alphahash_pars_fragment:C0,alphamap_fragment:R0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:D0,aomap_fragment:L0,aomap_pars_fragment:N0,batching_pars_vertex:O0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:k0,bumpmap_pars_fragment:V0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:J0,common:K0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:t_,emissivemap_pars_fragment:e_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:f_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:__,lights_toon_fragment:v_,lights_toon_pars_fragment:y_,lights_phong_fragment:S_,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:T_,lights_fragment_begin:w_,lights_fragment_maps:E_,lights_fragment_end:A_,lightprobes_pars_fragment:C_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:D_,map_fragment:L_,map_pars_fragment:N_,map_particle_fragment:O_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:B_,morphinstance_vertex:z_,morphcolor_vertex:k_,morphnormal_vertex:V_,morphtarget_pars_vertex:G_,morphtarget_vertex:H_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:Y_,normal_vertex:Z_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:j_,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:_x,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:Sx,uv_pars_fragment:Mx,uv_pars_vertex:bx,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ex,background_frag:Ax,backgroundCube_vert:Cx,backgroundCube_frag:Rx,cube_vert:Px,cube_frag:Ix,depth_vert:Dx,depth_frag:Lx,distance_vert:Nx,distance_frag:Ox,equirect_vert:Ux,equirect_frag:Fx,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:kx,meshbasic_frag:Vx,meshlambert_vert:Gx,meshlambert_frag:Hx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:$x,meshtoon_vert:Qx,meshtoon_frag:jx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},ht={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},qd={basic:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Je([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Je([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Je([ht.points,ht.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Je([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Je([ht.common,ht.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Je([ht.sprite,ht.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Je([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Je([ht.lights,ht.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};qd.physical={uniforms:Je([qd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var ov=new wt;ov.set(-1,0,0,0,1,0,0,0,1);var gT={[vh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};var _T=new Float32Array(16),xT=new Float32Array(9),vT=new Float32Array(4);var yT={[vh]:"Linear",[yh]:"Reinhard",[Sh]:"Cineon",[Mh]:"ACESFilmic",[Th]:"AgX",[wh]:"Neutral",[bh]:"Custom"};var ST={[md]:"SHADOWMAP_TYPE_PCF",[gd]:"SHADOWMAP_TYPE_VSM"};var MT={[Td]:"ENVMAP_MODE_REFRACTION"};var bT={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};var av=new wt;av.set(-1,0,0,0,1,0,0,0,1);var TT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Tn=a=>Math.min(255,Math.max(0,a)),Ut=(a,t)=>Math.exp(-a*a/(t*t));var zh=new Map;function cv(a){if(zh.has(a))return zh.get(a);let t=new Uint32Array(256*256);for(let e=0;e<256;e++)for(let n=0;n<256;n++){let i=n/127.5-1,s=e/127.5-1,r=Math.sqrt(Math.max(0,1-i*i-s*s)),o=Math.max(0,.55*r-.56*i+.62*s),l=Math.max(0,-.65*i+.68*s+.32*r),c=Math.max(0,i*.93+s*.24-.16*r),h=Ut(i+.47+.16*s,.29)*Ut(s-.24,.95),f=Ut(i+.18,.54)*Ut(s-.6,.33),d=Ut(i-.81+s*.09,.085)*Ut(s-.08,.87),u=(1-r)**3,p=Ut(s-.82,.18),m=Ut(i+.42+.09*s,.055)*Ut(s-.16,.73),g=h*29+f*25+d*78+p*36+u*21+m*21,_=(E,b,w)=>1/(1+Math.exp((Math.abs(E)-b)/w)),v=_(i+.39+.18*s,.105,.018)*_(s-.16,.52,.04),S=_(i-.77+.13*s,.048,.012)*_(s-.12,.78,.06),x=Ut(i+.91,.04)*Ut(s,.59),M,C,y;if(a==="ABS"||a==="silicone"){let E=.54*r-.62*i+.58*s,b=Math.sqrt(Math.max(0,(E+.61)/1.61)),w=186+b*58+s*9+7*c-6*u,L=6*h+f*4+Ut(i-.86+s*.09,.21)*Ut(s,.85)*11+x*3,A=a==="silicone"?132+b*51+6*s:Math.min(252,w+L);M=A-1+b,C=A,y=A+2-2*b}else if(a==="alloy"||a==="reflector"){let E=i*.78+s*.69,b=26+v*84+S*148+x*109+o*49+g*1.21+Ut(E+.52,.088)*113+Ut(E-.43,.15)*105+Ut(s+.67,.048)*105+Ut(E+.74,.02)*75;M=b*.95,C=b,y=b*1.07+9}else if(a==="graphite"||a==="rubber"||a==="ink"){let E=a==="graphite"?1:a==="ink"?.23:.44,b=(20+o*23+v*11+S*30+x*19+g*.32+m*5+u*27)*E;M=b,C=b+2,y=b+6+d*11}else if(a==="optical"){let E=Math.sqrt(i*i+s*s),b=Ut(E-.65,.14),w=Ut(E-.4,.052),L=Ut(i*.53+s-.42,.092)*Ut(i+.3,.32),A=Ut(i*.62+s+.53,.045)*Ut(i-.21,.33),j=Ut(i+.22,.061)*Ut(s-.25,.058);M=4+b*12+L*105+A*112+j*215,C=7+b*54+L*185+w*38+A*54+j*238,y=15+b*96+L*216+w*35+A*174+j*253}else if(a==="cell"){let E=4+o*6+f*18+h*8+p*25+d*28;M=E,C=E+8,y=E+20}else if(a==="brass"||a==="emitter"){let E=a==="brass"?108+o*99+g:194+o*42+g;M=E+19,C=E*.87,y=E*.49}else a==="sensor"?(M=34+f*39,C=62+g,y=84+g):(M=8+g*.2,C=36+o*24,y=38+g*.22);t[e*256+n]=255<<24|Tn(y)<<16|Tn(C)<<8|Tn(M)}return zh.set(a,t),t}function Yd(a){let t=a.getContext("2d",{alpha:!0});a.dataset.engine="cpu";let e=document.createElement("canvas"),n=e.getContext("2d"),i=1,s,r,o,l,c,h,f,d,u=document.createElement("canvas");u.width=320,u.height=64;let p=u.getContext("2d");p.fillStyle="white",p.font="bold 56px Arial",p.textAlign="center",p.fillText("ANBIUX",160,53);let m=p.getImageData(0,0,320,64).data,g=new wt,_=new WeakMap;function v(x,M){let C=x.geometry,y=C.attributes.position.array,E=C.attributes.normal.array,b=C.index?.array,w=x.matrixWorld.elements,L=g.getNormalMatrix(x.matrixWorld).elements,A=_.get(C);A||(A=new Float32Array(y.length*2),_.set(C,A));let j=x.material.name,X=cv(j),N=j==="ABS",$=j==="graphite",V=x.name==="GEO-call-label",ut=V||x.name==="GEO-wordmark",ft=j==="optical",T=j==="cell";for(let ot=0,pt=0;ot<y.length;ot+=3,pt+=6){let xt=y[ot],U=y[ot+1],tt=y[ot+2];A[pt]=o/2+(xt*w[0]+U*w[4]+tt*w[8]+w[12])*M,A[pt+1]=l/2-(xt*w[1]+U*w[5]+tt*w[9]+w[13])*M,A[pt+2]=xt*w[2]+U*w[6]+tt*w[10]+w[14],xt=E[ot],U=E[ot+1],tt=E[ot+2];let I=xt*L[0]+U*L[3]+tt*L[6],z=xt*L[1]+U*L[4]+tt*L[7],nt=xt*L[2]+U*L[5]+tt*L[8],J=1/Math.sqrt(I*I+z*z+nt*nt||1);I*=J,z*=J,nt*=J,A[pt+3]=I,A[pt+4]=z,A[pt+5]=nt}let Z=b?b.length:y.length/3,dt=s.data;for(let ot=0;ot<Z;ot+=3){let pt=6*(b?b[ot]:ot),xt=6*(b?b[ot+1]:ot+1),U=6*(b?b[ot+2]:ot+2),tt=A[pt],I=A[pt+1],z=A[xt]-tt,nt=A[xt+1]-I,J=A[U]-tt,et=A[U+1]-I,G=z*et-nt*J;if(G>=-1e-5)continue;let P=Math.max(0,Math.ceil(Math.min(tt,A[xt],A[U]))),H=Math.min(o-1,Math.floor(Math.max(tt,A[xt],A[U]))),F=Math.max(0,Math.ceil(Math.min(I,A[xt+1],A[U+1]))),R=Math.min(l-1,Math.floor(Math.max(I,A[xt+1],A[U+1]))),q=et/G,W=-nt/G;for(let k=F;k<=R;k++){let st=((P-tt)*et-(k-I)*J)/G,gt=((k-I)*z-(P-tt)*nt)/G,rt=k*o+P;for(let at=P;at<=H;at++,st+=q,gt+=W,rt++){let it=1-st-gt;if(st<-5e-5||gt<-5e-5||it<-5e-5)continue;let Y=it*A[pt+2]+st*A[xt+2]+gt*A[U+2];if(Y<=r[rt])continue;r[rt]=Y;let yt=it*A[pt+3]+st*A[xt+3]+gt*A[U+3],vt=it*A[pt+4]+st*A[xt+4]+gt*A[U+4];h[rt]=yt*127,f[rt]=vt*127;let B=X[(127.5+vt*127.4|0)*256+(127.5+yt*127.4|0)];if(j==="diffuser"||j==="opal"){let K=it*y[pt/2]+st*y[xt/2]+gt*y[U/2],O=it*y[pt/2+1]+st*y[xt/2+1]+gt*y[U/2+1],Q=Math.sqrt(K*K+O*O),St=c[rt],bt=j==="opal",qt=Ut(yt+.205,.163)*Ut(vt-.246,.113)*121+Ut(Q-.82,.089)*47,Zt=.64-.29*Q,Ee=(1-Zt)*(180+50*vt)+qt;B=4278190080|Tn((St&255)*Zt+Ee+9)|Tn((St>>8&255)*Zt+Ee+6)<<8|Tn((St>>16&255)*Zt+Ee+(bt?9:-11))<<16}if(N||$){let K=(at-o*.5)/M,O=(l*.5-k)/M,Q=yt+.21*vt+.16*K+.09*O-.09*Y,St=Math.max(0,1-Math.abs(Q+.16)*8),bt=Math.max(-1,Math.min(1,O*.48+K*.2)),qt=$?26*St*St+bt*8:bt*3;B=4278190080|Tn((B&255)+qt)|Tn((B>>8&255)+qt)<<8|Tn((B>>16&255)+qt*1.06)<<16}if(T||ft||ut){let K=it*y[pt/2]+st*y[xt/2]+gt*y[U/2],O=it*y[pt/2+1]+st*y[xt/2+1]+gt*y[U/2+1];if(ut){let Q=it*y[pt/2+2]+st*y[xt/2+2]+gt*y[U/2+2],St=O-(V?.182:0),bt=V?465:343;if(Q>.8&&Math.abs(K)<159/bt&&Math.abs(St)<31/bt){let qt=160+K*bt|0,Zt=32-St*bt|0;m[4*(qt+Zt*320)+3]>95&&(B=4286674799)}}else if(T){let Q=Math.abs(K*2.7-Math.round(K*2.7)),St=Math.abs(O*18-Math.round(O*18)),bt=Math.max(0,1-Math.abs(K+O*.37+w[12]*.48+w[2]*.36)*4),qt=(Q<.009?34:St<.12?7:0)+Math.floor(bt*bt*49);B+=qt*65793}else{let Q=Math.hypot(K,O),St=Ut(Q-.88,.025)*44+Ut(Q-.75,.012)*35,bt=Ut(Q-.44,.084)*(1-O)*.72+Ut(Q-.28,.02)*.49,qt=Ut(yt+.29,.13)*Ut(vt-.24-.37*yt,.039)*197,Zt=Ut(vt+.32-.49*yt,.072)*Ut(yt-.18,.19),Ee=Q<.22?.21:.61,An=qt+St;B=4278190080|Tn((B&255)*Ee+An+bt*8+Zt*108)|Tn((B>>8&255)*Ee+An+bt*45+Zt*51)<<8|Tn((B>>16&255)*Ee+An+bt*64+Zt*150)<<16}}c[rt]=B}}}}function S(x){let M=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,-.707],[-.707,.707],[.707,-.707]],C=[];for(let E=0;E<(d?24:4);E++){let b=M[E%8],w=x*(E<8?.046:E<16?.117:.224),L=Math.round(b[0]*w),A=Math.round(b[1]*w);C.push([L+A*o,L/x,-A/x,x/w])}let y=s.data;for(let E=0;E<o*l;E++){let b=r[E];if(b===-1/0)continue;let w=h[E]/127,L=f[E]/127,A=Math.sqrt(Math.max(0,1-w*w-L*L)),j=0;for(let V=0;V<C.length;V++){let ut=C[V],ft=r[E+ut[0]]-b;if(ft<-.25||ft>.85||!Number.isFinite(ft))continue;let T=ft*A+ut[1]*w+ut[2]*L;T>.006&&(j+=Math.min(1,(T-.006)*ut[3])*(1-Math.abs(ft)*1.1))}let X=1-Math.min(.385,j*(d?.021:.117)),N=E*4,$=d?((Math.imul(E^E>>>11,19239653)>>>22&7)-3.5)*.36:0;y[N]=y[N]*X+$,y[N+1]=y[N+1]*X+$,y[N+2]=y[N+2]*(X*.94+.06)+$}}return{getPixelRatio:()=>i,setPixelRatio:x=>i=x,setSize(x,M){o=Math.max(1,Math.floor(x*i)),l=Math.max(1,Math.floor(M*i));let C=Math.min(devicePixelRatio,i);a.width=Math.floor(x*C),a.height=Math.floor(M*C),o>a.width&&(e.width=o,e.height=l),s=t.createImageData(o,l),r=new Float32Array(o*l),c=new Uint32Array(s.data.buffer),h=new Int8Array(o*l),f=new Int8Array(o*l)},render(x,M,C){d=C,x.updateMatrixWorld(!0),s.data.fill(0),r.fill(-1/0);let y=l/(M.top-M.bottom);x.traverseVisible(E=>{E.isMesh&&v(E,y)}),S(y),o>a.width?(n.putImageData(s,0,0),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",t.drawImage(e,0,0,a.width,a.height)):t.putImageData(s,0,0)},dispose(){s=r=null}}}var yo=new D;function wn(a,t,e,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let c=.5*r/(r+o),h=1-yo.angleTo(a)/l;return Math.sign(yo[e])===1?h*c:o/(r+o)+c+c*(1-h)}var ul=class a extends ro{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new D,g=.5/r;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*s,f[_+1]=h.y*Math.sign(l.y)+c.y*s,f[_+2]=h.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),u[v+0]=wn(m,c,"z","y",s,n),u[v+1]=1-wn(m,c,"y","z",s,e);break;case 1:m.set(-1,0,0),u[v+0]=1-wn(m,c,"z","y",s,n),u[v+1]=1-wn(m,c,"y","z",s,e);break;case 2:m.set(0,1,0),u[v+0]=1-wn(m,c,"x","z",s,t),u[v+1]=wn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),u[v+0]=1-wn(m,c,"x","z",s,t),u[v+1]=1-wn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),u[v+0]=1-wn(m,c,"x","y",s,t),u[v+1]=1-wn(m,c,"y","x",s,e);break;case 5:m.set(0,0,-1),u[v+0]=wn(m,c,"x","y",s,t),u[v+1]=1-wn(m,c,"y","x",s,e);break}}static fromJSON(t){return new a(t.width,t.height,t.depth,t.segments,t.radius)}};function Zd(a){let t=a?Yd(a):null,e=new eo,n=new xo(-3,3,3,-3,.1,100);n.position.set(0,0,15);function i(I,z,nt,J){let et=new go({color:z,metalness:nt,roughness:J});return et.name=I,et}let s=i("ABS",16448248,0,.49),r=i("alloy",11252157,1,.26),o=i("graphite",2237482,0,.27),l=i("rubber",1052951,0,.52),c=i("board",1195065,0,.42),h=i("brass",11770207,1,.26),f=i("sensor",2509206,0,.2),d=i("optical",1057098,0,.075),u=i("emitter",16768896,0,.27),p=i("reflector",14606312,1,.14),m=i("cell",1055795,0,.22),g=i("ink",526864,0,.15),_=i("silicone",9805738,0,.5),v=i("diffuser",16776170,0,.21),S=i("opal",15988215,0,.18);for(let I of[v,S])I.transparent=!0,I.opacity=.43,I.depthWrite=!1;let x=new Map,M=(I,z)=>(x.has(I)||x.set(I,z()),x.get(I)),C,y=[],E,b;function w(I,z=0,nt=0,J=0,et="assembly"){let G=new to;return G.name="GEO-"+et,I.add(G),G.position.set(z,nt,J),G}function L(I,z,nt,J,et,G){let P=new so(z,nt);return P.position.set(J,et,G),I.add(P),P}function A(I,z,nt,J,et,G,P,H,F=.04){return L(I,M([z,nt,J,F].join(),()=>new ul(z,nt,J,z>.5?3:1,F)),et,G,P,H)}function j(I,z,nt,J,et,G,P,H,F){let R=M("profile"+[z,nt,J,et],()=>{let q=new ps,W=z/2-J,k=nt/2-J;return q.absarc(W,-k,J,-Math.PI/2,0),q.absarc(W,k,J,0,Math.PI/2),q.absarc(-W,k,J,Math.PI/2,Math.PI),q.absarc(-W,-k,J,Math.PI,Math.PI*1.5),q.closePath(),new rr(q,{depth:et,curveSegments:14,bevelSegments:3,bevelSize:.008,bevelThickness:.008})});return L(I,R,G,P,H,F-et)}function X(I,z,nt,J,et,G,P,H){let F=L(I,M("ball",()=>new gs(1,72,46)),et,G,P,H);return F.scale.set(z,nt,J),F}function N(I,z,nt,J,et,G,P,H=!1){let F=L(I,M("d"+z+":"+nt,()=>{if(z<.16)return new nr(z,z,nt,20);let R=Math.min(z*.083,nt*.29,.072),q=[new ct(0,-nt/2)];for(let W of[-1,1])for(let k=0;k<=5;k++){let st=(k/5+(W===-1?-1:0))*Math.PI/2;q.push(new ct(z-R+R*Math.cos(st),W*(nt/2-R)+R*Math.sin(st)))}return q.push(new ct(0,nt/2)),new or(q,z>.42?72:40)}),J,et,G,P);return H||(F.rotation.x=Math.PI/2),F}function $(I,z,nt,J,et,G,P){return L(I,M("t"+z+":"+nt,()=>new mo(z,nt,8,z>.25?64:24)),J,et,G,P)}function V(I,z,nt,J,et=0){return y.push([I,I.position.clone(),new D(z,nt,J),et,I.name]),I}function ut(I,z,nt,J,et=0,G=0,P=0){return L(I,M(z,()=>new or(nt.map(H=>new ct(...H)),96)),J,et,G,P)}function ft(I,z,nt,J,et){let G=M("cheek"+[z,nt,J,et],()=>{let H=[],F=[];for(let rt=0;rt<=30;rt++)for(let at=0;at<=44;at++){let it=2*at/44-1,Y=rt/30,yt=Math.sqrt(Math.max(0,1-it*it)),vt=nt-.049*Math.pow(Y,5)*yt-.018*Math.pow(it,10);H.push(z*vt*Math.cos(it*J),.5-Y*(et+.49*yt),vt*Math.sin(it*J));let B=rt*45+at;if(at*rt){let K=B-44-2,O=K+1,Q=B-1;F.push(...z>0?[K,O,Q,Q,O,B]:[K,Q,O,Q,B,O])}}let W=H.length/3;for(let rt=0;rt<W;rt++)H.push(H[3*rt]*.973,H[3*rt+1],H[3*rt+2]*.973);let k=F.length;for(let rt=0;rt<k;rt+=3)F.push(F[rt]+W,F[rt+2]+W,F[rt+1]+W);let st=(rt,at)=>F.push(rt,at,rt+W,at,at+W,rt+W);for(let rt=0;rt<44;rt++){let at=1350+rt;st(rt,rt+1),st(at+1,at)}for(let rt=0;rt<30;rt++){let at=rt*45;st(at+44+1,at),st(at+44,at+88+1)}let gt=new Ze;return gt.setAttribute("position",new Vt(H,3)),gt.setIndex(F),gt.computeVertexNormals(),gt});L(I,G,s,0,0,0);let P=N(I,.119,.116,_,z*(nt-.079),-.389,0);P.rotation.z=Math.PI/2}function T(I,z,nt,J,et=s){let G=new D(...z),P=new D(...nt),H=G.clone().lerp(P,.5);N(I,J,G.distanceTo(P),et,...H.toArray(),!0).quaternion.setFromUnitVectors(new D(0,1,0),P.sub(G).normalize())}function Z(I,z,nt,J,et,G,P=!0){let H=P&&["D8Q","D31","D20","A22QQ"].includes(b),F=P&&{K5:.79,K6Q:.86,A13:.78,A8:.79,D21:.72,K3:.82,A9Q:.79,K10Q:.88}[b]||1,R=Y=>P?Y/et:Y/.33,q=w(I,z,nt,J,"optics");q.scale.setScalar(et);let W=V(w(q,0,0,0,"LED carrier"),0,0,R(P?1.05:.26),.18),k=P&&b==="K10Q",st=k||P&&["A8","A13"].includes(b),gt=L(W,M("ringCarrier",()=>new ar(.43,.99,72)),st?s:o,0,0,.046),rt=V(w(q,0,0,.01,"lens seal"),0,0,R(P?1.47:.46),.115);if($(rt,.474,.033,o,0,0,.027),$(rt,.415,.031,l,0,0,.021),$(W,.969,.033,st?s:o,0,0,0),$(W,.961,.016,st?s:o,0,0,.056),P&&(b==="A8"||b==="A13"))for(let Y of[-1,1])X(W,.206,.665,.062,g,.65*Y,b==="A8"?0:-.13,.061).rotation.z=-Y*(b==="A8"?0:.17);if(k){for(let Y of[-1,1]){let yt=new Ui([-.31,0,.31].map(B=>new D((.724-.76*B*B)*Y,B,.045))),vt=L(W,M("lightCurve"+Y,()=>new Fi(yt,18,.166,24,!1)),g,0,0,0);vt.scale.z=.52;for(let B of[-.31,.31])X(W,.166,.166,.087,g,.651*Y,B,.023)}A(W,.308,.346,.062,g,0,-.706,.075,.03);for(let Y of[-1,1])N(W,.173,.062,g,.154*Y,-.706,.075)}for(let Y=0;Y<G;Y++){let yt=(Y/G+.5/G)*Math.PI*2,vt=Math.cos(yt)*.733,B=Math.sin(yt)*.733;if(P&&b==="K6Q"){let Q=-Math.PI/2+(Y-1.5)*.37;vt=.748*Math.cos(Q),B=.748*Math.sin(Q)}P&&b==="K5"&&(vt=Y?.71:-.71,B=0),P&&b==="A8"&&(vt=(Y<4?-1:1)*(Y%4===0||Y%4===3?.56:.68),B=(Y%4-1.5)*.29),P&&b==="D20"&&(vt=Y<3?-.67:.67,B=(Y%3-1)*.39),k&&([vt,B]=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]][Y],Y<6&&(vt=Math.sign(vt)*(B===0?.724:.651))),P&&b==="A13"&&(Y<3?(vt=(Y-1)*.329,B=.665):(vt=Y<6?-.695:.695,B=.12-Y%3*.272)),P&&b==="D31"&&(vt=(Y-1.5)*.342,B=.828),P&&b==="D21"&&(vt=Y<2?-.62:.62,B=Y%2?-.25:.25);let K=k?Y<6&&Y%3!==1:P&&(b==="A13"||b==="K6Q"||["K3","A9Q"].includes(b)&&[1,2,5,6].includes(Y)||b==="A8"&&(Y%4===0||Y%4===3)),O=P&&{K10Q:.134,K5:.18,D21:.187,K3:.157,A9Q:.154,A8:.135,A13:.133,K6Q:.122}[b]||.145;ot(W,vt,B,.116,O,K)}let at=V(w(q,0,0,.12,"lens barrel"),0,0,R(P?1.91:.68),.06);N(at,.483,.18,l,0,0,0),$(at,.432,.025,r,0,0,.093),N(at,.38,.12,o,0,0,.09),$(at,.33,.018,f,0,0,.16);let it=V(w(q,0,0,.28,"front glass"),0,0,R(P?2.53:.91));N(it,.316,.034,g,0,0,0),X(it,.289,.289,.183,d,0,0,.014);for(let Y=0;Y<3;Y++)$(at,.48,.009,Y===0?r:o,0,0,-.045+Y*.039);$(it,.305,.009,p,0,0,.042);for(let Y of[it,at,rt])Y.scale.setScalar(F);if((H||F<1)&&N(W,.433,.036,l,0,0,.023),P&&b==="D20"&&(N(W,.242,.09,l,0,-.445,.085),X(W,.221,.221,.05,o,0,-.445,.133)),P&&b==="D21"&&N(W,.066,.055,_,0,.8,.065),P&&b==="K6Q"){let Y=L(W,M("lamp-arc",()=>new ar(.546,.91,42,1,-2.33,1.52)),_,0,0,.062)}if(P&&b==="A8"){for(let Y=0;Y<3;Y++)A(W,.21-Y*.044,.026,.04,g,0,.81-.059*Y,.074);N(W,.079,.044,g,0,-.76,.075)}if(P&&b==="A13")for(let Y of[-1,1])N(W,.044,.046,g,Y*.18,-.68,.072);if(P&&b==="D20"&&(rt.position.z=.081,y.find(Y=>Y[0]===rt)[1].z=.081,at.position.z=.163,y.find(Y=>Y[0]===at)[1].z=.163),P&&b==="D20")for(let Y of[it,rt,at])Y.position.y=.345,y.find(yt=>yt[0]===Y)[1].y=.345,Y.scale.setScalar(.56)}function dt(I,z,nt,J,et){I=V(w(I,z,nt,J,"fastener"),0,0,et*5.8),z=nt=J=0,N(I,et*.39,et*2.8,r,0,0,-et*1.4),N(I,et,.018,l,z,nt,J),N(I,et*.76,.021,r,z,nt,J+.006),A(I,et*1.01,et*.2,.008,g,z,nt,J+.017,.001).rotation.z=.61,A(I,et*.2,et*1.01,.008,g,z,nt,J+.017,.001).rotation.z=.61}function ot(I,z,nt,J,et,G=!1){let P=w(I,z,nt,J,"reflector");P.scale.setScalar(et),N(P,1,.32,g,0,0,0),$(P,.82,.095,p,0,0,.152),N(P,.72,.21,r,0,0,.136),$(P,.56,.076,p,0,0,.24),N(P,.52,.072,G?_:u,0,0,.236),N(P,.3,.07,G?o:s,0,0,.289),A(P,.24,.24,.06,G?_:u,0,0,.329,.023),X(P,.831,.831,.256,G?S:v,0,0,.189)}function pt(I,z,nt,J,et){let G=V(w(C,I*z,nt,J,"antenna"),I*.64,.27,-.27,.13);X(G,.088,.09,.088,s,0,.004,0),z>.9&&(N(G,.088,.19,s,-I*.072,.004,0).rotation.z=Math.PI/2,N(G,.049,.012,_,I*.028,.004,0).rotation.z=Math.PI/2,N(G,.037,.014,s,I*.031,.004,0).rotation.z=Math.PI/2),z<.9&&(A(G,.403,.169,.196,s,-I*.146,.036,0,.074),N(G,.083,.331,s,0,.23,0,!0)),N(G,.069,et,s,0,et/2,0,!0),X(G,.069,.074,.069,s,0,et,0),N(G,.088,.217,s,0,.11,0,!0),N(G,.076,.023,_,0,.231,0,!0),N(G,.08,.045,s,0,.254,0,!0)}function xt(I){C&&e.remove(C),C=w(e),y=[],b=I;let z=I.startsWith("D"),nt=I==="K5",J=I==="K6Q",et=I==="A8"||I==="A13",G=I==="A22QQ",P=["A13","A8","K3","D31","D21"].includes(I),H=!P&&!nt,F=V(w(C,0,0,0,"housing"),0,nt?0:.78,nt?-1.054:0,.23);if(E=V(w(C,0,J?-1.095:I==="D31"?-1.075:G?-1.015:-1.045,0,"tilting head"),0,-.24,0),nt){let W=M("indoor-window",()=>{let it=[],Y=[];for(let B=0;B<=128;B++){let K=-.146+1.959*B/128,O=.966*Math.sqrt(1-Math.pow(Math.max(0,K-.906)/.908,2)),Q=Math.max(0,K-.941),St=Math.asin(Math.min(.98,Math.sqrt(Math.max(0,.612**2-Q*Q))/O));for(let bt=0;bt<=96;bt++){let qt=St+(Math.PI*2-2*St)*bt/96;it.push(O*Math.sin(qt),K,O*Math.cos(qt));let Zt=B*97+bt;B*bt&&Y.push(Zt-96-2,Zt-96-1,Zt-1,Zt-1,Zt-96-1,Zt)}}let vt=new Ze;return vt.setAttribute("position",new Vt(it,3)),vt.setIndex(Y),vt.computeVertexNormals(),vt});L(F,W,s,0,0,0),N(F,.054,.006,s,0,1.812,0,!0);let k=V(w(C,0,-.6,0,"call button pedestal"),0,-.78,0,.12);ut(k,"flared foot",[[0,-.414],[.925,-.414],[.966,-.404],[.989,-.378],[.992,-.335],[.957,.36],[.95,.398],[.932,.411],[0,.411]],s).name="GEO-call-label",N(k,.962,.068,o,0,.425,0,!0),N(k,.948,.045,_,0,-.415,0,!0),j(k,.169,.286,.084,.036,_,0,-.164,.99),j(k,.15,.263,.074,.034,s,0,-.164,.998);let st=new ds(new D(-.04,-.117,1.01),new D(-.03,-.186,1.01),new D(.038,-.208,1.01));L(k,M("handset",()=>new Fi(st,14,.011,8,!1)),_,0,0,0);for(let it of[0,1])X(k,.019,.017,.009,_,...st.getPoint(it).toArray());E.position.y=.802;let gt=y.find(it=>it[0]===E);gt[1].y=.802,gt[2].set(0,0,.14);let rt=V(w(E,0,0,0,"indoor face"),0,0,.821,.256),at=M("window-sill",()=>new nr(.969,.967,.61,72,1,!0,-.696,1.392));L(rt,at,s,0,-.642,0),j(rt,1.274,1.559,.618,.37,s,0,-.032,1.008),j(rt,1.173,1.456,.579,.082,o,0,-.032,1.028),N(rt,.558,.053,g,0,.113,1.046),Z(E,0,.113,1.095,.538,2)}else{let W=et?I==="A13"?2.28:2.52:I==="A9Q"?1.84:I==="K10Q"?1.72:1.57,k=V(w(C,0,.361,-W,"wall plate"),0,0,-1.22,.01);j(k,1.306,1.274,.181,.178,s,0,0,.089);for(let O of[-.5,.5])for(let Q of[-.414,.414])j(k,.119,.223,.057,.016,_,O,Q,.099),dt(k,O,Q-.036,.105,.047);if(et||I==="A9Q"){let O=W-.814,Q=new ps;Q.moveTo(0,-.411),Q.lineTo(0,.548),Q.lineTo(O,.548),Q.lineTo(O,.24),Q.bezierCurveTo(O*.52,.229,.36,.104,.137,-.366),Q.closePath();let St=L(k,M("mouldedArm"+O,()=>new rr(Q,{depth:.51,bevelSegments:6,bevelSize:.051,bevelThickness:.051})),s,.255,0,.091);St.rotation.y=-Math.PI/2,A(k,.682,.866,.227,s,0,.066,.158,.109),A(k,.677,.413,.427,s,0,.351,O,.144)}else{let O=J?.379:.075;A(k,.626,J?.341:.453,W-.73,s,0,O,(W-.73)/2+.079,.132),A(k,.789,.686,.249,s,0,O,.13,.117),A(k,.732,.512,.283,s,0,O,W-.914,.12)}if(et||I==="A9Q"){let O=V(w(F,0,0,0,"moulded dome"),0,.59,-.11,.18);if(L(O,M("a8-top",()=>new gs(1,64,32,0,2*Math.PI,0,Math.PI*.5)),s,0,.21,0).scale.y=I==="A9Q"?.855:1.03,N(F,1,.39,s,0,.07,0,!0),N(O,1.002,.009,_,0,.263,0,!0),N(F,1.013,.034,s,0,-.115,0,!0),et){let Q=Array.from({length:49},(St,bt)=>new D(0,.21+1.03*Math.sin(bt*Math.PI/48),Math.cos(bt*Math.PI/48)));L(O,M("mould-seam",()=>new Fi(new Ui(Q),64,.006,8,!1)),_,0,0,0)}}else{let O=I==="K3"?1.093:I==="D31"?.872:I==="D21"?.86:I==="K10Q"?1.103:I==="D20"?1.229:1.15,Q=ut(F,"case"+O,[[.619,-O/2+.03],[.628,-O/2],[.95,-O/2],[.981,-O/2+.025],[.985,-O/2+.07],[.985,O/2-.055],[.979,O/2-.02],[.939,O/2],[.62,O/2],[.619,-O/2+.03]],s,0,O/2-.155,0);["K3","D8Q","D21","D31"].includes(I)&&(Q.name="GEO-wordmark"),!z&&I!=="K3"&&($(F,.985,.005,_,0,.86,0).rotation.x=Math.PI/2);let St=V(w(F,0,O-.077,0,"top cap"),0,z?1.04:.52,0,.015);N(St,.665,.154,s,0,0,0,!0),N(St,.585,.04,_,0,-.078,0,!0);for(let bt of[-.51,.51])for(let qt of[-.32,.32])N(St,.024,.014,r,bt,.066,qt,!0);N(F,.962,.042,_,0,-.15,0,!0),N(F,.941,.041,s,0,-.184,0,!0)}if(!J)for(let O of[-1,1])pt(O,et?.587:1.031,.294,et?-W+.294:I==="D8Q"?-.438:-.252,et?2.16:I==="D31"?1.94:I==="D8Q"?O===1?1.28:1.81:z?1.42:I==="A9Q"?2.06:I==="K3"?2.09:1.83);if(H)if(G){N(F,1.039,.79,o,0,.45,0,!0),N(F,1.096,.144,s,0,.901,0,!0);for(let O of[-1,1]){let Q=V(w(F,O*.55,.45,.914,"angled optic"),O*.36,0,.4,.12);Q.rotation.y=O*.49,A(Q,.966,.65,.22,g,0,0,.014,.103),Z(Q,.154*O,0,.145,.242,0,!1);for(let St of[-1,1])ot(Q,-O*.243,St*.132,.137,.124)}}else if(J){N(F,1.012,.839,o,0,.441,0,!0),N(F,1.04,.135,s,0,.922,0,!0);for(let O of[-.59,.59])N(F,.194,.08,r,O,.46,.843),$(F,.151,.056,s,O,.46,.892),X(F,.202,.202,.052,v,O,.46,.896),A(F,.39,.09,.06,o,O,.46,.918);Z(F,0,.47,1,.35,0,!1)}else if(I==="D8Q"){let O=V(w(F,.115,1.56,.882,"aux camera pod"),0,.36,.43);A(O,.288,.215,.422,s,0,-.512,-.111,.084),N(O,.605,.62,s,0,0,0),$(O,.511,.051,s,0,0,.32),X(O,.158,.158,.1,g,0,-.201,.323),Z(O,0,.148,.344,.154,0,!1)}else{let O=V(w(F,0,.48,1.14,"upper window"),0,0,.49,.24),Q=I==="A9Q";if(O.rotation.x=Q?.21:0,I==="K10Q"&&O.scale.set(.953,1.043,1),Q&&O.scale.set(.94,.914,1),Q&&(O.position.z=1.21,y[y.length-1][1].z=1.21),A(F,1.43,.94,.6,s,0,.48,.81,.164),Q){let St=A(F,1.405,.94,.225,s,0,.487,1.062,.11);St.rotation.x=.21}I==="D20"&&(N(O,.323,.15,o,0,.39,-.03),N(O,.189,.07,l,0,.423,.051),O.scale.x=.935);for(let St of[-.585,.585])for(let bt of[-.35,.35])dt(O,St,bt,.017,.032);A(O,1.332,.862,.206,g,0,0,-.095,.102),A(O,1.358,.882,.208,_,0,0,-.111,.104);for(let St of[-.436,.436])for(let bt of[.305,.648])ot(O,St,bt-.48,.042,.126);Z(O,0,0,.02,I==="D20"?.195:.224,0,!1)}for(let O of[-1,1]){let Q=V(w(F,0,-.65,0,"side pivot"),.59*O,-.06,0,.04);ft(Q,O,J?.971:G?.954:.956,J?.63:I==="D31"?.562:et?.54:.561,J?1.055:et?.94:.969)}let st=ut(F,"swivel lip",[[.835,-.066],[.914,-.064],[.941,-.039],[.947,.061],[.829,.061],[.835,-.066]],s,0,-.184,0),gt=V(w(E,0,0,0,"gimbal shell"),0,0,-1.35,.075),rt=J?.822:.848,at=M("open"+rt,()=>new gs(.847,96,56,0,Math.PI*2,rt,Math.PI-rt));L(gt,at,J||I==="D31"?o:s,0,0,0).rotation.x=Math.PI/2;let it=.847*Math.sin(rt),Y=.847*Math.cos(rt);$(gt,it,.014,J?o:s,0,0,Y);let yt=V(w(E,0,0,Y+.06,"retainer"),0,0,.652,.203),vt=J||I==="D31"?o:s;N(yt,it-.013,.116,vt,0,0,-.009),N(yt,it-.055,J||I==="D31"?.084:.138,vt,0,0,J||I==="D31"?.026:.068),!J&&I!=="D31"&&$(yt,it-.073,.012,vt,0,0,.135);let B=V(w(E,0,0,0,"face insert"),0,0,.785,.193);for(let O=-2;O<=2;O++)A(gt,.035,.128,.024,l,O*.092,-.687,.504-O*O*.009,.011).rotation.x=-.91;if(G){let O=V(w(E,0,-.34,.897,"flood light"),0,-.41,1.092,.116);A(O,1.022,.414,.071,o,0,0,0);for(let Q=-3;Q<=3;Q++)for(let St of[-1,0,1])A(O,.122,.124,.034,p,Q*.136,St*.126,.037,.012),A(O,.063,.066,.017,u,Q*.136,St*.126,.059,.007);A(B,.891,.383,.184,g,0,.128,.824,.091)}let K={A22QQ:.194,K10Q:.586,K6Q:.587,D31:.293,D21:.701,K3:.634,A9Q:.691,A8:.661,A13:.651,D20:.694,D8Q:.164}[I]||.613;if(et)for(let O of[-.35,.35])A(B,.049,.293,.015,o,O,-.424,.793);if(I==="D8Q"&&(X(B,.151,.151,.133,g,0,.254,.873),A(B,.775,.296,.142,o,0,-.159,.882,.071),$(B,.544,.035,s,0,0,.855)),J&&(N(B,.56,.164,o,0,0,.781),$(B,.521,.01,l,0,0,.808),$(B,.487,.012,r,0,0,.85)),I==="D31"){A(B,1.227,1.393,.218,o,0,-.016,.776,.25),A(B,.793,.327,.052,l,0,-.43,.903,.025);let O=V(w(E,0,.423,.89,"four lamp rail"),0,.47,1.018,.12);for(let Q=0;Q<4;Q++)A(O,.149,.18,.064,_,(Q-1.5)*.178,0,.016,.03),A(O,.091,.119,.042,u,(Q-1.5)*.178,0,.061,.019);N(B,.028,.052,f,.451,-.455,.91)}Z(E,0,G?.129:I==="D8Q"?-.157:0,G?.927:J?.873:I==="D31"?.906:I==="D8Q"?.965:.832,K,{A22QQ:0,A13:9,D21:4,K6Q:4,D31:0,D8Q:0,D20:6}[I]??8)}let R=V(w(E,0,G?.129:I==="D8Q"?-.157:I==="D20"?.239:nt?.113:0,nt?.419:.301,"sensor board"),0,0,.495,.39);R.scale.setScalar(I==="D20"?.612:.734),A(R,.85,.84,.06,c,0,0,0),A(R,.42,.42,.068,l,0,0,.04),A(R,.28,.28,.045,f,0,0,.09);for(let W=0;W<8;W++)for(let k of[-1,1])A(R,.04,.074,.012,h,(W-3.5)*.087,k*.338,.035,.003);let q=V(w(E,0,0,.017,"processor"),0,0,.318,.36);q.scale.setScalar(.858),A(q,.72,.7,.055,c,0,0,0),A(q,.42,.42,.08,o,0,0,.06);for(let W=0;W<6;W++)A(q,.03,.14,.018,h,(W-2.5)*.09,.245,.05);if(I!=="D20"){let W=V(w(E,0,-.336,-.116,"memory slot"),0,-.841,0,.58);for(let st of[-1,1])A(W,.453,.016,.422,r,0,.051*st,0,.003),A(W,.033,.089,.42,r,.206*st,0,0,.003);let k=V(w(W,0,0,0,"microSD"),0,0,.735,.812);A(k,.315,.04,.398,o,0,0,.11);for(let st=0;st<6;st++)A(k,.029,.012,.13,h,(st-2.5)*.044,.024,.085)}if(z){let W=V(w(F,0,.344,0,"battery module"),0,.832,0,.423);for(let it of[-.21,0,.21])N(W,.098,.63,c,it,0,0,!0),N(W,.077,.062,h,it,.314,0,!0);let k=V(w(C,0,2.451,-.32,"solar array"),0,1.74,-.78),st=I==="D20"?[3.37,1.93]:I==="D21"?[2.92,1.63]:I==="D8Q"?[2.49,2.16]:[1.816,2.867];k.rotation.x=I==="D20"?-.79:I==="D8Q"?-.35:-.85;let[gt,rt]=st;A(k,gt,rt,.105,r,0,0,0,.047),A(k,gt-.044,rt-.044,.057,g,0,0,.036,.024),A(k,gt-.11,rt-.11,.016,m,0,0,.065,.007),A(k,.51,.51,.19,s,0,0,-.124,.07);for(let it of[-1,1])A(k,.061,.29,.25,_,.125*it,0,-.26);N(k,.091,.414,r,0,0,-.32).rotation.set(0,0,Math.PI/2);let at=V(w(C,0,0,0,"panel hinge"),0,1.54,-1.44,.051);if(I==="D31"||I==="D8Q"){let it=I==="D31";k.position.set(it?-2.156:1.884,it?1.324:1.176,it?-.74:-1.724),k.rotation.x=it?-.293:-.411,k.rotation.y=it?.131:.192;let Y=y.find(O=>O[0]===k);Y[1].copy(k.position),Y[2].set(0,0,0);let yt=it?-1:1;at.position.set(0,0,0),y.find(O=>O[0]===at)[2].set(0,0,0);let vt=new D(0,0,-.32).applyEuler(k.rotation).add(k.position).toArray(),B=[yt*1.28,.51,-1.759],K=y.find(O=>O[4]==="GEO-wall plate")[0];K.add(k,at);for(let O of[at,k])y.find(Q=>Q[0]===O)[1].sub(K.position);T(at,[yt*.397,.51,-1.575],B,.074),T(at,B,vt,.077),X(at,.105,.105,.105,s,...B)}else{let it=new D(0,0,-.32).applyEuler(k.rotation).add(k.position).toArray();T(at,[0,.696,-1.565],[0,1.905,-1.565],.096),T(at,[0,1.905,-1.565],it,.092),X(at,.124,.124,.124,s,0,1.905,-1.565)}}if(!z&&!nt){let W=w(F,0,0,0,"power lead"),k=new Ui([[0,.257,-.93],[.019,.206,-1.014],[.07,.047,-1.066],[.169,.019,-1.076]].map(st=>new D(...st)));L(W,M("cable",()=>new Fi(k,32,.024,10,!1)),s,0,0,0),N(W,.046,.152,s,.216,.018,-1.076,!0).rotation.z=Math.PI/2}}function U(I){return I.startsWith("D")?.22:0}function tt(I,z,nt=!1){z!==b&&xt(z);let{turn:J,scale:et,explode:G,tilt:P,lift:H,yaw:F}=I;C.rotation.set(P,J,0),E.rotation.y=z==="K5"?0:vo.clamp(F,-.17,.17),C.position.x=(z==="D8Q"?-.845:z==="D31"?.822:0)*Math.cos(J)*(1-G),C.position.y=H-U(z)*G-(z==="K5"?.46:z==="D31"||z==="D8Q"?.26:z.startsWith("D")?.56:.105);for(let[st,gt,rt,at,it]of y){let Y=it.includes("fastener")?.33:it.includes("gimbal shell")?.535:it.includes("wall plate")?.45:it.includes("side pivot")?.42:it.includes("memory slot")?.86:it.includes("front glass")?.69:it.includes("barrel")?.8:it.includes("lens seal")?.89:1,yt=at,vt=vo.clamp((G-yt)/(Y-yt),0,1),B=vt*vt*(3-2*vt);st.position.copy(gt).addScaledVector(rt,B),z==="K5"&&it.includes("memory slot")&&(st.position.z+=vo.smoothstep(G,.311,.583)*.644),it.includes("fastener")&&(st.rotation.z=B*Math.PI*3)}if(!t)return;let R=a.clientWidth,q=a.clientHeight;if(!R||!q)return;let W=nt?Math.min(3,1560/Math.max(R,q)):Math.min(1.5,720/Math.max(R,q));(t.getPixelRatio()!==W||a.width!==Math.floor(R*Math.min(W,devicePixelRatio))||a.height!==Math.floor(q*Math.min(W,devicePixelRatio)))&&(t.setPixelRatio(W),t.setSize(R,q,!1));let k=(innerWidth>760?1.23:1)*(z==="A8"||z==="A13"||z==="K3"?1.095:z==="A9Q"?1.05:1)*(1+G*(z==="K5"?.87:z==="D31"||z==="D8Q"?.245:.15))*(z==="K5"?3.55:z.startsWith("D")?6.06:5.16)/et*Math.max(1,q/R*.89);n.top=k/2,n.bottom=-k/2,n.right=k*R/q/2,n.left=-n.right,n.updateProjectionMatrix(),t.render(e,n,nt)}return{draw:tt,modelRoot:()=>C,dispose(){x.forEach(I=>I.dispose()),[s,r,o,l,c,h,f,u,p,g,_,d,m,v,S].forEach(I=>I.dispose()),t?.dispose()}}}Rs.registerPlugin(Et);var fl=matchMedia("(prefers-reduced-motion: reduce)"),En;function Jd(){En?.destroy(),En=null,!fl.matches&&!hv()&&matchMedia("(pointer:fine)").matches&&(En=new Gf({lerp:.135,smoothWheel:!0,anchors:!0,autoRaf:!0}),En.on("scroll",Et.update))}function hv(){return!!window.Shopify?.designMode}Jd();function Kd(a){let t=a.querySelector(".motion");if(!t||t.dataset.on)return;t.dataset.on="1";let e=U=>a.querySelector(U),n=U=>[...a.querySelectorAll(U)],i=n(".model"),s=n(".motion-steps button"),r=e(".screen"),o=e(".motion-steps i"),l=e(".visual canvas"),c=e(".visual"),h=e(".aura"),f=0,d=null,u=0,p,m=i[0],g=-1,_,v,S={},x,M=[0,.255,.53,.835,1],C=["overview","close","inside","assembly","scene"],y=U=>window.anbText?.(U)||U;function E(){let U=m.dataset,tt=Math.max(0,g);r.classList.toggle("long-title",!!U.title),e(".opt-product").textContent=U.title||U.id,l.setAttribute("aria-label",U.id+" \xB7 3D");let I=[U.id,U.type,(U.id==="K5","core"),U.feature,U.mode==="solar"?"remote":U.mode==="indoor"?"room":"outside"][tt],z=[U.brand,U.title||U.id,U.res==="Dual"?"":U.res,U.net].filter(Boolean).join("  \xB7  ");e(".badge").textContent=tt===0?U.brand+"  /  "+U.net:z,e(".narrative h1").textContent=tt===0?U.title||U.id:y(I),e(".phrase").textContent=[(U.title?"":y(U.type)+" \xB7 ")+(U.res==="Dual"?"":U.res+" \xB7 ")+y(U.feature),y(U.type+"Story"),y(U.id==="D20"?"partsLite":"parts"),y(U.feature+"Story"),y(U.mode==="solar"?"solarStory2":U.mode+"Story")][tt];let nt=e(".action-buy"),J=m.querySelector(".internal")||m.querySelector(".market");nt.href=J.href,nt.textContent=y(m.querySelector(".internal")?"details":"amazon")+" \u2197",tt===4&&U.id==="K10Q"&&(nt.href="#footage",nt.textContent=y("watch")+" \u2198"),r.dataset.phase=tt,s.forEach((et,G)=>et.setAttribute("aria-current",String(G===tt)))}function b(){x=0;let U=S.p||0,tt=e(".scrub-model");tt!==document.activeElement&&(tt.value=Math.round(U*1e3));let I=U<.145?0:U<.365?1:U<.665?2:U<.873?3:4;if(g!==I&&(g=I,E()),o.style.transform="scaleX("+U+")",p){let z={...S,turn:S.turn+f},nt=m.dataset.id;clearTimeout(u),p.draw(z,nt),u=setTimeout(()=>{t.isConnected&&t.getBoundingClientRect().bottom>0&&p.draw(z,nt,!0)},160)}}function w(){x||(x=requestAnimationFrame(b))}function L(){v?.kill(),v=null,_?.kill(),Rs.set(e(".orb"),{opacity:1}),Rs.set(h,{opacity:0,scale:1.15});let U=m.dataset.id,tt={A9Q:.52,D8Q:.42,A8:.74,A13:.64,D20:.49,D21:.61,K5:-.23,K6Q:-.37,D31:-.31,A22QQ:-.36,K3:-.46,K10Q:-.55}[U]??-.46;S={turn:tt,tilt:.095,yaw:{A8:-.73,A13:-.61,D20:-.41,D21:-.55,D8Q:-.39}[U]??.08,lift:0,scale:1,explode:0,p:0},_=Rs.timeline({paused:!0,onUpdate:b,defaults:{ease:"power2.inOut"}}).to(S,{turn:tt*.46,yaw:-tt*.2,lift:.12,scale:1.065,duration:.095},0).to(S,{turn:.18,tilt:.045,yaw:-.137,lift:m.dataset.id==="K5"?-.25:m.dataset.id.startsWith("D")?1.05:.75,scale:1.61,duration:.149},.095).to(S,{turn:-1.04,tilt:.245,scale:.735,yaw:0,lift:0,duration:.16},.268).to(S,{explode:1,ease:"sine.inOut",duration:.18},.35).to(S,{turn:-1.19,tilt:.31,duration:.084},.53).to(S,{explode:0,ease:"sine.inOut",duration:.158},.614).to(S,{turn:-.08,tilt:.12,scale:.98,yaw:.14,duration:.18},.715).to(S,{turn:tt*.73,tilt:.085,scale:.84,lift:-.04,yaw:-tt*.38,duration:.105},.895).to(S,{p:1,ease:"none",duration:1},0).fromTo(e(".orb"),{scale:1,rotation:0},{scale:1.48,rotation:50,duration:.26},0).to(e(".orb"),{scale:.94,rotation:130,duration:.27},.26).to(e(".orb"),{rotation:210,duration:.35},.53).to(h,{opacity:1,scale:1,duration:.15},.85).to(e(".orb"),{opacity:0,duration:.15},.85),fl.matches||(v=Et.create({trigger:t,start:"top top",end:()=>"+="+Math.round(innerHeight*3.3),pin:r,scrub:.38,animation:_,anticipatePin:1,invalidateOnRefresh:!0})),b()}function A(U){if(v){let tt=v.start+M[U]*(v.end-v.start);En?En.scrollTo(tt,{duration:.85}):scrollTo({top:tt,behavior:"smooth"})}else _.progress(M[U]),b()}function j(U,tt=!0){m=U,e(".model-select").value=U.dataset.id,g=-1,f=0,v?En?En.scrollTo(v.start,{immediate:!0}):scrollTo({top:v.start,behavior:"instant"}):t.scrollIntoView({behavior:"instant"}),L(),Et.refresh(),En?.resize(),tt&&requestAnimationFrame(()=>A(2))}p=Zd(l),c.classList.add("live-model"),l.onpointerdown=U=>{d={x:U.clientX,a:f},l.setPointerCapture(U.pointerId)},l.onpointermove=U=>{d&&(f=d.a+(U.clientX-d.x)*.011,w())},l.onpointerup=l.onpointercancel=()=>{d=null},l.ondblclick=()=>{f=0,w()},l.onkeydown=U=>{(U.key==="ArrowRight"||U.key==="ArrowLeft")&&(U.preventDefault(),f+=U.key==="ArrowRight"?.24:-.24,w())},e(".spin-reset").onclick=()=>{f=0,w()},e(".breakdown").onclick=()=>A(2);let X=e(".scrub-model");X.oninput=()=>{let U=Number(X.value)/1e3;if(v){let tt=v.start+(v.end-v.start)*U;En?En.scrollTo(tt,{immediate:!0}):scrollTo({top:tt,behavior:"instant"}),Et.update(),v.getTween()?.progress(1)}_.progress(U),b()},X.onchange=()=>X.blur(),L(),s.forEach((U,tt)=>U.onclick=()=>A(tt)),i.forEach(U=>U.querySelectorAll("button").forEach(tt=>tt.onclick=()=>j(U))),n("[data-filter]").forEach(U=>U.onclick=()=>{n("[data-filter]").forEach(tt=>tt.setAttribute("aria-pressed",String(U===tt))),i.forEach(tt=>tt.hidden=!(U.dataset.filter==="all"||U.dataset.filter===tt.dataset.mode||U.dataset.filter==="outdoor"&&tt.dataset.mode==="solar")),Et.refresh(),En?.resize()});let N=e(".model-select");i.forEach(U=>N.add(new Option(U.dataset.title||U.dataset.id,U.dataset.id))),N.onchange=()=>j(i[N.selectedIndex],!1);let $=e(".house input"),V=n(".places button"),ut=n(".pin"),ft=n(".match");$&&($.oninput=()=>e(".house").style.setProperty("--divide",$.value+"%"));function T(U){ft.forEach((tt,I)=>{tt.hidden=I!==U,V[I].setAttribute("aria-pressed",String(I===U)),ut[I].setAttribute("aria-pressed",String(I===U))})}V.forEach((U,tt)=>U.onclick=ut[tt].onclick=()=>T(tt)),T(0);function Z(){Jd(),L(),Et.refresh()}function dt(){E(),w()}addEventListener("resize",w),addEventListener("anbiux-language",dt),fl.addEventListener("change",Z);let ot=e("#footage video"),pt=new IntersectionObserver(([U])=>{if(!U.isIntersecting||!ot.dataset.clip||ot.src)return;pt.disconnect();let tt=document.createElement("script");tt.src=ot.dataset.clip,document.head.appendChild(tt)},{rootMargin:"400px"});pt.observe(ot);let xt=new IntersectionObserver(([U])=>{U.isIntersecting||ot.pause()});xt.observe(ot),t.cleanup=()=>{clearTimeout(u),xt.disconnect(),pt.disconnect(),removeEventListener("resize",w),removeEventListener("anbiux-language",dt),fl.removeEventListener("change",Z),v?.kill(),_.kill(),p?.dispose(),cancelAnimationFrame(x)}}Kd(document);document.addEventListener("shopify:section:load",a=>Kd(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".motion")?.cleanup?.());})();
