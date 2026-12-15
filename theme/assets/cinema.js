(()=>{var ip=Object.defineProperty;var sp=(a,t,e)=>t in a?ip(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var mt=(a,t,e)=>sp(a,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mu=1;var gu=3,oc=0,_u=1;var xu=1;var vu=100;var yu=204,Su=205;var Bl=0,zl=1,kl=2,Zo=3,Vl=4,Gl=5,Hl=6,Wl=7,ac=0,Mu=1,bu=2;var lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300;var Tu=302;var Xl=1e3,Sr=1001,ql=1002;var wu=1006;var Eu=1008;var Au=1009;var Cu=1015;var Ru=1023;var Er=2300,Jo=2301,Wo=2302,Yl=2303,Zl=2400,Jl=2401,Kl=2402;var Pu=0;var gc="",vn="srgb",$l="srgb-linear",Ql="linear",Xo="srgb";var qo=7680;var Iu=519;var Du=35044;var Fs=2e3,jl=2001;function rp(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function op(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function tc(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Wh={},Ko=null;function Lu(a){let t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function re(...a){a=Lu(a);let t="THREE."+a.shift();if(Ko)Ko("warn",t,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function Kt(...a){a=Lu(a);let t="THREE."+a.shift();if(Ko)Ko("error",t,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Yo(...a){let t=a.join(" ");t in Wh||(Wh[t]=!0,re(...a))}var ap={[Bl]:Bl,[kl]:Hl,[Vl]:Vl,[Zo]:Gl,[zl]:zl,[Hl]:kl,[Wl]:Wl,[Gl]:Zo},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Nu=Math.PI/180,_c=180/Math.PI;function ss(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[a&255]+Ie[a>>8&255]+Ie[a>>16&255]+Ie[a>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function It(a,t,e){return Math.max(t,Math.min(e,a))}function xc(a,t){return(a%t+t)%t}function lp(a,t,e,n,i){return n+(a-t)*(i-n)/(e-t)}function cp(a,t,e){return a!==t?(e-a)/(t-a):0}function br(a,t,e){return(1-e)*a+e*t}function hp(a,t,e,n){return br(a,t,1-Math.exp(-e*n))}function up(a,t=1){return t-Math.abs(xc(a,t*2)-t)}function fp(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function dp(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function pp(a,t){return a+Math.floor(Math.random()*(t-a+1))}function mp(a,t){return a+Math.random()*(t-a)}function gp(a){return a*(.5-Math.random())}function _p(a){a!==void 0&&(Xh=a);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xp(a){return a*Nu}function vp(a){return a*_c}function yp(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Sp(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Ou(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Mp(a,t,e,n,i){let s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),f=s((t-n)/2),d=r((t-n)/2),u=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":a.set(o*h,l*f,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*f,o*c);break;case"ZXZ":a.set(l*f,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*p,l*u,o*c);break;case"YXY":a.set(l*u,o*h,l*p,o*c);break;case"ZYZ":a.set(l*p,l*u,o*h,o*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vc(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(a,t){if(t.constructor===Float32Array)return a;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function Fu(a,t){if(t.constructor===Float32Array)return a;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}var rs={DEG2RAD:Nu,RAD2DEG:_c,generateUUID:ss,clamp:It,euclideanModulo:xc,mapLinear:lp,inverseLerp:cp,lerp:br,damp:hp,pingpong:up,smoothstep:fp,smootherstep:dp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:_p,degToRad:xp,radToDeg:vp,isPowerOfTwo:yp,ceilPowerOfTwo:Sp,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:Mp,normalize:Fu,denormalize:Uu},bc=class bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var ht=bc,Hn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(f!==m||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*m;g<0&&(d=-d,u=-u,p=-p,m=-m,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);_=Math.sin(_*v)/M,o=Math.sin(o*v)/M,l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+m*o}else{l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+m*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),d=l(n/2),u=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),f=2*(s*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var L=Tc,gl=new L,qh=new Hn,wc=class wc{constructor(t,e,n,i,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],m=i[0],g=i[3],_=i[6],v=i[1],M=i[4],x=i[7],T=i[2],C=i[5],S=i[8];return s[0]=r*m+o*v+l*T,s[3]=r*g+o*M+l*C,s[6]=r*_+o*x+l*S,s[1]=c*m+h*v+f*T,s[4]=c*g+h*M+f*C,s[7]=c*_+h*x+f*S,s[2]=d*m+u*v+p*T,s[5]=d*g+u*M+p*C,s[8]=d*_+u*x+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*l-h*s,u=c*s-r*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=f*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*r)*m,t[3]=d*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(t,e)),this}rotate(t){return Yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return Yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wc.prototype.isMatrix3=!0;var wt=wc,_l=new wt,Yh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let a={enabled:!0,workingColorSpace:$l,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Xo&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xo&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gc?Ql:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[$l]:{primaries:t,whitePoint:n,transfer:Ql,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Xo,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),a}var xn=bp();function si(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Bs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Es,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=tc("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=si(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Qo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(xl(i[r].image)):s.push(xl(i[r]))}else s=xl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function xl(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?$o.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var wp=0,vl=new L,zs=class a extends bi{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=Sr,i=Sr,s=wu,r=Eu,o=Ru,l=Au,c=a.DEFAULT_ANISOTROPY,h=gc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ss(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xl:t.x=t.x-Math.floor(t.x);break;case Sr:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xl:t.y=t.y-Math.floor(t.y);break;case Sr:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zs.DEFAULT_IMAGE=null;zs.DEFAULT_MAPPING=mc;zs.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],m=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(u+1)/2,T=(_+1)/2,C=(h+d)/4,S=(f+m)/4,A=(p+g)/4;return M>x&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=C/n,s=S/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=C/i,s=A/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=S/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-m)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this.w=It(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this.w=It(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var ks=Ec;var Sa=class Sa{constructor(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g)}set(t,e,n,i,s,r,o,l,c,h,f,d,u,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),s=1/As.setFromMatrixColumn(t,1).length(),r=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*h,u=r*f,p=o*h,m=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-m*c,e[9]=-o*l,e[2]=m-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,m=c*f;e[0]=d+m*o,e[4]=p*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=u*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,m=c*f;e[0]=d-m*o,e[4]=-r*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=r*h,e[9]=m-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=o*h,m=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+m,e[1]=l*f,e[5]=m*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=m-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-m*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+m,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,n){let i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),xi.crossVectors(n,sn),xi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),xi.crossVectors(n,sn)),xi.normalize(),bo.crossVectors(sn,xi),i[0]=xi.x,i[4]=bo.x,i[8]=sn.x,i[1]=xi.y,i[5]=bo.y,i[9]=sn.y,i[2]=xi.z,i[6]=bo.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],_=n[14],v=n[3],M=n[7],x=n[11],T=n[15],C=i[0],S=i[4],A=i[8],y=i[12],b=i[1],P=i[5],E=i[9],J=i[13],X=i[2],N=i[6],K=i[10],k=i[14],ut=i[3],at=i[7],w=i[11],Z=i[15];return s[0]=r*C+o*b+l*X+c*ut,s[4]=r*S+o*P+l*N+c*at,s[8]=r*A+o*E+l*K+c*w,s[12]=r*y+o*J+l*k+c*Z,s[1]=h*C+f*b+d*X+u*ut,s[5]=h*S+f*P+d*N+u*at,s[9]=h*A+f*E+d*K+u*w,s[13]=h*y+f*J+d*k+u*Z,s[2]=p*C+m*b+g*X+_*ut,s[6]=p*S+m*P+g*N+_*at,s[10]=p*A+m*E+g*K+_*w,s[14]=p*y+m*J+g*k+_*Z,s[3]=v*C+M*b+x*X+T*ut,s[7]=v*S+M*P+x*N+T*at,s[11]=v*A+M*E+x*K+T*w,s[15]=v*y+M*J+x*k+T*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],m=t[7],g=t[11],_=t[15],v=l*u-c*d,M=o*u-c*f,x=o*d-l*f,T=r*u-c*h,C=r*d-l*h,S=r*f-o*h;return e*(m*v-g*M+_*x)-n*(p*v-g*T+_*C)+i*(p*M-m*T+_*S)-s*(p*x-m*C+g*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(s*h-o*l)+i*(s*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],m=t[13],g=t[14],_=t[15],v=e*o-n*r,M=e*l-i*r,x=e*c-s*r,T=n*l-i*o,C=n*c-s*o,S=i*c-s*l,A=h*m-f*p,y=h*g-d*p,b=h*_-u*p,P=f*g-d*m,E=f*_-u*m,J=d*_-u*g,X=v*J-M*E+x*P+T*b-C*y+S*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/X;return t[0]=(o*J-l*E+c*P)*N,t[1]=(i*E-n*J-s*P)*N,t[2]=(m*S-g*C+_*T)*N,t[3]=(d*C-f*S-u*T)*N,t[4]=(l*b-r*J-c*y)*N,t[5]=(e*J-i*b+s*y)*N,t[6]=(g*x-p*S-_*M)*N,t[7]=(h*S-d*x+u*M)*N,t[8]=(r*E-o*b+c*A)*N,t[9]=(n*b-e*E-s*A)*N,t[10]=(p*C-m*x+_*v)*N,t[11]=(f*x-h*C-u*v)*N,t[12]=(o*y-r*P-l*A)*N,t[13]=(e*P-n*y+i*A)*N,t[14]=(m*M-p*T-g*v)*N,t[15]=(h*T-f*M+d*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,f=o+o,d=s*c,u=s*h,p=s*f,m=r*h,g=r*f,_=o*f,v=l*c,M=l*h,x=l*f,T=n.x,C=n.y,S=n.z;return i[0]=(1-(m+_))*T,i[1]=(u+x)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(u-x)*C,i[5]=(1-(d+_))*C,i[6]=(g+v)*C,i[7]=0,i[8]=(p+M)*S,i[9]=(g-v)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),l=As.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Ln.copy(this);let c=1/r,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,r,o=Fs,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===Fs)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===jl)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Fs,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===Fs)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===jl)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sa.prototype.isMatrix4=!0;var ke=Sa,As=new L,Ln=new ke,Ep=new L(0,0,0),Ap=new L(1,1,1),xi=new L,bo=new L,sn=new L,Jh=new ke,Kh=new Hn,ri=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-It(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,$h=new L,Cs=new Hn,jn=new ke,To=new L,_r=new L,Rp=new L,Pp=new Hn,Qh=new L(1,0,0),jh=new L(0,1,0),tu=new L(0,0,1),eu={type:"added"},Ip={type:"removed"},Rs={type:"childadded",child:null},yl={type:"childremoved",child:null},Un=class a extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new L,e=new ri,n=new Hn,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new wt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(_r,To,this.up):jn.lookAt(To,_r,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(jn),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new L(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Sl(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xn.workingColorSpace){if(t=xc(t,1),e=It(e,0,1),n=It(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Sl(r,s,t+1/3),this.g=Sl(r,s,t),this.b=Sl(r,s,t-1/3)}return xn.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(s){s!==void 0&&parseFloat(s)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return xn.workingToColorSpace(De.copy(this),t),Math.round(It(De.r*255,0,255))*65536+Math.round(It(De.g*255,0,255))*256+Math.round(It(De.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(De.copy(this),e);let n=De.r,i=De.g,s=De.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=vn){xn.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,i=De.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(wo);let n=br(vi.h,wo.h,e),i=br(vi.s,wo.s,e),s=br(vi.l,wo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new te;te.NAMES=Bu;var $i=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new L,ti=new L,Ml=new L,ei=new L,Ps=new L,Is=new L,nu=new L,bl=new L,Tl=new L,wl=new L,El=new ks,Al=new ks,Cl=new ks,Mi=class a{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Nn.subVectors(i,e),ti.subVectors(n,e),Ml.subVectors(t,e);let r=Nn.dot(Nn),o=Nn.dot(ti),l=Nn.dot(Ml),c=ti.dot(ti),h=ti.dot(Ml),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(r*h-o*l)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(r,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(El,s.x),r.addScaledVector(Al,s.y),r.addScaledVector(Cl,s.z),r}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),ti.subVectors(t,e),Nn.cross(ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Nn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return a.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return a.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Ps.subVectors(i,n),Is.subVectors(s,n),bl.subVectors(t,n);let l=Ps.dot(bl),c=Is.dot(bl);if(l<=0&&c<=0)return e.copy(n);Tl.subVectors(t,i);let h=Ps.dot(Tl),f=Is.dot(Tl);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Ps,r);wl.subVectors(t,s);let u=Ps.dot(wl),p=Is.dot(wl);if(p>=0&&u<=p)return e.copy(s);let m=u*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Is,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return nu.subVectors(s,i),o=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(nu,o);let _=1/(g+m+d);return r=m*_,o=d*_,e.copy(n).addScaledVector(Ps,r).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,On):On.fromBufferAttribute(s,r),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Ao.subVectors(this.max,xr),Ds.subVectors(t.a,xr),Ls.subVectors(t.b,xr),Ns.subVectors(t.c,xr),yi.subVectors(Ls,Ds),Si.subVectors(Ns,Ls),Yi.subVectors(Ds,Ns);let e=[0,-yi.z,yi.y,0,-Si.z,Si.y,0,-Yi.z,Yi.y,yi.z,0,-yi.x,Si.z,0,-Si.x,Yi.z,0,-Yi.x,-yi.y,yi.x,0,-Si.y,Si.x,0,-Yi.y,Yi.x,0];return!Rl(e,Ds,Ls,Ns,Ao)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Ds,Ls,Ns,Ao))?!1:(Co.crossVectors(yi,Si),e=[Co.x,Co.y,Co.z],Rl(e,Ds,Ls,Ns,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new L,new L,new L,new L,new L,new L,new L,new L],On=new L,Eo=new Ti,Ds=new L,Ls=new L,Ns=new L,yi=new L,Si=new L,Yi=new L,xr=new L,Ao=new L,Co=new L,Zi=new L;function Rl(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){Zi.fromArray(a,s);let o=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ue=new L,Ro=new ht,Dp=0,on=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=Cu,this.version=0,this._normalizationScale=t!==void 0?vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var ta=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=new Ti,vr=new L,Pl=new L,Ar=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Pl)),this.expandByPoint(vr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Np=0,_n=new ke,Il=new Un,Os=new L,rn=new Ti,yr=new Ti,xe=new L,be=class a extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(rn.min,yr.min),rn.expandByPoint(xe),xe.addVectors(rn.max,yr.max),rn.expandByPoint(xe)):(rn.expandByPoint(yr.min),rn.expandByPoint(yr.max))}rn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)xe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xe));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xe.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),xe.add(Os)),i=Math.max(i,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new L,l[y]=new L;let h=new L,f=new L,d=new L,u=new ht,p=new ht,m=new ht,g=new L,_=new L;function v(y,b,P){c[y]=c[b]=c[P]=1,h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,P),u.fromBufferAttribute(s,y),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,P),f.sub(h),d.sub(h),p.sub(u),m.sub(u);let E=1/(p.x*m.y-m.x*p.y);isFinite(E)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(E),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(E),o[y].add(g),o[b].add(g),o[P].add(g),l[y].add(_),l[b].add(_),l[P].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let y=0,b=M.length;y<b;++y){let P=M[y],E=P.start,J=P.count;for(let X=E,N=E+J;X<N;X+=3)v(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let x=new L,T=new L,C=new L,S=new L;function A(y){C.fromBufferAttribute(i,y),S.copy(C);let b=o[y];x.copy(b),x.sub(C.multiplyScalar(C.dot(b))).normalize(),T.crossVectors(S,b);let E=T.dot(l[y])<0?-1:1;r.setXYZW(y,x.x,x.y,x.z,E)}for(let y=0,b=n.count;y<b;++y)c[y]&&A(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?u=l[m]*o.data.stride+o.offset:u=l[m]*h;for(let _=0;_<h;_++)d[p++]=c[u++]}return new on(d,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new L,Op=new L,Up=new wt,na=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dl.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),i=this.coplanarPoint(Dl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,Cr=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=xu,this.side=oc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=Su,this.blendEquation=vu,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new na().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ii=new L,Ll=new L,Po=new L,Io=new L,ia=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ll.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Io.copy(this.origin).sub(Ll);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Po),o=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-o,d=r*o-l,p=s*h,f>=0)if(d>=-p)if(d<=p){let m=1/h;f*=m,d*=m,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(r*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=r>0?-s:s,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ll).addScaledVector(Po,d),u}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,m=e.y-r.y,g=e.z-r.z,_=n.x-r.x,v=n.y-r.y,M=n.z-r.z,x=Math.abs(l),T=Math.abs(c),C=Math.abs(h),S,A,y,b,P,E,J,X,N,K,k,ut;if(x>=T&&x>=C?(y=l,E=f,N=p,ut=_,l>=0?(S=c,A=h,b=d,P=u,J=m,X=g,K=v,k=M):(S=h,A=c,b=u,P=d,J=g,X=m,K=M,k=v)):T>=C?(y=c,E=d,N=m,ut=v,c>=0?(S=h,A=l,b=u,P=f,J=g,X=p,K=M,k=_):(S=l,A=h,b=f,P=u,J=p,X=g,K=_,k=M)):(y=h,E=u,N=g,ut=M,h>=0?(S=l,A=c,b=f,P=d,J=p,X=m,K=_,k=v):(S=c,A=l,b=d,P=f,J=m,X=p,K=v,k=_)),y===0)return null;let at=S/y,w=A/y,Z=1/y,dt=b-at*E,ot=P-w*E,pt=J-at*N,xt=X-w*N,U=K-at*ut,tt=k-w*ut,D=U*xt-tt*pt,z=dt*tt-ot*U,nt=pt*ot-xt*dt;if(i){if(D<0||z<0||nt<0)return null}else if((D<0||z<0||nt<0)&&(D>0||z>0||nt>0))return null;let $=D+z+nt;if($===0)return null;let et=Z*(D*E+z*N+nt*ut);return($>0?et<0:et>0)?null:this.at(et/$,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends Cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new ke,Ji=new ia,Do=new Ar,su=new L,Lo=new L,No=new L,Oo=new L,Nl=new L,Uo=new L,ru=new L,Fo=new L,Qi=class extends Un{constructor(t=new be,e=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(Nl.fromBufferAttribute(f,t),r?Uo.addScaledVector(Nl,h):Uo.addScaledVector(Nl.sub(e),h))}e.add(Uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Ji.copy(t.ray).recast(t.near),!(Do.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Do,su)===null||Ji.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(s).invert(),Ji.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],_=r[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,T=M;x<T;x+=3){let C=o.getX(x),S=o.getX(x+1),A=o.getX(x+2);i=Bo(this,_,t,n,c,h,f,C,S,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let g=p,_=m;g<_;g+=3){let v=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);i=Bo(this,r,t,n,c,h,f,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],_=r[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,T=M;x<T;x+=3){let C=x,S=x+1,A=x+2;i=Bo(this,_,t,n,c,h,f,C,S,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=p,_=m;g<_;g+=3){let v=g,M=g+1,x=g+2;i=Bo(this,r,t,n,c,h,f,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Bp(a,t,e,n,i,s,r,o){let l;if(t.side===_u?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===oc,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(a.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:a}}function Bo(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,Lo),a.getVertexPosition(l,No),a.getVertexPosition(c,Oo);let h=Bp(a,t,e,n,Lo,No,Oo,ru);if(h){let f=new L;Mi.getBarycoord(ru,Lo,No,Oo,f),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,f,new ht)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,o,l,c,f,new ht)),r&&(h.normal=Mi.getInterpolatedAttribute(r,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Mi.getNormal(Lo,No,Oo,d.normal),h.face=d,h.barycoord=f}return h}var Rr=class a extends be{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2));function p(m,g,_,v,M,x,T,C,S,A,y){let b=x/S,P=T/A,E=x/2,J=T/2,X=C/2,N=S+1,K=A+1,k=0,ut=0,at=new L;for(let w=0;w<K;w++){let Z=w*P-J;for(let dt=0;dt<N;dt++){let ot=dt*b-E;at[m]=ot*v,at[g]=Z*M,at[_]=X,c.push(at.x,at.y,at.z),at[m]=0,at[g]=0,at[_]=C>0?1:-1,h.push(at.x,at.y,at.z),f.push(dt/S),f.push(1-w/A),k+=1}}for(let w=0;w<A;w++)for(let Z=0;Z<S;Z++){let dt=d+Z+N*w,ot=d+Z+N*(w+1),pt=d+(Z+1)+N*(w+1),xt=d+(Z+1)+N*w;l.push(dt,ot,xt),l.push(ot,pt,xt),ut+=6}o.addGroup(u,ut,y),u+=ut,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wn=class a extends be{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,m=[],g=n/2,_=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(u,2));function v(){let x=new L,T=new L,C=0,S=(e-t)/n;for(let A=0;A<=s;A++){let y=[],b=A/s,P=b*(e-t)+t;for(let E=0;E<=i;E++){let J=E/i,X=J*l+o,N=Math.sin(X),K=Math.cos(X);T.x=P*N,T.y=-b*n+g,T.z=P*K,f.push(T.x,T.y,T.z),x.set(N,S,K).normalize(),d.push(x.x,x.y,x.z),u.push(J,1-b),y.push(p++)}m.push(y)}for(let A=0;A<i;A++)for(let y=0;y<s;y++){let b=m[y][A],P=m[y+1][A],E=m[y+1][A+1],J=m[y][A+1];(t>0||y!==0)&&(h.push(b,P,J),C+=3),(e>0||y!==s-1)&&(h.push(P,E,J),C+=3)}c.addGroup(_,C,0),_+=C}function M(x){let T=p,C=new ht,S=new L,A=0,y=x===!0?t:e,b=x===!0?1:-1;for(let E=1;E<=i;E++)f.push(0,g*b,0),d.push(0,b,0),u.push(.5,.5),p++;let P=p;for(let E=0;E<=i;E++){let X=E/i*l+o,N=Math.cos(X),K=Math.sin(X);S.x=y*K,S.y=g*b,S.z=y*N,f.push(S.x,S.y,S.z),d.push(0,b,0),C.x=N*.5+.5,C.y=K*.5*b+.5,u.push(C.x,C.y),p++}for(let E=0;E<i;E++){let J=T+E,X=P+E;x===!0?h.push(X,X+1,J):h.push(X+1,X,J),A+=3}c.addGroup(_,A,x===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(r-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=e||(r.isVector2?new ht:new L);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],r=[],o=new L,l=new ke;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new L)}s[0]=new L,r[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(It(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(It(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends an{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Vs{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let a=0,t=0,e=0,n=0;function i(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,f){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(l-r)/(h+f)+(l-o)/f;d*=h,u*=h,i(r,o,d,u)},calc:function(s){let r=s*s,o=r*s;return a+t*s+e*r+n*o}}}var ou=new L,au=new L,Ol=new yc,Ul=new yc,Fl=new yc,wi=class extends an{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(au.subVectors(i[0],i[1]).add(i[0]),c=au);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(ou.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Ol.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,m,g),Ul.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,m,g),Fl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ul.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Fl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ol.calc(l),Ul.calc(l),Fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(a,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*a+e}function zp(a,t){let e=1-a;return e*e*t}function kp(a,t){return 2*(1-a)*a*t}function Vp(a,t){return a*a*t}function Tr(a,t,e,n){return zp(a,t)+kp(a,e)+Vp(a,n)}function Gp(a,t){let e=1-a;return e*e*e*t}function Hp(a,t){let e=1-a;return 3*e*e*a*t}function Wp(a,t){return 3*(1-a)*a*a*t}function Xp(a,t){return a*a*a*t}function wr(a,t,e,n,i){return Gp(a,t)+Hp(a,e)+Wp(a,n)+Xp(a,i)}var Pr=class extends an{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(wr(t,i.x,s.x,r.x,o.x),wr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends an{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(wr(t,i.x,s.x,r.x,o.x),wr(t,i.y,s.y,r.y,o.y),wr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends an{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends an{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends an{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Tr(t,i.x,s.x,r.x),Tr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ji=class extends an{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Tr(t,i.x,s.x,r.x),Tr(t,i.y,s.y,r.y),Tr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(lu(o,l.x,c.x,h.x,f.x),lu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}},la=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:wi,CubicBezierCurve:Pr,CubicBezierCurve3:oa,EllipseCurve:Vs,LineCurve:Ir,LineCurve3:aa,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:ji,SplineCurve:Lr}),ca=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new la[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Nr=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ir(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Dr(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Pr(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,o,l),this}absellipse(t,e,n,i,s,r,o,l){let c=new Vs(t,e,n,i,s,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ts=class extends Nr{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Nr().fromJSON(i))}return this}};function qp(a,t,e=2){let n=t&&t.length,i=n?t[0]*e:a.length,s=zu(a,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=$p(a,t,s,e)),a.length>80*e){o=a[0],l=a[1];let h=o,f=l;for(let d=e;d<i;d+=e){let u=a[d],p=a[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Or(s,r,e,o,l,c,0),r}function zu(a,t,e,n,i){let s;if(i===lm(a,t,e,n)>0)for(let r=t;r<e;r+=n)s=cu(r/n|0,a[r],a[r+1],s);else for(let r=e-n;r>=t;r-=n)s=cu(r/n|0,a[r],a[r+1],s);return s&&Gs(s,s.next)&&(Fr(s),s=s.next),s}function es(a,t){if(!a)return a;t||(t=a);let e=a,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||jt(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(a,t,e,n,i,s,r){if(!a)return;!r&&s&&nm(a,n,i,s);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(s?Zp(a,n,i,s):Yp(a)){t.push(l.i,a.i,c.i),Fr(a),a=c.next,o=c.next;continue}if(a=c,a===o){r?r===1?(a=Jp(es(a),t),Or(a,t,e,n,i,s,2)):r===2&&Kp(a,t,e,n,i,s):Or(es(a),t,e,n,i,s,1);break}}}function Yp(a){let t=a.prev,e=a,n=a.next;if(jt(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,r),f=Math.min(o,l,c),d=Math.max(i,s,r),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Mr(i,o,s,l,r,c,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zp(a,t,e,n){let i=a.prev,s=a,r=a.next;if(jt(i,s,r)>=0)return!1;let o=i.x,l=s.x,c=r.x,h=i.y,f=s.y,d=r.y,u=Math.min(o,l,c),p=Math.min(h,f,d),m=Math.max(o,l,c),g=Math.max(h,f,d),_=ec(u,p,t,e,n),v=ec(m,g,t,e,n),M=a.prevZ,x=a.nextZ;for(;M&&M.z>=_&&x&&x.z<=v;){if(M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&Mr(o,h,l,f,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Mr(o,h,l,f,c,d,x.x,x.y)&&jt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&Mr(o,h,l,f,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Mr(o,h,l,f,c,d,x.x,x.y)&&jt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Jp(a,t){let e=a;do{let n=e.prev,i=e.next.next;!Gs(n,i)&&Vu(n,e,e.next,i)&&Ur(n,i)&&Ur(i,n)&&(t.push(n.i,e.i,i.i),Fr(e),Fr(e.next),e=a=i),e=e.next}while(e!==a);return es(e)}function Kp(a,t,e,n,i,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&rm(r,o)){let l=Gu(r,o);r=es(r,r.next),l=es(l,l.next),Or(r,t,e,n,i,s,0),Or(l,t,e,n,i,s,0);return}o=o.next}r=r.next}while(r!==a)}function $p(a,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s]*n,l=s<r-1?t[s+1]*n:a.length,c=zu(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(sm(c))}i.sort(Qp);for(let s=0;s<i.length;s++)e=jp(i[s],e);return e}function Qp(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jp(a,t){let e=tm(a,t);if(!e)return t;let n=Gu(e,a);return es(n,n.next),es(e,e.next)}function tm(a,t){let e=t,n=a.x,i=a.y,s=-1/0,r;if(Gs(a,e))return e;do{if(Gs(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ku(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Ur(e,a)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&em(r,e)))&&(r=e,h=f)}e=e.next}while(e!==o);return r}function em(a,t){return jt(a.prev,a,t.prev)<0&&jt(t.next,a,a.next)<0}function nm(a,t,e,n){let i=a;do i.z===0&&(i.z=ec(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,im(i)}function im(a){let t,e=1;do{let n=a,i;a=null;let s=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:a=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return a}function ec(a,t,e,n,i){return a=(a-e)*i|0,t=(t-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function sm(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function ku(a,t,e,n,i,s,r,o){return(i-r)*(t-o)>=(a-r)*(s-o)&&(a-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(i-r)*(n-o)}function Mr(a,t,e,n,i,s,r,o){return!(a===r&&t===o)&&ku(a,t,e,n,i,s,r,o)}function rm(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!om(a,t)&&(Ur(a,t)&&Ur(t,a)&&am(a,t)&&(jt(a.prev,a,t.prev)||jt(a,t.prev,t))||Gs(a,t)&&jt(a.prev,a,a.next)>0&&jt(t.prev,t,t.next)>0)}function jt(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Gs(a,t){return a.x===t.x&&a.y===t.y}function Vu(a,t,e,n){let i=ko(jt(a,t,e)),s=ko(jt(a,t,n)),r=ko(jt(e,n,a)),o=ko(jt(e,n,t));return!!(i!==s&&r!==o||i===0&&zo(a,e,t)||s===0&&zo(a,n,t)||r===0&&zo(e,a,n)||o===0&&zo(e,t,n))}function zo(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function ko(a){return a>0?1:a<0?-1:0}function om(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Ur(a,t){return jt(a.prev,a,a.next)<0?jt(a,t,a.next)>=0&&jt(a,a.prev,t)>=0:jt(a,t,a.prev)<0||jt(a,a.next,t)<0}function am(a,t){let e=a,n=!1,i=(a.x+t.x)/2,s=(a.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==a);return n}function Gu(a,t){let e=nc(a.i,a.x,a.y),n=nc(t.i,t.x,t.y),i=a.next,s=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cu(a,t,e,n){let i=nc(a,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fr(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function nc(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(a,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return i}var ic=class{static triangulate(t,e,n=2){return qp(t,e,n)}},Ki=class a{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];hu(t),uu(n,t);let r=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,uu(n,e[l]);let o=ic.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hu(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function uu(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}var Hs=class a extends be{constructor(t=new ts([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(s,2)),this.computeVertexNormals();function r(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cm,M,x=!1,T,C,S,A;if(_){M=_.getSpacedPoints(h),x=!0,d=!1;let I=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,I),C=new L,S=new L,A=new L}d||(g=0,u=0,p=0,m=0);let y=o.extractPoints(c),b=y.shape,P=y.holes;if(!Ki.isClockWise(b)){b=b.reverse();for(let I=0,H=P.length;I<H;I++){let F=P[I];Ki.isClockWise(F)&&(P[I]=F.reverse())}}function J(I){let F=10000000000000001e-36,R=I[0];for(let q=1;q<=I.length;q++){let W=q%I.length,V=I[W],st=V.x-R.x,gt=V.y-R.y,rt=st*st+gt*gt,lt=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(R.x),Math.abs(R.y)),it=F*lt*lt;if(rt<=it){I.splice(W,1),q--;continue}R=V}}J(b),P.forEach(J);let X=P.length,N=b;for(let I=0;I<X;I++){let H=P[I];b=b.concat(H)}function K(I,H,F){return H||Kt("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(H,F)}let k=b.length;function ut(I,H,F){let R,q,W,V=I.x-H.x,st=I.y-H.y,gt=F.x-I.x,rt=F.y-I.y,lt=V*V+st*st,it=V*rt-st*gt;if(Math.abs(it)>Number.EPSILON){let Y=Math.sqrt(lt),yt=Math.sqrt(gt*gt+rt*rt),vt=H.x-st/Y,B=H.y+V/Y,Q=F.x-rt/yt,O=F.y+gt/yt,j=((Q-vt)*rt-(O-B)*gt)/(V*rt-st*gt);R=vt+V*j-I.x,q=B+st*j-I.y;let St=R*R+q*q;if(St<=2)return new ht(R,q);W=Math.sqrt(St/2)}else{let Y=!1;V>Number.EPSILON?gt>Number.EPSILON&&(Y=!0):V<-Number.EPSILON?gt<-Number.EPSILON&&(Y=!0):Math.sign(st)===Math.sign(rt)&&(Y=!0),Y?(R=-st,q=V,W=Math.sqrt(lt)):(R=V,q=st,W=Math.sqrt(lt/2))}return new ht(R/W,q/W)}let at=[];for(let I=0,H=N.length,F=H-1,R=I+1;I<H;I++,F++,R++)F===H&&(F=0),R===H&&(R=0),at[I]=ut(N[I],N[F],N[R]);let w=[],Z,dt=at.concat();for(let I=0,H=X;I<H;I++){let F=P[I];Z=[];for(let R=0,q=F.length,W=q-1,V=R+1;R<q;R++,W++,V++)W===q&&(W=0),V===q&&(V=0),Z[R]=ut(F[R],F[W],F[V]);w.push(Z),dt=dt.concat(Z)}let ot;if(g===0)ot=Ki.triangulateShape(N,P);else{let I=[],H=[];for(let F=0;F<g;F++){let R=F/g,q=u*Math.cos(R*Math.PI/2),W=p*Math.sin(R*Math.PI/2)+m;for(let V=0,st=N.length;V<st;V++){let gt=K(N[V],at[V],W);z(gt.x,gt.y,-q),R===0&&I.push(gt)}for(let V=0,st=X;V<st;V++){let gt=P[V];Z=w[V];let rt=[];for(let lt=0,it=gt.length;lt<it;lt++){let Y=K(gt[lt],Z[lt],W);z(Y.x,Y.y,-q),R===0&&rt.push(Y)}R===0&&H.push(rt)}}ot=Ki.triangulateShape(I,H)}let pt=ot.length,xt=p+m;for(let I=0;I<k;I++){let H=d?K(b[I],dt[I],xt):b[I];x?(S.copy(T.normals[0]).multiplyScalar(H.x),C.copy(T.binormals[0]).multiplyScalar(H.y),A.copy(M[0]).add(S).add(C),z(A.x,A.y,A.z)):z(H.x,H.y,0)}for(let I=1;I<=h;I++)for(let H=0;H<k;H++){let F=d?K(b[H],dt[H],xt):b[H];x?(S.copy(T.normals[I]).multiplyScalar(F.x),C.copy(T.binormals[I]).multiplyScalar(F.y),A.copy(M[I]).add(S).add(C),z(A.x,A.y,A.z)):z(F.x,F.y,f/h*I)}for(let I=g-1;I>=0;I--){let H=I/g,F=u*Math.cos(H*Math.PI/2),R=p*Math.sin(H*Math.PI/2)+m;for(let q=0,W=N.length;q<W;q++){let V=K(N[q],at[q],R);z(V.x,V.y,f+F)}for(let q=0,W=P.length;q<W;q++){let V=P[q];Z=w[q];for(let st=0,gt=V.length;st<gt;st++){let rt=K(V[st],Z[st],R);x?z(rt.x,rt.y+M[h-1].y,M[h-1].x+F):z(rt.x,rt.y,f+F)}}}U(),tt();function U(){let I=i.length/3;if(d){let H=0,F=k*H;for(let R=0;R<pt;R++){let q=ot[R];nt(q[2]+F,q[1]+F,q[0]+F)}H=h+g*2,F=k*H;for(let R=0;R<pt;R++){let q=ot[R];nt(q[0]+F,q[1]+F,q[2]+F)}}else{for(let H=0;H<pt;H++){let F=ot[H];nt(F[2],F[1],F[0])}for(let H=0;H<pt;H++){let F=ot[H];nt(F[0]+k*h,F[1]+k*h,F[2]+k*h)}}n.addGroup(I,i.length/3-I,0)}function tt(){let I=i.length/3,H=0;D(N,H),H+=N.length;for(let F=0,R=P.length;F<R;F++){let q=P[F];D(q,H),H+=q.length}n.addGroup(I,i.length/3-I,1)}function D(I,H){let F=I.length;for(;--F>=0;){let R=F,q=F-1;q<0&&(q=I.length-1);for(let W=0,V=h+g*2;W<V;W++){let st=k*W,gt=k*(W+1),rt=H+R+st,lt=H+q+st,it=H+q+gt,Y=H+R+gt;$(rt,lt,it,Y)}}}function z(I,H,F){l.push(I),l.push(H),l.push(F)}function nt(I,H,F){et(I),et(H),et(F);let R=i.length/3,q=v.generateTopUV(n,i,R-3,R-2,R-1);G(q[0]),G(q[1]),G(q[2])}function $(I,H,F,R){et(I),et(H),et(R),et(H),et(F),et(R);let q=i.length/3,W=v.generateSideWallUV(n,i,q-6,q-3,q-2,q-1);G(W[0]),G(W[1]),G(W[3]),G(W[1]),G(W[2]),G(W[3])}function et(I){i.push(l[I*3+0]),i.push(l[I*3+1]),i.push(l[I*3+2])}function G(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new la[i.type]().fromJSON(i)),new a(n,t.options)}},cm={generateTopUV:function(a,t,e,n,i){let s=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ht(s,r),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(a,t,e,n,i,s){let r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],m=t[s*3],g=t[s*3+1],_=t[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ht(r,1-l),new ht(c,1-f),new ht(d,1-p),new ht(m,1-_)]:[new ht(o,1-l),new ht(h,1-f),new ht(u,1-p),new ht(g,1-_)]}};function hm(a,t,e){if(e.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){let s=a[n];e.shapes.push(s.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ws=class a extends be{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=It(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],c=[],h=1/e,f=new L,d=new ht,u=new L,p=new L,m=new L,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,p.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,x=Math.sin(M),T=Math.cos(M);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*x,f.y=t[C].y,f.z=t[C].x*T,r.push(f.x,f.y,f.z),d.x=v/e,d.y=C/(t.length-1),o.push(d.x,d.y);let S=l[3*C+0]*x,A=l[3*C+1],y=l[3*C+0]*T;c.push(S,A,y)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let x=M+v*t.length,T=x,C=x+t.length,S=x+t.length+1,A=x+1;s.push(T,C,A),s.push(S,A,C)}this.setIndex(s),this.setAttribute("position",new kt(r,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.points,t.segments,t.phiStart,t.phiLength)}};var Xs=class a extends be{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new L,p=new ht;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let _=s+g/n*r;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let m=0;m<i;m++){let g=m*(n+1);for(let _=0;_<n;_++){let v=_+g,M=v,x=v+n+1,T=v+n+2,C=v+1;o.push(M,x,C),o.push(x,T,C)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xn=class a extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new L,d=new L,u=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let v=[],M=_/n,x=r+M*o,T=t*Math.cos(x),C=Math.sqrt(t*t-T*T),S=0;_===0&&r===0?S=.5/e:_===n&&l===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){let y=A/e,b=i+y*s;f.x=-C*Math.cos(b),f.y=T,f.z=C*Math.sin(b),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(y+S,1-M),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let M=h[_][v+1],x=h[_][v],T=h[_+1][v],C=h[_+1][v+1];(_!==0||r>0)&&u.push(M,x,C),(_!==n-1||l<Math.PI)&&u.push(x,T,C)}this.setIndex(u),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(m,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ns=class a extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new L,u=new L,p=new L;for(let m=0;m<=n;m++){let g=r+m/n*o;for(let _=0;_<=i;_++){let v=_/i*s;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(_/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let _=(i+1)*m+g-1,v=(i+1)*(m-1)+g-1,M=(i+1)*(m-1)+g,x=(i+1)*m+g;l.push(_,v,x),l.push(v,M,x)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ei=class a extends be{constructor(t=new ji(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new L,l=new L,c=new ht,h=new L,f=[],d=[],u=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(u,2));function m(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),v(),_()}function g(M){h=t.getPointAt(M/e,h);let x=r.normals[M],T=r.binormals[M];for(let C=0;C<=i;C++){let S=C/i*Math.PI*2,A=Math.sin(S),y=-Math.cos(S);l.x=y*x.x+A*T.x,l.y=y*x.y+A*T.y,l.z=y*x.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let M=1;M<=e;M++)for(let x=1;x<=i;x++){let T=(i+1)*(M-1)+(x-1),C=(i+1)*M+(x-1),S=(i+1)*M+x,A=(i+1)*(M-1)+x;p.push(T,C,A),p.push(C,S,A)}}function v(){for(let M=0;M<=e;M++)for(let x=0;x<=i;x++)c.x=M/e,c.y=x/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new a(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hu(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];if(fu(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fu(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ve(a){let t={};for(let e=0;e<a.length;e++){let n=Hu(a[e]);for(let i in n)t[i]=n[i]}return t}function fu(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}var is=class extends Cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Us(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Vo(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var Ai=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends Ai{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:s=t,o=2*e-n;break;case Kl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:r=t,l=2*n-e;break;case Kl:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-d*g+2*d*m-d*p,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,M=(-1-u)*g+(1.5+u)*m+.5*p,x=u*g-u*m;for(let T=0;T!==o;++T)s[T]=_*r[h+T]+v*r[c+T]+M*r[l+T]+x*r[f+T];return s}},ua=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*f+r[l+d]*h;return s}},fa=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},da=class extends Ai{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==o;++g)s[g]=r[c+g]*m+r[l+g]*p;return s}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let m=r[c+p],g=r[l+p],_=u*d+p*2,v=f[_],M=f[_+1],x=t*d+p*2,T=h[x],C=h[x+1],S=fm(n,e,v,T,i);s[p]=Wu(S,m,M,C,g)}return s}};function Wu(a,t,e,n,i){let s=1-a;return s*s*s*t+3*s*s*a*e+3*s*a*a*n+a*a*a*i}function um(a,t,e,n,i){let s=1-a;return 3*s*s*(e-t)+6*s*a*(n-e)+3*a*a*(i-n)}function fm(a,t,e,n,i){let s=(a-t)/(i-t);for(let r=0;r<8;r++){let o=Wu(s,t,e,n,i)-a;if(Math.abs(o)<1e-10)break;let l=um(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Vo(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Vo(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Vo(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(i!==void 0&&op(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let m=e[f+p];if(m!==e[d+p]||m!==e[u+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Vo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function du(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]+=t}function pu(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Jo;var Ci=class extends ln{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Er;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};pa.prototype.ValueTypeName="color";var ma=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};ma.prototype.ValueTypeName="number";var ga=class extends Ai{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(s,0,r,c-o,r,c,l);return s}},Br=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends ln{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Er;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};_a.prototype.ValueTypeName="vector";var xa=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new xa,va=class{constructor(t){this.manager=t!==void 0?t:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=new L,Ho=new Hn,Gn=new L,ya=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Fs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Ho,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Go,Ho,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var zr=class extends ya{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Sc="\\[\\]\\.:\\/",dm=new RegExp("["+Sc+"]","g"),Mc="[^"+Sc+"]",pm="[^"+Sc.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Mc),gm=/(WCOD+)?/.source.replace("WCOD",pm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),vm=new RegExp("^"+mm+gm+_m+xm+"$"),ym=["material","materials","bones","map"],sc=class{constructor(t,e,n){let i=n||Yt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Yt=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ym.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=sc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var Ac=class Ac{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Ac.prototype.isMatrix2=!0;var rc=Ac;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Sm,alphahash_pars_fragment:Mm,alphamap_fragment:bm,alphamap_pars_fragment:Tm,alphatest_fragment:wm,alphatest_pars_fragment:Em,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Rm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Dm,bsdfs:Lm,iridescence_fragment:Nm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:km,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Hm,common:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Km,colorspace_pars_fragment:$m,envmap_fragment:Qm,envmap_common_pars_fragment:jm,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:f0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:_0,lights_physical_pars_fragment:x0,lights_fragment_begin:v0,lights_fragment_maps:y0,lights_fragment_end:S0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:E0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:N0,morphnormal_vertex:O0,morphtarget_pars_vertex:U0,morphtarget_vertex:F0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:K0,project_vertex:$0,dithering_fragment:Q0,dithering_pars_fragment:j0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:_g,uv_vertex:xg,worldpos_vertex:vg,background_vert:yg,background_frag:Sg,backgroundCube_vert:Mg,backgroundCube_frag:bg,cube_vert:Tg,cube_frag:wg,depth_vert:Eg,depth_frag:Ag,distance_vert:Cg,distance_frag:Rg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Ng,meshbasic_frag:Og,meshlambert_vert:Ug,meshlambert_frag:Fg,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:kg,meshnormal_frag:Vg,meshphong_vert:Gg,meshphong_frag:Hg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:Jg,shadow_vert:Kg,shadow_frag:$g,sprite_vert:Qg,sprite_frag:jg},ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},qu={basic:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ve([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ve([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new te(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ve([ft.points,ft.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ve([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ve([ft.common,ft.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ve([ft.sprite,ft.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Ve([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Ve([ft.lights,ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};qu.physical={uniforms:Ve([qu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var t_=new wt;t_.set(-1,0,0,0,1,0,0,0,1);var aT={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};var lT=new Float32Array(16),cT=new Float32Array(9),hT=new Float32Array(4);var uT={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};var fT={[mu]:"SHADOWMAP_TYPE_PCF",[gu]:"SHADOWMAP_TYPE_VSM"};var dT={[Tu]:"ENVMAP_MODE_REFRACTION"};var pT={[ac]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};var e_=new wt;e_.set(-1,0,0,0,1,0,0,0,1);var mT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var yn=a=>Math.min(255,Math.max(0,a)),Ut=(a,t)=>Math.exp(-a*a/(t*t));var Cc=new Map;function n_(a){if(Cc.has(a))return Cc.get(a);let t=new Uint32Array(256*256);for(let e=0;e<256;e++)for(let n=0;n<256;n++){let i=n/127.5-1,s=e/127.5-1,r=Math.sqrt(Math.max(0,1-i*i-s*s)),o=Math.max(0,.55*r-.56*i+.62*s),l=Math.max(0,-.65*i+.68*s+.32*r),c=Math.max(0,i*.93+s*.24-.16*r),h=Ut(i+.47+.16*s,.29)*Ut(s-.24,.95),f=Ut(i+.18,.54)*Ut(s-.6,.33),d=Ut(i-.81+s*.09,.085)*Ut(s-.08,.87),u=(1-r)**3,p=Ut(s-.82,.18),m=Ut(i+.42+.09*s,.055)*Ut(s-.16,.73),g=h*29+f*25+d*78+p*36+u*21+m*21,_=(A,y,b)=>1/(1+Math.exp((Math.abs(A)-y)/b)),v=_(i+.39+.18*s,.105,.018)*_(s-.16,.52,.04),M=_(i-.77+.13*s,.048,.012)*_(s-.12,.78,.06),x=Ut(i+.91,.04)*Ut(s,.59),T,C,S;if(a==="ABS"||a==="silicone"){let A=.54*r-.62*i+.58*s,y=Math.sqrt(Math.max(0,(A+.61)/1.61)),b=186+y*58+s*9+7*c-6*u,P=6*h+f*4+Ut(i-.86+s*.09,.21)*Ut(s,.85)*11+x*3,E=a==="silicone"?132+y*51+6*s:Math.min(252,b+P);T=E-1+y,C=E,S=E+2-2*y}else if(a==="alloy"||a==="reflector"){let A=i*.78+s*.69,y=26+v*84+M*148+x*109+o*49+g*1.21+Ut(A+.52,.088)*113+Ut(A-.43,.15)*105+Ut(s+.67,.048)*105+Ut(A+.74,.02)*75;T=y*.95,C=y,S=y*1.07+9}else if(a==="graphite"||a==="rubber"||a==="ink"){let A=a==="graphite"?1:a==="ink"?.23:.44,y=(20+o*23+v*11+M*30+x*19+g*.32+m*5+u*27)*A;T=y,C=y+2,S=y+6+d*11}else if(a==="optical"){let A=Math.sqrt(i*i+s*s),y=Ut(A-.65,.14),b=Ut(A-.4,.052),P=Ut(i*.53+s-.42,.092)*Ut(i+.3,.32),E=Ut(i*.62+s+.53,.045)*Ut(i-.21,.33),J=Ut(i+.22,.061)*Ut(s-.25,.058);T=4+y*12+P*105+E*112+J*215,C=7+y*54+P*185+b*38+E*54+J*238,S=15+y*96+P*216+b*35+E*174+J*253}else if(a==="cell"){let A=4+o*6+f*18+h*8+p*25+d*28;T=A,C=A+8,S=A+20}else if(a==="brass"||a==="emitter"){let A=a==="brass"?108+o*99+g:194+o*42+g;T=A+19,C=A*.87,S=A*.49}else a==="sensor"?(T=34+f*39,C=62+g,S=84+g):(T=8+g*.2,C=36+o*24,S=38+g*.22);t[e*256+n]=255<<24|yn(S)<<16|yn(C)<<8|yn(T)}return Cc.set(a,t),t}function Ma(a){let t=a.getContext("2d",{alpha:!0});a.dataset.engine="cpu";let e=document.createElement("canvas"),n=e.getContext("2d"),i=1,s,r,o,l,c,h,f,d,u=document.createElement("canvas");u.width=320,u.height=64;let p=u.getContext("2d");p.fillStyle="white",p.font="bold 56px Arial",p.textAlign="center",p.fillText("ANBIUX",160,53);let m=p.getImageData(0,0,320,64).data,g=new wt,_=new WeakMap;function v(x,T){let C=x.geometry,S=C.attributes.position.array,A=C.attributes.normal.array,y=C.index?.array,b=x.matrixWorld.elements,P=g.getNormalMatrix(x.matrixWorld).elements,E=_.get(C);E||(E=new Float32Array(S.length*2),_.set(C,E));let J=x.material.name,X=n_(J),N=J==="ABS",K=J==="graphite",k=x.name==="GEO-call-label",ut=k||x.name==="GEO-wordmark",at=J==="optical",w=J==="cell";for(let ot=0,pt=0;ot<S.length;ot+=3,pt+=6){let xt=S[ot],U=S[ot+1],tt=S[ot+2];E[pt]=o/2+(xt*b[0]+U*b[4]+tt*b[8]+b[12])*T,E[pt+1]=l/2-(xt*b[1]+U*b[5]+tt*b[9]+b[13])*T,E[pt+2]=xt*b[2]+U*b[6]+tt*b[10]+b[14],xt=A[ot],U=A[ot+1],tt=A[ot+2];let D=xt*P[0]+U*P[3]+tt*P[6],z=xt*P[1]+U*P[4]+tt*P[7],nt=xt*P[2]+U*P[5]+tt*P[8],$=1/Math.sqrt(D*D+z*z+nt*nt||1);D*=$,z*=$,nt*=$,E[pt+3]=D,E[pt+4]=z,E[pt+5]=nt}let Z=y?y.length:S.length/3,dt=s.data;for(let ot=0;ot<Z;ot+=3){let pt=6*(y?y[ot]:ot),xt=6*(y?y[ot+1]:ot+1),U=6*(y?y[ot+2]:ot+2),tt=E[pt],D=E[pt+1],z=E[xt]-tt,nt=E[xt+1]-D,$=E[U]-tt,et=E[U+1]-D,G=z*et-nt*$;if(G>=-1e-5)continue;let I=Math.max(0,Math.ceil(Math.min(tt,E[xt],E[U]))),H=Math.min(o-1,Math.floor(Math.max(tt,E[xt],E[U]))),F=Math.max(0,Math.ceil(Math.min(D,E[xt+1],E[U+1]))),R=Math.min(l-1,Math.floor(Math.max(D,E[xt+1],E[U+1]))),q=et/G,W=-nt/G;for(let V=F;V<=R;V++){let st=((I-tt)*et-(V-D)*$)/G,gt=((V-D)*z-(I-tt)*nt)/G,rt=V*o+I;for(let lt=I;lt<=H;lt++,st+=q,gt+=W,rt++){let it=1-st-gt;if(st<-5e-5||gt<-5e-5||it<-5e-5)continue;let Y=it*E[pt+2]+st*E[xt+2]+gt*E[U+2];if(Y<=r[rt])continue;r[rt]=Y;let yt=it*E[pt+3]+st*E[xt+3]+gt*E[U+3],vt=it*E[pt+4]+st*E[xt+4]+gt*E[U+4];h[rt]=yt*127,f[rt]=vt*127;let B=X[(127.5+vt*127.4|0)*256+(127.5+yt*127.4|0)];if(J==="diffuser"||J==="opal"){let Q=it*S[pt/2]+st*S[xt/2]+gt*S[U/2],O=it*S[pt/2+1]+st*S[xt/2+1]+gt*S[U/2+1],j=Math.sqrt(Q*Q+O*O),St=c[rt],bt=J==="opal",qt=Ut(yt+.205,.163)*Ut(vt-.246,.113)*121+Ut(j-.82,.089)*47,Zt=.64-.29*j,Ae=(1-Zt)*(180+50*vt)+qt;B=4278190080|yn((St&255)*Zt+Ae+9)|yn((St>>8&255)*Zt+Ae+6)<<8|yn((St>>16&255)*Zt+Ae+(bt?9:-11))<<16}if(N||K){let Q=(lt-o*.5)/T,O=(l*.5-V)/T,j=yt+.21*vt+.16*Q+.09*O-.09*Y,St=Math.max(0,1-Math.abs(j+.16)*8),bt=Math.max(-1,Math.min(1,O*.48+Q*.2)),qt=K?26*St*St+bt*8:bt*3;B=4278190080|yn((B&255)+qt)|yn((B>>8&255)+qt)<<8|yn((B>>16&255)+qt*1.06)<<16}if(w||at||ut){let Q=it*S[pt/2]+st*S[xt/2]+gt*S[U/2],O=it*S[pt/2+1]+st*S[xt/2+1]+gt*S[U/2+1];if(ut){let j=it*S[pt/2+2]+st*S[xt/2+2]+gt*S[U/2+2],St=O-(k?.182:0),bt=k?465:343;if(j>.8&&Math.abs(Q)<159/bt&&Math.abs(St)<31/bt){let qt=160+Q*bt|0,Zt=32-St*bt|0;m[4*(qt+Zt*320)+3]>95&&(B=4286674799)}}else if(w){let j=Math.abs(Q*2.7-Math.round(Q*2.7)),St=Math.abs(O*18-Math.round(O*18)),bt=Math.max(0,1-Math.abs(Q+O*.37+b[12]*.48+b[2]*.36)*4),qt=(j<.009?34:St<.12?7:0)+Math.floor(bt*bt*49);B+=qt*65793}else{let j=Math.hypot(Q,O),St=Ut(j-.88,.025)*44+Ut(j-.75,.012)*35,bt=Ut(j-.44,.084)*(1-O)*.72+Ut(j-.28,.02)*.49,qt=Ut(yt+.29,.13)*Ut(vt-.24-.37*yt,.039)*197,Zt=Ut(vt+.32-.49*yt,.072)*Ut(yt-.18,.19),Ae=j<.22?.21:.61,Cn=qt+St;B=4278190080|yn((B&255)*Ae+Cn+bt*8+Zt*108)|yn((B>>8&255)*Ae+Cn+bt*45+Zt*51)<<8|yn((B>>16&255)*Ae+Cn+bt*64+Zt*150)<<16}}c[rt]=B}}}}function M(x){let T=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,-.707],[-.707,.707],[.707,-.707]],C=[];for(let A=0;A<(d?24:4);A++){let y=T[A%8],b=x*(A<8?.046:A<16?.117:.224),P=Math.round(y[0]*b),E=Math.round(y[1]*b);C.push([P+E*o,P/x,-E/x,x/b])}let S=s.data;for(let A=0;A<o*l;A++){let y=r[A];if(y===-1/0)continue;let b=h[A]/127,P=f[A]/127,E=Math.sqrt(Math.max(0,1-b*b-P*P)),J=0;for(let k=0;k<C.length;k++){let ut=C[k],at=r[A+ut[0]]-y;if(at<-.25||at>.85||!Number.isFinite(at))continue;let w=at*E+ut[1]*b+ut[2]*P;w>.006&&(J+=Math.min(1,(w-.006)*ut[3])*(1-Math.abs(at)*1.1))}let X=1-Math.min(.385,J*(d?.021:.117)),N=A*4,K=d?((Math.imul(A^A>>>11,19239653)>>>22&7)-3.5)*.36:0;S[N]=S[N]*X+K,S[N+1]=S[N+1]*X+K,S[N+2]=S[N+2]*(X*.94+.06)+K}}return{getPixelRatio:()=>i,setPixelRatio:x=>i=x,setSize(x,T){o=Math.max(1,Math.floor(x*i)),l=Math.max(1,Math.floor(T*i));let C=Math.min(devicePixelRatio,i);a.width=Math.floor(x*C),a.height=Math.floor(T*C),o>a.width&&(e.width=o,e.height=l),s=t.createImageData(o,l),r=new Float32Array(o*l),c=new Uint32Array(s.data.buffer),h=new Int8Array(o*l),f=new Int8Array(o*l)},render(x,T,C){d=C,x.updateMatrixWorld(!0),s.data.fill(0),r.fill(-1/0);let S=l/(T.top-T.bottom);x.traverseVisible(A=>{A.isMesh&&v(A,S)}),M(S),o>a.width?(n.putImageData(s,0,0),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",t.drawImage(e,0,0,a.width,a.height)):t.putImageData(s,0,0)},dispose(){s=r=null}}}var ba=[];async function i_(a,t){window["anbStudy"+a]||await new Promise((o,l)=>{let c=document.createElement("script");c.src=t,c.onload=o,c.onerror=l,document.head.append(c)});let e=Uint8Array.from(atob(window["anbStudy"+a]),o=>o.charCodeAt(0)),n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=0,s=(o,l)=>{let c=i;return i+=o.BYTES_PER_ELEMENT*l,new o(n.slice(c,i))},r=[];for(;i<n.byteLength;){let[o,l]=s(Uint32Array,2),c=new be,h=Float32Array.from(s(Int16Array,o*3),f=>f/(a?242:2300));c.setIndex(new on(s(Uint16Array,l),1)),c.setAttribute("position",new on(h,3)),c.setAttribute("normal",new on(Float32Array.from(s(Int8Array,o*3),f=>f/127),3)),r.push(c)}return r}var Rc={};function s_(a){if(!Rc[a]){let t={ABS:16448248,graphite:2566451,ink:1316129,optical:992322,rubber:1052950,alloy:11711671,emitter:16767618,opal:14541285,reflector:15198442},e=new is({name:a,color:t[a],roughness:a==="optical"?.07:.46,metalness:a==="alloy"?.85:0});a==="opal"&&(e.transparent=!0,e.opacity=.5),Rc[a]=e}return Rc[a]}function Zu(a,t){if(a){if([0,29,34,35,28,17].includes(t))return"graphite";if(t<=16||[18,19,20,23].includes(t))return"ink";if([25,26,43].includes(t))return"ABS"}else{if([0,8,9,18,19,21,33,34,35,36,37].includes(t))return"graphite";if([1,20,24].includes(t))return"ink";if(t>=2&&t<=7||t>=12&&t<=17||t>=25&&t<=32)return"reflector";if(t>=45&&t<49)return"alloy"}return"ABS"}function r_(a,t){if(!a){if(t===49||t===42)return[t===49?-2:2,4,-2,.06];if(t===44)return[0,2,-6,.12];if(t===43)return[0,3,0,.25];if(t>=45)return[0,6,0,.01];if(t<24){let r=t<12?1:-1,o=t%12;return[r*3.4,o===11?2.7:-1.8,[10,22].includes(t)||o===11?0:[1,20].includes(t)?8:4,.12]}return[0,t===41?-2:-4,t===24?10:t<=37?5:t===40?1:0,.18]}if([21,22,25,26,43].includes(t))return[0,7,-58,.11];if([33,36,37,38].includes(t))return[0,-32,t===33?1:t===36?-52:t===37?-27:5,.22];if([39,40,24].includes(t))return[0,-32,0,.23];if(t===31||t===32||t===27)return[0,31,t===32?-16:0,.18];if(t===30||t===41)return[0,31,17,.19];let e=[2,4,6,8,10,12,14,16,17,28,34,35].includes(t),i=(e?[2,6,8,10,12,16,14,4,28]:[1,5,7,9,11,15,13,3,20,18]).indexOf(t),s=i<0?41:53+i*6.4;return[0,(e?-32:31)-(e?.026:.21)*s,s,.08]}function o_(a,t){let e=new oi,n=[];function i(o,l,c,h,f,d){let u=new Qi(l,s_(c));return u.position.set(h,f,d),o.add(u),u}function s(o,l=r_(a,o)){let c=new oi;return c.name="module-"+o,e.add(c),n.push([c,l]),c}function r(o,l,c,h,f,d=0){let u=s(f),p=new oi;p.position.set(o,l,c),p.rotation.x=d,u.add(p);for(let[m,g,_,v]of[[1,.16,0,"graphite"],[.86,.17,.07,"ink"],[.76,.15,.14,"rubber"]])i(p,new Wn(m*h,m*h,g*h,56),v,0,0,_*h).rotation.x=Math.PI/2;i(p,new ns(.74*h,.027*h,10,56),"alloy",0,0,.217*h),i(p,new Xn(1,44,24),"optical",0,0,.223*h).scale.set(.69*h,.69*h,.31*h)}for(let[o,l]of t.entries()){let c=s(o),h=a?o===34?1.12:o===0?1.04:0:0;if(i(c,l,Zu(a,o),0,-h*(o===0?.216:.027),h),!a&&Zu(a,o)==="reflector"){l.computeBoundingBox();let f=l.boundingBox.getCenter(new L),d=l.boundingBox.getSize(new L).x*.52,u=f.z+.19;i(c,new Wn(d,d,.07,24),"reflector",f.x,f.y,u).rotation.x=Math.PI/2,i(c,new Wn(d*.6,d*.6,.053,24),"emitter",f.x,f.y,u+.043).rotation.x=Math.PI/2,i(c,new Xn(1,24,12),"opal",f.x,f.y,u+.07).scale.set(d,d,d*.48)}}return a?(r(0,14.6,51.2,9.04,18,.218),r(0,-41.7,34.15,8.9,28,.027)):(r(7.98,-2.6,3.42,.91,1),r(-7.98,-2.6,3.42,.91,20),r(-.02,-5.85,4.98,1,24)),{root:e,moves:n}}var Ju={zh:["\u4E09\u4E91\u53F0","\u53CC\u955C\u5934","\u62C6\u89E3","\u7EC4\u88C5","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6ED1\u52A8\u67E5\u770B\u7ED3\u6784","\u7ED3\u6784\u793A\u610F","\u4E09\u7EF4\u5C55\u5385"],en:["Triple gimbal","Dual lens","Explode","Assemble","Drag to rotate \xB7 Scroll to explore","Illustrative view","3D gallery"],de:["Drei K\xF6pfe","Zwei Objektive","Zerlegen","Montieren","Ziehen zum Drehen \xB7 Scrollen f\xFCr Details","Schematische Ansicht","3D-Galerie"],es:["Tres cabezales","Doble lente","Desmontar","Montar","Arrastra para girar \xB7 Despl\xE1zate para ver","Vista ilustrativa","Galer\xEDa 3D"],fr:["Trois t\xEAtes","Double objectif","D\xE9monter","Assembler","Glissez pour tourner \xB7 D\xE9filez pour explorer","Vue indicative","Galerie 3D"],pt:["Tr\xEAs cabe\xE7as","Duas lentes","Desmontar","Montar","Arraste para girar \xB7 Role para explorar","Vista ilustrativa","Galeria 3D"]};function Ku(a){let t=a.querySelector("#studio12");if(!t||t.cleanup12)return;let e=t.querySelector("canvas"),n=Ma(e),i=[...t.querySelectorAll("button")],s=t.querySelector("input"),r=new $i,o=0,l,c=0,h=0,f,d,u,p=0,m,g=!1,_=matchMedia("(prefers-reduced-motion: reduce)");function v(){let y=Ju[document.documentElement.lang]||Ju.en;document.querySelectorAll("[data-studio-word]").forEach(b=>b.textContent=y[b.dataset.studioWord]),t.querySelector("h2").textContent=o?"K2":"K3Q",t.querySelector("[data-studio-type]").textContent=y[o],s.setAttribute("aria-label",y[2]),e.setAttribute("aria-label",y[o]+" \xB7 "+y[4])}function M(y=!1){if(!l||!e.clientWidth)return;let b=e.clientWidth,P=e.clientHeight,E=Math.min(y?2.6:1.2,(y?1420:660)/Math.max(b,P));(n.getPixelRatio()!==E||e.width!==Math.floor(b*Math.min(E,devicePixelRatio))||e.height!==Math.floor(P*Math.min(E,devicePixelRatio)))&&(n.setPixelRatio(E),n.setSize(b,P));for(let[X,[N,K,k,ut]]of l.moves){let at=rs.smoothstep(h,ut,1);X.position.set(N*at,K*at,k*at)}l.root.rotation.set(.134+.12*h,c-.37-.59*h,0),l.root.position.set((o?14:1)*h,o?-11:.65,0);let J=o?Math.max(246+110*h,(190+123*h)*P/b):Math.max(25+13*h,(28+11*h)*P/b);n.render(r,{top:J/2,bottom:-J/2},y)}function x(){clearTimeout(f),u||(u=requestAnimationFrame(()=>{u=0,M()})),f=setTimeout(()=>M(!0),190)}async function T(y){let b=++p;o=y,c=0,i.slice(0,2).forEach((P,E)=>P.setAttribute("aria-pressed",String(E===o))),v(),t.dataset.state="loading";try{let P=await(ba[y]??(ba[y]=i_(y,t.dataset["src"+y])));if(p!==b)return;l&&r.remove(l.root),l=o_(y,P),r.add(l.root),t.dataset.state="ready",x()}catch(P){ba[y]=null,t.dataset.state="error",console.warn(P)}}function C(y){h=y,s.value=Math.round(y*1e3),x()}function S(){if(_.matches)return;let y=t.getBoundingClientRect(),b=y.height-t.firstElementChild.offsetHeight,P=Math.min(1,Math.max(0,-y.top/Math.max(1,b)));Math.abs(P-h)>1e-4&&C(P)}function A(y,b=!1){if(_.matches){C(y);return}let P=t.getBoundingClientRect(),E=window.scrollY+P.top+y*(P.height-t.firstElementChild.offsetHeight);window.anbLenis?window.anbLenis.scrollTo(E,{immediate:b,duration:.9}):window.scrollTo({top:E,behavior:b?"instant":"smooth"}),b&&C(y)}addEventListener("scroll",S,{passive:!0}),addEventListener("resize",S),requestAnimationFrame(S),m=new IntersectionObserver(y=>{!g&&y[0].isIntersecting&&(g=!0,S(),T(o))},{rootMargin:"600px"}),m.observe(t),i.forEach((y,b)=>y.onclick=()=>b<2?T(b):A(b===2?1:0)),s.oninput=()=>A(+s.value/1e3,!0),e.onpointerdown=y=>{e.setPointerCapture(y.pointerId),d=[c,y.clientX]},e.onpointermove=y=>{d&&(c=d[0]+(y.clientX-d[1])*.013,x())},e.onpointerup=e.onpointercancel=()=>d=null,e.onkeydown=y=>{["ArrowLeft","ArrowRight"].includes(y.key)&&(c+=y.key==="ArrowLeft"?-.2:.2,x(),y.preventDefault())},e.ondblclick=()=>{c=0,x()},v(),addEventListener("anbiux-language",v),addEventListener("resize",x),t.cleanup12=()=>{p++,m.disconnect(),removeEventListener("scroll",S),removeEventListener("resize",S),clearTimeout(f),cancelAnimationFrame(u),removeEventListener("anbiux-language",v),removeEventListener("resize",x),n.dispose()}}typeof document<"u"&&(Ku(document),document.addEventListener("shopify:section:load",a=>Ku(a.target)),document.addEventListener("shopify:section:unload",a=>a.target.querySelector("#studio12")?.cleanup12?.()));function $u(a){let t=a.querySelector(".optic");if(!t||t.dataset.mounted)return;let e=t.querySelector("canvas"),n=e.getContext("2d");if(!n)return;t.hidden=!1,t.dataset.mounted="1";let i=matchMedia("(prefers-reduced-motion: reduce)"),s=[...t.querySelectorAll(".opt-steps button")],r=[["Inside the lens.","Scroll to take the optical assembly apart."],["Layer by layer.","Follow the light path from the front glass to the sensor."],["Light path.","Watch incoming rays bend through the glass and meet at the sensor."],["The sensor.","The sensor sits behind the lens and turns incoming light into an electrical signal."],["Glass in motion.","The lens elements align along a shared optical axis."],["Aperture.","A smaller opening lets less light through. Scroll to see the blades close and reopen."],["In focus.","The front ring seats against the barrel, completing the assembly."]],o={en:["Overview","Layers","Light","Sensor","Glass","Iris","Focus"],zh:["\u6982\u89C8","\u62C6\u89E3","\u5149\u8DEF","\u4F20\u611F\u5668","\u955C\u7247","\u5149\u5708","\u5408\u7126"],es:["Inicio","Capas","Luz","Sensor","Lentes","Iris","Foco"],de:["Start","Teile","Licht","Sensor","Linsen","Blende","Fokus"],fr:["D\xE9but","Pi\xE8ces","Lumi\xE8re","Capteur","Verres","Iris","Focus"],pt:["In\xEDcio","Pe\xE7as","Luz","Sensor","Lentes","\xCDris","Foco"]},l=[["\u955C\u5934\u5185\u90E8","\u6EDA\u52A8\u62C6\u5F00\u955C\u7B52\u3001\u955C\u7247\u548C\u611F\u5149\u7EC4\u4EF6\u3002"],["\u9010\u5C42\u5C55\u5F00","\u6CBF\u5149\u8F74\u5206\u79BB\u524D\u73AF\u3001\u4E09\u7247\u5149\u5B66\u5143\u4EF6\u548C\u540E\u5EA7\u3002"],["\u5149\u7EBF\u6C47\u805A","\u5149\u7EBF\u7A7F\u8FC7\u955C\u7247\uFF0C\u6C47\u805A\u5230\u611F\u5149\u9762\u4E0A\u3002"],["\u611F\u5149\u7EC4\u4EF6","\u5B9A\u4F4D\u9488\u4E0E\u540E\u5EA7\u5BF9\u9F50\uFF0C\u611F\u5149\u677F\u968F\u955C\u7B52\u5165\u4F4D\u3002"],["\u955C\u7247\u5165\u4F4D","\u5404\u5C42\u955C\u7247\u6CBF\u540C\u4E00\u5149\u8F74\uFF0C\u4F9D\u6B21\u88C5\u5165\u955C\u7B52\u3002"],["\u5149\u5708\u5F00\u5408","\u89C2\u5BDF\u53F6\u7247\u6536\u62E2\u548C\u6253\u5F00\u65F6\u901A\u5149\u5B54\u5F84\u7684\u53D8\u5316\u3002"],["\u91CD\u65B0\u5408\u7126","\u524D\u73AF\u9501\u5B9A\uFF0C\u955C\u7EC4\u56DE\u5230\u5B8C\u6574\u72B6\u6001\u3002"]],c=[0,.205,.32,.46,.63,.84,1],h=Math.PI*2,f=w=>Math.min(1,Math.max(0,w)),d=(w,Z,dt)=>{let ot=f((w-Z)/(dt-Z));return ot*ot*(3-2*ot)},u,p,m,g,_=-1,v=0,M=!0,x=-1,T=["#080e1d","#41516c","#111a29","#8798ae","#293853","#101526","#050713","#405273","#1a263e"],C=["#253043","#d9edff","#76849b","#f1f9ff","#9badc6","#435269","#233044","#92a9c4"],S=["#68431c","#ffe7a0","#bb7a34","#ffe3a4","#9b642c"];function A(w,Z){return Z.forEach((dt,ot)=>w.addColorStop(ot/(Z.length-1),dt)),w}function y(w,Z,dt,ot,pt){return A(n.createLinearGradient(w,Z,dt,ot),pt)}function b(w,Z,dt,ot){return A(n.createRadialGradient(w,Z,0,w,Z,dt),ot)}function P(w,Z,dt,ot=1){n.beginPath(),n.arc(0,0,w,0,h),Z&&(n.fillStyle=Z,n.fill()),dt&&(n.lineWidth=ot,n.strokeStyle=dt,n.stroke())}function E(w,Z,dt,ot,pt){n.fillStyle=pt,n.fillRect(w,Z,dt,ot)}function J(w,Z,dt){n.beginPath(),n.arc(0,0,w,0,h),n.arc(0,0,Z,0,h,!0),n.fillStyle=dt,n.fill("evenodd")}function X(w){let Z=w<.21?w*.29/.21:w<.406?.29+(w-.21)*.095/.196:w<.78?.385+(w-.406)*.57/.374:.955+(w-.78)*.045/.22,dt=u<=p,ot=d(Z,.01,.29),pt=d(Z,.77,.99),xt=.19+.94*ot-.99*pt+.055*Math.sin(Z*12),U=Math.cos(xt),tt=Math.sin(xt),D=ot*(1-pt),z=1+.08*Math.sin(Z*Math.PI*2)**2+.08*pt,nt=390+540*D,$=Math.min(u*(dt?.91:.6)/nt,p*(dt?.43:.63)/(380+250*D))*z,et=-.12-.32*D-.11*Math.sin(Z*6.28),G=Z*2.5;n.setTransform(m,0,0,m,0,0),n.clearRect(0,0,u,p),n.save(),n.translate(u*(dt?.5:.665),p*(dt?.577:.465)),n.scale($,$),n.rotate(et);function I(B,Q,O){n.save(),n.translate(B*tt,0),n.scale(U,1),n.rotate(Q),O(),n.restore()}function H(B,Q,O,j=T){let St=B*tt,bt=(B-Q)*tt;n.beginPath(),n.ellipse(bt,0,O*U,O,0,Math.PI/2,Math.PI*1.5),n.lineTo(St,-O),n.ellipse(St,0,O*U,O,0,-Math.PI/2,Math.PI/2,!0),n.closePath(),n.fillStyle=y(0,-O,0,O,j),n.fill()}function F(B,Q,O,j=T){I(B,0,()=>{J(Q,O,y(-Q,-Q,Q,Q,j)),P(Q,null,"#d5edff88",1.2),P(O,null,"#090d1c",3)})}function R(B,Q,O,j,St){n.save(),n.rotate(j);for(let bt=0;bt<Q;bt++)E(-.8,-B,1.6,bt%5?O:O*1.7,St),n.rotate(h/Q);n.restore()}function q(B,Q,O,j){I(B,O,()=>{n.globalAlpha=j,P(Q,b(0,0,Q,["#010613","#03071c","#0a193b","#12395a","#2987ac","#112652","#070b1a","#385884","#050b18"]),"#92dfff",1.4),P(Q*.74,null,"#82e8ff66",1.4),P(Q*.56,b(-Q*.23,-Q*.25,Q*.82,["#629df9","#192761","#030818","#01030c","#285c88"]),"#718fdc",1.2),P(Q*.31,b(0,0,Q*.31,["#000108","#030715","#152446"])),n.save(),n.rotate(-.49-O*.65),n.beginPath(),n.ellipse(0,-Q*.59,Q*.61,Q*.19,0,0,h),n.fillStyle=y(0,-Q*.8,0,-Q*.4,["#d5faffcf","#73d8ff55","#4e64ff00"]),n.fill(),n.beginPath(),n.ellipse(Q*.16,Q*.71,Q*.4,Q*.08,0,0,h),n.fillStyle="#9677ff99",n.fill(),n.translate(-Q*.23,-Q*.3),P(.16*Q,b(0,0,.16*Q,["white","#82edff96","#72bbff00"])),n.restore()})}n.save(),n.globalAlpha=.22+.42*D;for(let B of[174,191])n.setLineDash(B===174?[28,9,2,9]:[1,6]),P(B,null,"#83cfff",1);n.setLineDash([]),R(200,80,4,G,"#7ebdf2"),n.restore();let W=(B,Q)=>ot*(1-d(Z,B,Q)),V=-39-149*W(.53,.64),st=V-51-136*W(.37,.535),gt=-13-35*W(.59,.69),rt=17+78*W(.62,.735),lt=46+181*W(.66,.78),it=85+301*W(.73,.91);n.save(),n.globalAlpha=D,E(-475,-.8,950,1.6,y(-475,0,475,0,["#4ddfff00","#81fcff","#4ddfff00"]));for(let B of[-103,103])n.beginPath(),n.moveTo(-411,B),n.lineTo(407,B),n.setLineDash([7,8]),n.lineWidth=.9,n.strokeStyle="#93d9ff69",n.stroke();n.restore(),I(st,G,()=>{n.beginPath(),n.roundRect(-98,-98,196,196,18),n.fillStyle=y(-99,-99,99,99,["#397483","#102f41","#091525","#255867"]),n.fill(),n.strokeStyle="#9bc6d5",n.lineWidth=3,n.stroke();for(let B=0;B<4;B++){n.rotate(h/4);for(let Q=-6;Q<=6;Q++)E(Q*10-2,-93,5,9,y(0,-93,0,-84,S)),E(Q*10,-83,1,23,"#53aaa2"),Q%2===0&&E(Q*10-5,-76,10,7,"#060e1b");n.save(),n.translate(82,82),P(8,"#020812","#c8a766",3),n.restore()}E(-60,-60,120,120,"#090e1a"),E(-50,-49,100,98,y(-50,-48,50,49,C)),E(-43,-42,86,84,y(-40,-42,40,42,["#0df3ea","#29418e","#6544ad","#1d3267","#4dcbd7"]));for(let B=-40;B<=40;B+=4)E(B,-41,.5,82,"#d7fdff66"),E(-41,B,82,.5,"#d7fdff66")});for(let B=0;B<4;B++){let Q=G+Math.PI*.25+B*h/4;n.save(),n.translate(109*Math.cos(Q)*U,109*Math.sin(Q)),H(st+34,34,4,S),I(st+34,0,()=>P(4,"#ffda94")),n.restore()}H(V,44,137),H(V-35,6,138,C);for(let B=0;B<7;B++)H(V-B*4,1.6,138,C);F(V,138,87),I(V,G,()=>{R(131,90,6,0,"#c6d9ff");for(let B=0;B<4;B++)n.rotate(h/4),n.save(),n.translate(77,77),P(8,"#090c15","#a9c1d9",1.7),n.restore()});for(let[B,Q,O]of[[gt,91,G],[rt,99,-G],[lt,111,G]])H(B,12,Q),H(B-5,3,Q+1,C),F(B,Q,Q-9,C),q(B+.5,Q-10,O,.92);H(it,35,135),H(it-30,4,136,C);for(let B=0;B<11;B++)H(it-B*2.3,1,135.6,["#34415a","#b4d6fa","#465670","#13203a"]);F(it,135,89),I(it,G*2.4,()=>{R(130,120,5,0,"#bcd3ee"),P(113,null,"#101829",9),P(112,null,"#6596b9",1),P(98,null,"#77d7ff",2);for(let B=0;B<3;B++)n.rotate(h/3),E(-8,-119,16,6,"#9cefff")}),q(it+1,88,G*.25,1-.66*W(.77,.9));let Y=d(w,.225,.296)*(1-d(w,.355,.415));if(Y>0){n.save(),n.globalAlpha=Y,n.globalCompositeOperation="lighter";let B=st*tt,Q=lt*tt,O=it*tt+89,j=f((w-.225)/.17);for(let St=-3;St<=3;St++){let bt=St*22;n.beginPath(),n.moveTo(O,bt),n.lineTo(Q,bt),n.lineTo(B,0),n.strokeStyle=St===0?"#9aeaff":"#41beffae",n.lineWidth=1.6,n.stroke(),n.save();let qt=O+(B-O)*j;n.translate(qt,bt*f((qt-B)/(Q-B))),P(5,b(0,0,5,["#ffffff","#56eaff00"])),n.restore()}n.translate(B,0),P(30,b(0,0,30,["#fff","#48caff70","#118dff00"])),n.restore()}let yt=d(w,.747,.815)*(1-d(w,.882,.953));yt>0&&I(it+2,0,()=>{n.globalAlpha=yt,n.save(),P(86,null),n.clip();let B=84-63*yt;n.rotate(-.85*yt);for(let Q=0;Q<10;Q++){let O=h/10;n.rotate(O),n.beginPath(),n.moveTo(B,0),n.lineTo(B*Math.cos(O),B*Math.sin(O)),n.lineTo(108*Math.cos(O+1),108*Math.sin(O+1)),n.arc(0,0,108,O+1,1,!0),n.closePath(),n.fillStyle=y(0,0,80,80,["#091321","#415578","#12213e","#5d7292"]),n.fill(),n.strokeStyle="#80bfe594",n.lineWidth=1,n.stroke()}n.restore(),P(86,null,"#90d9ff",1.5)});let vt=d(w,.915,.99);vt>0&&I(it+2,0,()=>{n.shadowColor="#5befff",n.shadowBlur=12,n.strokeStyle="#77edff",n.lineWidth=2,n.beginPath(),n.arc(0,0,98,-Math.PI/2,h*vt-Math.PI/2),n.stroke(),n.globalAlpha=Math.sin(vt*Math.PI),P(100+vt*67,null,"#63edff",1.5)}),n.restore()}function N(){if(g=0,!M||!t.isConnected)return;let w=t.getBoundingClientRect(),Z=i.matches?c[v]:f(-w.top/Math.max(1,w.height-p));if(Z===x)return;x=Z;let dt=Z<.106?0:Z<.248?1:Z<.397?2:Z<.535?3:Z<.76?4:Z<.918?5:6;if(dt!==_){_=dt,t.querySelector(".opt-label").textContent="0"+(dt+1)+"  /  07";let ot=document.documentElement.lang.split("-")[0],pt=o[ot]||o.en,xt=ot==="zh"?l[dt]:ot==="en"?r[dt]:[pt[dt],window.anbText("lensCaption")];t.querySelector("h2").textContent=xt[0],t.querySelector("p").textContent=xt[1],s.forEach((U,tt)=>{U.textContent=pt[tt],U.setAttribute("aria-current",String(dt===tt))})}t.querySelector(".opt-track i").style.transform="scaleX("+Z+")",X(Z)}function K(){!g&&M&&(g=requestAnimationFrame(N))}function k(){u=e.clientWidth,p=e.clientHeight,m=Math.min(devicePixelRatio||1,2,2400/Math.max(u,p)),e.width=Math.round(u*m),e.height=Math.round(p*m),x=_=-1,K()}s.forEach((w,Z)=>w.addEventListener("click",()=>{if(v=Z,i.matches){K();return}let dt=t.getBoundingClientRect();window.scrollTo({top:scrollY+dt.top+(dt.height-p)*c[Z],behavior:"smooth"})}));let ut=new IntersectionObserver(([w])=>{M=w.isIntersecting,K()},{rootMargin:"250px"});ut.observe(t);let at=new ResizeObserver(k);at.observe(e),i.addEventListener("change",k),addEventListener("scroll",K,{passive:!0}),k(),addEventListener("anbiux-language",k),t.disposeOptics=()=>{removeEventListener("anbiux-language",k),ut.disconnect(),at.disconnect(),cancelAnimationFrame(g),i.removeEventListener("change",k),removeEventListener("scroll",K)}}$u(document);document.addEventListener("shopify:section:load",a=>$u(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".optic")?.disposeOptics?.());function ai(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function af(a,t){a.prototype=Object.create(t.prototype),a.prototype.constructor=a,a.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var je={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Xr={duration:.5,overwrite:!1,delay:0},Xc,Te,$t,Mn=1e8,Ht=1/Mn,Fc=Math.PI*2,a_=Fc/4,l_=0,lf=Math.sqrt,c_=Math.cos,h_=Math.sin,me=function(t){return typeof t=="string"},oe=function(t){return typeof t=="function"},ci=function(t){return typeof t=="number"},Oa=function(t){return typeof t>"u"},Zn=function(t){return typeof t=="object"},Qe=function(t){return t!==!1},qc=function(){return typeof window<"u"},Ta=function(t){return oe(t)||me(t)},cf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ne=Array.isArray,u_=/random\([^)]+\)/g,f_=/,\s*/g,Qu=/(?:-?\.?\d|\.)+/gi,Yc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,cs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Pc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Zc=/[+-]=-?[.\d]+/,d_=/[^,'"\[\]\s]+/gi,p_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ne,qn,Bc,Jc,hn={},Ca={},hf,uf=function(t){return(Ca=Ys(t,hn))&&Oe},Ua=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},qr=function(t,e){return!e&&console.warn(t)},ff=function(t,e){return t&&(hn[t]=e)&&Ca&&(Ca[t]=e)||hn},Yr=function(){return 0},m_={suppressEvents:!0,isStart:!0,kill:!1},wa={suppressEvents:!0,kill:!1},g_={suppressEvents:!0},Kc={},Ii=[],zc={},df,Ke={},Ic={},ju=30,Ea=[],$c="",Qc=function(t){var e=t[0],n,i;if(Zn(e)||oe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Ea.length;i--&&!Ea[i].targetTest(e););n=Ea[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new nh(t[i],n)))||t.splice(i,1);return t},Di=function(t){return t._gsap||Qc(bn(t))[0]._gsap},jc=function(t,e,n){return(n=t[e])&&oe(n)?t[e]():Oa(n)&&t.getAttribute&&t.getAttribute(e)||n},Ge=function(t,e){return(t=t.split(",")).forEach(e)||t},ae=function(t){return Math.round(t*1e5)/1e5||0},ee=function(t){return Math.round(t*1e7)/1e7||0},hs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},__=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ra=function(){var t=Ii.length,e=Ii.slice(0),n,i;for(zc={},Ii.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},th=function(t){return!!(t._initted||t._startAt||t.add)},pf=function(t,e,n,i){Ii.length&&!Te&&Ra(),t.render(e,n,i||!!(Te&&e<0&&th(t))),Ii.length&&!Te&&Ra()},mf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(d_).length<2?e:me(t)?t.trim():t},gf=function(t){return t},un=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},x_=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Ys=function(t,e){for(var n in e)t[n]=e[n];return t},tf=function a(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Zn(e[n])?a(t[n]||(t[n]={}),e[n]):e[n]);return t},Pa=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Gr=function(t){var e=t.parent||ne,n=t.keyframes?x_(Ne(t.keyframes)):un;if(Qe(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},v_=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},_f=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t[i],o;if(s)for(o=e[s];r&&r[s]>o;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=r,e.parent=e._dp=t,e},Fa=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,r=e._next;s?s._next=r:t[n]===e&&(t[n]=r),r?r._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Li=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},os=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},y_=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},kc=function(t,e,n,i){return t._startAt&&(Te?t._startAt.revert(wa):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},S_=function a(t){return!t||t._ts&&a(t.parent)},ef=function(t){return t._repeat?Zs(t._tTime,t=t.duration()+t._rDelay)*t:0},Zs=function(t,e){var n=Math.floor(t=ee(t/e));return t&&n===t?n-1:n},Ia=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ba=function(t){return t._end=ee(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ht)||0))},za=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ee(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ba(t),n._dirty||os(n,t)),t},xf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ia(t.rawTime(),e),(!e._dur||$r(0,e.totalDuration(),n)-e._tTime>Ht)&&e.render(n,!0)),os(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ht}},Yn=function(t,e,n,i){return e.parent&&Li(e),e._start=ee((ci(n)?n:!n&&Da(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ne?Sn(t,n,e):t._time)+e._delay),e._end=ee(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),_f(t,e,"_first","_last",t._sort?"_start":0),Da(e)||(t._recent=e),i||xf(t,e),t._ts<0&&za(t,t._tTime),t},vf=function(t,e){return(hn.ScrollTrigger||Ua("scrollTrigger",e))&&hn.ScrollTrigger.create(e,t)},yf=function(t,e,n,i,s){if(rh(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Te&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&df!==$e.frame)return Ii.push(t),t._lazy=[s,i],1},M_=function a(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||a(e))},Da=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},b_=function(t,e,n,i){var s=t.ratio,r=e<0||!e&&(!t._start&&M_(t)&&!(!t._initted&&Da(t))||(t._ts<0||t._dp._ts<0)&&!Da(t))?0:1,o=t._rDelay,l=0,c,h,f;if(o&&t._repeat&&(l=$r(0,t._tDur,e),h=Zs(l,o),t._yoyo&&h&1&&(r=1-r),h!==Zs(t._tTime,o)&&(s=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==s||Te||i||t._zTime===Ht||!e&&t._zTime){if(!t._initted&&yf(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Ht:0),n||(n=e&&!f),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=l,c=t._pt;c;)c.r(r,c.d),c=c._next;e<0&&kc(t,e,n,!0),t._onUpdate&&!n&&cn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&cn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&Li(t,1),!n&&!Te&&(cn(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},T_=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Js=function(t,e,n,i){var s=t._repeat,r=ee(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=r/t._dur),t._dur=r,t._tDur=s?s<0?1e10:ee(r*(s+1)+t._rDelay*s):r,o>0&&!i&&za(t,t._tTime=t._tDur*o),t.parent&&Ba(t),n||os(t.parent,t),t},nf=function(t){return t instanceof Le?os(t):Js(t,t._dur)},w_={_start:0,endTime:Yr,totalDuration:Yr},Sn=function a(t,e,n){var i=t.labels,s=t._recent||w_,r=t.duration()>=Mn?s.endTime(!1):t._dur,o,l,c;return me(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=r),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Ne(n)?n[0]:n).totalDuration()),o>1?a(t,e.substr(0,o-1),n)+l:r+l)):e==null?r:+e},Hr=function(t,e,n){var i=ci(e[1]),s=(i?2:1)+(t<2?0:1),r=e[s],o,l;if(i&&(r.duration=e[1]),r.parent=n,t){for(o=r,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Qe(l.vars.inherit)&&l.parent;r.immediateRender=Qe(o.immediateRender),t<2?r.runBackwards=1:r.startAt=e[s-1]}return new he(e[0],r,e[s+1])},Ni=function(t,e){return t||t===0?e(t):e},$r=function(t,e,n){return n<t?t:n>e?e:n},we=function(t,e){return!me(t)||!(e=p_.exec(t))?"":e[1]},E_=function(t,e,n){return Ni(n,function(i){return $r(t,e,i)})},Vc=[].slice,Sf=function(t,e){return t&&Zn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Zn(t[0]))&&!t.nodeType&&t!==qn},A_=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return me(i)&&!e||Sf(i,1)?(s=n).push.apply(s,bn(i)):n.push(i)})||n},bn=function(t,e,n){return $t&&!e&&$t.selector?$t.selector(t):me(t)&&!n&&(Bc||!Ks())?Vc.call((e||Jc).querySelectorAll(t),0):Ne(t)?A_(t,n):Sf(t)?Vc.call(t,0):t?[t]:[]},Gc=function(t){return t=bn(t)[0]||qr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return bn(e,n.querySelectorAll?n:n===t?qr("Invalid scope")||Jc.createElement("div"):t)}},Mf=function(t){return t.sort(function(){return .5-Math.random()})},bf=function(t){if(oe(t))return t;var e=Zn(t)?t:{each:t},n=as(e.ease),i=e.from||0,s=parseFloat(e.base)||0,r={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,f=i;return me(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],f=i[1]),function(d,u,p){var m=(p||e).length,g=r[m],_,v,M,x,T,C,S,A,y;if(!g){if(y=e.grid==="auto"?0:(e.grid||[1,Mn])[1],!y){for(S=-Mn;S<(S=p[y++].getBoundingClientRect().left)&&y<m;);y<m&&y--}for(g=r[m]=[],_=l?Math.min(y,m)*h-.5:i%y,v=y===Mn?0:l?m*f/y-.5:i/y|0,S=0,A=Mn,C=0;C<m;C++)M=C%y-_,x=v-(C/y|0),g[C]=T=c?Math.abs(c==="y"?x:M):lf(M*M+x*x),T>S&&(S=T),T<A&&(A=T);i==="random"&&Mf(g),g.max=S-A,g.min=A,g.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(y>m?m-1:c?c==="y"?m/y:y:Math.max(y,m/y))||0)*(i==="edges"?-1:1),g.b=m<0?s-m:s,g.u=we(e.amount||e.each)||0,n=n&&m<0?k_(n):n}return m=(g[d]-g.min)/g.max||0,ee(g.b+(n?n(m):m)*g.v)+g.u}},Hc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ee(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(ci(n)?0:we(n))}},Tf=function(t,e){var n=Ne(t),i,s;return!n&&Zn(t)&&(i=n=t.radius||Mn,t.values?(t=bn(t.values),(s=!ci(t[0]))&&(i*=i)):t=Hc(t.increment)),Ni(e,n?oe(t)?function(r){return s=t(r),Math.abs(s-r)<=i?s:r}:function(r){for(var o=parseFloat(s?r.x:r),l=parseFloat(s?r.y:0),c=Mn,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-o,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-o),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:r,s||h===r||ci(r)?h:h+we(r)}:Hc(t))},wf=function(t,e,n,i){return Ni(Ne(t)?!e:n===!0?!!(n=0):!i,function(){return Ne(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},C_=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,r){return r(s)},i)}},R_=function(t,e){return function(n){return t(parseFloat(n))+(e||we(n))}},P_=function(t,e,n){return Af(t,e,0,1,n)},Ef=function(t,e,n){return Ni(n,function(i){return t[~~e(i)]})},I_=function a(t,e,n){var i=e-t;return Ne(t)?Ef(t,a(0,t.length),e):Ni(n,function(s){return(i+(s-t)%i)%i+t})},D_=function a(t,e,n){var i=e-t,s=i*2;return Ne(t)?Ef(t,a(0,t.length-1),e):Ni(n,function(r){return r=(s+(r-t)%s)%s||0,t+(r>i?s-r:r)})},$s=function(t){return t.replace(u_,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(f_);return wf(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Af=function(t,e,n,i,s){var r=e-t,o=i-n;return Ni(s,function(l){return n+((l-t)/r*o||0)})},L_=function a(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var r=me(t),o={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),r)t={p:t},e={p:e};else if(Ne(t)&&!Ne(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(a(t[c-1],t[c]));f--,s=function(p){p*=f;var m=Math.min(d,~~p);return h[m](p-m)},n=e}else i||(t=Ys(Ne(t)?[]:{},t));if(!h){for(l in e)ih.call(o,t,l,"get",e[l]);s=function(p){return lh(p,o)||(r?t.p:t)}}}return Ni(n,s)},sf=function(t,e,n){var i=t.labels,s=Mn,r,o,l;for(r in i)o=i[r]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=r,s=o);return l},cn=function(t,e,n){var i=t.vars,s=i[e],r=$t,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Ii.length&&Ra(),o&&($t=o),h=l?s.apply(c,l):s.call(c),$t=r,h},kr=function(t){return Li(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Te),t.progress()<1&&cn(t,"onInterrupt"),t},qs,Cf=[],Rf=function(t){if(t)if(t=!t.name&&t.default||t,qc()||t.headless){var e=t.name,n=oe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Yr,render:lh,add:ih,kill:K_,modifier:J_,rawVars:0},r={targetTest:0,get:0,getSetter:ka,aliases:{},register:0};if(Ks(),t!==i){if(Ke[e])return;un(i,un(Pa(t,s),r)),Ys(i.prototype,Ys(s,Pa(t,r))),Ke[i.prop=e]=i,t.targetTest&&(Ea.push(i),Kc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ff(e,i),t.register&&t.register(Oe,i,He)}else Cf.push(t)},Xt=255,Vr={aqua:[0,Xt,Xt],lime:[0,Xt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xt],navy:[0,0,128],white:[Xt,Xt,Xt],olive:[128,128,0],yellow:[Xt,Xt,0],orange:[Xt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xt,0,0],pink:[Xt,192,203],cyan:[0,Xt,Xt],transparent:[Xt,Xt,Xt,0]},Dc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Xt+.5|0},Pf=function(t,e,n){var i=t?ci(t)?[t>>16,t>>8&Xt,t&Xt]:0:Vr.black,s,r,o,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Vr[t])i=Vr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),r=t.charAt(2),o=t.charAt(3),t="#"+s+s+r+r+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Xt,i&Xt,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Xt,t&Xt]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Qu),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,r=h<=.5?h*(c+1):h+c-h*c,s=h*2-r,i.length>3&&(i[3]*=1),i[0]=Dc(l+1/3,s,r),i[1]=Dc(l,s,r),i[2]=Dc(l-1/3,s,r);else if(~t.indexOf("="))return i=t.match(Yc),n&&i.length<4&&(i[3]=1),i}else i=t.match(Qu)||Vr.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Xt,r=i[1]/Xt,o=i[2]/Xt,f=Math.max(s,r,o),d=Math.min(s,r,o),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(r-o)/u+(r<o?6:0):f===r?(o-s)/u+2:(s-r)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},If=function(t){var e=[],n=[],i=-1;return t.split(li).forEach(function(s){var r=s.match(cs)||[];e.push.apply(e,r),n.push(i+=r.length+1)}),e.c=n,e},rf=function(t,e,n){var i="",s=(t+i).match(li),r=e?"hsla(":"rgba(",o=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=Pf(d,e,1))&&r+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=If(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(li,"1").split(cs),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||r+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(li),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},li=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Vr)a+="|"+t+"\\b";return new RegExp(a+")","gi")})(),N_=/hsl[a]?\(/,eh=function(t){var e=t.join(" "),n;if(li.lastIndex=0,li.test(e))return n=N_.test(e),t[1]=rf(t[1],n),t[0]=rf(t[0],n,If(t[1])),!0},Zr,$e=(function(){var a=Date.now,t=500,e=33,n=a(),i=n,s=1e3/240,r=s,o=[],l,c,h,f,d,u,p=function m(g){var _=a()-i,v=g===!0,M,x,T,C;if((_>t||_<0)&&(n+=_-e),i+=_,T=i-n,M=T-r,(M>0||v)&&(C=++f.frame,d=T-f.time*1e3,f.time=T=T/1e3,r+=M+(M>=s?0:s-M),x=1),v||(l=c(m)),x)for(u=0;u<o.length;u++)o[u](T,d,C,g)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){hf&&(!Bc&&qc()&&(qn=Bc=window,Jc=qn.document||{},hn.gsap=Oe,(qn.gsapVersions||(qn.gsapVersions=[])).push(Oe.version),uf(Ca||qn.GreenSockGlobals||!qn.gsap&&qn||{}),Cf.forEach(Rf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(g){return setTimeout(g,r-f.time*1e3+1|0)},Zr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Zr=0,c=Yr},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){s=1e3/(g||240),r=f.time*1e3+s},add:function(g,_,v){var M=_?function(x,T,C,S){g(x,T,C,S),f.remove(M)}:g;return f.remove(g),o[v?"unshift":"push"](M),Ks(),M},remove:function(g,_){~(_=o.indexOf(g))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},f})(),Ks=function(){return!Zr&&$e.wake()},Bt={},O_=/^[\d.\-M][\d.\-,\s]/,U_=/["']/g,F_=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,r=n.length,o,l,c;s<r;s++)l=n[s],o=s!==r-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(U_,"").trim():+c,i=l.substr(o+1).trim();return e},B_=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},z_=function(t){var e=(t+"").split("("),n=Bt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[F_(e[1])]:B_(t).split(",").map(mf)):Bt._CE&&O_.test(t)?Bt._CE("",t):n},k_=function(t){return function(e){return 1-t(1-e)}},as=function(t,e){return t&&(oe(t)?t:Bt[t]||z_(t))||e},us=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},r;return Ge(t,function(o){Bt[o]=hn[o]=s,Bt[r=o.toLowerCase()]=n;for(var l in s)Bt[r+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Bt[o+"."+l]=s[l]}),s},Df=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Lc=function a(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),r=s/Fc*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*h_((h-r)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Df(o);return s=Fc/s,l.config=function(c,h){return a(t,c,h)},l},Nc=function a(t,e){e===void 0&&(e=1.70158);var n=function(r){return r?--r*r*((e+1)*r+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Df(n);return i.config=function(s){return a(t,s)},i};Ge("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,t){var e=t<5?t+1:t;us(a+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;us("Elastic",Lc("in"),Lc("out"),Lc());(function(a,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?a*o*o:o<n?a*Math.pow(o-1.5/t,2)+.75:o<i?a*(o-=2.25/t)*o+.9375:a*Math.pow(o-2.625/t,2)+.984375};us("Bounce",function(r){return 1-s(1-r)},s)})(7.5625,2.75);us("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});us("Circ",function(a){return-(lf(1-a*a)-1)});us("Sine",function(a){return a===1?1:-c_(a*a_)+1});us("Back",Nc("in"),Nc("out"),Nc());Bt.SteppedEase=Bt.steps=hn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,r=1-Ht;return function(o){return((i*$r(0,r,o)|0)+s)*n}}};Xr.ease=Bt["quad.out"];Ge("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return $c+=a+","+a+"Params,"});var nh=function(t,e){this.id=l_++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:jc,this.set=e?e.getSetter:ka},Jr=(function(){function a(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Js(this,+e.duration,1,1),this.data=e.data,$t&&(this._ctx=$t,$t.data.push(this)),Zr||$e.wake()}var t=a.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Js(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Ks(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(za(this,n),!s._dp||s.parent||xf(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Yn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ht||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),pf(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ef(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ef(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Zs(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ht?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ia(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ht?0:this._rts;var o=this.totalDuration();return(r!==this._rts<0||s>0&&s<o)&&this.totalTime($r(-Math.abs(this._delay),o,s),i!==!1),Ba(this),y_(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ks(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ht,r;if(s)for(this._tTime-=Ht,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=i+Ht){s=!1;break}r=r._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=ee(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Yn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Qe(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ia(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=g_);var i=Te;return Te=n,th(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Te=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,nf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,nf(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Sn(this,n),Qe(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Qe(i)),this._dur||(this._zTime=-Ht),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ht:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ht,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ht)},t.eventCallback=function(n,i,s){var r=this.vars;return arguments.length>1?(i?(r[n]=i,s&&(r[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete r[n],this):r[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(r){var o=oe(n)?n:gf,l=function(){var h=i.then;i.then=null,s&&s(),oe(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),r(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){kr(this)},a})();un(Jr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ht,_prom:0,_ps:!1,_rts:1});var Le=(function(a){af(t,a);function t(n,i){var s;return n===void 0&&(n={}),s=a.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Qe(n.sortChildren),ne&&Yn(n.parent||ne,ai(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&vf(ai(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,r){return Hr(0,arguments,this),this},e.from=function(i,s,r){return Hr(1,arguments,this),this},e.fromTo=function(i,s,r,o){return Hr(2,arguments,this),this},e.set=function(i,s,r){return s.duration=0,s.parent=this,Gr(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new he(i,s,Sn(this,r),1),this},e.call=function(i,s,r){return Yn(this,he.delayedCall(0,i,s),r)},e.staggerTo=function(i,s,r,o,l,c,h){return r.duration=s,r.stagger=r.stagger||o,r.onComplete=c,r.onCompleteParams=h,r.parent=this,new he(i,r,Sn(this,l)),this},e.staggerFrom=function(i,s,r,o,l,c,h){return r.runBackwards=1,Gr(r).immediateRender=Qe(r.immediateRender),this.staggerTo(i,s,r,o,l,c,h)},e.staggerFromTo=function(i,s,r,o,l,c,h,f){return o.startAt=r,Gr(o).immediateRender=Qe(o.immediateRender),this.staggerTo(i,s,o,l,c,h,f)},e.render=function(i,s,r){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ee(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,m,g,_,v,M,x,T,C,S;if(this!==ne&&h>l&&i>=0&&(h=l),h!==this._tTime||r||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),d=h,x=this._start,M=this._ts,_=!M,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(C=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,r);if(d=ee(h%g),h===l?(m=this._repeat,d=c):(T=ee(h/g),m=~~T,m&&m===T&&(d=c,m--),d>c&&(d=c)),T=Zs(this._tTime,g),!o&&this._tTime&&T!==m&&this._tTime-T*g-this._dur<=0&&(T=m),C&&m&1&&(d=c-d,S=1),m!==T&&!this._lock){var A=C&&T&1,y=A===(C&&m&1);if(m<T&&(A=!A),o=A?0:h%c?c:h,this._lock=1,this.render(o||(S?0:ee(m*g)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&cn(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1,T=m),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=A?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=T_(this,ee(o),ee(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!T&&(cn(this,"onStart"),this._tTime!==h))return this;if(d>=o&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,r),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-Ht);break}}u=p}else{u=this._last;for(var b=i<0?i:d;u;){if(p=u._prev,(u._act||b<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,r);if(u.render(u._ts>0?(b-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(b-u._start)*u._ts,s,r||Te&&th(u)),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=b?-Ht:Ht);break}}u=p}}if(v&&!s&&(this.pause(),v.render(d>=o?0:-Ht)._zTime=d>=o?1:-1,this._ts))return this._start=x,Ba(this),this.render(i,s,r);this._onUpdate&&!s&&cn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Li(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(cn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var r=this;if(ci(s)||(s=Sn(this,s,i)),!(i instanceof Jr)){if(Ne(i))return i.forEach(function(o){return r.add(o,s)}),this;if(me(i))return this.addLabel(i,s);if(oe(i))i=he.delayedCall(0,i);else return this}return this!==i?Yn(this,i,s):this},e.getChildren=function(i,s,r,o){i===void 0&&(i=!0),s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=-Mn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof he?s&&l.push(c):(r&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,r)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),r=s.length;r--;)if(s[r].vars.id===i)return s[r]},e.remove=function(i){return me(i)?this.removeLabel(i):oe(i)?this.killTweensOf(i):(i.parent===this&&Fa(this,i),i===this._recent&&(this._recent=this._last),os(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ee($e.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Sn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,r){var o=he.delayedCall(0,s||Yr,r);return o.data="isPause",this._hasPause=1,Yn(this,o,Sn(this,i))},e.removePause=function(i){var s=this._first;for(i=Sn(this,i);s;)s._start===i&&s.data==="isPause"&&Li(s),s=s._next},e.killTweensOf=function(i,s,r){for(var o=this.getTweensOf(i,r),l=o.length;l--;)Pi!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var r=[],o=bn(i),l=this._first,c=ci(s),h;l;)l instanceof he?__(l._targets,o)&&(c?(!Pi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&r.push(l):(h=l.getTweensOf(o,s)).length&&r.push.apply(r,h),l=l._next;return r},e.tweenTo=function(i,s){s=s||{};var r=this,o=Sn(r,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=he.to(r,un({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale())||Ht,onStart:function(){if(r.pause(),!u){var g=s.duration||Math.abs((o-(c&&"time"in c?c.time:r._time))/r.timeScale());p._dur!==g&&Js(p,g,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,r){return this.tweenTo(s,un({startAt:{time:Sn(this,i)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),sf(this,Sn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),sf(this,Sn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ht)},e.shiftChildren=function(i,s,r){r===void 0&&(r=0);var o=this._first,l=this.labels,c;for(i=ee(i);o;)o._start>=r&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=r&&(l[c]+=i);return os(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return a.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,r;s;)r=s._next,this.remove(s),s=r;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),os(this)},e.totalDuration=function(i){var s=0,r=this,o=r._last,l=Mn,c,h,f;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-i:i));if(r._dirty){for(f=r.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&r._sort&&o._ts&&!r._lock?(r._lock=1,Yn(r,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!f&&!r._dp||f&&f.smoothChildTiming)&&(r._start+=ee(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Js(r,r===ne&&r._time>s?r._time:s,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(i){if(ne._ts&&(pf(ne,Ia(i,ne)),df=$e.frame),$e.frame>=ju){ju+=je.autoSleep||120;var s=ne._first;if((!s||!s._ts)&&je.autoSleep&&$e._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||$e.sleep()}}},t})(Jr);un(Le.prototype,{_lock:0,_hasPause:0,_forcing:0});var V_=function(t,e,n,i,s,r,o){var l=new He(this._pt,t,e,0,1,ah,null,s),c=0,h=0,f,d,u,p,m,g,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=$s(i)),r&&(v=[n,i],r(v,t,e),n=v[0],i=v[1]),d=n.match(Pc)||[];f=Pc.exec(i);)p=f[0],m=i.substring(c,f.index),u?u=(u+1)%5:m.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(g=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:m||h===1?m:",",s:g,c:p.charAt(1)==="="?hs(g,p)-g:parseFloat(p)-g,m:u&&u<4?Math.round:0},c=Pc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Zc.test(i)||_)&&(l.e=0),this._pt=l,l},ih=function(t,e,n,i,s,r,o,l,c,h){oe(i)&&(i=i(s||0,t,r));var f=t[e],d=n!=="get"?n:oe(f)?c?t[e.indexOf("set")||!oe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=oe(f)?c?q_:Nf:oh,p;if(me(i)&&(~i.indexOf("random(")&&(i=$s(i)),i.charAt(1)==="="&&(p=hs(d,i)+(we(d)||0),(p||p===0)&&(i=p))),!h||d!==i||Wc)return!isNaN(d*i)&&i!==""?(p=new He(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?Z_:Of,0,u),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!f&&!(e in t)&&Ua(e,i),V_.call(this,t,e,d,i,u,l||je.stringFilter,c))},G_=function(t,e,n,i,s){if(oe(t)&&(t=Wr(t,s,e,n,i)),!Zn(t)||t.style&&t.nodeType||Ne(t)||cf(t))return me(t)?Wr(t,s,e,n,i):t;var r={},o;for(o in t)r[o]=Wr(t[o],s,e,n,i);return r},sh=function(t,e,n,i,s,r){var o,l,c,h;if(Ke[t]&&(o=new Ke[t]).init(s,o.rawVars?e[t]:G_(e[t],i,s,r,n),n,i,r)!==!1&&(n._pt=l=new He(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==qs))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Pi,Wc,rh=function a(t,e,n){var i=t.vars,s=i.ease,r=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,m=t._startAt,g=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:g,M=t._overwrite==="auto"&&!Xc,x=t.timeline,T=i.easeReverse||f,C,S,A,y,b,P,E,J,X,N,K,k,ut;if(x&&(!d||!s)&&(s="none"),t._ease=as(s,Xr.ease),t._rEase=T&&(as(T)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||d&&!i.stagger){if(J=g[0]?Di(g[0]).harness:0,k=J&&i[J.prop],C=Pa(i,Kc),m&&(m._zTime<0&&m.progress(1),e<0&&h&&o&&!u?m.render(-1,!0):m.revert(h&&p?wa:m_),m._lazy=0),r){if(Li(t._startAt=he.set(g,un({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!m&&Qe(l),startAt:null,delay:0,onUpdate:c&&function(){return cn(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Te||!o&&!u)&&t._startAt.revert(wa),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!m){if(e&&(o=!1),A=un({overwrite:!1,data:"isFromStart",lazy:o&&!m&&Qe(l),immediateRender:o,stagger:0,parent:_},C),k&&(A[J.prop]=k),Li(t._startAt=he.set(g,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Te?t._startAt.revert(wa):t._startAt.render(-1,!0)),t._zTime=e,!o)a(t._startAt,Ht,Ht);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Qe(l)||l&&!p,S=0;S<g.length;S++){if(b=g[S],E=b._gsap||Qc(g)[S]._gsap,t._ptLookup[S]=N={},zc[E.id]&&Ii.length&&Ra(),K=v===g?S:v.indexOf(b),J&&(X=new J).init(b,k||C,t,K,v)!==!1&&(t._pt=y=new He(t._pt,b,X.name,0,1,X.render,X,0,X.priority),X._props.forEach(function(at){N[at]=y}),X.priority&&(P=1)),!J||k)for(A in C)Ke[A]&&(X=sh(A,C,t,K,b,v))?X.priority&&(P=1):N[A]=y=ih.call(t,b,A,"get",C[A],K,v,0,i.stringFilter);t._op&&t._op[S]&&t.kill(b,t._op[S]),M&&t._pt&&(Pi=t,ne.killTweensOf(b,N,t.globalTime(e)),ut=!t.parent,Pi=0),t._pt&&l&&(zc[E.id]=1)}P&&ch(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ut,d&&e<=0&&x.render(Mn,!0,!0)},H_=function(t,e,n,i,s,r,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Wc=1,t.vars[e]="+=0",rh(t,o),Wc=0,l?qr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+r*h.c,h.c=n-h.s,f.e&&(f.e=ae(n)+we(f.e)),f.b&&(f.b=h.s+we(f.b))},W_=function(t,e){var n=t[0]?Di(t[0]).harness:0,i=n&&n.aliases,s,r,o,l;if(!i)return e;s=Ys({},e);for(r in i)if(r in s)for(l=i[r].split(","),o=l.length;o--;)s[l[o]]=s[r];return s},X_=function(t,e,n,i){var s=e.ease||i||"power1.inOut",r,o;if(Ne(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(r in e)o=n[r]||(n[r]=[]),r==="ease"||o.push({t:parseFloat(t),v:e[r],e:s})},Wr=function(t,e,n,i,s){return oe(t)?t.call(e,n,i,s):me(t)&&~t.indexOf("random(")?$s(t):t},La=$c+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Lf={};Ge(La+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Lf[a]=1});La=La.split(",");var he=(function(a){af(t,a);function t(n,i,s,r){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=a.call(this,r?i:Gr(i))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,m=l.defaults,g=l.scrollTrigger,_=i.parent||ne,v=(Ne(n)||cf(n)?ci(n[0]):"length"in i)?[n]:bn(n),M,x,T,C,S,A,y,b;if(o._targets=v.length?Qc(v):qr("GSAP target "+n+" not found. https://gsap.com",!je.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,p||d||Ta(c)||Ta(h)){i=o.vars;var P=i.easeReverse||i.yoyoEase;if(M=o.timeline=new Le({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:v}),M.kill(),M.parent=M._dp=ai(o),M._start=0,d||Ta(c)||Ta(h)){if(C=v.length,y=d&&bf(d),Zn(d))for(S in d)~La.indexOf(S)&&(b||(b={}),b[S]=d[S]);for(x=0;x<C;x++)T=Pa(i,Lf),T.stagger=0,P&&(T.easeReverse=P),b&&Ys(T,b),A=v[x],T.duration=+Wr(c,ai(o),x,A,v),T.delay=(+Wr(h,ai(o),x,A,v)||0)-o._delay,!d&&C===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),M.to(A,T,y?y(x,A,v):0),M._ease=Bt.none;M.duration()?c=h=0:o.timeline=0}else if(p){Gr(un(M.vars.defaults,{ease:"none"})),M._ease=as(p.ease||i.ease||"none");var E=0,J,X,N;if(Ne(p))p.forEach(function(K){return M.to(v,K,">")}),M.duration();else{T={};for(S in p)S==="ease"||S==="easeEach"||X_(S,p[S],T,p.easeEach);for(S in T)for(J=T[S].sort(function(K,k){return K.t-k.t}),E=0,x=0;x<J.length;x++)X=J[x],N={ease:X.e,duration:(X.t-(x?J[x-1].t:0))/100*c},N[S]=X.v,M.to(v,N,E),E+=N.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return u===!0&&!Xc&&(Pi=ai(o),ne.killTweensOf(v),Pi=0),Yn(_,ai(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!p&&o._start===ee(_._time)&&Qe(f)&&S_(ai(o))&&_.data!=="nested")&&(o._tTime=-Ht,o.render(Math.max(0,-h)||0)),g&&vf(ai(o),g),o}var e=t.prototype;return e.render=function(i,s,r){var o=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Ht&&!h?l:i<Ht?0:i,d,u,p,m,g,_,v,M;if(!c)b_(this,i,s,r);else if(f!==this._tTime||!i||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,M=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(m*100+i,s,r);if(d=ee(f%m),f===l?(p=this._repeat,d=c):(g=ee(f/m),p=~~g,p&&p===g?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),g=Zs(this._tTime,m),d===o&&!r&&this._initted&&p===g)return this._tTime=f,this;p!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==m&&this._initted&&(this._lock=r=1,this.render(ee(m*p),!0).invalidate()._lock=0)}if(!this._initted){if(yf(this,h?i:d,r,s,f))return this._tTime=0,this;if(o!==this._time&&!(r&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(i,s,r)}if(this._rEase){var x=d<o;if(x!==this._inv){var T=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(x?-1:1)/T:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!g&&(cn(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),s,r)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&kc(this,i,s,r),cn(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!s&&this.parent&&cn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&kc(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Li(this,1),!s&&!(h&&!o)&&(f||o||_)&&(cn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,r,o,l){Zr||$e.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||rh(this,c),h=this._ease(c/this._dur),H_(this,i,s,r,o,h,c,l)?this.resetTo(i,s,r,o,1):(za(this,0),this.parent||_f(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?kr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Te),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Pi&&Pi.vars.overwrite!==!0)._first||kr(this),this.parent&&r!==this.timeline.totalDuration()&&Js(this,this._dur*this.timeline._tDur/r,0,1),this}var o=this._targets,l=i?bn(i):o,c=this._ptLookup,h=this._pt,f,d,u,p,m,g,_;if((!s||s==="all")&&v_(o,l))return s==="all"&&(this._pt=0),kr(this);for(f=this._op=this._op||[],s!=="all"&&(me(s)&&(m={},Ge(s,function(v){return m[v]=1}),s=m),s=W_(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],s==="all"?(f[_]=s,p=d,u={}):(u=f[_]=f[_]||{},p=s);for(m in p)g=d&&d[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&Fa(this,g,"_pt"),delete d[m]),u!=="all"&&(u[m]=1)}return this._initted&&!this._pt&&h&&kr(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Hr(1,arguments)},t.delayedCall=function(i,s,r,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:o})},t.fromTo=function(i,s,r){return Hr(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,r){return ne.killTweensOf(i,s,r)},t})(Jr);un(he.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ge("staggerTo,staggerFrom,staggerFromTo",function(a){he[a]=function(){var t=new Le,e=Vc.call(arguments,0);return e.splice(a==="staggerFromTo"?5:4,0,0),t[a].apply(t,e)}});var oh=function(t,e,n){return t[e]=n},Nf=function(t,e,n){return t[e](n)},q_=function(t,e,n,i){return t[e](i.fp,n)},Y_=function(t,e,n){return t.setAttribute(e,n)},ka=function(t,e){return oe(t[e])?Nf:Oa(t[e])&&t.setAttribute?Y_:oh},Of=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Z_=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ah=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},lh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},J_=function(t,e,n,i){for(var s=this._pt,r;s;)r=s._next,s.p===i&&s.modifier(t,e,n),s=r},K_=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Fa(this,e,"_pt"):e.dep||(n=1),e=i;return!n},$_=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},ch=function(t){for(var e=t._pt,n,i,s,r;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:r)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:r=e,e=n}t._pt=s},He=(function(){function a(e,n,i,s,r,o,l,c,h){this.t=n,this.s=s,this.c=r,this.p=i,this.r=o||Of,this.d=l||this,this.set=c||oh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=a.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=$_,this.m=n,this.mt=s,this.tween=i},a})();Ge($c+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Kc[a]=1});hn.TweenMax=hn.TweenLite=he;hn.TimelineLite=hn.TimelineMax=Le;ne=new Le({sortChildren:!1,defaults:Xr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});je.stringFilter=eh;var ls=[],Aa={},Q_=[],of=0,j_=0,Oc=function(t){return(Aa[t]||Q_).map(function(e){return e()})},Kr=function(){var t=Date.now(),e=[];t-of>2&&(Oc("matchMediaInit"),ls.forEach(function(n){var i=n.queries,s=n.conditions,r,o,l,c;for(o in i)r=qn.matchMedia(i[o]).matches,r&&(l=1),r!==s[o]&&(s[o]=r,c=1);c&&(n.revert(),l&&e.push(n))}),Oc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),of=t,Oc("matchMedia"))},Uf=(function(){function a(e,n){this.selector=n&&Gc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=j_++,e&&this.add(e)}var t=a.prototype;return t.add=function(n,i,s){oe(n)&&(s=i,i=n,n=oe);var r=this,o=function(){var c=$t,h=r.selector,f;return c&&c!==r&&c.data.push(r),s&&(r.selector=Gc(s)),$t=r,f=i.apply(r,arguments),oe(f)&&r._r.push(f),$t=c,r.selector=h,r.isReverted=!1,f};return r.last=o,n===oe?o(r,function(l){return r.add(null,l)}):n?r[n]=o:o},t.ignore=function(n){var i=$t;$t=null,n(this),$t=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof he&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Le?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof he)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var r=ls.length;r--;)ls[r].id===this.id&&ls.splice(r,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Kr):o.removeEventListener("change",Kr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},a})(),tx=(function(){function a(e){this.contexts=[],this.scope=e,$t&&$t.data.push(this)}var t=a.prototype;return t.add=function(n,i,s){Zn(n)||(n={matches:n});var r=new Uf(0,s||this.scope),o=r.conditions={},l,c,h;$t&&!r.selector&&(r.selector=$t.selector),this.contexts.push(r),i=r.add("onMatch",i),r.queries=n;for(c in n)c==="all"?h=1:(l=qn.matchMedia(n[c]),l&&(ls.indexOf(r)<0&&ls.push(r),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Kr):l.addEventListener("change",Kr),(r._mqs||(r._mqs=[])).push(l)));return h&&i(r,function(f){return r.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),Na={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Rf(i)})},timeline:function(t){return new Le(t)},getTweensOf:function(t,e){return ne.getTweensOf(t,e)},getProperty:function(t,e,n,i){me(t)&&(t=bn(t)[0]);var s=Di(t||{}).get,r=n?gf:mf;return n==="native"&&(n=""),t&&(e?r((Ke[e]&&Ke[e].get||s)(t,e,n,i)):function(o,l,c){return r((Ke[o]&&Ke[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=bn(t),t.length>1){var i=t.map(function(h){return Oe.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var r=Ke[e],o=Di(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=r?function(h){var f=new r;qs._pt=0,f.init(t,n?h+n:h,qs,0,[t]),f.render(1,f),qs._pt&&lh(1,qs)}:o.set(t,l);return r?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=Oe.to(t,un((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),r=function(l,c,h){return s.resetTo(e,l,c,h)};return r.tween=s,r},isTweening:function(t){return ne.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=as(t.ease,Xr.ease)),tf(Xr,t||{})},config:function(t){return tf(je,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,r=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Ke[o]&&!hn[o]&&qr(e+" effect requires "+o+" plugin.")}),Ic[e]=function(o,l,c){return n(bn(o),un(l||{},s),c)},r&&(Le.prototype[e]=function(o,l,c){return this.add(Ic[e](o,Zn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Bt[t]=as(e)},parseEase:function(t,e){return arguments.length?as(t,e):Bt},getById:function(t){return ne.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Le(t),i,s;for(n.smoothChildTiming=Qe(t.smoothChildTiming),ne.remove(n),n._dp=0,n._time=n._tTime=ne._time,i=ne._first;i;)s=i._next,(e||!(!i._dur&&i instanceof he&&i.vars.onComplete===i._targets[0]))&&Yn(n,i,i._start-i._delay),i=s;return Yn(ne,n,0),n},context:function(t,e){return t?new Uf(t,e):$t},matchMedia:function(t){return new tx(t)},matchMediaRefresh:function(){return ls.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Kr()},addEventListener:function(t,e){var n=Aa[t]||(Aa[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Aa[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:I_,wrapYoyo:D_,distribute:bf,random:wf,snap:Tf,normalize:P_,getUnit:we,clamp:E_,splitColor:Pf,toArray:bn,selector:Gc,mapRange:Af,pipe:C_,unitize:R_,interpolate:L_,shuffle:Mf},install:uf,effects:Ic,ticker:$e,updateRoot:Le.updateRoot,plugins:Ke,globalTimeline:ne,core:{PropTween:He,globals:ff,Tween:he,Timeline:Le,Animation:Jr,getCache:Di,_removeLinkedListItem:Fa,reverting:function(){return Te},context:function(t){return t&&$t&&($t.data.push(t),t._ctx=$t),$t},suppressOverwrites:function(t){return Xc=t}}};Ge("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Na[a]=he[a]});$e.add(Le.updateRoot);qs=Na.to({},{duration:0});var ex=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},nx=function(t,e){var n=t._targets,i,s,r;for(i in e)for(s=n.length;s--;)r=t._ptLookup[s][i],r&&(r=r.d)&&(r._pt&&(r=ex(r,i)),r&&r.modifier&&r.modifier(e[i],t,n[s],i))},Uc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,r){r._onInit=function(o){var l,c;if(me(s)&&(l={},Ge(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}nx(o,s)}}}},Oe=Na.registerPlugin({name:"attr",init:function(t,e,n,i,s){var r,o,l;this.tween=n;for(r in e)l=t.getAttribute(r)||"",o=this.add(t,"setAttribute",(l||0)+"",e[r],i,s,0,0,r),o.op=r,o.b=l,this._props.push(r)},render:function(t,e){for(var n=e._pt;n;)Te?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Uc("roundProps",Hc),Uc("modifiers"),Uc("snap",Tf))||Na;he.version=Le.version=Oe.version="3.15.1";hf=1;qc()&&Ks();var ix=Bt.Power0,sx=Bt.Power1,rx=Bt.Power2,ox=Bt.Power3,ax=Bt.Power4,lx=Bt.Linear,cx=Bt.Quad,hx=Bt.Cubic,ux=Bt.Quart,fx=Bt.Quint,dx=Bt.Strong,px=Bt.Elastic,mx=Bt.Back,gx=Bt.SteppedEase,_x=Bt.Bounce,xx=Bt.Sine,vx=Bt.Expo,yx=Bt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ff,Oi,js,mh,ms,Sx,Bf,gh,Mx=function(){return typeof window<"u"},ui={},ps=180/Math.PI,tr=Math.PI/180,Qs=Math.atan2,zf=1e8,_h=/([A-Z])/g,bx=/(left|right|width|margin|padding|x)/i,Tx=/[\s,\(]\S/,Jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},uh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},wx=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ex=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Ax=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Cx=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Yf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Zf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Rx=function(t,e,n){return t.style[e]=n},Px=function(t,e,n){return t.style.setProperty(e,n)},Ix=function(t,e,n){return t._gsap[e]=n},Dx=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Lx=function(t,e,n,i,s){var r=t._gsap;r.scaleX=r.scaleY=n,r.renderTransform(s,r)},Nx=function(t,e,n,i,s){var r=t._gsap;r[e]=n,r.renderTransform(s,r)},ie="transform",tn=ie+"Origin",Ox=function a(t,e){var n=this,i=this.target,s=i.style,r=i._gsap;if(t in ui&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Jn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=hi(i,o)}):this.tfm[t]=r.x?r[t]:hi(i,t),t===tn&&(this.tfm.zOrigin=r.zOrigin);else return Jn.transform.split(",").forEach(function(o){return a.call(n,o,e)});if(this.props.indexOf(ie)>=0)return;r.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(tn,e,"")),t=ie}(s||e)&&this.props.push(t,e,s[t])},Jf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Ux=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,r;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(_h,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)i[r]=this.tfm[r];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=gh(),(!s||!s.isStart)&&!n[ie]&&(Jf(n),i.zOrigin&&n[tn]&&(n[tn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Kf=function(t,e){var n={target:t,props:[],revert:Ux,save:Ox};return t._gsap||Oe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},$f,fh=function(t,e){var n=Oi.createElementNS?Oi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Oi.createElement(t);return n&&n.style?n:Oi.createElement(t)},fn=function a(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(_h,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&a(t,er(e)||e,1)||""},kf="O,Moz,ms,Ms,Webkit".split(","),er=function(t,e,n){var i=e||ms,s=i.style,r=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(kf[r]+t in s););return r<0?null:(r===3?"ms":r>=0?kf[r]:"")+t},dh=function(){Mx()&&window.document&&(Ff=window,Oi=Ff.document,js=Oi.documentElement,ms=fh("div")||{style:{}},Sx=fh("div"),ie=er(ie),tn=ie+"Origin",ms.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$f=!!er("perspective"),gh=Oe.core.reverting,mh=1)},Vf=function(t){var e=t.ownerSVGElement,n=fh("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),js.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),js.removeChild(n),s},Gf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Qf=function(t){var e,n;try{e=t.getBBox()}catch{e=Vf(t),n=1}return e&&(e.width||e.height)||n||(e=Vf(t)),e&&!e.width&&!e.x&&!e.y?{x:+Gf(t,["x","cx","x1"])||0,y:+Gf(t,["y","cy","y1"])||0,width:0,height:0}:e},jf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Qf(t))},Fi=function(t,e){if(e){var n=t.style,i;e in ui&&e!==tn&&(e=ie),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(_h,"-$1").toLowerCase())):n.removeAttribute(e)}},Ui=function(t,e,n,i,s,r){var o=new He(t._pt,e,n,0,1,r?Zf:Yf);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},Hf={deg:1,rad:1,turn:1},Fx={grid:1,flex:1},Bi=function a(t,e,n,i){var s=parseFloat(n)||0,r=(n+"").trim().substr((s+"").length)||"px",o=ms.style,l=bx.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,m,g,_;if(i===r||!s||Hf[i]||Hf[r])return s;if(r!=="px"&&!d&&(s=a(t,e,n,"px")),_=t.getCTM&&jf(t),(u||r==="%")&&(ui[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],ae(u?s/p*f:s/100*p);if(o[l?"width":"height"]=f+(d?r:i),m=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===Oi||!m.appendChild)&&(m=Oi.body),g=m._gsap,g&&u&&g.width&&l&&g.time===$e.time&&!g.uncache)return ae(s/g.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,p=t[h],v?t.style[e]=v:Fi(t,e)}else(u||r==="%")&&!Fx[fn(m,"display")]&&(o.position=fn(t,"position")),m===t&&(o.position="static"),m.appendChild(ms),p=ms[h],m.removeChild(ms),o.position="absolute";return l&&u&&(g=Di(m),g.time=$e.time,g.width=m[h]),ae(d?p*s/f:p&&s?f/p*s:0)},hi=function(t,e,n,i){var s;return mh||dh(),e in Jn&&e!=="transform"&&(e=Jn[e],~e.indexOf(",")&&(e=e.split(",")[0])),ui[e]&&e!=="transform"?(s=to(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ga(fn(t,tn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Va[e]&&Va[e](t,e,n)||fn(t,e)||jc(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Bi(t,e,s,n)+n:s},Bx=function(t,e,n,i){if(!n||n==="none"){var s=er(e,t,1),r=s&&fn(t,s,1);r&&r!==n?(e=s,n=r):e==="borderColor"&&(n=fn(t,"borderTopColor"))}var o=new He(this._pt,t.style,e,0,1,ah),l=0,c=0,h,f,d,u,p,m,g,_,v,M,x,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=fn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=t.style[e],t.style[e]=i,i=fn(t,e)||i,m?t.style[e]=m:Fi(t,e)),h=[n,i],eh(h),n=h[0],i=h[1],d=n.match(cs)||[],T=i.match(cs)||[],T.length){for(;f=cs.exec(i);)g=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),g!==(m=d[c++]||"")&&(u=parseFloat(m)||0,x=m.substr((u+"").length),g.charAt(1)==="="&&(g=hs(u,g)+x),_=parseFloat(g),M=g.substr((_+"").length),l=cs.lastIndex-M.length,M||(M=M||je.units[e]||x,l===i.length&&(i+=M,o.e+=M)),x!==M&&(u=Bi(t,e,m,M)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:u,c:_-u,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?Zf:Yf;return Zc.test(i)&&(o.e=0),this._pt=o,o},Wf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},zx=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Wf[n]||n,e[1]=Wf[i]||i,e.join(" ")},kx=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,r=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],ui[o]&&(l=1,o=o==="transformOrigin"?tn:ie),Fi(n,o);l&&(Fi(n,ie),r&&(r.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",to(n,1),r.uncache=1,Jf(i)))}},Va={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var r=t._pt=new He(t._pt,e,n,0,0,kx);return r.u=i,r.pr=-10,r.tween=s,t._props.push(n),1}}},jr=[1,0,0,1,0,0],td={},ed=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Xf=function(t){var e=fn(t,ie);return ed(e)?jr:e.substr(7).match(Yc).map(ae)},xh=function(t,e){var n=t._gsap||Di(t),i=t.style,s=Xf(t),r,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?jr:s):(s===jr&&!t.offsetParent&&t!==js&&!n.svg&&(l=i.display,i.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,js.appendChild(t)),s=Xf(t),l?i.display=l:Fi(t,"display"),c&&(o?r.insertBefore(t,o):r?r.appendChild(t):js.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ph=function(t,e,n,i,s,r){var o=t._gsap,l=s||xh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,u=l[0],p=l[1],m=l[2],g=l[3],_=l[4],v=l[5],M=e.split(" "),x=parseFloat(M[0])||0,T=parseFloat(M[1])||0,C,S,A,y;n?l!==jr&&(S=u*g-p*m)&&(A=x*(g/S)+T*(-m/S)+(m*v-g*_)/S,y=x*(-p/S)+T*(u/S)-(u*v-p*_)/S,x=A,T=y):(C=Qf(t),x=C.x+(~M[0].indexOf("%")?x/100*C.width:x),T=C.y+(~(M[1]||M[0]).indexOf("%")?T/100*C.height:T)),i||i!==!1&&o.smooth?(_=x-c,v=T-h,o.xOffset=f+(_*u+v*m)-_,o.yOffset=d+(_*p+v*g)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[tn]="0px 0px",r&&(Ui(r,o,"xOrigin",c,x),Ui(r,o,"yOrigin",h,T),Ui(r,o,"xOffset",f,o.xOffset),Ui(r,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+T)},to=function(t,e){var n=t._gsap||new nh(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,r="px",o="deg",l=getComputedStyle(t),c=fn(t,tn)||"0",h,f,d,u,p,m,g,_,v,M,x,T,C,S,A,y,b,P,E,J,X,N,K,k,ut,at,w,Z,dt,ot,pt,xt;return h=f=d=m=g=_=v=M=x=0,u=p=1,n.svg=!!(t.getCTM&&jf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ie]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ie]!=="none"?l[ie]:"")),i.scale=i.rotate=i.translate="none"),S=xh(t,n.svg),n.svg&&(n.uncache?(ut=t.getBBox(),c=n.xOrigin-ut.x+"px "+(n.yOrigin-ut.y)+"px",k=""):k=!e&&t.getAttribute("data-svg-origin"),ph(t,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,S)),T=n.xOrigin||0,C=n.yOrigin||0,S!==jr&&(P=S[0],E=S[1],J=S[2],X=S[3],h=N=S[4],f=K=S[5],S.length===6?(u=Math.sqrt(P*P+E*E),p=Math.sqrt(X*X+J*J),m=P||E?Qs(E,P)*ps:0,v=J||X?Qs(J,X)*ps+m:0,v&&(p*=Math.abs(Math.cos(v*tr))),n.svg&&(h-=T-(T*P+C*J),f-=C-(T*E+C*X))):(xt=S[6],ot=S[7],w=S[8],Z=S[9],dt=S[10],pt=S[11],h=S[12],f=S[13],d=S[14],A=Qs(xt,dt),g=A*ps,A&&(y=Math.cos(-A),b=Math.sin(-A),k=N*y+w*b,ut=K*y+Z*b,at=xt*y+dt*b,w=N*-b+w*y,Z=K*-b+Z*y,dt=xt*-b+dt*y,pt=ot*-b+pt*y,N=k,K=ut,xt=at),A=Qs(-J,dt),_=A*ps,A&&(y=Math.cos(-A),b=Math.sin(-A),k=P*y-w*b,ut=E*y-Z*b,at=J*y-dt*b,pt=X*b+pt*y,P=k,E=ut,J=at),A=Qs(E,P),m=A*ps,A&&(y=Math.cos(A),b=Math.sin(A),k=P*y+E*b,ut=N*y+K*b,E=E*y-P*b,K=K*y-N*b,P=k,N=ut),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,_=180-_),u=ae(Math.sqrt(P*P+E*E+J*J)),p=ae(Math.sqrt(K*K+xt*xt)),A=Qs(N,K),v=Math.abs(A)>2e-4?A*ps:0,x=pt?1/(pt<0?-pt:pt):0),n.svg&&(k=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!ed(fn(t,ie)),k&&t.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(u*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+r,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+r,n.z=d+r,n.scaleX=ae(u),n.scaleY=ae(p),n.rotation=ae(m)+o,n.rotationX=ae(g)+o,n.rotationY=ae(_)+o,n.skewX=v+o,n.skewY=M+o,n.transformPerspective=x+r,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[tn]=Ga(c)),n.xOffset=n.yOffset=0,n.force3D=je.force3D,n.renderTransform=n.svg?Gx:$f?nd:Vx,n.uncache=0,n},Ga=function(t){return(t=t.split(" "))[0]+" "+t[1]},hh=function(t,e,n){var i=we(e);return ae(parseFloat(e)+parseFloat(Bi(t,"x",n+"px",i)))+i},Vx=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,nd(t,e)},fs="0deg",Qr="0px",ds=") ",nd=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,m=n.scaleY,g=n.transformPerspective,_=n.force3D,v=n.target,M=n.zOrigin,x="",T=_==="auto"&&t&&t!==1||_===!0;if(M&&(f!==fs||h!==fs)){var C=parseFloat(h)*tr,S=Math.sin(C),A=Math.cos(C),y;C=parseFloat(f)*tr,y=Math.cos(C),r=hh(v,r,S*y*-M),o=hh(v,o,-Math.sin(C)*-M),l=hh(v,l,A*y*-M+M)}g!==Qr&&(x+="perspective("+g+ds),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(T||r!==Qr||o!==Qr||l!==Qr)&&(x+=l!==Qr||T?"translate3d("+r+", "+o+", "+l+") ":"translate("+r+", "+o+ds),c!==fs&&(x+="rotate("+c+ds),h!==fs&&(x+="rotateY("+h+ds),f!==fs&&(x+="rotateX("+f+ds),(d!==fs||u!==fs)&&(x+="skew("+d+", "+u+ds),(p!==1||m!==1)&&(x+="scale("+p+", "+m+ds),v.style[ie]=x||"translate(0, 0)"},Gx=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,r=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,m=n.yOrigin,g=n.xOffset,_=n.yOffset,v=n.forceCSS,M=parseFloat(r),x=parseFloat(o),T,C,S,A,y;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=tr,c*=tr,T=Math.cos(l)*f,C=Math.sin(l)*f,S=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=tr,y=Math.tan(c-h),y=Math.sqrt(1+y*y),S*=y,A*=y,h&&(y=Math.tan(h),y=Math.sqrt(1+y*y),T*=y,C*=y)),T=ae(T),C=ae(C),S=ae(S),A=ae(A)):(T=f,A=d,C=S=0),(M&&!~(r+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(M=Bi(u,"x",r,"px"),x=Bi(u,"y",o,"px")),(p||m||g||_)&&(M=ae(M+p-(p*T+m*S)+g),x=ae(x+m-(p*C+m*A)+_)),(i||s)&&(y=u.getBBox(),M=ae(M+i/100*y.width),x=ae(x+s/100*y.height)),y="matrix("+T+","+C+","+S+","+A+","+M+","+x+")",u.setAttribute("transform",y),v&&(u.style[ie]=y)},Hx=function(t,e,n,i,s){var r=360,o=me(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ps:1),c=l-i,h=i+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=r,c!==c%(r/2)&&(c+=c<0?r:-r)),f==="cw"&&c<0?c=(c+r*zf)%r-~~(c/r)*r:f==="ccw"&&c>0&&(c=(c-r*zf)%r-~~(c/r)*r)),t._pt=d=new He(t._pt,e,n,i,c,wx),d.e=h,d.u="deg",t._props.push(n),d},qf=function(t,e){for(var n in e)t[n]=e[n];return t},Wx=function(t,e,n){var i=qf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",r=n.style,o,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),r[ie]=e,o=to(n,1),Fi(n,ie),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ie],r[ie]=e,o=to(n,1),r[ie]=c);for(l in ui)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(u=we(c),p=we(h),f=u!==p?Bi(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new He(t._pt,o,l,f,d-f,uh),t._pt.u=p||0,t._props.push(l));qf(o,i)};Ge("padding,margin,Width,Radius",function(a,t){var e="Top",n="Right",i="Bottom",s="Left",r=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?a+o:"border"+o+a});Va[t>1?"border"+a:a]=function(o,l,c,h,f){var d,u;if(arguments.length<4)return d=r.map(function(p){return hi(o,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},r.forEach(function(p,m){return u[p]=d[m]=d[m]||d[(m-1)/2|0]}),o.init(l,u,f)}});var vh={name:"css",register:dh,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var r=this._props,o=t.style,l=n.vars.startAt,c,h,f,d,u,p,m,g,_,v,M,x,T,C,S,A,y;mh||dh(),this.styles=this.styles||Kf(t),A=this.styles.props,this.tween=n;for(m in e)if(m!=="autoRound"&&(h=e[m],!(Ke[m]&&sh(m,e,n,i,t,s)))){if(u=typeof h,p=Va[m],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=$s(h)),p)p(this,t,m,h,n)&&(S=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),h+="",li.lastIndex=0,li.test(c)||(g=we(c),_=we(h),_?g!==_&&(c=Bi(t,m,c,_)+_):g&&(h+=g)),this.add(o,"setProperty",c,h,i,s,0,0,m),r.push(m),A.push(m,0,o[m]);else if(u!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,t,s):l[m],me(c)&&~c.indexOf("random(")&&(c=$s(c)),we(c+"")||c==="auto"||(c+=je.units[m]||we(hi(t,m))||""),(c+"").charAt(1)==="="&&(c=hi(t,m))):c=hi(t,m),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),m in Jn&&(m==="autoAlpha"&&(d===1&&hi(t,"visibility")==="hidden"&&f&&(d=0),A.push("visibility",0,o.visibility),Ui(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),m!=="scale"&&m!=="transform"&&(m=Jn[m],~m.indexOf(",")&&(m=m.split(",")[0]))),M=m in ui,M){if(this.styles.save(m),y=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=fn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=t.style.perspective;t.style.perspective=h,h=fn(t,"perspective"),b?t.style.perspective=b:Fi(t,"perspective")}f=parseFloat(h)}if(x||(T=t._gsap,T.renderTransform&&!e.parseTransform||to(t,e.parseTransform),C=e.smoothOrigin!==!1&&T.smooth,x=this._pt=new He(this._pt,o,ie,0,1,T.renderTransform,T,0,-1),x.dep=1),m==="scale")this._pt=new He(this._pt,T,"scaleY",T.scaleY,(v?hs(T.scaleY,v+f):f)-T.scaleY||0,uh),this._pt.u=0,r.push("scaleY",m),m+="X";else if(m==="transformOrigin"){A.push(tn,0,o[tn]),h=zx(h),T.svg?ph(t,h,0,C,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&Ui(this,T,"zOrigin",T.zOrigin,_),Ui(this,o,m,Ga(c),Ga(h)));continue}else if(m==="svgOrigin"){ph(t,h,1,C,0,this);continue}else if(m in td){Hx(this,T,m,d,v?hs(d,v+h):h);continue}else if(m==="smoothOrigin"){Ui(this,T,"smooth",T.smooth,h);continue}else if(m==="force3D"){T[m]=h;continue}else if(m==="transform"){Wx(this,h,t);continue}}else m in o||(m=er(m)||m);if(M||(f||f===0)&&(d||d===0)&&!Tx.test(h)&&m in o)g=(c+"").substr((d+"").length),f||(f=0),_=we(h)||(m in je.units?je.units[m]:g),g!==_&&(d=Bi(t,m,c,_)),this._pt=new He(this._pt,M?T:o,m,d,(v?hs(d,v+f):f)-d,!M&&(_==="px"||m==="zIndex")&&e.autoRound!==!1?Cx:uh),this._pt.u=_||0,M&&y!==h?(this._pt.b=c,this._pt.e=y,this._pt.r=Ax):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Ex);else if(m in o)Bx.call(this,t,m,c,v?v+h:h);else if(m in t)this.add(t,m,c||t[m],v?v+h:h,i,s);else if(m!=="parseTransform"){Ua(m,h);continue}M||(m in o?A.push(m,0,o[m]):typeof t[m]=="function"?A.push(m,2,t[m]()):A.push(m,1,c||t[m])),r.push(m)}}S&&ch(this)},render:function(t,e){if(e.tween._time||!gh())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:hi,aliases:Jn,getSetter:function(t,e,n){var i=Jn[e];return i&&i.indexOf(",")<0&&(e=i),e in ui&&e!==tn&&(t._gsap.x||hi(t,"x"))?n&&Bf===n?e==="scale"?Dx:Ix:(Bf=n||{})&&(e==="scale"?Lx:Nx):t.style&&!Oa(t.style[e])?Rx:~e.indexOf("-")?Px:ka(t,e)},core:{_removeProperty:Fi,_getMatrix:xh}};Oe.utils.checkPrefix=er;Oe.core.getStyleSaver=Kf;(function(a,t,e,n){var i=Ge(a+","+t+","+e,function(s){ui[s]=1});Ge(t,function(s){je.units[s]="deg",td[s]=1}),Jn[i[13]]=a+","+t,Ge(n,function(s){var r=s.split(":");Jn[r[1]]=i[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ge("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){je.units[a]="px"});Oe.registerPlugin(vh);var nr=Oe.registerPlugin(vh)||Oe,CT=nr.core.Tween;function id(a,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(a,n.key,n)}}function Xx(a,t,e){return t&&id(a.prototype,t),e&&id(a,e),a}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ee,Xa,qx,en,zi,ki,sr,rd,gs,rr,od,fi,Fn,ad,ld=function(){return Ee||typeof window<"u"&&(Ee=window.gsap)&&Ee.registerPlugin&&Ee},cd=1,ir=[],Pt=[],Bn=[],no=Date.now,yh=function(t,e){return e},Yx=function(){var t=rr.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Pt),i.push.apply(i,Bn),Pt=n,Bn=i,yh=function(r,o){return e[r](o)}},pi=function(t,e){return~Bn.indexOf(t)&&Bn[Bn.indexOf(t)+1][e]},io=function(t){return!!~od.indexOf(t)},Xe=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},We=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ha="scrollLeft",Wa="scrollTop",Sh=function(){return fi&&fi.isPressed||Pt.cache++},qa=function(t,e){var n=function i(s){if(s||s===0){cd&&en.history.scrollRestoration!=="manual"&&(en.history.scrollRestoration="manual");var r=fi&&fi.isPressed;s=i.v=Math.round(s)||(fi&&fi.iOS?1:0),t(s),i.cacheID=Pt.cache,r&&yh("ss",s)}else(e||Pt.cache!==i.cacheID||yh("ref"))&&(i.cacheID=Pt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Ue={s:Ha,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:qa(function(a){return arguments.length?en.scrollTo(a,fe.sc()):en.pageXOffset||zi[Ha]||ki[Ha]||sr[Ha]||0})},fe={s:Wa,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ue,sc:qa(function(a){return arguments.length?en.scrollTo(Ue.sc(),a):en.pageYOffset||zi[Wa]||ki[Wa]||sr[Wa]||0})},qe=function(t,e){return(e&&e._ctx&&e._ctx.selector||Ee.utils.toArray)(t)[0]||(typeof t=="string"&&Ee.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Zx=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},di=function(t,e){var n=e.s,i=e.sc;io(t)&&(t=zi.scrollingElement||ki);var s=Pt.indexOf(t),r=i===fe.sc?1:2;!~s&&(s=Pt.push(t)-1),Pt[s+r]||Xe(t,"scroll",Sh);var o=Pt[s+r],l=o||(Pt[s+r]=qa(pi(t,n),!0)||(io(t)?i:qa(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=Ee.getProperty(t,"scrollBehavior")==="smooth"),l},Ya=function(t,e,n){var i=t,s=t,r=no(),o=r,l=e||50,c=Math.max(500,l*3),h=function(p,m){var g=no();m||g-r>l?(s=i,i=p,o=r,r=g):n?i+=p:i=s+(p-s)/(g-o)*(r-o)},f=function(){s=i=n?0:i,o=r=0},d=function(p){var m=o,g=s,_=no();return(p||p===0)&&p!==i&&h(p),r===o||_-o>c?0:(i+(n?g:-g))/((n?_:r)-m)*1e3};return{update:h,reset:f,getVelocity:d}},eo=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},sd=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},hd=function(){rr=Ee.core.globals().ScrollTrigger,rr&&rr.core&&Yx()},ud=function(t){return Ee=t||ld(),!Xa&&Ee&&typeof document<"u"&&document.body&&(en=window,zi=document,ki=zi.documentElement,sr=zi.body,od=[en,zi,ki,sr],qx=Ee.utils.clamp,ad=Ee.core.context||function(){},gs="onpointerenter"in sr?"pointer":"mouse",rd=le.isTouch=en.matchMedia&&en.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in en||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Fn=le.eventTypes=("ontouchstart"in ki?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ki?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return cd=0},500),Xa=1),rr||hd(),Xa};Ue.op=fe;Pt.cache=0;var le=(function(){function a(e){this.init(e)}var t=a.prototype;return t.init=function(n){Xa||ud(Ee)||console.warn("Please gsap.registerPlugin(Observer)"),rr||hd();var i=n.tolerance,s=n.dragMinimum,r=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,m=n.event,g=n.onDragStart,_=n.onDragEnd,v=n.onDrag,M=n.onPress,x=n.onRelease,T=n.onRight,C=n.onLeft,S=n.onUp,A=n.onDown,y=n.onChangeX,b=n.onChangeY,P=n.onChange,E=n.onToggleX,J=n.onToggleY,X=n.onHover,N=n.onHoverEnd,K=n.onMove,k=n.ignoreCheck,ut=n.isNormalizer,at=n.onGestureStart,w=n.onGestureEnd,Z=n.onWheel,dt=n.onEnable,ot=n.onDisable,pt=n.onClick,xt=n.scrollSpeed,U=n.capture,tt=n.allowClicks,D=n.lockAxis,z=n.onLockAxis;this.target=o=qe(o)||ki,this.vars=n,u&&(u=Ee.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,xt=xt||1,r=r||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(en.getComputedStyle(sr).lineHeight)||22);var nt,$,et,G,I,H,F,R=this,q=0,W=0,V=n.passive||!h&&n.passive!==!1,st=di(o,Ue),gt=di(o,fe),rt=st(),lt=gt(),it=~r.indexOf("touch")&&!~r.indexOf("pointer")&&Fn[0]==="pointerdown",Y=io(o),yt=o.ownerDocument||zi,vt=[0,0,0],B=[0,0,0],Q=0,O=function(){return Q=no()},j=function(Tt,zt){return(R.event=Tt)&&u&&Zx(Tt.target,u)||zt&&it&&Tt.pointerType!=="touch"||k&&k(Tt,zt)},St=function(){R._vx.reset(),R._vy.reset(),$.pause(),f&&f(R)},bt=function(){var Tt=R.deltaX=sd(vt),zt=R.deltaY=sd(B),ct=Math.abs(Tt)>=i,At=Math.abs(zt)>=i;P&&(ct||At)&&P(R,Tt,zt,vt,B),ct&&(T&&R.deltaX>0&&T(R),C&&R.deltaX<0&&C(R),y&&y(R),E&&R.deltaX<0!=q<0&&E(R),q=R.deltaX,vt[0]=vt[1]=vt[2]=0),At&&(A&&R.deltaY>0&&A(R),S&&R.deltaY<0&&S(R),b&&b(R),J&&R.deltaY<0!=W<0&&J(R),W=R.deltaY,B[0]=B[1]=B[2]=0),(G||et)&&(K&&K(R),et&&(g&&et===1&&g(R),v&&v(R),et=0),G=!1),H&&!(H=!1)&&z&&z(R),I&&(Z(R),I=!1),nt=0},qt=function(Tt,zt,ct){vt[ct]+=Tt,B[ct]+=zt,R._vx.update(Tt),R._vy.update(zt),c?nt||(nt=requestAnimationFrame(bt)):bt()},Zt=function(Tt,zt){D&&!F&&(R.axis=F=Math.abs(Tt)>Math.abs(zt)?"x":"y",H=!0),F!=="y"&&(vt[2]+=Tt,R._vx.update(Tt,!0)),F!=="x"&&(B[2]+=zt,R._vy.update(zt,!0)),c?nt||(nt=requestAnimationFrame(bt)):bt()},Ae=function(Tt){if(!j(Tt,1)){Tt=eo(Tt,h);var zt=Tt.clientX,ct=Tt.clientY,At=zt-R.x,Mt=ct-R.y,Ct=R.isDragging;R.x=zt,R.y=ct,(Ct||(At||Mt)&&(Math.abs(R.startX-zt)>=s||Math.abs(R.startY-ct)>=s))&&(et||(et=Ct?2:1),Ct||(R.isDragging=!0),Zt(At,Mt))}},Cn=R.onPress=function(Rt){j(Rt,1)||Rt&&Rt.button||(R.axis=F=null,$.pause(),R.isPressed=!0,Rt=eo(Rt),q=W=0,R.startX=R.x=Rt.clientX,R.startY=R.y=Rt.clientY,R._vx.reset(),R._vy.reset(),Xe(ut?o:yt,Fn[1],Ae,V,!0),R.deltaX=R.deltaY=0,M&&M(R))},Nt=R.onRelease=function(Rt){if(!j(Rt,1)){We(ut?o:yt,Fn[1],Ae,!0);var Tt=!isNaN(R.y-R.startY),zt=R.isDragging,ct=zt&&(Math.abs(R.x-R.startX)>3||Math.abs(R.y-R.startY)>3),At=eo(Rt);!ct&&Tt&&(R._vx.reset(),R._vy.reset(),h&&tt&&Ee.delayedCall(.08,function(){if(no()-Q>300&&!Rt.defaultPrevented){if(Rt.target.click)Rt.target.click();else if(yt.createEvent){var Mt=yt.createEvent("MouseEvents");Mt.initMouseEvent("click",!0,!0,en,1,At.screenX,At.screenY,At.clientX,At.clientY,!1,!1,!1,!1,0,null),Rt.target.dispatchEvent(Mt)}}})),R.isDragging=R.isGesturing=R.isPressed=!1,f&&zt&&!ut&&$.restart(!0),et&&bt(),_&&zt&&_(R),x&&x(R,ct)}},Wi=function(Tt){return Tt.touches&&Tt.touches.length>1&&(R.isGesturing=!0)&&at(Tt,R.isDragging)},Rn=function(){return(R.isGesturing=!1)||w(R)},Pn=function(Tt){if(!j(Tt)){var zt=st(),ct=gt();qt((zt-rt)*xt,(ct-lt)*xt,1),rt=zt,lt=ct,f&&$.restart(!0)}},In=function(Tt){if(!j(Tt)){Tt=eo(Tt,h),Z&&(I=!0);var zt=(Tt.deltaMode===1?l:Tt.deltaMode===2?en.innerHeight:1)*p;qt(Tt.deltaX*zt,Tt.deltaY*zt,0),f&&!ut&&$.restart(!0)}},Xi=function(Tt){if(!j(Tt)){var zt=Tt.clientX,ct=Tt.clientY,At=zt-R.x,Mt=ct-R.y;R.x=zt,R.y=ct,G=!0,f&&$.restart(!0),(At||Mt)&&Zt(At,Mt)}},ws=function(Tt){R.event=Tt,X(R)},Qn=function(Tt){R.event=Tt,N(R)},pr=function(Tt){return j(Tt)||eo(Tt,h)&&pt(R)};$=R._dc=Ee.delayedCall(d||.25,St).pause(),R.deltaX=R.deltaY=0,R._vx=Ya(0,50,!0),R._vy=Ya(0,50,!0),R.scrollX=st,R.scrollY=gt,R.isDragging=R.isGesturing=R.isPressed=!1,ad(this),R.enable=function(Rt){return R.isEnabled||(Xe(Y?yt:o,"scroll",Sh),r.indexOf("scroll")>=0&&Xe(Y?yt:o,"scroll",Pn,V,U),r.indexOf("wheel")>=0&&Xe(o,"wheel",In,V,U),(r.indexOf("touch")>=0&&rd||r.indexOf("pointer")>=0)&&(Xe(o,Fn[0],Cn,V,U),Xe(yt,Fn[2],Nt),Xe(yt,Fn[3],Nt),tt&&Xe(o,"click",O,!0,!0),pt&&Xe(o,"click",pr),at&&Xe(yt,"gesturestart",Wi),w&&Xe(yt,"gestureend",Rn),X&&Xe(o,gs+"enter",ws),N&&Xe(o,gs+"leave",Qn),K&&Xe(o,gs+"move",Xi)),R.isEnabled=!0,R.isDragging=R.isGesturing=R.isPressed=G=et=!1,R._vx.reset(),R._vy.reset(),rt=st(),lt=gt(),Rt&&Rt.type&&Cn(Rt),dt&&dt(R)),R},R.disable=function(){R.isEnabled&&(ir.filter(function(Rt){return Rt!==R&&io(Rt.target)}).length||We(Y?yt:o,"scroll",Sh),R.isPressed&&(R._vx.reset(),R._vy.reset(),We(ut?o:yt,Fn[1],Ae,!0)),We(Y?yt:o,"scroll",Pn,U),We(o,"wheel",In,U),We(o,Fn[0],Cn,U),We(yt,Fn[2],Nt),We(yt,Fn[3],Nt),We(o,"click",O,!0),We(o,"click",pr),We(yt,"gesturestart",Wi),We(yt,"gestureend",Rn),We(o,gs+"enter",ws),We(o,gs+"leave",Qn),We(o,gs+"move",Xi),R.isEnabled=R.isPressed=R.isDragging=!1,ot&&ot(R))},R.kill=R.revert=function(){R.disable();var Rt=ir.indexOf(R);Rt>=0&&ir.splice(Rt,1),fi===R&&(fi=0)},ir.push(R),ut&&io(o)&&(fi=R),R.enable(m)},Xx(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();le.version="3.15.1";le.create=function(a){return new le(a)};le.register=ud;le.getAll=function(){return ir.slice()};le.getById=function(a){return ir.filter(function(t){return t.vars.id===a})[0]};ld()&&Ee.registerPlugin(le);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var _t,cr,Lt,Gt,mn,Vt,Oh,cl,_o,ho,ro,Za,Fe,fl,Ch,Ze,fd,dd,hr,Rd,Mh,Pd,Ye,Rh,Id,Dd,Vi,Ph,Uh,ur,Fh,Gi,Ih,bh,Ja=1,Be=Date.now,Th=Be(),En=0,oo=0,pd=function(t,e,n){var i=pn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},md=function(t,e){return e&&(!pn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Jx=function a(){return oo&&requestAnimationFrame(a)},gd=function(){return fl=1},_d=function(){return fl=0},Kn=function(t){return t},ao=function(t){return Math.round(t*1e5)/1e5||0},Ld=function(){return typeof window<"u"},Nd=function(){return _t||Ld()&&(_t=window.gsap)&&_t.registerPlugin&&_t},Ms=function(t){return!!~Oh.indexOf(t)},Od=function(t){return(t==="Height"?Fh:Lt["inner"+t])||mn["client"+t]||Vt["client"+t]},Ud=function(t){return pi(t,"getBoundingClientRect")||(Ms(t)?function(){return ll.width=Lt.innerWidth,ll.height=Fh,ll}:function(){return mi(t)})},Kx=function(t,e,n){var i=n.d,s=n.d2,r=n.a;return(r=pi(t,"getBoundingClientRect"))?function(){return r()[i]}:function(){return(e?Od(s):t["client"+s])||0}},$x=function(t,e){return!e||~Bn.indexOf(t)?Ud(t):function(){return ll}},$n=function(t,e){var n=e.s,i=e.d2,s=e.d,r=e.a;return Math.max(0,(n="scroll"+i)&&(r=pi(t,n))?r()-Ud(t)()[s]:Ms(t)?(mn[n]||Vt[n])-Od(i):t[n]-t["offset"+i])},Ka=function(t,e){for(var n=0;n<hr.length;n+=3)(!e||~e.indexOf(hr[n+1]))&&t(hr[n],hr[n+1],hr[n+2])},pn=function(t){return typeof t=="string"},ze=function(t){return typeof t=="function"},lo=function(t){return typeof t=="number"},_s=function(t){return typeof t=="object"},so=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},or=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},ar=Math.abs,Fd="left",Bd="top",Bh="right",zh="bottom",vs="width",ys="height",uo="Right",fo="Left",po="Top",mo="Bottom",de="padding",Tn="margin",dr="Width",kh="Height",ge="px",wn=function(t){return Lt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Qx=function(t){var e=wn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},xd=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},mi=function(t,e){var n=e&&wn(t)[Ch]!=="matrix(1, 0, 0, 1, 0, 0)"&&_t.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},hl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},zd=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},jx=function(t){return function(e){return _t.utils.snap(zd(t),e)}},Vh=function(t){var e=_t.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,r){r===void 0&&(r=.001);var o;if(!s)return e(i);if(s>0){for(i-=r,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=r;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,r){r===void 0&&(r=.001);var o=e(i);return!s||Math.abs(o-i)<r||o-i<0==s<0?o:e(s<0?i-t:i+t)}},tv=function(t){return function(e,n){return Vh(zd(t))(e,n.direction)}},$a=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},ye=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},ve=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Qa=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},vd={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ja={toggleActions:"play",anticipatePin:0},ul={top:0,left:0,center:.5,bottom:1,right:1},sl=function(t,e){if(pn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in ul?ul[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},tl=function(t,e,n,i,s,r,o,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,p=Gt.createElement("div"),m=Ms(n)||pi(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,_=m?Vt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,M=v?c:h,x="border-color:"+M+";font-size:"+f+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((g||l)&&m?"fixed;":"absolute;"),(g||l||!m)&&(x+=(i===fe?Bh:zh)+":"+(r+parseFloat(d))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=x,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],rl(p,0,i,v),p},rl=function(t,e,n,i){var s={display:"block"},r=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+r+dr]=1,s["border"+o+dr]=0,s[n.p]=e+"px",_t.set(t,s)},Dt=[],Dh={},xo,yd=function(){return Be()-En>34&&(xo||(xo=requestAnimationFrame(gi)))},lr=function(){(!Ye||!Ye.isPressed||Ye.startX>Vt.clientWidth)&&(Pt.cache++,Ye?xo||(xo=requestAnimationFrame(gi)):gi(),En||Ts("scrollStart"),En=Be())},wh=function(){Dd=Lt.innerWidth,Id=Lt.innerHeight},co=function(t){Pt.cache++,(t===!0||!Fe&&!Pd&&!Gt.fullscreenElement&&!Gt.webkitFullscreenElement&&(!Rh||Dd!==Lt.innerWidth||Math.abs(Lt.innerHeight-Id)>Lt.innerHeight*.25))&&cl.restart(!0)},bs={},ev=[],kd=function a(){return ve(Et,"scrollEnd",a)||xs(!0)},Ts=function(t){return bs[t]&&bs[t].map(function(e){return e()})||ev},dn=[],Vd=function(t){for(var e=0;e<dn.length;e+=5)(!t||dn[e+4]&&dn[e+4].query===t)&&(dn[e].style.cssText=dn[e+1],dn[e].getBBox&&dn[e].setAttribute("transform",dn[e+2]||""),dn[e+3].uncache=1)},Gd=function(){Pt.cache++,Pt.forEach(function(t){return ze(t)&&(t.rec=t())})},Gh=function(t,e){var n;for(Ze=0;Ze<Dt.length;Ze++)n=Dt[Ze],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Gi=!0,e&&Vd(e),e||Ts("revert")},Hd=function(t,e){Pt.cache++,(e||!Je)&&Pt.forEach(function(n){return ze(n)&&n.cacheID++&&(n.rec=0)}),pn(t)&&(Uh=t,Lt.history.scrollRestoration!==t&&(Lt.history.scrollRestoration=t))},Je,Ss=0,Sd,nv=function(){if(Sd!==Ss){var t=Sd=Ss;requestAnimationFrame(function(){return t===Ss&&xs(!0)})}},Wd=function(){Vt.appendChild(ur),Fh=!Ye&&ur.offsetHeight||Lt.innerHeight,Vt.removeChild(ur)},Md=function(t){return _o(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},xs=function(t,e){if(mn=Gt.documentElement,Vt=Gt.body,Oh=[Lt,Gt,mn,Vt],En&&!t&&!Gi){ye(Et,"scrollEnd",kd);return}Wd(),Je=Et.isRefreshing=!0,Gi||Gd();var n=Ts("refreshInit");Rd&&Et.sort(),e||Gh(),Pt.forEach(function(i){ze(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Dt.slice(0).forEach(function(i){return i.refresh()}),Gi=!1,Dt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",r=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-r),i.refresh()}}),Ih=1,Md(!0),Dt.forEach(function(i){var s=$n(i.scroller,i._dir),r=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(r||o)&&i.setPositions(o?s-1:i.start,r?Math.max(o?s:i.start+1,s):i.end,!0)}),Md(!1),Ih=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Pt.forEach(function(i){ze(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Hd(Uh,1),cl.pause(),Ss++,Je=2,gi(2),Dt.forEach(function(i){return ze(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Je=Et.isRefreshing=!1,Ts("refresh")},Lh=0,ol=1,go,gi=function(t){if(t===2||!Je&&!Gi){Et.isUpdating=!0,go&&go.update(0);var e=Dt.length,n=Be(),i=n-Th>=50,s=e&&Dt[0].scroll();if(ol=Lh>s?-1:1,Je||(Lh=s),i&&(En&&!fl&&n-En>200&&(En=0,Ts("scrollEnd")),ro=Th,Th=n),ol<0){for(Ze=e;Ze-- >0;)Dt[Ze]&&Dt[Ze].update(0,i);ol=1}else for(Ze=0;Ze<e;Ze++)Dt[Ze]&&Dt[Ze].update(0,i);Et.isUpdating=!1}xo=0},Nh=[Fd,Bd,zh,Bh,Tn+mo,Tn+uo,Tn+po,Tn+fo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],al=Nh.concat([vs,ys,"boxSizing","max"+dr,"max"+kh,"position",Tn,de,de+po,de+uo,de+mo,de+fo]),iv=function(t,e,n){fr(n);var i=t._gsap;if(i.spacerIsNative)fr(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Eh=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Nh.length,r=e.style,o=t.style,l;s--;)l=Nh[s],r[l]=n[l];r.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(r.display="inline-block"),o[zh]=o[Bh]="auto",r.flexBasis=n.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[vs]=hl(t,Ue)+ge,r[ys]=hl(t,fe)+ge,r[de]=o[Tn]=o[Bd]=o[Fd]="0",fr(i),o[vs]=o["max"+dr]=n[vs],o[ys]=o["max"+kh]=n[ys],o[de]=n[de],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},sv=/([A-Z])/g,fr=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,r;for((t.t._gsap||_t.core.getCache(t.t)).uncache=1;i<n;i+=2)r=t[i+1],s=t[i],r?e[s]=r:e[s]&&e.removeProperty(s.replace(sv,"-$1").toLowerCase())}},el=function(t){for(var e=al.length,n=t.style,i=[],s=0;s<e;s++)i.push(al[s],n[al[s]]);return i.t=t,i},rv=function(t,e,n){for(var i=[],s=t.length,r=n?8:0,o;r<s;r+=2)o=t[r],i.push(o,o in e?e[o]:t[r+1]);return i.t=t.t,i},ll={left:0,top:0},bd=function(t,e,n,i,s,r,o,l,c,h,f,d,u,p){ze(t)&&(t=t(l)),pn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?sl("0"+t.substr(3),n):0));var m=u?u.time():0,g,_,v;if(u&&u.seek(0),isNaN(t)||(t=+t),lo(t))u&&(t=_t.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),o&&rl(o,n,i,!0);else{ze(e)&&(e=e(l));var M=(t||"0").split(" "),x,T,C,S;v=qe(e,l)||Vt,x=mi(v)||{},(!x||!x.left&&!x.top)&&wn(v).display==="none"&&(S=v.style.display,v.style.display="block",x=mi(v),S?v.style.display=S:v.style.removeProperty("display")),T=sl(M[0],x[i.d]),C=sl(M[1]||"0",n),t=x[i.p]-c[i.p]-h+T+s-C,o&&rl(o,C,i,n-C<20||o._isStart&&C>20),n-=n-C}if(p&&(l[p]=t||-.001,t<0&&(t=0)),r){var A=t+n,y=r._isStart;g="scroll"+i.d2,rl(r,A,i,y&&A>20||!y&&(f?Math.max(Vt[g],mn[g]):r.parentNode[g])<=A+1),f&&(c=mi(o),f&&(r.style[i.op.p]=c[i.op.p]-i.op.m-r._offset+ge))}return u&&v&&(g=mi(v),u.seek(d),_=mi(v),u._caScrollDist=g[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(m),u?t:Math.round(t)},ov=/(webkit|moz|length|cssText|inset)/i,Td=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,r,o;if(e===Vt){t._stOrig=s.cssText,o=wn(t);for(r in o)!+r&&!ov.test(r)&&o[r]&&typeof s[r]=="string"&&r!=="0"&&(s[r]=o[r]);s.top=n,s.left=i}else s.cssText=t._stOrig;_t.core.getCache(t).uncache=1,e.appendChild(t)}},Xd=function(t,e,n){var i=e,s=i;return function(r){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(r=o,n&&n()),s=i,i=Math.round(r),i}},nl=function(t,e,n){var i={};i[e.p]="+="+n,_t.set(t,i)},wd=function(t,e){var n=di(t,e),i="_scroll"+e.p2,s=function r(o,l,c,h,f){var d=r.tween,u=l.onComplete,p={};c=c||n();var m=Xd(n,c,function(){d.kill(),r.tween=0});return f=h&&f||0,h=h||o-c,d&&d.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return m(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){Pt.cache++,r.tween&&gi()},l.onComplete=function(){r.tween=0,u&&u.call(d)},d=r.tween=_t.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},ye(t,"wheel",n.wheelHandler),Et.isTouch&&ye(t,"touchmove",n.wheelHandler),s},Et=(function(){function a(e,n){cr||a.register(_t)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ph(this),this.init(e,n)}var t=a.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!oo){this.update=this.refresh=this.kill=Kn;return}n=xd(pn(n)||lo(n)||n.nodeType?{trigger:n}:n,ja);var s=n,r=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,p=s.pinSpacing,m=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,M=s.once,x=s.snap,T=s.pinReparent,C=s.pinSpacer,S=s.containerAnimation,A=s.fastScrollEnd,y=s.preventOverlaps,b=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ue:fe,P=!f&&f!==0,E=qe(n.scroller||Lt),J=_t.core.getCache(E),X=Ms(E),N=("pinType"in n?n.pinType:pi(E,"pinType")||X&&"fixed")==="fixed",K=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=P&&n.toggleActions.split(" "),ut="markers"in n?n.markers:ja.markers,at=X?0:parseFloat(wn(E)["border"+b.p2+dr])||0,w=this,Z=n.onRefreshInit&&function(){return n.onRefreshInit(w)},dt=Kx(E,X,b),ot=$x(E,X),pt=0,xt=0,U=0,tt=di(E,b),D,z,nt,$,et,G,I,H,F,R,q,W,V,st,gt,rt,lt,it,Y,yt,vt,B,Q,O,j,St,bt,qt,Zt,Ae,Cn,Nt,Wi,Rn,Pn,In,Xi,ws,Qn;if(w._startClamp=w._endClamp=!1,w._dir=b,g*=45,w.scroller=E,w.scroll=S?S.time.bind(S):tt,$=tt(),Gi&&tt.rec==null&&(tt.rec=$),w.vars=n,i=i||n.animation,"refreshPriority"in n&&(Rd=1,n.refreshPriority===-9999&&(go=w)),J.tweenScroll=J.tweenScroll||{top:wd(E,fe),left:wd(E,Ue)},w.tweenTo=D=J.tweenScroll[b.p],w.scrubDuration=function(ct){Wi=lo(ct)&&ct,Wi?Nt?Nt.duration(ct):Nt=_t.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Wi,paused:!0,onComplete:function(){return _&&_(w)}}):(Nt&&Nt.progress(1).kill(),Nt=0)},i&&(i.vars.lazy=!1,i._initted&&!w.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),w.animation=i.pause(),i.scrollTrigger=w,w.scrubDuration(f),Ae=0,l||(l=i.vars.id)),x&&((!_s(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Vt.style&&_t.set(X?[Vt,mn]:E,{scrollBehavior:"auto"}),Pt.forEach(function(ct){return ze(ct)&&ct.target===(X?Gt.scrollingElement||mn:E)&&(ct.smooth=!1)}),nt=ze(x.snapTo)?x.snapTo:x.snapTo==="labels"?jx(i):x.snapTo==="labelsDirectional"?tv(i):x.directional!==!1?function(ct,At){return Vh(x.snapTo)(ct,Be()-xt<500?0:At.direction)}:_t.utils.snap(x.snapTo),Rn=x.duration||{min:.1,max:2},Rn=_s(Rn)?ho(Rn.min,Rn.max):ho(Rn,Rn),Pn=_t.delayedCall(x.delay||Wi/2||.1,function(){var ct=tt(),At=Be()-xt<500,Mt=D.tween;if((At||Math.abs(w.getVelocity())<10)&&!Mt&&!fl&&pt!==ct){var Ct=(ct-G)/st,_e=i&&!P?i.totalProgress():Ct,Ft=At?0:(_e-Cn)/(Be()-ro)*1e3||0,ce=_t.utils.clamp(-Ct,1-Ct,ar(Ft/2)*Ft/.185),Ce=Ct+(x.inertia===!1?0:ce),se,Jt,Wt=x,Dn=Wt.onStart,Qt=Wt.onInterrupt,nn=Wt.onComplete;if(se=nt(Ce,w),lo(se)||(se=Ce),Jt=Math.max(0,Math.round(G+se*st)),ct<=I&&ct>=G&&Jt!==ct){if(Mt&&!Mt._initted&&Mt.data<=ar(Jt-ct))return;x.inertia===!1&&(ce=se-Ct),D(Jt,{duration:Rn(ar(Math.max(ar(Ce-_e),ar(se-_e))*.185/Ft/.05||0)),ease:x.ease||"power3",data:ar(Jt-ct),onInterrupt:function(){return Pn.restart(!0)&&Qt&&or(w,Qt)},onComplete:function(){w.update(),pt=tt(),i&&!P&&(Nt?Nt.resetTo("totalProgress",se,i._tTime/i._tDur):i.progress(se)),Ae=Cn=i&&!P?i.totalProgress():w.progress,v&&v(w),nn&&or(w,nn)}},ct,ce*st,Jt-ct-ce*st),Dn&&or(w,Dn,D.tween)}}else w.isActive&&pt!==ct&&Pn.restart(!0)}).pause()),l&&(Dh[l]=w),d=w.trigger=qe(d||u!==!0&&u),Qn=d&&d._gsap&&d._gsap.stRevert,Qn&&(Qn=Qn(w)),u=u===!0?d:qe(u),pn(o)&&(o={targets:d,className:o}),u&&(p===!1||p===Tn||(p=!p&&u.parentNode&&u.parentNode.style&&wn(u.parentNode).display==="flex"?!1:de),w.pin=u,z=_t.core.getCache(u),z.spacer?gt=z.pinState:(C&&(C=qe(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),z.spacerIsNative=!!C,C&&(z.spacerState=el(C))),z.spacer=it=C||Gt.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),z.pinState=gt=el(u)),n.force3D!==!1&&_t.set(u,{force3D:!0}),w.spacer=it=z.spacer,Zt=wn(u),O=Zt[p+b.os2],yt=_t.getProperty(u),vt=_t.quickSetter(u,b.a,ge),Eh(u,it,Zt),lt=el(u)),ut){W=_s(ut)?xd(ut,vd):vd,R=tl("scroller-start",l,E,b,W,0),q=tl("scroller-end",l,E,b,W,0,R),Y=R["offset"+b.op.d2];var pr=qe(pi(E,"content")||E);H=this.markerStart=tl("start",l,pr,b,W,Y,0,S),F=this.markerEnd=tl("end",l,pr,b,W,Y,0,S),S&&(ws=_t.quickSetter([H,F],b.a,ge)),!N&&!(Bn.length&&pi(E,"fixedMarkers")===!0)&&(Qx(X?Vt:E),_t.set([R,q],{force3D:!0}),St=_t.quickSetter(R,b.a,ge),qt=_t.quickSetter(q,b.a,ge))}if(S){var Rt=S.vars.onUpdate,Tt=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){w.update(0,0,1),Rt&&Rt.apply(S,Tt||[])})}if(w.previous=function(){return Dt[Dt.indexOf(w)-1]},w.next=function(){return Dt[Dt.indexOf(w)+1]},w.revert=function(ct,At){if(!At)return w.kill(!0);var Mt=ct!==!1||!w.enabled,Ct=Fe;Mt!==w.isReverted&&(Mt&&(In=Math.max(tt(),w.scroll.rec||0),U=w.progress,Xi=i&&i.progress()),H&&[H,F,R,q].forEach(function(_e){return _e.style.display=Mt?"none":"block"}),Mt&&(Fe=w,w.update(Mt)),u&&(!T||!w.isActive)&&(Mt?iv(u,it,gt):Eh(u,it,wn(u),j)),Mt||w.update(Mt),Fe=Ct,w.isReverted=Mt)},w.refresh=function(ct,At,Mt,Ct){if(!((Fe||!w.enabled)&&!At)){if(u&&ct&&En){ye(a,"scrollEnd",kd);return}!Je&&Z&&Z(w),Fe=w,D.tween&&!Mt&&(D.tween.kill(),D.tween=0),Nt&&Nt.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(_i){return _i.vars.immediateRender&&_i.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),w.isReverted||w.revert(!0,!0),w._subPinOffset=!1;var _e=dt(),Ft=ot(),ce=S?S.duration():$n(E,b),Ce=st<=.01||!st,se=0,Jt=Ct||0,Wt=_s(Mt)?Mt.end:n.end,Dn=n.endTrigger||d,Qt=_s(Mt)?Mt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),nn=w.pinnedContainer=n.pinnedContainer&&qe(n.pinnedContainer,w),zn=d&&Math.max(0,Dt.indexOf(w))||0,Se=zn,Me,Re,qi,So,Pe,pe,kn,ml,Hh,mr,Vn,gr,Mo;for(ut&&_s(Mt)&&(gr=_t.getProperty(R,b.p),Mo=_t.getProperty(q,b.p));Se-- >0;)pe=Dt[Se],pe.end||pe.refresh(0,1)||(Fe=w),kn=pe.pin,kn&&(kn===d||kn===u||kn===nn)&&!pe.isReverted&&(mr||(mr=[]),mr.unshift(pe),pe.revert(!0,!0)),pe!==Dt[Se]&&(zn--,Se--);for(ze(Qt)&&(Qt=Qt(w)),Qt=pd(Qt,"start",w),G=bd(Qt,d,_e,b,tt(),H,R,w,Ft,at,N,ce,S,w._startClamp&&"_startClamp")||(u?-.001:0),ze(Wt)&&(Wt=Wt(w)),pn(Wt)&&!Wt.indexOf("+=")&&(~Wt.indexOf(" ")?Wt=(pn(Qt)?Qt.split(" ")[0]:"")+Wt:(se=sl(Wt.substr(2),_e),Wt=pn(Qt)?Qt:(S?_t.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,G):G)+se,Dn=d)),Wt=pd(Wt,"end",w),I=Math.max(G,bd(Wt||(Dn?"100% 0":ce),Dn,_e,b,tt()+se,F,q,w,Ft,at,N,ce,S,w._endClamp&&"_endClamp"))||-.001,se=0,Se=zn;Se--;)pe=Dt[Se]||{},kn=pe.pin,kn&&pe.start-pe._pinPush<=G&&!S&&pe.end>0&&(Me=pe.end-(w._startClamp?Math.max(0,pe.start):pe.start),(kn===d&&pe.start-pe._pinPush<G||kn===nn)&&isNaN(Qt)&&(se+=Me*(1-pe.progress)),kn===u&&(Jt+=Me));if(G+=se,I+=se,w._startClamp&&(w._startClamp+=se),w._endClamp&&!Je&&(w._endClamp=I||-.001,I=Math.min(I,$n(E,b))),st=I-G||(G-=.01)&&.001,Ce&&(U=_t.utils.clamp(0,1,_t.utils.normalize(G,I,In))),w._pinPush=Jt,H&&se&&(Me={},Me[b.a]="+="+se,nn&&(Me[b.p]="-="+tt()),_t.set([H,F],Me)),u&&!(Ih&&w.end>=$n(E,b)))Me=wn(u),So=b===fe,qi=tt(),B=parseFloat(yt(b.a))+Jt,!ce&&I>1&&(Vn=(X?Gt.scrollingElement||mn:E).style,Vn={style:Vn,value:Vn["overflow"+b.a.toUpperCase()]},X&&wn(Vt)["overflow"+b.a.toUpperCase()]!=="scroll"&&(Vn.style["overflow"+b.a.toUpperCase()]="scroll")),Eh(u,it,Me),lt=el(u),Re=mi(u,!0),ml=N&&di(E,So?Ue:fe)(),p?(j=[p+b.os2,st+Jt+ge],j.t=it,Se=p===de?hl(u,b)+st+Jt:0,Se&&(j.push(b.d,Se+ge),it.style.flexBasis!=="auto"&&(it.style.flexBasis=Se+ge)),fr(j),nn&&Dt.forEach(function(_i){_i.pin===nn&&_i.vars.pinSpacing!==!1&&(_i._subPinOffset=!0)}),N&&tt(In)):(Se=hl(u,b),Se&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=Se+ge)),N&&(Pe={top:Re.top+(So?qi-G:ml)+ge,left:Re.left+(So?ml:qi-G)+ge,boxSizing:"border-box",position:"fixed"},Pe[vs]=Pe["max"+dr]=Math.ceil(Re.width)+ge,Pe[ys]=Pe["max"+kh]=Math.ceil(Re.height)+ge,Pe[Tn]=Pe[Tn+po]=Pe[Tn+uo]=Pe[Tn+mo]=Pe[Tn+fo]="0",Pe[de]=Me[de],Pe[de+po]=Me[de+po],Pe[de+uo]=Me[de+uo],Pe[de+mo]=Me[de+mo],Pe[de+fo]=Me[de+fo],rt=rv(gt,Pe,T),Je&&tt(0)),i?(Hh=i._initted,Mh(1),i.render(i.duration(),!0,!0),Q=yt(b.a)-B+st+Jt,bt=Math.abs(st-Q)>1,N&&bt&&rt.splice(rt.length-2,2),i.render(0,!0,!0),Hh||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Mh(0)):Q=st,Vn&&(Vn.value?Vn.style["overflow"+b.a.toUpperCase()]=Vn.value:Vn.style.removeProperty("overflow-"+b.a));else if(d&&tt()&&!S)for(Re=d.parentNode;Re&&Re!==Vt;)Re._pinOffset&&(G-=Re._pinOffset,I-=Re._pinOffset),Re=Re.parentNode;mr&&mr.forEach(function(_i){return _i.revert(!1,!0)}),w.start=G,w.end=I,$=et=Je?In:tt(),!S&&!Je&&!Gi&&($<In&&tt(In),w.scroll.rec=0),w.revert(!1,!0),xt=Be(),Pn&&(pt=-1,Pn.restart(!0)),Fe=0,i&&P&&(i._initted||Xi)&&i.progress()!==Xi&&i.progress(Xi||0,!0).render(i.time(),!0,!0),(Ce||U!==w.progress||S||m||i&&!i._initted)&&(i&&!P&&(i._initted||U||i.vars.immediateRender!==!1)&&i.totalProgress(S&&G<-.001&&!U?_t.utils.normalize(G,I,0):U,!0),w.progress=Ce||($-G)/st===U?0:U),u&&p&&(it._pinOffset=Math.round(w.progress*Q)),Nt&&Nt.invalidate(),isNaN(gr)||(gr-=_t.getProperty(R,b.p),Mo-=_t.getProperty(q,b.p),nl(R,b,gr),nl(H,b,gr-(Ct||0)),nl(q,b,Mo),nl(F,b,Mo-(Ct||0))),Ce&&!Je&&w.update(),h&&!Je&&!V&&(V=!0,h(w),V=!1)}},w.getVelocity=function(){return(tt()-et)/(Be()-ro)*1e3||0},w.endAnimation=function(){so(w.callbackAnimation),i&&(Nt?Nt.progress(1):i.paused()?P||so(i,w.direction<0,1):so(i,i.reversed()))},w.labelToScroll=function(ct){return i&&i.labels&&(G||w.refresh()||G)+i.labels[ct]/i.duration()*st||0},w.getTrailing=function(ct){var At=Dt.indexOf(w),Mt=w.direction>0?Dt.slice(0,At).reverse():Dt.slice(At+1);return(pn(ct)?Mt.filter(function(Ct){return Ct.vars.preventOverlaps===ct}):Mt).filter(function(Ct){return w.direction>0?Ct.end<=G:Ct.start>=I})},w.update=function(ct,At,Mt){if(!(S&&!Mt&&!ct)){var Ct=Je===!0?In:w.scroll(),_e=ct?0:(Ct-G)/st,Ft=_e<0?0:_e>1?1:_e||0,ce=w.progress,Ce,se,Jt,Wt,Dn,Qt,nn,zn;if(At&&(et=$,$=S?tt():Ct,x&&(Cn=Ae,Ae=i&&!P?i.totalProgress():Ft)),g&&u&&!Fe&&!Ja&&En&&(!Ft&&G<Ct+(Ct-et)/(Be()-ro)*g?Ft=1e-4:Ft===1&&I>Ct+(Ct-et)/(Be()-ro)*g&&(Ft=.9999)),Ft!==ce&&w.enabled){if(Ce=w.isActive=!!Ft&&Ft<1,se=!!ce&&ce<1,Qt=Ce!==se,Dn=Qt||!!Ft!=!!ce,w.direction=Ft>ce?1:-1,w.progress=Ft,Dn&&!Fe&&(Jt=Ft&&!ce?0:Ft===1?1:ce===1?2:3,P&&(Wt=!Qt&&k[Jt+1]!=="none"&&k[Jt+1]||k[Jt],zn=i&&(Wt==="complete"||Wt==="reset"||Wt in i))),y&&(Qt||zn)&&(zn||f||!i)&&(ze(y)?y(w):w.getTrailing(y).forEach(function(qi){return qi.endAnimation()})),P||(Nt&&!Fe&&!Ja?(Nt._dp._time-Nt._start!==Nt._time&&Nt.render(Nt._dp._time-Nt._start),Nt.resetTo?Nt.resetTo("totalProgress",Ft,i._tTime/i._tDur):(Nt.vars.totalProgress=Ft,Nt.invalidate().restart())):i&&i.totalProgress(Ft,!!(Fe&&(xt||ct)))),u){if(ct&&p&&(it.style[p+b.os2]=O),!N)vt(ao(B+Q*Ft));else if(Dn){if(nn=!ct&&Ft>ce&&I+1>Ct&&Ct+1>=$n(E,b),T)if(!ct&&(Ce||nn)){var Se=mi(u,!0),Me=Ct-G;Td(u,Vt,Se.top+(b===fe?Me:0)+ge,Se.left+(b===fe?0:Me)+ge)}else Td(u,it);fr(Ce||nn?rt:lt),bt&&Ft<1&&Ce||vt(B+(Ft===1&&!nn?Q:0))}}x&&!D.tween&&!Fe&&!Ja&&Pn.restart(!0),o&&(Qt||M&&Ft&&(Ft<1||!bh))&&_o(o.targets).forEach(function(qi){return qi.classList[Ce||M?"add":"remove"](o.className)}),r&&!P&&!ct&&r(w),Dn&&!Fe?(P&&(zn&&(Wt==="complete"?i.pause().totalProgress(1):Wt==="reset"?i.restart(!0).pause():Wt==="restart"?i.restart(!0):i[Wt]()),r&&r(w)),(Qt||!bh)&&(c&&Qt&&or(w,c),K[Jt]&&or(w,K[Jt]),M&&(Ft===1?w.kill(!1,1):K[Jt]=0),Qt||(Jt=Ft===1?1:3,K[Jt]&&or(w,K[Jt]))),A&&!Ce&&Math.abs(w.getVelocity())>(lo(A)?A:2500)&&(so(w.callbackAnimation),Nt?Nt.progress(1):so(i,Wt==="reverse"?1:!Ft,1))):P&&r&&!Fe&&r(w)}if(qt){var Re=S?Ct/S.duration()*(S._caScrollDist||0):Ct;St(Re+(R._isFlipped?1:0)),qt(Re)}ws&&ws(-Ct/S.duration()*(S._caScrollDist||0))}},w.enable=function(ct,At){w.enabled||(w.enabled=!0,ye(E,"resize",co),X||ye(E,"scroll",lr),Z&&ye(a,"refreshInit",Z),ct!==!1&&(w.progress=U=0,$=et=pt=tt()),At!==!1&&w.refresh())},w.getTween=function(ct){return ct&&D?D.tween:Nt},w.setPositions=function(ct,At,Mt,Ct){if(S){var _e=S.scrollTrigger,Ft=S.duration(),ce=_e.end-_e.start;ct=_e.start+ce*ct/Ft,At=_e.start+ce*At/Ft}w.refresh(!1,!1,{start:md(ct,Mt&&!!w._startClamp),end:md(At,Mt&&!!w._endClamp)},Ct),w.update()},w.adjustPinSpacing=function(ct){if(j&&ct){var At=j.indexOf(b.d)+1;j[At]=parseFloat(j[At])+ct+ge,j[1]=parseFloat(j[1])+ct+ge,fr(j)}},w.disable=function(ct,At){if(ct!==!1&&w.revert(!0,!0),w.enabled&&(w.enabled=w.isActive=!1,At||Nt&&Nt.pause(),In=0,z&&(z.uncache=1),Z&&ve(a,"refreshInit",Z),Pn&&(Pn.pause(),D.tween&&D.tween.kill()&&(D.tween=0)),!X)){for(var Mt=Dt.length;Mt--;)if(Dt[Mt].scroller===E&&Dt[Mt]!==w)return;ve(E,"resize",co),X||ve(E,"scroll",lr)}},w.kill=function(ct,At){w.disable(ct,At),Nt&&!At&&Nt.kill(),l&&delete Dh[l];var Mt=Dt.indexOf(w);Mt>=0&&Dt.splice(Mt,1),Mt===Ze&&ol>0&&Ze--,Mt=0,Dt.forEach(function(Ct){return Ct.scroller===w.scroller&&(Mt=1)}),Mt||Je||Gi||(w.scroll.rec=0),i&&(i.scrollTrigger=null,ct&&i.revert({kill:!1}),At||i.kill()),H&&[H,F,R,q].forEach(function(Ct){return Ct.parentNode&&Ct.parentNode.removeChild(Ct)}),go===w&&(go=0),u&&(z&&(z.uncache=1),Mt=0,Dt.forEach(function(Ct){return Ct.pin===u&&Mt++}),Mt||(z.spacer=0)),n.onKill&&n.onKill(w)},Dt.push(w),w.enable(!1,!1),Qn&&Qn(w),i&&i.add&&!st){var zt=w.update;w.update=function(){w.update=zt,Pt.cache++,G||I||w.refresh()},_t.delayedCall(.01,w.update),st=.01,G=I=0}else w.refresh();u&&nv()},a.register=function(n){return cr||(_t=n||Nd(),Ld()&&window.document&&a.enable(),cr=oo),cr},a.defaults=function(n){if(n)for(var i in n)ja[i]=n[i];return ja},a.disable=function(n,i){oo=0,Dt.forEach(function(r){return r[i?"kill":"disable"](n)}),ve(Lt,"wheel",lr),ve(Gt,"scroll",lr),clearInterval(Za),ve(Gt,"touchcancel",Kn),ve(Vt,"touchstart",Kn),$a(ve,Gt,"pointerdown,touchstart,mousedown",gd),$a(ve,Gt,"pointerup,touchend,mouseup",_d),cl.kill(),Ka(ve);for(var s=0;s<Pt.length;s+=3)Qa(ve,Pt[s],Pt[s+1]),Qa(ve,Pt[s],Pt[s+2])},a.enable=function(){if(Lt=window,Gt=document,mn=Gt.documentElement,Vt=Gt.body,_t){if(_o=_t.utils.toArray,ho=_t.utils.clamp,Ph=_t.core.context||Kn,Mh=_t.core.suppressOverwrites||Kn,Uh=Lt.history.scrollRestoration||"auto",Lh=Lt.pageYOffset||0,_t.core.globals("ScrollTrigger",a),Vt){oo=1,ur=document.createElement("div"),ur.style.height="100vh",ur.style.position="absolute",Wd(),Jx(),le.register(_t),a.isTouch=le.isTouch,Vi=le.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Rh=le.isTouch===1,ye(Lt,"wheel",lr),Oh=[Lt,Gt,mn,Vt],_t.matchMedia?(a.matchMedia=function(h){var f=_t.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},_t.addEventListener("matchMediaInit",function(){Gd(),Gh()}),_t.addEventListener("matchMediaRevert",function(){return Vd()}),_t.addEventListener("matchMedia",function(){xs(0,1),Ts("matchMedia")}),_t.matchMedia().add("(orientation: portrait)",function(){return wh(),wh})):console.warn("Requires GSAP 3.11.0 or later"),wh(),ye(Gt,"scroll",lr);var n=Vt.hasAttribute("style"),i=Vt.style,s=i.borderTopStyle,r=_t.core.Animation.prototype,o,l;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=mi(Vt),fe.m=Math.round(o.top+fe.sc())||0,Ue.m=Math.round(o.left+Ue.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Vt.setAttribute("style",""),Vt.removeAttribute("style")),Za=setInterval(yd,250),_t.delayedCall(.5,function(){return Ja=0}),ye(Gt,"touchcancel",Kn),ye(Vt,"touchstart",Kn),$a(ye,Gt,"pointerdown,touchstart,mousedown",gd),$a(ye,Gt,"pointerup,touchend,mouseup",_d),Ch=_t.utils.checkPrefix("transform"),al.push(Ch),cr=Be(),cl=_t.delayedCall(.2,xs).pause(),hr=[Gt,"visibilitychange",function(){var h=Lt.innerWidth,f=Lt.innerHeight;Gt.hidden?(fd=h,dd=f):(fd!==h||dd!==f)&&co()},Gt,"DOMContentLoaded",xs,Lt,"load",xs,Lt,"resize",co],Ka(ye),Dt.forEach(function(h){return h.enable(0,1)}),l=0;l<Pt.length;l+=3)Qa(ve,Pt[l],Pt[l+1]),Qa(ve,Pt[l],Pt[l+2])}else if(Gt){var c=function h(){a.enable(),Gt.removeEventListener("DOMContentLoaded",h)};Gt.addEventListener("DOMContentLoaded",c)}}},a.config=function(n){"limitCallbacks"in n&&(bh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Za)||(Za=i)&&setInterval(yd,i),"ignoreMobileResize"in n&&(Rh=a.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ka(ve)||Ka(ye,n.autoRefreshEvents||"none"),Pd=(n.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(n,i){var s=qe(n),r=Pt.indexOf(s),o=Ms(s);~r&&Pt.splice(r,o?6:2),i&&(o?Bn.unshift(Lt,i,Vt,i,mn,i):Bn.unshift(s,i))},a.clearMatchMedia=function(n){Dt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},a.isInViewport=function(n,i,s){var r=(pn(n)?qe(n):n).getBoundingClientRect(),o=r[s?vs:ys]*i||0;return s?r.right-o>0&&r.left+o<Lt.innerWidth:r.bottom-o>0&&r.top+o<Lt.innerHeight},a.positionInViewport=function(n,i,s){pn(n)&&(n=qe(n));var r=n.getBoundingClientRect(),o=r[s?vs:ys],l=i==null?o/2:i in ul?ul[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(r.left+l)/Lt.innerWidth:(r.top+l)/Lt.innerHeight},a.killAll=function(n){if(Dt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=bs.killAll||[];bs={},i.forEach(function(s){return s()})}},a})();Et.version="3.15.1";Et.saveStyles=function(a){return a?_o(a).forEach(function(t){if(t&&t.style){var e=dn.indexOf(t);e>=0&&dn.splice(e,5),dn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),_t.core.getCache(t),Ph())}}):dn};Et.revert=function(a,t){return Gh(!a,t)};Et.create=function(a,t){return new Et(a,t)};Et.refresh=function(a){return a?co(!0):(cr||Et.register())&&xs(!0)};Et.update=function(a){return++Pt.cache&&gi(a===!0?2:0)};Et.clearScrollMemory=Hd;Et.maxScroll=function(a,t){return $n(a,t?Ue:fe)};Et.getScrollFunc=function(a,t){return di(qe(a),t?Ue:fe)};Et.getById=function(a){return Dh[a]};Et.getAll=function(){return Dt.filter(function(a){return a.vars.id!=="ScrollSmoother"})};Et.isScrolling=function(){return!!En};Et.snapDirectional=Vh;Et.addEventListener=function(a,t){var e=bs[a]||(bs[a]=[]);~e.indexOf(t)||e.push(t)};Et.removeEventListener=function(a,t){var e=bs[a],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Et.batch=function(a,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,r=function(c,h){var f=[],d=[],u=_t.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&ze(t[o])&&o!=="onRefreshInit"?r(o,t[o]):t[o];return ze(s)&&(s=s(),ye(Et,"refresh",function(){return s=t.batchMax()})),_o(a).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(Et.create(c))}),e};var Ed=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Ah=function a(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(le.isTouch?" pinch-zoom":""):"none",t===mn&&a(Vt,e)},il={auto:1,scroll:1},av=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,r=s._gsap||_t.core.getCache(s),o=Be(),l;if(!r._isScrollT||o-r._isScrollT>2e3){for(;s&&s!==Vt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(il[(l=wn(s)).overflowY]||il[l.overflowX]));)s=s.parentNode;r._isScroll=s&&s!==n&&!Ms(s)&&(il[(l=wn(s)).overflowY]||il[l.overflowX]),r._isScrollT=o}(r._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},qd=function(t,e,n,i){return le.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&av,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&ye(Gt,le.eventTypes[0],Cd,!1,!0)},onDisable:function(){return ve(Gt,le.eventTypes[0],Cd,!0)}})},lv=/(input|label|select|textarea)/i,Ad,Cd=function(t){var e=lv.test(t.target.tagName);(e||Ad)&&(t._gsapAllow=!0,Ad=e)},cv=function(t){_s(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,r=e.onRelease,o,l,c=qe(t.target)||mn,h=_t.core.globals().ScrollSmoother,f=h&&h.get(),d=Vi&&(t.content&&qe(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=di(c,fe),p=di(c,Ue),m=1,g=(le.isTouch&&Lt.visualViewport?Lt.visualViewport.scale*Lt.visualViewport.width:Lt.outerWidth)/Lt.innerWidth,_=0,v=ze(i)?function(){return i(o)}:function(){return i||2.8},M,x,T=qd(c,t.type,!0,s),C=function(){return x=!1},S=Kn,A=Kn,y=function(){l=$n(c,fe),A=ho(Vi?1:0,l),n&&(S=ho(0,$n(c,Ue))),M=Ss},b=function(){d._gsap.y=ao(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(x){requestAnimationFrame(C);var ut=ao(o.deltaY/2),at=A(u.v-ut);if(d&&at!==u.v+u.offset){u.offset=at-u.v;var w=ao((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+w+", 0, 1)",d._gsap.y=w+"px",u.cacheID=Pt.cache,gi()}return!0}u.offset&&b(),x=!0},E,J,X,N,K=function(){y(),E.isActive()&&E.vars.scrollY>l&&(u()>l?E.progress(1)&&u(l):E.resetTo("scrollY",l))};return d&&_t.set(d,{y:"+=0"}),t.ignoreCheck=function(k){return Vi&&k.type==="touchmove"&&P(k)||m>1.05&&k.type!=="touchstart"||o.isGesturing||k.touches&&k.touches.length>1},t.onPress=function(){x=!1;var k=m;m=ao((Lt.visualViewport&&Lt.visualViewport.scale||1)/g),E.pause(),k!==m&&Ah(c,m>1.01?!0:n?!1:"x"),J=p(),X=u(),y(),M=Ss},t.onRelease=t.onGestureStart=function(k,ut){if(u.offset&&b(),!ut)N.restart(!0);else{Pt.cache++;var at=v(),w,Z;n&&(w=p(),Z=w+at*.05*-k.velocityX/.227,at*=Ed(p,w,Z,$n(c,Ue)),E.vars.scrollX=S(Z)),w=u(),Z=w+at*.05*-k.velocityY/.227,at*=Ed(u,w,Z,$n(c,fe)),E.vars.scrollY=A(Z),E.invalidate().duration(at).play(.01),(Vi&&E.vars.scrollY>=l||w>=l-1)&&_t.to({},{onUpdate:K,duration:at})}r&&r(k)},t.onWheel=function(){E._ts&&E.pause(),Be()-_>1e3&&(M=0,_=Be())},t.onChange=function(k,ut,at,w,Z){if(Ss!==M&&y(),ut&&n&&p(S(w[2]===ut?J+(k.startX-k.x):p()+ut-w[1])),at){u.offset&&b();var dt=Z[2]===at,ot=dt?X+k.startY-k.y:u()+at-Z[1],pt=A(ot);dt&&ot!==pt&&(X+=pt-ot),u(pt)}(at||ut)&&gi()},t.onEnable=function(){Ah(c,n?!1:"x"),Et.addEventListener("refresh",K),ye(Lt,"resize",K),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){Ah(c,!0),ve(Lt,"resize",K),Et.removeEventListener("refresh",K),T.kill()},t.lockAxis=t.lockAxis!==!1,o=new le(t),o.iOS=Vi,Vi&&!u()&&u(1),Vi&&_t.ticker.add(Kn),N=o._dc,E=_t.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Xd(u,u(),function(){return E.pause()})},onUpdate:gi,onComplete:N.vars.onComplete}),o};Et.sort=function(a){if(ze(a))return Dt.sort(a);var t=Lt.pageYOffset||0;return Et.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Lt.innerHeight}),Dt.sort(a||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Et.observe=function(a){return new le(a)};Et.normalizeScroll=function(a){if(typeof a>"u")return Ye;if(a===!0&&Ye)return Ye.enable();if(a===!1){Ye&&Ye.kill(),Ye=a;return}var t=a instanceof le?a:cv(a);return Ye&&Ye.target===t.target&&Ye.kill(),Ms(t.target)&&(Ye=t),t};Et.core={_getVelocityProp:Ya,_inputObserver:qd,_scrollers:Pt,_proxies:Bn,bridge:{ss:function(){En||Ts("scrollStart"),En=Be()},ref:function(){return Fe}}};Nd()&&_t.registerPlugin(Et);var Yd="1.3.30";function Kd(a,t,e){return Math.max(a,Math.min(t,e))}function hv(a,t,e){return(1-e)*a+e*t}function uv(a,t,e,n){return hv(a,t,1-Math.exp(-e*n))}function fv(a,t){return(a%t+t)%t}var dv=.05,pv=class{constructor(){mt(this,"isRunning",!1);mt(this,"value",0);mt(this,"from",0);mt(this,"to",0);mt(this,"currentTime",0);mt(this,"lerp");mt(this,"duration");mt(this,"easing");mt(this,"onUpdate")}advance(a){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=a;let e=Kd(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=uv(this.value,this.to,this.lerp*60,a),Math.abs(this.to-this.value)<dv&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(a,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:r}){this.from=this.value=a,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=r}};function mv(a,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,a.apply(this,n)},t)}}var gv=class{constructor(a,t,{autoResize:e=!0,debounce:n=250}={}){mt(this,"wrapper");mt(this,"content");mt(this,"width",0);mt(this,"height",0);mt(this,"scrollHeight",0);mt(this,"scrollWidth",0);mt(this,"debouncedResize");mt(this,"wrapperResizeObserver");mt(this,"contentResizeObserver");mt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});mt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});mt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=a,this.content=t,e&&(this.debouncedResize=mv(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},$d=class{constructor(){mt(this,"events",{})}emit(a,...t){let e=this.events[a]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(a,t){return this.events[a]?this.events[a].push(t):this.events[a]=[t],()=>{this.events[a]=this.events[a]?.filter(e=>t!==e)}}off(a,t){this.events[a]=this.events[a]?.filter(e=>t!==e)}destroy(){this.events={}}},_v=100/6,Hi={passive:!1};function Zd(a,t){return a===1?_v:a===2?t:1}var xv=class{constructor(a,t={wheelMultiplier:1,touchMultiplier:1}){mt(this,"element");mt(this,"options");mt(this,"touchStart",{x:0,y:0});mt(this,"lastDelta",{x:0,y:0});mt(this,"window",{width:0,height:0});mt(this,"emitter",new $d);mt(this,"onTouchStart",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:a})});mt(this,"onTouchMove",a=>{let{clientX:t,clientY:e}=a.targetTouches?a.targetTouches[0]:a,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:a})});mt(this,"onTouchEnd",a=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:a})});mt(this,"onWheel",a=>{let{deltaX:t,deltaY:e,deltaMode:n}=a,i=Zd(n,this.window.width),s=Zd(n,this.window.height);t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:a})});mt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=a,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Hi),this.element.addEventListener("touchstart",this.onTouchStart,Hi),this.element.addEventListener("touchmove",this.onTouchMove,Hi),this.element.addEventListener("touchend",this.onTouchEnd,Hi)}on(a,t){return this.emitter.on(a,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Hi),this.element.removeEventListener("touchstart",this.onTouchStart,Hi),this.element.removeEventListener("touchmove",this.onTouchMove,Hi),this.element.removeEventListener("touchend",this.onTouchEnd,Hi)}},Jd=a=>Math.min(1,1.001-2**(-10*a)),vo=new WeakMap,Qd=class jd{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:g=!0,prevent:_,virtualScroll:v,overscroll:M=!0,autoRaf:x=!1,anchors:T=!1,autoToggle:C=!1,allowNestedScroll:S=!1,__experimental__naiveDimensions:A=!1,naiveDimensions:y=A,stopInertiaOnNavigate:b=!1,respectReducedMotion:P=!0}={}){mt(this,"_isScrolling",!1);mt(this,"_isStopped",!1);mt(this,"_isLocked",!1);mt(this,"_isManuallyLocked",!1);mt(this,"_preventNextNativeScrollEvent",!1);mt(this,"_resetVelocityTimeout",null);mt(this,"_rafId",null);mt(this,"_isDraggingSelection",!1);mt(this,"nestedInstances",new Set);mt(this,"_nestedSweepFrame",0);mt(this,"_adopter",null);mt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));mt(this,"isTouching");mt(this,"isIos");mt(this,"time",0);mt(this,"userData",{});mt(this,"lastVelocity",0);mt(this,"velocity",0);mt(this,"direction",0);mt(this,"options");mt(this,"targetScroll");mt(this,"animatedScroll");mt(this,"animate",new pv);mt(this,"emitter",new $d);mt(this,"dimensions");mt(this,"virtualScroll");mt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});mt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});mt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});mt(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(i.hash);this.scrollTo(r,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});mt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});mt(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let s=i.type.includes("touch"),r=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=e===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=x=>typeof d=="function"&&d?.(x)||x.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||s&&x.hasAttribute?.("data-lenis-prevent-touch")||r&&x.hasAttribute?.("data-lenis-prevent-wheel"),p=f.find(x=>x instanceof HTMLElement&&(u(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:e,deltaY:n})));if(p){c&&(r&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(x=>x instanceof HTMLElement&&u(x))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(l)return;let m=this.options.syncTouch&&s||this.options.smoothWheel&&r,g=!m&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!g){i.cancelable&&i.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=n;this.options.gestureOrientation==="both"?_=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(_=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:n)>0||this.animatedScroll===this.limit&&(this._adopter?_:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let v=s&&this.options.syncTouch,M=s&&i.type==="touchend";M&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...v?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});mt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});mt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Yd,window.lenis||(window.lenis={}),window.lenis.version=Yd,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Jd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:g,prevent:_,virtualScroll:v,overscroll:M,autoRaf:x,anchors:T,autoToggle:C,allowNestedScroll:S,naiveDimensions:y,stopInertiaOnNavigate:b,respectReducedMotion:P},this.dimensions=new gv(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new xv(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),vo.set(this.rootElement,this)}static get(t){return vo.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),vo.get(this.rootElement)===this&&vo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],r=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:r=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,p=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let m=null;if(typeof u=="string"?(m=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),m||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(m=u),m){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?T.left:T.top}let g=m.getBoundingClientRect(),_=getComputedStyle(m),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),M=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);u=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let m=u-this.animatedScroll;m>this.limit/2?u-=this.limit:m<-this.limit/2&&(u+=this.limit)}}else u=Kd(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof o=="number"&&typeof l!="function"?l=Jd:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,u,{duration:o,easing:l,lerp:r,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(m,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=m-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=m,this.setScroll(this.scroll),s&&(this.targetScroll=m),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(vo.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,r=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new jd({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let s=t._lenis,r,o,l,c,h,f,d,u,p,m;if(i-(s.time??0)>2e3){s.time=Date.now();let S=window.getComputedStyle(t);if(s.computedStyle=S,r=["auto","overlay","scroll"].includes(S.overflowX),o=["auto","overlay","scroll"].includes(S.overflowY),h=["auto"].includes(S.overscrollBehaviorX),f=["auto"].includes(S.overscrollBehaviorY),s.hasOverflowX=r,s.hasOverflowY=o,!(r||o))return!1;d=t.scrollWidth,u=t.scrollHeight,p=t.clientWidth,m=t.clientHeight,l=d>p,c=u>m,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=u,s.clientWidth=p,s.clientHeight=m,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,r=s.hasOverflowX,o=s.hasOverflowY,d=s.scrollWidth,u=s.scrollHeight,p=s.clientWidth,m=s.clientHeight,h=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(r&&l||o&&c))return!1;let g=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,v,M,x,T,C;if(g==="horizontal")_=Math.round(t.scrollLeft),v=d-p,M=e,x=r,T=l,C=h;else if(g==="vertical")_=Math.round(t.scrollTop),v=u-m,M=n,x=o,T=c,C=f;else return!1;return!C&&(_>=v||_<=0)?!0:(M>0?_<v:_>0)&&x&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?fv(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var yo=new L;function An(a,t,e,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let c=.5*r/(r+o),h=1-yo.angleTo(a)/l;return Math.sign(yo[e])===1?h*c:o/(r+o)+c+c*(1-h)}var dl=class a extends Rr{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new L,g=.5/r;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*s,f[_+1]=h.y*Math.sign(l.y)+c.y*s,f[_+2]=h.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),u[v+0]=An(m,c,"z","y",s,n),u[v+1]=1-An(m,c,"y","z",s,e);break;case 1:m.set(-1,0,0),u[v+0]=1-An(m,c,"z","y",s,n),u[v+1]=1-An(m,c,"y","z",s,e);break;case 2:m.set(0,1,0),u[v+0]=1-An(m,c,"x","z",s,t),u[v+1]=An(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),u[v+0]=1-An(m,c,"x","z",s,t),u[v+1]=1-An(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),u[v+0]=1-An(m,c,"x","y",s,t),u[v+1]=1-An(m,c,"y","x",s,e);break;case 5:m.set(0,0,-1),u[v+0]=An(m,c,"x","y",s,t),u[v+1]=1-An(m,c,"y","x",s,e);break}}static fromJSON(t){return new a(t.width,t.height,t.depth,t.segments,t.radius)}};function tp(a){let t=a?Ma(a):null,e=new $i,n=new zr(-3,3,3,-3,.1,100);n.position.set(0,0,15);function i(D,z,nt,$){let et=new is({color:z,metalness:nt,roughness:$});return et.name=D,et}let s=i("ABS",16448248,0,.49),r=i("alloy",11252157,1,.26),o=i("graphite",2237482,0,.27),l=i("rubber",1052951,0,.52),c=i("board",1195065,0,.42),h=i("brass",11770207,1,.26),f=i("sensor",2509206,0,.2),d=i("optical",1057098,0,.075),u=i("emitter",16768896,0,.27),p=i("reflector",14606312,1,.14),m=i("cell",1055795,0,.22),g=i("ink",526864,0,.15),_=i("silicone",9805738,0,.5),v=i("diffuser",16776170,0,.21),M=i("opal",15988215,0,.18);for(let D of[v,M])D.transparent=!0,D.opacity=.43,D.depthWrite=!1;let x=new Map,T=(D,z)=>(x.has(D)||x.set(D,z()),x.get(D)),C,S=[],A,y;function b(D,z=0,nt=0,$=0,et="assembly"){let G=new oi;return G.name="GEO-"+et,D.add(G),G.position.set(z,nt,$),G}function P(D,z,nt,$,et,G){let I=new Qi(z,nt);return I.position.set($,et,G),D.add(I),I}function E(D,z,nt,$,et,G,I,H,F=.04){return P(D,T([z,nt,$,F].join(),()=>new dl(z,nt,$,z>.5?3:1,F)),et,G,I,H)}function J(D,z,nt,$,et,G,I,H,F){let R=T("profile"+[z,nt,$,et],()=>{let q=new ts,W=z/2-$,V=nt/2-$;return q.absarc(W,-V,$,-Math.PI/2,0),q.absarc(W,V,$,0,Math.PI/2),q.absarc(-W,V,$,Math.PI/2,Math.PI),q.absarc(-W,-V,$,Math.PI,Math.PI*1.5),q.closePath(),new Hs(q,{depth:et,curveSegments:14,bevelSegments:3,bevelSize:.008,bevelThickness:.008})});return P(D,R,G,I,H,F-et)}function X(D,z,nt,$,et,G,I,H){let F=P(D,T("ball",()=>new Xn(1,72,46)),et,G,I,H);return F.scale.set(z,nt,$),F}function N(D,z,nt,$,et,G,I,H=!1){let F=P(D,T("d"+z+":"+nt,()=>{if(z<.16)return new Wn(z,z,nt,20);let R=Math.min(z*.083,nt*.29,.072),q=[new ht(0,-nt/2)];for(let W of[-1,1])for(let V=0;V<=5;V++){let st=(V/5+(W===-1?-1:0))*Math.PI/2;q.push(new ht(z-R+R*Math.cos(st),W*(nt/2-R)+R*Math.sin(st)))}return q.push(new ht(0,nt/2)),new Ws(q,z>.42?72:40)}),$,et,G,I);return H||(F.rotation.x=Math.PI/2),F}function K(D,z,nt,$,et,G,I){return P(D,T("t"+z+":"+nt,()=>new ns(z,nt,8,z>.25?64:24)),$,et,G,I)}function k(D,z,nt,$,et=0){return S.push([D,D.position.clone(),new L(z,nt,$),et,D.name]),D}function ut(D,z,nt,$,et=0,G=0,I=0){return P(D,T(z,()=>new Ws(nt.map(H=>new ht(...H)),96)),$,et,G,I)}function at(D,z,nt,$,et){let G=T("cheek"+[z,nt,$,et],()=>{let H=[],F=[];for(let rt=0;rt<=30;rt++)for(let lt=0;lt<=44;lt++){let it=2*lt/44-1,Y=rt/30,yt=Math.sqrt(Math.max(0,1-it*it)),vt=nt-.049*Math.pow(Y,5)*yt-.018*Math.pow(it,10);H.push(z*vt*Math.cos(it*$),.5-Y*(et+.49*yt),vt*Math.sin(it*$));let B=rt*45+lt;if(lt*rt){let Q=B-44-2,O=Q+1,j=B-1;F.push(...z>0?[Q,O,j,j,O,B]:[Q,j,O,j,B,O])}}let W=H.length/3;for(let rt=0;rt<W;rt++)H.push(H[3*rt]*.973,H[3*rt+1],H[3*rt+2]*.973);let V=F.length;for(let rt=0;rt<V;rt+=3)F.push(F[rt]+W,F[rt+2]+W,F[rt+1]+W);let st=(rt,lt)=>F.push(rt,lt,rt+W,lt,lt+W,rt+W);for(let rt=0;rt<44;rt++){let lt=1350+rt;st(rt,rt+1),st(lt+1,lt)}for(let rt=0;rt<30;rt++){let lt=rt*45;st(lt+44+1,lt),st(lt+44,lt+88+1)}let gt=new be;return gt.setAttribute("position",new kt(H,3)),gt.setIndex(F),gt.computeVertexNormals(),gt});P(D,G,s,0,0,0);let I=N(D,.119,.116,_,z*(nt-.079),-.389,0);I.rotation.z=Math.PI/2}function w(D,z,nt,$,et=s){let G=new L(...z),I=new L(...nt),H=G.clone().lerp(I,.5);N(D,$,G.distanceTo(I),et,...H.toArray(),!0).quaternion.setFromUnitVectors(new L(0,1,0),I.sub(G).normalize())}function Z(D,z,nt,$,et,G,I=!0){let H=I&&["D8Q","D31","D20","A22QQ"].includes(y),F=I&&{K5:.79,K6Q:.86,A13:.78,A8:.79,D21:.72,K3:.82,A9Q:.79,K10Q:.88}[y]||1,R=Y=>I?Y/et:Y/.33,q=b(D,z,nt,$,"optics");q.scale.setScalar(et);let W=k(b(q,0,0,0,"LED carrier"),0,0,R(I?1.05:.26),.18),V=I&&y==="K10Q",st=V||I&&["A8","A13"].includes(y),gt=P(W,T("ringCarrier",()=>new Xs(.43,.99,72)),st?s:o,0,0,.046),rt=k(b(q,0,0,.01,"lens seal"),0,0,R(I?1.47:.46),.115);if(K(rt,.474,.033,o,0,0,.027),K(rt,.415,.031,l,0,0,.021),K(W,.969,.033,st?s:o,0,0,0),K(W,.961,.016,st?s:o,0,0,.056),I&&(y==="A8"||y==="A13"))for(let Y of[-1,1])X(W,.206,.665,.062,g,.65*Y,y==="A8"?0:-.13,.061).rotation.z=-Y*(y==="A8"?0:.17);if(V){for(let Y of[-1,1]){let yt=new wi([-.31,0,.31].map(B=>new L((.724-.76*B*B)*Y,B,.045))),vt=P(W,T("lightCurve"+Y,()=>new Ei(yt,18,.166,24,!1)),g,0,0,0);vt.scale.z=.52;for(let B of[-.31,.31])X(W,.166,.166,.087,g,.651*Y,B,.023)}E(W,.308,.346,.062,g,0,-.706,.075,.03);for(let Y of[-1,1])N(W,.173,.062,g,.154*Y,-.706,.075)}for(let Y=0;Y<G;Y++){let yt=(Y/G+.5/G)*Math.PI*2,vt=Math.cos(yt)*.733,B=Math.sin(yt)*.733;if(I&&y==="K6Q"){let j=-Math.PI/2+(Y-1.5)*.37;vt=.748*Math.cos(j),B=.748*Math.sin(j)}I&&y==="K5"&&(vt=Y?.71:-.71,B=0),I&&y==="A8"&&(vt=(Y<4?-1:1)*(Y%4===0||Y%4===3?.56:.68),B=(Y%4-1.5)*.29),I&&y==="D20"&&(vt=Y<3?-.67:.67,B=(Y%3-1)*.39),V&&([vt,B]=[[-.71,.29],[-.71,0],[-.71,-.29],[.71,.29],[.71,0],[.71,-.29],[-.15,-.706],[.15,-.706]][Y],Y<6&&(vt=Math.sign(vt)*(B===0?.724:.651))),I&&y==="A13"&&(Y<3?(vt=(Y-1)*.329,B=.665):(vt=Y<6?-.695:.695,B=.12-Y%3*.272)),I&&y==="D31"&&(vt=(Y-1.5)*.342,B=.828),I&&y==="D21"&&(vt=Y<2?-.62:.62,B=Y%2?-.25:.25);let Q=V?Y<6&&Y%3!==1:I&&(y==="A13"||y==="K6Q"||["K3","A9Q"].includes(y)&&[1,2,5,6].includes(Y)||y==="A8"&&(Y%4===0||Y%4===3)),O=I&&{K10Q:.134,K5:.18,D21:.187,K3:.157,A9Q:.154,A8:.135,A13:.133,K6Q:.122}[y]||.145;ot(W,vt,B,.116,O,Q)}let lt=k(b(q,0,0,.12,"lens barrel"),0,0,R(I?1.91:.68),.06);N(lt,.483,.18,l,0,0,0),K(lt,.432,.025,r,0,0,.093),N(lt,.38,.12,o,0,0,.09),K(lt,.33,.018,f,0,0,.16);let it=k(b(q,0,0,.28,"front glass"),0,0,R(I?2.53:.91));N(it,.316,.034,g,0,0,0),X(it,.289,.289,.183,d,0,0,.014);for(let Y=0;Y<3;Y++)K(lt,.48,.009,Y===0?r:o,0,0,-.045+Y*.039);K(it,.305,.009,p,0,0,.042);for(let Y of[it,lt,rt])Y.scale.setScalar(F);if((H||F<1)&&N(W,.433,.036,l,0,0,.023),I&&y==="D20"&&(N(W,.242,.09,l,0,-.445,.085),X(W,.221,.221,.05,o,0,-.445,.133)),I&&y==="D21"&&N(W,.066,.055,_,0,.8,.065),I&&y==="K6Q"){let Y=P(W,T("lamp-arc",()=>new Xs(.546,.91,42,1,-2.33,1.52)),_,0,0,.062)}if(I&&y==="A8"){for(let Y=0;Y<3;Y++)E(W,.21-Y*.044,.026,.04,g,0,.81-.059*Y,.074);N(W,.079,.044,g,0,-.76,.075)}if(I&&y==="A13")for(let Y of[-1,1])N(W,.044,.046,g,Y*.18,-.68,.072);if(I&&y==="D20"&&(rt.position.z=.081,S.find(Y=>Y[0]===rt)[1].z=.081,lt.position.z=.163,S.find(Y=>Y[0]===lt)[1].z=.163),I&&y==="D20")for(let Y of[it,rt,lt])Y.position.y=.345,S.find(yt=>yt[0]===Y)[1].y=.345,Y.scale.setScalar(.56)}function dt(D,z,nt,$,et){D=k(b(D,z,nt,$,"fastener"),0,0,et*5.8),z=nt=$=0,N(D,et*.39,et*2.8,r,0,0,-et*1.4),N(D,et,.018,l,z,nt,$),N(D,et*.76,.021,r,z,nt,$+.006),E(D,et*1.01,et*.2,.008,g,z,nt,$+.017,.001).rotation.z=.61,E(D,et*.2,et*1.01,.008,g,z,nt,$+.017,.001).rotation.z=.61}function ot(D,z,nt,$,et,G=!1){let I=b(D,z,nt,$,"reflector");I.scale.setScalar(et),N(I,1,.32,g,0,0,0),K(I,.82,.095,p,0,0,.152),N(I,.72,.21,r,0,0,.136),K(I,.56,.076,p,0,0,.24),N(I,.52,.072,G?_:u,0,0,.236),N(I,.3,.07,G?o:s,0,0,.289),E(I,.24,.24,.06,G?_:u,0,0,.329,.023),X(I,.831,.831,.256,G?M:v,0,0,.189)}function pt(D,z,nt,$,et){let G=k(b(C,D*z,nt,$,"antenna"),D*.64,.27,-.27,.13);X(G,.088,.09,.088,s,0,.004,0),z>.9&&(N(G,.088,.19,s,-D*.072,.004,0).rotation.z=Math.PI/2,N(G,.049,.012,_,D*.028,.004,0).rotation.z=Math.PI/2,N(G,.037,.014,s,D*.031,.004,0).rotation.z=Math.PI/2),z<.9&&(E(G,.403,.169,.196,s,-D*.146,.036,0,.074),N(G,.083,.331,s,0,.23,0,!0)),N(G,.069,et,s,0,et/2,0,!0),X(G,.069,.074,.069,s,0,et,0),N(G,.088,.217,s,0,.11,0,!0),N(G,.076,.023,_,0,.231,0,!0),N(G,.08,.045,s,0,.254,0,!0)}function xt(D){C&&e.remove(C),C=b(e),S=[],y=D;let z=D.startsWith("D"),nt=D==="K5",$=D==="K6Q",et=D==="A8"||D==="A13",G=D==="A22QQ",I=["A13","A8","K3","D31","D21"].includes(D),H=!I&&!nt,F=k(b(C,0,0,0,"housing"),0,nt?0:.78,nt?-1.054:0,.23);if(A=k(b(C,0,$?-1.095:D==="D31"?-1.075:G?-1.015:-1.045,0,"tilting head"),0,-.24,0),nt){let W=T("indoor-window",()=>{let it=[],Y=[];for(let B=0;B<=128;B++){let Q=-.146+1.959*B/128,O=.966*Math.sqrt(1-Math.pow(Math.max(0,Q-.906)/.908,2)),j=Math.max(0,Q-.941),St=Math.asin(Math.min(.98,Math.sqrt(Math.max(0,.612**2-j*j))/O));for(let bt=0;bt<=96;bt++){let qt=St+(Math.PI*2-2*St)*bt/96;it.push(O*Math.sin(qt),Q,O*Math.cos(qt));let Zt=B*97+bt;B*bt&&Y.push(Zt-96-2,Zt-96-1,Zt-1,Zt-1,Zt-96-1,Zt)}}let vt=new be;return vt.setAttribute("position",new kt(it,3)),vt.setIndex(Y),vt.computeVertexNormals(),vt});P(F,W,s,0,0,0),N(F,.054,.006,s,0,1.812,0,!0);let V=k(b(C,0,-.6,0,"call button pedestal"),0,-.78,0,.12);ut(V,"flared foot",[[0,-.414],[.925,-.414],[.966,-.404],[.989,-.378],[.992,-.335],[.957,.36],[.95,.398],[.932,.411],[0,.411]],s).name="GEO-call-label",N(V,.962,.068,o,0,.425,0,!0),N(V,.948,.045,_,0,-.415,0,!0),J(V,.169,.286,.084,.036,_,0,-.164,.99),J(V,.15,.263,.074,.034,s,0,-.164,.998);let st=new ji(new L(-.04,-.117,1.01),new L(-.03,-.186,1.01),new L(.038,-.208,1.01));P(V,T("handset",()=>new Ei(st,14,.011,8,!1)),_,0,0,0);for(let it of[0,1])X(V,.019,.017,.009,_,...st.getPoint(it).toArray());A.position.y=.802;let gt=S.find(it=>it[0]===A);gt[1].y=.802,gt[2].set(0,0,.14);let rt=k(b(A,0,0,0,"indoor face"),0,0,.821,.256),lt=T("window-sill",()=>new Wn(.969,.967,.61,72,1,!0,-.696,1.392));P(rt,lt,s,0,-.642,0),J(rt,1.274,1.559,.618,.37,s,0,-.032,1.008),J(rt,1.173,1.456,.579,.082,o,0,-.032,1.028),N(rt,.558,.053,g,0,.113,1.046),Z(A,0,.113,1.095,.538,2)}else{let W=et?D==="A13"?2.28:2.52:D==="A9Q"?1.84:D==="K10Q"?1.72:1.57,V=k(b(C,0,.361,-W,"wall plate"),0,0,-1.22,.01);J(V,1.306,1.274,.181,.178,s,0,0,.089);for(let O of[-.5,.5])for(let j of[-.414,.414])J(V,.119,.223,.057,.016,_,O,j,.099),dt(V,O,j-.036,.105,.047);if(et||D==="A9Q"){let O=W-.814,j=new ts;j.moveTo(0,-.411),j.lineTo(0,.548),j.lineTo(O,.548),j.lineTo(O,.24),j.bezierCurveTo(O*.52,.229,.36,.104,.137,-.366),j.closePath();let St=P(V,T("mouldedArm"+O,()=>new Hs(j,{depth:.51,bevelSegments:6,bevelSize:.051,bevelThickness:.051})),s,.255,0,.091);St.rotation.y=-Math.PI/2,E(V,.682,.866,.227,s,0,.066,.158,.109),E(V,.677,.413,.427,s,0,.351,O,.144)}else{let O=$?.379:.075;E(V,.626,$?.341:.453,W-.73,s,0,O,(W-.73)/2+.079,.132),E(V,.789,.686,.249,s,0,O,.13,.117),E(V,.732,.512,.283,s,0,O,W-.914,.12)}if(et||D==="A9Q"){let O=k(b(F,0,0,0,"moulded dome"),0,.59,-.11,.18);if(P(O,T("a8-top",()=>new Xn(1,64,32,0,2*Math.PI,0,Math.PI*.5)),s,0,.21,0).scale.y=D==="A9Q"?.855:1.03,N(F,1,.39,s,0,.07,0,!0),N(O,1.002,.009,_,0,.263,0,!0),N(F,1.013,.034,s,0,-.115,0,!0),et){let j=Array.from({length:49},(St,bt)=>new L(0,.21+1.03*Math.sin(bt*Math.PI/48),Math.cos(bt*Math.PI/48)));P(O,T("mould-seam",()=>new Ei(new wi(j),64,.006,8,!1)),_,0,0,0)}}else{let O=D==="K3"?1.093:D==="D31"?.872:D==="D21"?.86:D==="K10Q"?1.103:D==="D20"?1.229:1.15,j=ut(F,"case"+O,[[.619,-O/2+.03],[.628,-O/2],[.95,-O/2],[.981,-O/2+.025],[.985,-O/2+.07],[.985,O/2-.055],[.979,O/2-.02],[.939,O/2],[.62,O/2],[.619,-O/2+.03]],s,0,O/2-.155,0);["K3","D8Q","D21","D31"].includes(D)&&(j.name="GEO-wordmark"),!z&&D!=="K3"&&(K(F,.985,.005,_,0,.86,0).rotation.x=Math.PI/2);let St=k(b(F,0,O-.077,0,"top cap"),0,z?1.04:.52,0,.015);N(St,.665,.154,s,0,0,0,!0),N(St,.585,.04,_,0,-.078,0,!0);for(let bt of[-.51,.51])for(let qt of[-.32,.32])N(St,.024,.014,r,bt,.066,qt,!0);N(F,.962,.042,_,0,-.15,0,!0),N(F,.941,.041,s,0,-.184,0,!0)}if(!$)for(let O of[-1,1])pt(O,et?.587:1.031,.294,et?-W+.294:D==="D8Q"?-.438:-.252,et?2.16:D==="D31"?1.94:D==="D8Q"?O===1?1.28:1.81:z?1.42:D==="A9Q"?2.06:D==="K3"?2.09:1.83);if(H)if(G){N(F,1.039,.79,o,0,.45,0,!0),N(F,1.096,.144,s,0,.901,0,!0);for(let O of[-1,1]){let j=k(b(F,O*.55,.45,.914,"angled optic"),O*.36,0,.4,.12);j.rotation.y=O*.49,E(j,.966,.65,.22,g,0,0,.014,.103),Z(j,.154*O,0,.145,.242,0,!1);for(let St of[-1,1])ot(j,-O*.243,St*.132,.137,.124)}}else if($){N(F,1.012,.839,o,0,.441,0,!0),N(F,1.04,.135,s,0,.922,0,!0);for(let O of[-.59,.59])N(F,.194,.08,r,O,.46,.843),K(F,.151,.056,s,O,.46,.892),X(F,.202,.202,.052,v,O,.46,.896),E(F,.39,.09,.06,o,O,.46,.918);Z(F,0,.47,1,.35,0,!1)}else if(D==="D8Q"){let O=k(b(F,.115,1.56,.882,"aux camera pod"),0,.36,.43);E(O,.288,.215,.422,s,0,-.512,-.111,.084),N(O,.605,.62,s,0,0,0),K(O,.511,.051,s,0,0,.32),X(O,.158,.158,.1,g,0,-.201,.323),Z(O,0,.148,.344,.154,0,!1)}else{let O=k(b(F,0,.48,1.14,"upper window"),0,0,.49,.24),j=D==="A9Q";if(O.rotation.x=j?.21:0,D==="K10Q"&&O.scale.set(.953,1.043,1),j&&O.scale.set(.94,.914,1),j&&(O.position.z=1.21,S[S.length-1][1].z=1.21),E(F,1.43,.94,.6,s,0,.48,.81,.164),j){let St=E(F,1.405,.94,.225,s,0,.487,1.062,.11);St.rotation.x=.21}D==="D20"&&(N(O,.323,.15,o,0,.39,-.03),N(O,.189,.07,l,0,.423,.051),O.scale.x=.935);for(let St of[-.585,.585])for(let bt of[-.35,.35])dt(O,St,bt,.017,.032);E(O,1.332,.862,.206,g,0,0,-.095,.102),E(O,1.358,.882,.208,_,0,0,-.111,.104);for(let St of[-.436,.436])for(let bt of[.305,.648])ot(O,St,bt-.48,.042,.126);Z(O,0,0,.02,D==="D20"?.195:.224,0,!1)}for(let O of[-1,1]){let j=k(b(F,0,-.65,0,"side pivot"),.59*O,-.06,0,.04);at(j,O,$?.971:G?.954:.956,$?.63:D==="D31"?.562:et?.54:.561,$?1.055:et?.94:.969)}let st=ut(F,"swivel lip",[[.835,-.066],[.914,-.064],[.941,-.039],[.947,.061],[.829,.061],[.835,-.066]],s,0,-.184,0),gt=k(b(A,0,0,0,"gimbal shell"),0,0,-1.35,.075),rt=$?.822:.848,lt=T("open"+rt,()=>new Xn(.847,96,56,0,Math.PI*2,rt,Math.PI-rt));P(gt,lt,$||D==="D31"?o:s,0,0,0).rotation.x=Math.PI/2;let it=.847*Math.sin(rt),Y=.847*Math.cos(rt);K(gt,it,.014,$?o:s,0,0,Y);let yt=k(b(A,0,0,Y+.06,"retainer"),0,0,.652,.203),vt=$||D==="D31"?o:s;N(yt,it-.013,.116,vt,0,0,-.009),N(yt,it-.055,$||D==="D31"?.084:.138,vt,0,0,$||D==="D31"?.026:.068),!$&&D!=="D31"&&K(yt,it-.073,.012,vt,0,0,.135);let B=k(b(A,0,0,0,"face insert"),0,0,.785,.193);for(let O=-2;O<=2;O++)E(gt,.035,.128,.024,l,O*.092,-.687,.504-O*O*.009,.011).rotation.x=-.91;if(G){let O=k(b(A,0,-.34,.897,"flood light"),0,-.41,1.092,.116);E(O,1.022,.414,.071,o,0,0,0);for(let j=-3;j<=3;j++)for(let St of[-1,0,1])E(O,.122,.124,.034,p,j*.136,St*.126,.037,.012),E(O,.063,.066,.017,u,j*.136,St*.126,.059,.007);E(B,.891,.383,.184,g,0,.128,.824,.091)}let Q={A22QQ:.194,K10Q:.586,K6Q:.587,D31:.293,D21:.701,K3:.634,A9Q:.691,A8:.661,A13:.651,D20:.694,D8Q:.164}[D]||.613;if(et)for(let O of[-.35,.35])E(B,.049,.293,.015,o,O,-.424,.793);if(D==="D8Q"&&(X(B,.151,.151,.133,g,0,.254,.873),E(B,.775,.296,.142,o,0,-.159,.882,.071),K(B,.544,.035,s,0,0,.855)),$&&(N(B,.56,.164,o,0,0,.781),K(B,.521,.01,l,0,0,.808),K(B,.487,.012,r,0,0,.85)),D==="D31"){E(B,1.227,1.393,.218,o,0,-.016,.776,.25),E(B,.793,.327,.052,l,0,-.43,.903,.025);let O=k(b(A,0,.423,.89,"four lamp rail"),0,.47,1.018,.12);for(let j=0;j<4;j++)E(O,.149,.18,.064,_,(j-1.5)*.178,0,.016,.03),E(O,.091,.119,.042,u,(j-1.5)*.178,0,.061,.019);N(B,.028,.052,f,.451,-.455,.91)}Z(A,0,G?.129:D==="D8Q"?-.157:0,G?.927:$?.873:D==="D31"?.906:D==="D8Q"?.965:.832,Q,{A22QQ:0,A13:9,D21:4,K6Q:4,D31:0,D8Q:0,D20:6}[D]??8)}let R=k(b(A,0,G?.129:D==="D8Q"?-.157:D==="D20"?.239:nt?.113:0,nt?.419:.301,"sensor board"),0,0,.495,.39);R.scale.setScalar(D==="D20"?.612:.734),E(R,.85,.84,.06,c,0,0,0),E(R,.42,.42,.068,l,0,0,.04),E(R,.28,.28,.045,f,0,0,.09);for(let W=0;W<8;W++)for(let V of[-1,1])E(R,.04,.074,.012,h,(W-3.5)*.087,V*.338,.035,.003);let q=k(b(A,0,0,.017,"processor"),0,0,.318,.36);q.scale.setScalar(.858),E(q,.72,.7,.055,c,0,0,0),E(q,.42,.42,.08,o,0,0,.06);for(let W=0;W<6;W++)E(q,.03,.14,.018,h,(W-2.5)*.09,.245,.05);if(D!=="D20"){let W=k(b(A,0,-.336,-.116,"memory slot"),0,-.841,0,.58);for(let st of[-1,1])E(W,.453,.016,.422,r,0,.051*st,0,.003),E(W,.033,.089,.42,r,.206*st,0,0,.003);let V=k(b(W,0,0,0,"microSD"),0,0,.735,.812);E(V,.315,.04,.398,o,0,0,.11);for(let st=0;st<6;st++)E(V,.029,.012,.13,h,(st-2.5)*.044,.024,.085)}if(z){let W=k(b(F,0,.344,0,"battery module"),0,.832,0,.423);for(let it of[-.21,0,.21])N(W,.098,.63,c,it,0,0,!0),N(W,.077,.062,h,it,.314,0,!0);let V=k(b(C,0,2.451,-.32,"solar array"),0,1.74,-.78),st=D==="D20"?[3.37,1.93]:D==="D21"?[2.92,1.63]:D==="D8Q"?[2.49,2.16]:[1.816,2.867];V.rotation.x=D==="D20"?-.79:D==="D8Q"?-.35:-.85;let[gt,rt]=st;E(V,gt,rt,.105,r,0,0,0,.047),E(V,gt-.044,rt-.044,.057,g,0,0,.036,.024),E(V,gt-.11,rt-.11,.016,m,0,0,.065,.007),E(V,.51,.51,.19,s,0,0,-.124,.07);for(let it of[-1,1])E(V,.061,.29,.25,_,.125*it,0,-.26);N(V,.091,.414,r,0,0,-.32).rotation.set(0,0,Math.PI/2);let lt=k(b(C,0,0,0,"panel hinge"),0,1.54,-1.44,.051);if(D==="D31"||D==="D8Q"){let it=D==="D31";V.position.set(it?-2.156:1.884,it?1.324:1.176,it?-.74:-1.724),V.rotation.x=it?-.293:-.411,V.rotation.y=it?.131:.192;let Y=S.find(O=>O[0]===V);Y[1].copy(V.position),Y[2].set(0,0,0);let yt=it?-1:1;lt.position.set(0,0,0),S.find(O=>O[0]===lt)[2].set(0,0,0);let vt=new L(0,0,-.32).applyEuler(V.rotation).add(V.position).toArray(),B=[yt*1.28,.51,-1.759],Q=S.find(O=>O[4]==="GEO-wall plate")[0];Q.add(V,lt);for(let O of[lt,V])S.find(j=>j[0]===O)[1].sub(Q.position);w(lt,[yt*.397,.51,-1.575],B,.074),w(lt,B,vt,.077),X(lt,.105,.105,.105,s,...B)}else{let it=new L(0,0,-.32).applyEuler(V.rotation).add(V.position).toArray();w(lt,[0,.696,-1.565],[0,1.905,-1.565],.096),w(lt,[0,1.905,-1.565],it,.092),X(lt,.124,.124,.124,s,0,1.905,-1.565)}}if(!z&&!nt){let W=b(F,0,0,0,"power lead"),V=new wi([[0,.257,-.93],[.019,.206,-1.014],[.07,.047,-1.066],[.169,.019,-1.076]].map(st=>new L(...st)));P(W,T("cable",()=>new Ei(V,32,.024,10,!1)),s,0,0,0),N(W,.046,.152,s,.216,.018,-1.076,!0).rotation.z=Math.PI/2}}function U(D){return D.startsWith("D")?.22:0}function tt(D,z,nt=!1){z!==y&&xt(z);let{turn:$,scale:et,explode:G,tilt:I,lift:H,yaw:F}=D;C.rotation.set(I,$,0),A.rotation.y=z==="K5"?0:rs.clamp(F,-.17,.17),C.position.x=(z==="D8Q"?-.845:z==="D31"?.822:0)*Math.cos($)*(1-G),C.position.y=H-U(z)*G-(z==="K5"?.46:z==="D31"||z==="D8Q"?.26:z.startsWith("D")?.56:.105);for(let[st,gt,rt,lt,it]of S){let Y=it.includes("fastener")?.33:it.includes("gimbal shell")?.535:it.includes("wall plate")?.45:it.includes("side pivot")?.42:it.includes("memory slot")?.86:it.includes("front glass")?.69:it.includes("barrel")?.8:it.includes("lens seal")?.89:1,yt=lt,vt=rs.clamp((G-yt)/(Y-yt),0,1),B=vt*vt*(3-2*vt);st.position.copy(gt).addScaledVector(rt,B),z==="K5"&&it.includes("memory slot")&&(st.position.z+=rs.smoothstep(G,.311,.583)*.644),it.includes("fastener")&&(st.rotation.z=B*Math.PI*3)}if(!t)return;let R=a.clientWidth,q=a.clientHeight;if(!R||!q)return;let W=nt?Math.min(3,1560/Math.max(R,q)):Math.min(1.5,720/Math.max(R,q));(t.getPixelRatio()!==W||a.width!==Math.floor(R*Math.min(W,devicePixelRatio))||a.height!==Math.floor(q*Math.min(W,devicePixelRatio)))&&(t.setPixelRatio(W),t.setSize(R,q,!1));let V=(innerWidth>760?1.23:1)*(z==="A8"||z==="A13"||z==="K3"?1.095:z==="A9Q"?1.05:1)*(1+G*(z==="K5"?.87:z==="D31"||z==="D8Q"?.245:.15))*(z==="K5"?3.55:z.startsWith("D")?6.06:5.16)/et*Math.max(1,q/R*.89);n.top=V/2,n.bottom=-V/2,n.right=V*R/q/2,n.left=-n.right,n.updateProjectionMatrix(),t.render(e,n,nt)}return{draw:tt,modelRoot:()=>C,dispose(){x.forEach(D=>D.dispose()),[s,r,o,l,c,h,f,u,p,g,_,d,m,v,M].forEach(D=>D.dispose()),t?.dispose()}}}nr.registerPlugin(Et);var pl=matchMedia("(prefers-reduced-motion: reduce)"),gn;function ep(){gn?.destroy(),gn=null,!pl.matches&&!vv()&&matchMedia("(pointer:fine)").matches&&(gn=new Qd({lerp:.135,smoothWheel:!0,anchors:!0,autoRaf:!0}),gn.on("scroll",Et.update))}Object.defineProperty(window,"anbLenis",{get:()=>gn,configurable:!0});function vv(){return!!window.Shopify?.designMode}ep();function np(a){let t=a.querySelector(".motion");if(!t||t.dataset.on)return;t.dataset.on="1";let e=U=>a.querySelector(U),n=U=>[...a.querySelectorAll(U)],i=n(".model"),s=n(".motion-steps button"),r=e(".screen"),o=e(".motion-steps i"),l=e(".visual canvas"),c=e(".visual"),h=e(".aura"),f=0,d=null,u=0,p,m=i[0],g=-1,_,v,M={},x,T=[0,.255,.53,.835,1],C=["overview","close","inside","assembly","scene"],S=U=>window.anbText?.(U)||U;function A(){let U=m.dataset,tt=Math.max(0,g);r.classList.toggle("long-title",!!U.title),e(".opt-product").textContent=U.title||U.id,l.setAttribute("aria-label",U.id+" \xB7 3D");let D=[U.id,U.type,(U.id==="K5","core"),U.feature,U.mode==="solar"?"remote":U.mode==="indoor"?"room":"outside"][tt],z=[U.brand,U.title||U.id,U.res==="Dual"?"":U.res,U.net].filter(Boolean).join("  \xB7  ");e(".badge").textContent=tt===0?U.brand+"  /  "+U.net:z,e(".narrative h1").textContent=tt===0?U.title||U.id:S(D),e(".phrase").textContent=[(U.title?"":S(U.type)+" \xB7 ")+(U.res==="Dual"?"":U.res+" \xB7 ")+S(U.feature),S(U.type+"Story"),S(U.id==="D20"?"partsLite":"parts"),S(U.feature+"Story"),S(U.mode==="solar"?"solarStory2":U.mode+"Story")][tt];let nt=e(".action-buy"),$=m.querySelector(".internal")||m.querySelector(".market");nt.href=$.href,nt.textContent=S(m.querySelector(".internal")?"details":"amazon")+" \u2197",tt===4&&U.id==="K10Q"&&(nt.href="#footage",nt.textContent=S("watch")+" \u2198"),r.dataset.phase=tt,s.forEach((et,G)=>et.setAttribute("aria-current",String(G===tt)))}function y(){x=0;let U=M.p||0,tt=e(".scrub-model");tt!==document.activeElement&&(tt.value=Math.round(U*1e3));let D=U<.145?0:U<.365?1:U<.665?2:U<.873?3:4;if(g!==D&&(g=D,A()),o.style.transform="scaleX("+U+")",p){let z={...M,turn:M.turn+f},nt=m.dataset.id;clearTimeout(u),p.draw(z,nt),u=setTimeout(()=>{t.isConnected&&t.getBoundingClientRect().bottom>0&&p.draw(z,nt,!0)},160)}}function b(){x||(x=requestAnimationFrame(y))}function P(){v?.kill(),v=null,_?.kill(),nr.set(e(".orb"),{opacity:1}),nr.set(h,{opacity:0,scale:1.15});let U=m.dataset.id,tt={A9Q:.52,D8Q:.42,A8:.74,A13:.64,D20:.49,D21:.61,K5:-.23,K6Q:-.37,D31:-.31,A22QQ:-.36,K3:-.46,K10Q:-.55}[U]??-.46;M={turn:tt,tilt:.095,yaw:{A8:-.73,A13:-.61,D20:-.41,D21:-.55,D8Q:-.39}[U]??.08,lift:0,scale:1,explode:0,p:0},_=nr.timeline({paused:!0,onUpdate:y,defaults:{ease:"power2.inOut"}}).to(M,{turn:tt*.46,yaw:-tt*.2,lift:.12,scale:1.065,duration:.095},0).to(M,{turn:.18,tilt:.045,yaw:-.137,lift:m.dataset.id==="K5"?-.25:m.dataset.id.startsWith("D")?1.05:.75,scale:1.61,duration:.149},.095).to(M,{turn:-1.04,tilt:.245,scale:.735,yaw:0,lift:0,duration:.16},.268).to(M,{explode:1,ease:"sine.inOut",duration:.18},.35).to(M,{turn:-1.19,tilt:.31,duration:.084},.53).to(M,{explode:0,ease:"sine.inOut",duration:.158},.614).to(M,{turn:-.08,tilt:.12,scale:.98,yaw:.14,duration:.18},.715).to(M,{turn:tt*.73,tilt:.085,scale:.84,lift:-.04,yaw:-tt*.38,duration:.105},.895).to(M,{p:1,ease:"none",duration:1},0).fromTo(e(".orb"),{scale:1,rotation:0},{scale:1.48,rotation:50,duration:.26},0).to(e(".orb"),{scale:.94,rotation:130,duration:.27},.26).to(e(".orb"),{rotation:210,duration:.35},.53).to(h,{opacity:1,scale:1,duration:.15},.85).to(e(".orb"),{opacity:0,duration:.15},.85),pl.matches||(v=Et.create({trigger:t,start:"top top",end:()=>"+="+Math.round(innerHeight*3.3),pin:r,scrub:.38,animation:_,anticipatePin:1,invalidateOnRefresh:!0})),y()}function E(U){if(v){let tt=v.start+T[U]*(v.end-v.start);gn?gn.scrollTo(tt,{duration:.85}):scrollTo({top:tt,behavior:"smooth"})}else _.progress(T[U]),y()}function J(U,tt=!0){m=U,e(".model-select").value=U.dataset.id,g=-1,f=0,v?gn?gn.scrollTo(v.start,{immediate:!0}):scrollTo({top:v.start,behavior:"instant"}):t.scrollIntoView({behavior:"instant"}),P(),Et.refresh(),gn?.resize(),tt&&requestAnimationFrame(()=>E(2))}p=tp(l),c.classList.add("live-model"),l.onpointerdown=U=>{d={x:U.clientX,a:f},l.setPointerCapture(U.pointerId)},l.onpointermove=U=>{d&&(f=d.a+(U.clientX-d.x)*.011,b())},l.onpointerup=l.onpointercancel=()=>{d=null},l.ondblclick=()=>{f=0,b()},l.onkeydown=U=>{(U.key==="ArrowRight"||U.key==="ArrowLeft")&&(U.preventDefault(),f+=U.key==="ArrowRight"?.24:-.24,b())},e(".spin-reset").onclick=()=>{f=0,b()},e(".breakdown").onclick=()=>E(2);let X=e(".scrub-model");X.oninput=()=>{let U=Number(X.value)/1e3;if(v){let tt=v.start+(v.end-v.start)*U;gn?gn.scrollTo(tt,{immediate:!0}):scrollTo({top:tt,behavior:"instant"}),Et.update(),v.getTween()?.progress(1)}_.progress(U),y()},X.onchange=()=>X.blur(),P(),s.forEach((U,tt)=>U.onclick=()=>E(tt)),i.forEach(U=>U.querySelectorAll("button").forEach(tt=>tt.onclick=()=>J(U))),n("[data-filter]").forEach(U=>U.onclick=()=>{n("[data-filter]").forEach(tt=>tt.setAttribute("aria-pressed",String(U===tt))),i.forEach(tt=>tt.hidden=!(U.dataset.filter==="all"||U.dataset.filter===tt.dataset.mode||U.dataset.filter==="outdoor"&&tt.dataset.mode==="solar")),Et.refresh(),gn?.resize()});let N=e(".model-select");i.forEach(U=>N.add(new Option(U.dataset.title||U.dataset.id,U.dataset.id))),N.onchange=()=>J(i[N.selectedIndex],!1);let K=e(".house input"),k=n(".places button"),ut=n(".pin"),at=n(".match");K&&(K.oninput=()=>e(".house").style.setProperty("--divide",K.value+"%"));function w(U){at.forEach((tt,D)=>{tt.hidden=D!==U,k[D].setAttribute("aria-pressed",String(D===U)),ut[D].setAttribute("aria-pressed",String(D===U))})}k.forEach((U,tt)=>U.onclick=ut[tt].onclick=()=>w(tt)),w(0);function Z(){ep(),P(),Et.refresh()}function dt(){A(),b()}addEventListener("resize",b),addEventListener("anbiux-language",dt),pl.addEventListener("change",Z);let ot=e("#footage video"),pt=new IntersectionObserver(([U])=>{if(!U.isIntersecting||!ot.dataset.clip||ot.src)return;pt.disconnect();let tt=document.createElement("script");tt.src=ot.dataset.clip,document.head.appendChild(tt)},{rootMargin:"400px"});pt.observe(ot);let xt=new IntersectionObserver(([U])=>{U.isIntersecting||ot.pause()});xt.observe(ot),t.cleanup=()=>{clearTimeout(u),xt.disconnect(),pt.disconnect(),removeEventListener("resize",b),removeEventListener("anbiux-language",dt),pl.removeEventListener("change",Z),v?.kill(),_.kill(),p?.dispose(),cancelAnimationFrame(x)}}np(document);document.addEventListener("shopify:section:load",a=>np(a.target));document.addEventListener("shopify:section:unload",a=>a.target.querySelector(".motion")?.cleanup?.());})();
