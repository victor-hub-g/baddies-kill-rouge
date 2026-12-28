(()=>{var I0=0,Tf=1,P0=2;var qr=1,L0=2,zs=3,Mr=0,Wn=1,Rt=2,Qi=0,ks=1,qo=2,Ef=3,wf=4,D0=5;var Xr=100,N0=101,U0=102,F0=103,B0=104,O0=200,z0=201,k0=202,G0=203,Af=204,Rf=205,V0=206,H0=207,W0=208,q0=209,X0=210,Y0=211,K0=212,Z0=213,$0=214,$a=0,Ja=1,ja=2,bs=3,Qa=4,el=5,tl=6,nl=7,Cf=0,J0=1,j0=2,ui=0,If=1,Pf=2,Lf=3,Xo=4,Df=5,Nf=6,Uf=7;var Ff=300,Yr=301,Gs=302,Pl=303,Ll=304,on=1e3,ai=1001,il=1002,Tn=1003,Q0=1004;var Yo=1005;var Ut=1006,Dl=1007;var Yt=1008;var $n=1009,Bf=1010,Of=1011,Vs=1012,Nl=1013,Ti=1014,hi=1015,ln=1016,Ul=1017,Fl=1018,Kr=1020,zf=35902,kf=35899,Gf=1021,Vf=1022,zn=1023,$i=1026,er=1027,Ui=1028,Bl=1029,Sr=1030,Ol=1031;var zl=1033,Ko=33776,Zo=33777,$o=33778,Jo=33779,kl=35840,Gl=35841,Vl=35842,Hl=35843,Wl=36196,ql=37492,Xl=37496,Yl=37488,Kl=37489,jo=37490,Zl=37491,$l=37808,Jl=37809,jl=37810,Ql=37811,ec=37812,tc=37813,nc=37814,ic=37815,rc=37816,sc=37817,oc=37818,ac=37819,lc=37820,cc=37821,fc=36492,uc=36494,hc=36495,dc=36283,pc=36284,Qo=36285,mc=36286;var vo=2300,rl=2301,Ya=2302,uf=2303,hf=2400,df=2401,pf=2402;var eh=3200,Hf=3201;var gc=0,th=1,ri="",zt="srgb",yo="srgb-linear",_o="linear",kt="srgb";var Ka=7680;var nh=519,ih=512,rh=513,sh=514,Wf=515,oh=516,ah=517,qf=518,Xf=519,Yf=35044,xc=35048;var Kf="300 es",li=2e3,Ts=2001;function am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lh(){let i=Es("canvas");return i.style.display="block",i}var Gu={},ws=null;function Mo(...i){let e="THREE."+i.shift();ws?ws("log",e,...i):console.log(e,...i)}function ch(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=ch(i);let e="THREE."+i.shift();if(ws)ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=ch(i);let e="THREE."+i.shift();if(ws)ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ur(...i){let e=i.join(" ");e in Gu||(Gu[e]=!0,at(...i))}function fh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var uh={[$a]:$a,[ja]:tl,[Qa]:Qa,[bs]:el,[Ja]:Ja,[tl]:ja,[nl]:nl,[el]:bs},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,po=Math.PI/180,As=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Zf(i,e){return(i%e+e)%e}function cm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fm(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function um(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function hm(i,e=1){return e-Math.abs(Zf(i,e*2)-e)}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function vm(i){i!==void 0&&(Vu=i);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*po}function _m(i){return i*As}function Mm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*f,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*f,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,e){if(e.constructor===Float32Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jf(i,e){if(e.constructor===Float32Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wt={DEG2RAD:po,RAD2DEG:As,generateUUID:tr,clamp:_t,euclideanModulo:Zf,mapLinear:cm,inverseLerp:fm,lerp:mo,damp:um,pingpong:hm,smoothstep:dm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:vm,degToRad:ym,radToDeg:_m,isPowerOfTwo:Mm,ceilPowerOfTwo:Sm,floorPowerOfTwo:$f,setQuaternionFromProperEuler:bm,normalize:jf,denormalize:Jf},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],h=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==p){let m=l*h+c*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+h*a,c=c*g+d*a,f=f*g+p*a,u=u*g+x*a}else{l=l*g+h*a,c=c*g+d*a,f=f*g+p*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=M,c*=M,f*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+f*u+l*d-c*h,e[t+1]=l*p+f*h+c*u-a*d,e[t+2]=c*p+f*d+a*h-l*u,e[t+3]=f*p-a*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(r/2),u=a(s/2),h=l(n/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-r*a,this._w=o*f-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=r+l*u+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new V,Hu=new Wt,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=r[0],m=r[3],g=r[6],M=r[1],T=r[4],b=r[7],_=r[2],y=r[5],v=r[8];return s[0]=o*x+a*M+l*_,s[3]=o*m+a*T+l*y,s[6]=o*g+a*b+l*v,s[1]=c*x+f*M+u*_,s[4]=c*m+f*T+u*y,s[7]=c*g+f*b+u*v,s[2]=h*x+d*M+p*_,s[5]=h*m+d*T+p*y,s[8]=h*g+d*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*s*f+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,p=t*u+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(r*c-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=h*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ht,Wu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ri?_o:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var Et=Tm();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=Es("canvas")),as.width=e.width,as.height=e.height;let r=as.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Em=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vc(r[o].image)):s.push(Vc(r[o]))}else s=Vc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var wm=0,Hc=new V,an=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,r=ai,s=Ut,o=Yt,a=zn,l=$n,c=i.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=tr(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ff;an.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(d+1)/2,_=(g+1)/2,y=(f+h)/4,v=(u+x)/4,S=(p+m)/4;return T>b&&T>_?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=y/n,s=v/n):b>_?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=y/r,s=S/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=v/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(h-f)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new an({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m)}set(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,d=l*u,p=c*f,x=c*u;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,d=l*u,p=c*f,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=x-h*u,t[8]=p*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+x,t[5]=o*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*f,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Rm)}lookAt(e,t,n){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),lr.crossVectors(n,ei),lr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),lr.crossVectors(n,ei)),lr.normalize(),_a.crossVectors(ei,lr),r[0]=lr.x,r[4]=_a.x,r[8]=ei.x,r[1]=lr.y,r[5]=_a.y,r[9]=ei.y,r[2]=lr.z,r[6]=_a.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],T=n[7],b=n[11],_=n[15],y=r[0],v=r[4],S=r[8],w=r[12],E=r[1],A=r[5],C=r[9],F=r[13],P=r[2],O=r[6],D=r[10],N=r[14],X=r[3],L=r[7],z=r[11],U=r[15];return s[0]=o*y+a*E+l*P+c*X,s[4]=o*v+a*A+l*O+c*L,s[8]=o*S+a*C+l*D+c*z,s[12]=o*w+a*F+l*N+c*U,s[1]=f*y+u*E+h*P+d*X,s[5]=f*v+u*A+h*O+d*L,s[9]=f*S+u*C+h*D+d*z,s[13]=f*w+u*F+h*N+d*U,s[2]=p*y+x*E+m*P+g*X,s[6]=p*v+x*A+m*O+g*L,s[10]=p*S+x*C+m*D+g*z,s[14]=p*w+x*F+m*N+g*U,s[3]=M*y+T*E+b*P+_*X,s[7]=M*v+T*A+b*O+_*L,s[11]=M*S+T*C+b*D+_*z,s[15]=M*w+T*F+b*N+_*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*d-c*h,T=a*d-c*u,b=a*h-l*u,_=o*d-c*f,y=o*h-l*f,v=o*u-a*f;return t*(x*M-m*T+g*b)-n*(p*M-m*_+g*y)+r*(p*T-x*_+g*v)-s*(p*b-x*y+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(s*f-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*a-n*o,T=t*l-r*o,b=t*c-s*o,_=n*l-r*a,y=n*c-s*a,v=r*c-s*l,S=f*x-u*p,w=f*m-h*p,E=f*g-d*p,A=u*m-h*x,C=u*g-d*x,F=h*g-d*m,P=M*F-T*C+b*A+_*E-y*w+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return e[0]=(a*F-l*C+c*A)*O,e[1]=(r*C-n*F-s*A)*O,e[2]=(x*v-m*y+g*_)*O,e[3]=(h*y-u*v-d*_)*O,e[4]=(l*E-o*F-c*w)*O,e[5]=(t*F-r*E+s*w)*O,e[6]=(m*b-p*v-g*T)*O,e[7]=(f*v-h*b+d*T)*O,e[8]=(o*C-a*E+c*S)*O,e[9]=(n*E-t*C-s*S)*O,e[10]=(p*y-x*b+g*M)*O,e[11]=(u*b-f*y-d*M)*O,e[12]=(a*w-o*A-l*S)*O,e[13]=(t*A-n*w+r*S)*O,e[14]=(x*T-p*_-m*M)*O,e[15]=(f*_-u*T+h*M)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+n,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,p=s*u,x=o*f,m=o*u,g=a*u,M=l*c,T=l*f,b=l*u,_=n.x,y=n.y,v=n.z;return r[0]=(1-(x+g))*_,r[1]=(d+b)*_,r[2]=(p-T)*_,r[3]=0,r[4]=(d-b)*y,r[5]=(1-(h+g))*y,r[6]=(m+M)*y,r[7]=0,r[8]=(p+T)*v,r[9]=(m-M)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ls.set(r[0],r[1],r[2]).length(),a=ls.set(r[4],r[5],r[6]).length(),l=ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yi.copy(this);let c=1/o,f=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=li,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===li)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ts)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=li,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===li)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ts)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new V,yi=new Je,Am=new V(0,0,0),Rm=new V(1,1,1),lr=new V,_a=new V,ei=new V,Xu=new Je,Yu=new Wt,Gt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,Ku=new V,cs=new Wt,Hi=new Je,Ma=new V,so=new V,Im=new V,Pm=new Wt,Zu=new V(1,0,0),$u=new V(0,1,0),Ju=new V(0,0,1),ju={type:"added"},Lm={type:"removed"},fs={type:"childadded",child:null},Wc={type:"childremoved",child:null},hn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Gt,n=new Wt,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new ht}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(so,Ma,this.up):Hi.lookAt(Ma,so,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(Hi),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),fs.child=e,this.dispatchEvent(fs),fs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new V(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Et.workingColorSpace){if(e=Zf(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=qc(o,s,e+1/3),this.g=qc(o,s,e),this.b=qc(o,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function n(s){s!==void 0&&parseFloat(s)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Et.workingToColorSpace(On.copy(this),e),Math.round(_t(On.r*255,0,255))*65536+Math.round(_t(On.g*255,0,255))*256+Math.round(_t(On.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(On.copy(this),t);let n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=zt){Et.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,r=On.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(Sa);let n=mo(cr.h,Sa.h,t),r=mo(cr.s,Sa.s,t),s=mo(cr.l,Sa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new lt;lt.NAMES=hh;var bo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new V,Wi=new V,Xc=new V,qi=new V,us=new V,hs=new V,Qu=new V,Yc=new V,Kc=new V,Zc=new V,$c=new Pt,Jc=new Pt,jc=new Pt,dr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){_i.subVectors(r,t),Wi.subVectors(n,t),Xc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Wi),l=_i.dot(Xc),c=Wi.dot(Wi),f=Wi.dot(Xc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,p=(o*f-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return $c.setScalar(0),Jc.setScalar(0),jc.setScalar(0),$c.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($c,s.x),o.addScaledVector(Jc,s.y),o.addScaledVector(jc,s.z),o}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),Wi.subVectors(e,t),_i.cross(Wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),_i.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;us.subVectors(r,n),hs.subVectors(s,n),Yc.subVectors(e,n);let l=us.dot(Yc),c=hs.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,r);let f=us.dot(Kc),u=hs.dot(Kc);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(us,o);Zc.subVectors(e,s);let d=us.dot(Zc),p=hs.dot(Zc);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(hs,a);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Qu.subVectors(s,r),a=(u-f)/(u-f+(d-p)),t.copy(r).addScaledVector(Qu,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(us,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),Ta.subVectors(this.max,oo),ds.subVectors(e.a,oo),ps.subVectors(e.b,oo),ms.subVectors(e.c,oo),fr.subVectors(ps,ds),ur.subVectors(ms,ps),Pr.subVectors(ds,ms);let t=[0,-fr.z,fr.y,0,-ur.z,ur.y,0,-Pr.z,Pr.y,fr.z,0,-fr.x,ur.z,0,-ur.x,Pr.z,0,-Pr.x,-fr.y,fr.x,0,-ur.y,ur.x,0,-Pr.y,Pr.x,0];return!Qc(t,ds,ps,ms,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,ds,ps,ms,Ta))?!1:(Ea.crossVectors(fr,ur),t=[Ea.x,Ea.y,Ea.z],Qc(t,ds,ps,ms,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new V,new V,new V,new V,new V,new V,new V,new V],Mi=new V,ba=new Vt,ds=new V,ps=new V,ms=new V,fr=new V,ur=new V,Pr=new V,oo=new V,Ta=new V,Ea=new V,Lr=new V;function Qc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Lr.fromArray(i,s);let a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),f=n.dot(Lr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Ki=Nm();function Nm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Um(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),Ki.floatView[0]=i;let e=Ki.uint32View[0],t=e>>23&511;return Ki.baseTable[t]+((e&8388607)>>Ki.shiftTable[t])}function Fm(i){let e=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[e]+(i&1023)]+Ki.exponentTable[e],Ki.floatView[0]}var To=class{static toHalfFloat(e){return Um(e)}static fromHalfFloat(e){return Fm(e)}},un=new V,wa=new Ne,Bm=0,St=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.array)}};var Ps=class extends St{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Eo=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=new Vt,ao=new V,ef=new V,Cn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Om.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ao,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(ef)),this.expandByPoint(ao.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zm=0,oi=new Je,tf=new hn,gs=new V,ti=new Vt,lo=new Vt,bn=new V,it=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?wo:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ti.min,lo.min),ti.expandByPoint(bn),bn.addVectors(ti.max,lo.max),ti.expandByPoint(bn)):(ti.expandByPoint(lo.min),ti.expandByPoint(lo.max))}ti.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)bn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)bn.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(e,c),bn.add(gs)),r=Math.max(r,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new V,l[w]=new V;let f=new V,u=new V,h=new V,d=new Ne,p=new Ne,x=new Ne,m=new V,g=new V;function M(w,E,A){c[w]=c[E]=c[A]=1,f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,A),u.sub(f),h.sub(f),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),a[w].add(m),a[E].add(m),a[A].add(m),l[w].add(g),l[E].add(g),l[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,E=T.length;w<E;++w){let A=T[w],C=A.start,F=A.count;for(let P=C,O=C+F;P<O;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new V,_=new V,y=new V,v=new V;function S(w){y.fromBufferAttribute(r,w),v.copy(y);let E=a[w];b.copy(E),b.sub(y.multiplyScalar(y.dot(E))).normalize(),_.crossVectors(v,E);let C=_.dot(l[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,E=n.count;w<E;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,f=new V,u=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new St(h,f,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yf,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function e0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=tr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new V,Ds=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.data.array)}},nf=new V,km=new V,Gm=new ht,Hn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nf.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),r=this.coplanarPoint(nf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vm=0,ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ks,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new V,rf=new V,Aa=new V,Ra=new V,Si=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rf.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(rf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ra.dot(this.direction),l=-Ra.dot(Aa),c=Ra.lengthSq(),f=Math.abs(1-o*o),u,h,d,p;if(f>0)if(u=o*l-a,h=o*a-l,p=s*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rf).addScaledVector(Aa,h),d}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),r=Yi.dot(Yi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,T=n.z-o.z,b=Math.abs(l),_=Math.abs(c),y=Math.abs(f),v,S,w,E,A,C,F,P,O,D,N,X;if(b>=_&&b>=y?(w=l,C=u,O=p,X=g,l>=0?(v=c,S=f,E=h,A=d,F=x,P=m,D=M,N=T):(v=f,S=c,E=d,A=h,F=m,P=x,D=T,N=M)):_>=y?(w=c,C=h,O=x,X=M,c>=0?(v=f,S=l,E=d,A=u,F=m,P=p,D=T,N=g):(v=l,S=f,E=u,A=d,F=p,P=m,D=g,N=T)):(w=f,C=d,O=m,X=T,f>=0?(v=l,S=c,E=u,A=h,F=p,P=x,D=g,N=M):(v=c,S=l,E=h,A=u,F=x,P=p,D=M,N=g)),w===0)return null;let L=v/w,z=S/w,U=1/w,H=E-L*C,ee=A-z*C,k=F-L*O,fe=P-z*O,xe=D-L*X,W=N-z*X,j=xe*fe-W*k,$=H*W-ee*xe,ae=k*ee-fe*H;if(r){if(j<0||$<0||ae<0)return null}else if((j<0||$<0||ae<0)&&(j>0||$>0||ae>0))return null;let re=j+$+ae;if(re===0)return null;let ce=U*(j*C+$*O+ae*X);return(re>0?ce<0:ce>0)?null:this.at(ce/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},t0=new Je,Dr=new Si,Ca=new Cn,n0=new V,Ia=new V,Pa=new V,La=new V,sf=new V,Da=new V,i0=new V,Na=new V,rt=class extends hn{constructor(e=new it,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Da.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(sf.fromBufferAttribute(u,e),o?Da.addScaledVector(sf,f):Da.addScaledVector(sf.sub(t),f))}t.add(Da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(Ca.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Ca,n0)===null||Dr.origin.distanceToSquared(n0)>(e.far-e.near)**2))&&(t0.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(t0),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,_=T;b<_;b+=3){let y=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);r=Ua(this,g,e,n,c,f,u,y,v,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);r=Ua(this,o,e,n,c,f,u,M,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,_=T;b<_;b+=3){let y=b,v=b+1,S=b+2;r=Ua(this,g,e,n,c,f,u,y,v,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,T=m+1,b=m+2;r=Ua(this,o,e,n,c,f,u,M,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hm(i,e,t,n,r,s,o,a){let l;if(e.side===Wn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Mr,a),l===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Pa),i.getVertexPosition(c,La);let f=Hm(i,e,t,n,Ia,Pa,La,i0);if(f){let u=new V;dr.getBarycoord(i0,Ia,Pa,La,u),r&&(f.uv=dr.getInterpolatedAttribute(r,a,l,c,u,new Ne)),s&&(f.uv1=dr.getInterpolatedAttribute(s,a,l,c,u,new Ne)),o&&(f.normal=dr.getInterpolatedAttribute(o,a,l,c,u,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};dr.getNormal(Ia,Pa,La,h.normal),f.face=h,f.barycoord=u}return f}var dn=class extends an{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Tn,f=Tn,u,h){super(null,o,a,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends St{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new Je,r0=new Je,Fa=[],s0=new Vt,Wm=new Je,co=new rt,fo=new Cn,Fr=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),s0.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(s0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),fo.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xs),r0.multiplyMatrices(n,xs),co.matrixWorld=r0,co.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=s,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(r*this.count),r,this.count,Ui,hi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new Cn,qm=new Ne(.5,.5),Ba=new V,In=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],M=s[12],T=s[13],b=s[14],_=s[15];if(r[0].setComponents(c-o,d-f,g-p,_-M).normalize(),r[1].setComponents(c+o,d+f,g+p,_+M).normalize(),r[2].setComponents(c+a,d+u,g+x,_+T).normalize(),r[3].setComponents(c-a,d-u,g-x,_-T).normalize(),n)r[4].setComponents(l,h,m,b).normalize(),r[5].setComponents(c-l,d-h,g-m,_-b).normalize();else if(r[4].setComponents(c-l,d-h,g-m,_-b).normalize(),t===li)r[5].setComponents(c+l,d+h,g+m,_+b).normalize();else if(t===Ts)r[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=qm.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},o0=new Je,ll=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];o0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new In),n[r].setFromProjectionMatrix(o0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new In),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pr=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new V,fl=new V,a0=new Je,uo=new Si,Oa=new Cn,of=new V,l0=new V,ul=class extends hn{constructor(e=new it,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)cl.fromBufferAttribute(t,r-1),fl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=cl.distanceTo(fl);e.setAttribute("lineDistance",new Ye(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;a0.copy(r).invert(),uo.copy(e.ray).applyMatrix4(a0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=f.getX(x),M=f.getX(x+1),T=za(this,e,uo,l,g,M,x);T&&t.push(T)}if(this.isLineLoop){let x=f.getX(p-1),m=f.getX(d),g=za(this,e,uo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=za(this,e,uo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=za(this,e,uo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function za(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(cl.fromBufferAttribute(a,r),fl.fromBufferAttribute(a,s),t.distanceSqToSegment(cl,fl,of,l0)>n)return;of.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(of);if(!(c<e.near||c>e.far))return{distance:c,point:l0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var c0=new V,f0=new V,Br=class extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)c0.fromBufferAttribute(t,r),f0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+c0.distanceTo(f0);e.setAttribute("lineDistance",new Ye(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hl=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},u0=new Je,mf=new Si,ka=new Cn,Ga=new V,Ao=class extends hn{constructor(e=new it,t=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;u0.copy(r).invert(),mf.copy(e.ray).applyMatrix4(u0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);Ga.fromBufferAttribute(u,m),h0(Ga,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Ga.fromBufferAttribute(u,p),h0(Ga,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function h0(i,e,t,n,r,s,o){let a=mf.distanceSqToPoint(i);if(a<t){let l=new V;mf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class extends an{constructor(e,t,n,r,s=Ut,o=Ut,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let f=this;function u(){f.needsUpdate=!0,f._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Or=class extends an{constructor(e=[],t=Yr,n,r,s,o,a,l,c,f){super(e,t,n,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends an{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends an{constructor(e,t,n=Ti,r,s,o,a=Tn,l=Tn,c,f=$i,u=1){if(f!==$i&&f!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends Ji{constructor(e,t=Ti,n=Yr,r,s,o=Tn,a=Tn,l,c=$i){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class i extends it{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(u,2));function p(x,m,g,M,T,b,_,y,v,S,w){let E=b/v,A=_/S,C=b/2,F=_/2,P=y/2,O=v+1,D=S+1,N=0,X=0,L=new V;for(let z=0;z<D;z++){let U=z*A-F;for(let H=0;H<O;H++){let ee=H*E-C;L[x]=ee*M,L[m]=U*T,L[g]=P,c.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=y>0?1:-1,f.push(L.x,L.y,L.z),u.push(H/v),u.push(1-z/S),N+=1}}for(let z=0;z<S;z++)for(let U=0;U<v;U++){let H=h+U+O*z,ee=h+U+O*(z+1),k=h+(U+1)+O*(z+1),fe=h+(U+1)+O*z;l.push(H,ee,fe),l.push(ee,k,fe),X+=6}a.addGroup(d,X,w),d+=X,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ji=class i extends it{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new V,f=new Ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class i extends it{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],h=[],d=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function M(){let b=new V,_=new V,y=0,v=(t-e)/n;for(let S=0;S<=s;S++){let w=[],E=S/s,A=E*(t-e)+e;for(let C=0;C<=r;C++){let F=C/r,P=F*l+a,O=Math.sin(P),D=Math.cos(P);_.x=A*O,_.y=-E*n+m,_.z=A*D,u.push(_.x,_.y,_.z),b.set(O,v,D).normalize(),h.push(b.x,b.y,b.z),d.push(F,1-E),w.push(p++)}x.push(w)}for(let S=0;S<r;S++)for(let w=0;w<s;w++){let E=x[w][S],A=x[w+1][S],C=x[w+1][S+1],F=x[w][S+1];(e>0||w!==0)&&(f.push(E,A,F),y+=3),(t>0||w!==s-1)&&(f.push(A,C,F),y+=3)}c.addGroup(g,y,0),g+=y}function T(b){let _=p,y=new Ne,v=new V,S=0,w=b===!0?e:t,E=b===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,m*E,0),h.push(0,E,0),d.push(.5,.5),p++;let A=p;for(let C=0;C<=r;C++){let P=C/r*l+a,O=Math.cos(P),D=Math.sin(P);v.x=w*D,v.y=m*E,v.z=w*O,u.push(v.x,v.y,v.z),h.push(0,E,0),y.x=O*.5+.5,y.y=D*.5*E+.5,d.push(y.x,y.y),p++}for(let C=0;C<r;C++){let F=_+C,P=A+C;b===!0?f.push(P,P+1,F):f.push(P+1,P,F),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let f=n[r],h=n[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],s=[],o=[],a=new V,l=new Je;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_t(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(_t(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends ni{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends Ns{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,u){let h=(o-s)/c-(a-s)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+u)+(l-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var d0=new V,p0=new V,af=new Qf,lf=new Qf,cf=new Qf,Pn=class extends ni{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:(p0.subVectors(r[0],r[1]).add(r[0]),c=p0);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(d0.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=d0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),af.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,p,x,m),lf.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,p,x,m),cf.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(af.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),lf.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),cf.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(af.calc(l),lf.calc(l),cf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function m0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Xm(i,e){let t=1-i;return t*t*e}function Ym(i,e){return 2*(1-i)*i*e}function Km(i,e){return i*i*e}function go(i,e,t,n){return Xm(i,e)+Ym(i,t)+Km(i,n)}function Zm(i,e){let t=1-i;return t*t*t*e}function $m(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function jm(i,e){return i*i*i*e}function xo(i,e,t,n,r){return Zm(i,e)+$m(i,t)+Jm(i,n)+jm(i,r)}var Po=class extends ni{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,r.x,s.x,o.x,a.x),xo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends ni{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,r.x,s.x,o.x,a.x),xo(e,r.y,s.y,o.y,a.y),xo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends ni{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends ni{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends ni{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(go(e,r.x,s.x,o.x),go(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends ni{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(go(e,r.x,s.x,o.x),go(e,r.y,s.y,o.y),go(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(m0(a,l.x,c.x,f.x,u.x),m0(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Pn,CubicBezierCurve:Po,CubicBezierCurve3:pl,EllipseCurve:Ns,LineCurve:Lo,LineCurve3:ml,QuadraticBezierCurve:Do,QuadraticBezierCurve3:kr,SplineCurve:No}),xl=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new gl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Pi=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Do(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Po(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r),new Ne(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new No(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Ns(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zn=class extends Pi{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Pi().fromJSON(r))}return this}};function Qm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=dh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=r1(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let h=t;h<r;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Uo(s,o,t,a,l,c,0),o}function dh(i,e,t,n,r){let s;if(r===m1(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=g0(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=g0(o/n|0,i[o],i[o+1],s);return s&&Us(s,s.next)&&(Bo(s),s=s.next),s}function Gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||rn(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Uo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&c1(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?t1(i,n,r,s):e1(i)){e.push(l.i,i.i,c.i),Bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=n1(Gr(i),e),Uo(i,e,t,n,r,s,2)):o===2&&i1(i,e,t,n,r,s):Uo(Gr(i),e,t,n,r,s,1);break}}}function e1(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&ho(r,a,s,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(rn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,f=r.y,u=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(f,u,h),x=Math.max(a,l,c),m=Math.max(f,u,h),g=gf(d,p,e,t,n),M=gf(x,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=M;){if(T.x>=d&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&ho(a,f,l,u,c,h,T.x,T.y)&&rn(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&ho(a,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&ho(a,f,l,u,c,h,T.x,T.y)&&rn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&ho(a,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function n1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Us(n,r)&&mh(n,t,t.next,r)&&Fo(n,r)&&Fo(r,n)&&(e.push(n.i,t.i,r.i),Bo(t),Bo(t.next),t=i=r),t=t.next}while(t!==i);return Gr(t)}function i1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h1(o,a)){let l=gh(o,a);o=Gr(o,o.next),l=Gr(l,l.next),Uo(o,e,t,n,r,s,0),Uo(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function r1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=dh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(u1(c))}r.sort(s1);for(let s=0;s<r.length;s++)t=o1(r[s],t);return t}function s1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function o1(i,e){let t=a1(i,e);if(!t)return e;let n=gh(t,i);return Gr(n,n.next),Gr(t,t.next)}function a1(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ph(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Fo(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&l1(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function l1(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function c1(i,e,t,n){let r=i;do r.z===0&&(r.z=gf(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,f1(r)}function f1(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function gf(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ph(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ho(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&ph(i,e,t,n,r,s,o,a)}function h1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!d1(i,e)&&(Fo(i,e)&&Fo(e,i)&&p1(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||Us(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function mh(i,e,t,n){let r=Ha(rn(i,e,t)),s=Ha(rn(i,e,n)),o=Ha(rn(t,n,i)),a=Ha(rn(t,n,e));return!!(r!==s&&o!==a||r===0&&Va(i,t,e)||s===0&&Va(i,n,e)||o===0&&Va(t,i,n)||a===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function d1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fo(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function p1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gh(i,e){let t=xf(i.i,i.x,i.y),n=xf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function g0(i,e,t,n){let r=xf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m1(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var vf=class{static triangulate(e,t,n=2){return Qm(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];x0(e),v0(n,e);let o=e.length;t.forEach(x0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,v0(n,t[l]);let a=vf.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function x0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function v0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Li=class i extends it{constructor(e=new Zn([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:g1,T,b=!1,_,y,v,S;if(g){T=g.getSpacedPoints(f),b=!0,h=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(f,Y),y=new V,v=new V,S=new V}h||(m=0,d=0,p=0,x=0);let w=a.extractPoints(c),E=w.shape,A=w.holes;if(!Ai.isClockWise(E)){E=E.reverse();for(let Y=0,J=A.length;Y<J;Y++){let Te=A[Y];Ai.isClockWise(Te)&&(A[Y]=Te.reverse())}}function F(Y){let Te=10000000000000001e-36,we=Y[0];for(let be=1;be<=Y.length;be++){let Re=be%Y.length,Z=Y[Re],Ce=Z.x-we.x,le=Z.y-we.y,Le=Ce*Ce+le*le,G=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(we.x),Math.abs(we.y)),We=Te*G*G;if(Le<=We){Y.splice(Re,1),be--;continue}we=Z}}F(E),A.forEach(F);let P=A.length,O=E;for(let Y=0;Y<P;Y++){let J=A[Y];E=E.concat(J)}function D(Y,J,Te){return J||dt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(J,Te)}let N=E.length;function X(Y,J,Te){let we,be,Re,Z=Y.x-J.x,Ce=Y.y-J.y,le=Te.x-Y.x,Le=Te.y-Y.y,G=Z*Z+Ce*Ce,We=Z*Le-Ce*le;if(Math.abs(We)>Number.EPSILON){let Pe=Math.sqrt(G),ke=Math.sqrt(le*le+Le*Le),ge=J.x-Ce/Pe,Q=J.y+Z/Pe,_e=Te.x-Le/ke,Ee=Te.y+le/ke,B=((_e-ge)*Le-(Ee-Q)*le)/(Z*Le-Ce*le);we=ge+Z*B-Y.x,be=Q+Ce*B-Y.y;let R=we*we+be*be;if(R<=2)return new Ne(we,be);Re=Math.sqrt(R/2)}else{let Pe=!1;Z>Number.EPSILON?le>Number.EPSILON&&(Pe=!0):Z<-Number.EPSILON?le<-Number.EPSILON&&(Pe=!0):Math.sign(Ce)===Math.sign(Le)&&(Pe=!0),Pe?(we=-Ce,be=Z,Re=Math.sqrt(G)):(we=Z,be=Ce,Re=Math.sqrt(G/2))}return new Ne(we/Re,be/Re)}let L=[];for(let Y=0,J=O.length,Te=J-1,we=Y+1;Y<J;Y++,Te++,we++)Te===J&&(Te=0),we===J&&(we=0),L[Y]=X(O[Y],O[Te],O[we]);let z=[],U,H=L.concat();for(let Y=0,J=P;Y<J;Y++){let Te=A[Y];U=[];for(let we=0,be=Te.length,Re=be-1,Z=we+1;we<be;we++,Re++,Z++)Re===be&&(Re=0),Z===be&&(Z=0),U[we]=X(Te[we],Te[Re],Te[Z]);z.push(U),H=H.concat(U)}let ee;if(m===0)ee=Ai.triangulateShape(O,A);else{let Y=[],J=[];for(let Te=0;Te<m;Te++){let we=Te/m,be=d*Math.cos(we*Math.PI/2),Re=p*Math.sin(we*Math.PI/2)+x;for(let Z=0,Ce=O.length;Z<Ce;Z++){let le=D(O[Z],L[Z],Re);$(le.x,le.y,-be),we===0&&Y.push(le)}for(let Z=0,Ce=P;Z<Ce;Z++){let le=A[Z];U=z[Z];let Le=[];for(let G=0,We=le.length;G<We;G++){let Pe=D(le[G],U[G],Re);$(Pe.x,Pe.y,-be),we===0&&Le.push(Pe)}we===0&&J.push(Le)}}ee=Ai.triangulateShape(Y,J)}let k=ee.length,fe=p+x;for(let Y=0;Y<N;Y++){let J=h?D(E[Y],H[Y],fe):E[Y];b?(v.copy(_.normals[0]).multiplyScalar(J.x),y.copy(_.binormals[0]).multiplyScalar(J.y),S.copy(T[0]).add(v).add(y),$(S.x,S.y,S.z)):$(J.x,J.y,0)}for(let Y=1;Y<=f;Y++)for(let J=0;J<N;J++){let Te=h?D(E[J],H[J],fe):E[J];b?(v.copy(_.normals[Y]).multiplyScalar(Te.x),y.copy(_.binormals[Y]).multiplyScalar(Te.y),S.copy(T[Y]).add(v).add(y),$(S.x,S.y,S.z)):$(Te.x,Te.y,u/f*Y)}for(let Y=m-1;Y>=0;Y--){let J=Y/m,Te=d*Math.cos(J*Math.PI/2),we=p*Math.sin(J*Math.PI/2)+x;for(let be=0,Re=O.length;be<Re;be++){let Z=D(O[be],L[be],we);$(Z.x,Z.y,u+Te)}for(let be=0,Re=A.length;be<Re;be++){let Z=A[be];U=z[be];for(let Ce=0,le=Z.length;Ce<le;Ce++){let Le=D(Z[Ce],U[Ce],we);b?$(Le.x,Le.y+T[f-1].y,T[f-1].x+Te):$(Le.x,Le.y,u+Te)}}}xe(),W();function xe(){let Y=r.length/3;if(h){let J=0,Te=N*J;for(let we=0;we<k;we++){let be=ee[we];ae(be[2]+Te,be[1]+Te,be[0]+Te)}J=f+m*2,Te=N*J;for(let we=0;we<k;we++){let be=ee[we];ae(be[0]+Te,be[1]+Te,be[2]+Te)}}else{for(let J=0;J<k;J++){let Te=ee[J];ae(Te[2],Te[1],Te[0])}for(let J=0;J<k;J++){let Te=ee[J];ae(Te[0]+N*f,Te[1]+N*f,Te[2]+N*f)}}n.addGroup(Y,r.length/3-Y,0)}function W(){let Y=r.length/3,J=0;j(O,J),J+=O.length;for(let Te=0,we=A.length;Te<we;Te++){let be=A[Te];j(be,J),J+=be.length}n.addGroup(Y,r.length/3-Y,1)}function j(Y,J){let Te=Y.length;for(;--Te>=0;){let we=Te,be=Te-1;be<0&&(be=Y.length-1);for(let Re=0,Z=f+m*2;Re<Z;Re++){let Ce=N*Re,le=N*(Re+1),Le=J+we+Ce,G=J+be+Ce,We=J+be+le,Pe=J+we+le;re(Le,G,We,Pe)}}}function $(Y,J,Te){l.push(Y),l.push(J),l.push(Te)}function ae(Y,J,Te){ce(Y),ce(J),ce(Te);let we=r.length/3,be=M.generateTopUV(n,r,we-3,we-2,we-1);ue(be[0]),ue(be[1]),ue(be[2])}function re(Y,J,Te,we){ce(Y),ce(J),ce(we),ce(J),ce(Te),ce(we);let be=r.length/3,Re=M.generateSideWallUV(n,r,be-6,be-3,be-2,be-1);ue(Re[0]),ue(Re[1]),ue(Re[3]),ue(Re[1]),ue(Re[2]),ue(Re[3])}function ce(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function ue(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return x1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gl[r.type]().fromJSON(r)),new i(n,e.options)}},g1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],f=e[r*3+1];return[new Ne(s,o),new Ne(a,l),new Ne(c,f)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-u),new Ne(h,1-p),new Ne(x,1-g)]:[new Ne(a,1-l),new Ne(f,1-u),new Ne(d,1-p),new Ne(m,1-g)]}};function x1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jt=class i extends it{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_t(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],f=1/t,u=new V,h=new Ne,d=new V,p=new V,x=new V,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=t;M++){let T=n+M*f*r,b=Math.sin(T),_=Math.cos(T);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*b,u.y=e[y].y,u.z=e[y].x*_,o.push(u.x,u.y,u.z),h.x=M/t,h.y=y/(e.length-1),a.push(h.x,h.y);let v=l[3*y+0]*b,S=l[3*y+1],w=l[3*y+0]*_;c.push(v,S,w)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let b=T+M*e.length,_=b,y=b+e.length,v=b+e.length+1,S=b+1;s.push(_,y,S),s.push(v,S,y)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var At=class i extends it{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,f=l+1,u=e/a,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let M=g*h-o;for(let T=0;T<c;T++){let b=T*u-s;p.push(b,-M,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,b=M+c*(g+1),_=M+1+c*(g+1),y=M+1+c*g;d.push(T,b,y),d.push(b,_,y)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mr=class i extends it{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],f=[],u=e,h=(t-e)/r,d=new V,p=new Ne;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let g=s+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,f.push(p.x,p.y)}u+=h}for(let x=0;x<r;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,T=M,b=M+n+1,_=M+n+2,y=M+1;a.push(T,b,y),a.push(b,_,y)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oo=class i extends it{constructor(e=new Zn([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2));function c(f){let u=r.length/3,h=f.extractPoints(t),d=h.shape,p=h.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Ai.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=Ai.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],T=M[0]+u,b=M[1]+u,_=M[2]+u;n.push(T,b,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return v1(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function v1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var fi=class i extends it{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new V,h=new V,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],T=g/n,b=o+T*a,_=e*Math.cos(b),y=Math.sqrt(e*e-_*_),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t,E=r+w*s;u.x=-y*Math.cos(E),u.y=_,u.z=y*Math.sin(E),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(w+v,1-T),M.push(c++)}f.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let T=f[g][M+1],b=f[g][M],_=f[g+1][M],y=f[g+1][M+1];(g!==0||o>0)&&d.push(T,b,y),(g!==n-1||l<Math.PI)&&d.push(b,_,y)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var En=class i extends it{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],f=[],u=[],h=new V,d=new V,p=new V;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=r;g++){let M=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(d,h).normalize(),f.push(p.x,p.y,p.z),u.push(g/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,M=(r+1)*(x-1)+m-1,T=(r+1)*(x-1)+m,b=(r+1)*x+m;l.push(g,M,b),l.push(M,T,b)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ln=class i extends it{constructor(e=new kr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Ne,f=new V,u=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),M(),g()}function m(T){f=e.getPointAt(T/t,f);let b=o.normals[T],_=o.binormals[T];for(let y=0;y<=r;y++){let v=y/r*Math.PI*2,S=Math.sin(v),w=-Math.cos(v);l.x=w*b.x+S*_.x,l.y=w*b.y+S*_.y,l.z=w*b.z+S*_.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let b=1;b<=r;b++){let _=(r+1)*(T-1)+(b-1),y=(r+1)*T+(b-1),v=(r+1)*T+b,S=(r+1)*(T-1)+b;p.push(_,y,S),p.push(y,v,S)}}function M(){for(let T=0;T<=t;T++)for(let b=0;b<=r;b++)c.x=T/t,c.y=b/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zo=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new V,s=new V;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){let u=l[c],h=u.start,d=u.count;for(let p=h,x=h+d;p<x;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),M=a.getX(p+(m+1)%3);r.fromBufferAttribute(o,g),s.fromBufferAttribute(o,M),y0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let f=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,f),s.fromBufferAttribute(o,u),y0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function y0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(_0(r))r.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(_0(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let r in n)e[r]=n[r]}return e}function _0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function y1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var xh={clone:Zr,merge:kn},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=y1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new V().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ko=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ur('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ur('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fs=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends gr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hf,endingEnd:hf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:s=e,a=2*t-n;break;case pf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case df:o=e,l=2*n-t;break;case pf:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,M=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,T=(-1-d)*m+(1.5+d)*x+.5*p,b=d*m-d*x;for(let _=0;_!==a;++_)s[_]=g*o[f+_]+M*o[c+_]+T*o[l+_]+b*o[u+_];return s}},Ml=class extends gr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},Sl=class extends gr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends gr{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*h+p*2,M=u[g],T=u[g+1],b=e*h+p*2,_=f[b],y=f[b+1],v=b1(n,t,M,_,r);s[p]=vh(v,x,T,y,m)}return s}};function vh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function S1(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function b1(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=vh(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=S1(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ii=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Wa(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wa(this.settings)&&(M0(this.settings.inTangents,e),M0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wa(this.settings)&&(S0(this.settings.inTangents,e),S0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&lm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ya,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function M0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function S0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=rl;var xr=class extends ii{constructor(e,t,n){super(e,t,n)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=vo;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName="color";var El=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}};El.prototype.ValueTypeName="number";var wl=class extends gr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let f=c+a;c!==f;c+=4)Wt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Go=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends ii{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=vo;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}};Al.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(b0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!b0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function b0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Rl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new Rl,Bs=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,Cl=class extends Bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Za.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=ys.get(o);u===void 0&&(u=[],ys.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Es("img");function l(){f(),t&&t(this);let u=ys.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}ys.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),Za.remove(`image:${e}`);let h=ys.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}ys.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Di=class extends Bs{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new Cl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Os=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ni=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ff=new Je,T0=new V,E0=new V,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new In,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;T0.setFromMatrixPosition(e.matrixWorld),t.position.copy(T0),E0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(E0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new V,Xa=new Wt,wi=new V,Ho=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Xa,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,Xa,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hr=new V,w0=new Ne,A0=new Ne,sn=class extends Ho{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,w0,A0),t.subVectors(A0,w0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yf=class extends Vo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Os{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hr=class extends Ho{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_f=class extends Vo{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wr=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _s=-90,Ms=1,_r=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(_s,Ms,e,t);r.layers=this.layers,this.add(r);let s=new sn(_s,Ms,e,t);s.layers=this.layers,this.add(s);let o=new sn(_s,Ms,e,t);o.layers=this.layers,this.add(o);let a=new sn(_s,Ms,e,t);a.layers=this.layers,this.add(a);let l=new sn(_s,Ms,e,t);l.layers=this.layers,this.add(l);let c=new sn(_s,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Il=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",T1=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",E1="[^"+tu.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",nu),A1=/(WCOD+)?/.source.replace("WCOD",E1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),I1=new RegExp("^"+w1+A1+R1+C1+"$"),P1=["material","materials","bones","map"],Mf=class{constructor(e,t,n){let r=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);P1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Mf;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var R0=new Je,Wo=class{constructor(e,t,n=0,r=1/0){this.ray=new Si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,t=!0,n=[]){return Sf(e,this,n,t),n.sort(C0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Sf(e[r],this,n,t);return n.sort(C0),n}};function C0(i,e){return i.distance-e.distance}function Sf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Sf(s[o],e,t,!0)}}var bf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function iu(i,e,t,n){let r=L1(n);switch(t){case Gf:return i*e;case Ui:return i*e/r.components*r.byteLength;case Bl:return i*e/r.components*r.byteLength;case Sr:return i*e*2/r.components*r.byteLength;case Ol:return i*e*2/r.components*r.byteLength;case Vf:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case zl:return i*e*4/r.components*r.byteLength;case Ko:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Hl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case ql:case Yl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:case jo:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case uc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L1(i){switch(i){case $n:case Bf:return{byteLength:1,components:1};case Vs:case Of:case ln:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case Ti:case Nl:case hi:return{byteLength:4,components:1};case zf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gh(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function B1(i){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a2=`#define PI 3.141592653589793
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
} // validated`,l2=`vec3 transformedNormal = objectNormal;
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
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d2="gl_FragColor = linearToOutputTexel( gl_FragColor );",p2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y2=`#ifdef USE_ENVMAP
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
#endif`,_2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T2=`#ifdef USE_GRADIENTMAP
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
}`,E2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C2=`#ifdef USE_ENVMAP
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
#endif`,I2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N2=`PhysicalMaterial material;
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
#endif`,U2=`uniform sampler2D dfgLUT;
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
}`,F2=`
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
#endif`,B2=`#if defined( RE_IndirectDiffuse )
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y2=`#if defined( USE_POINTS_UV )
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
#endif`,K2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J2=`#if defined( USE_MORPHCOLORS )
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
#endif`,j2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,fx=`#define TOON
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
}`,hx=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:O1,alphahash_pars_fragment:z1,alphamap_fragment:k1,alphamap_pars_fragment:G1,alphatest_fragment:V1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:q1,batching_pars_vertex:X1,batching_vertex:Y1,begin_vertex:K1,beginnormal_vertex:Z1,bsdfs:$1,iridescence_fragment:J1,bumpmap_pars_fragment:j1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:e2,clipping_planes_pars_vertex:t2,clipping_planes_vertex:n2,color_fragment:i2,color_pars_fragment:r2,color_pars_vertex:s2,color_vertex:o2,common:a2,defaultnormal_vertex:l2,displacementmap_pars_vertex:c2,displacementmap_vertex:f2,emissivemap_fragment:u2,emissivemap_pars_fragment:h2,colorspace_fragment:d2,colorspace_pars_fragment:p2,envmap_fragment:m2,envmap_common_pars_fragment:g2,envmap_pars_fragment:x2,envmap_pars_vertex:v2,envmap_physical_pars_fragment:C2,envmap_vertex:y2,fog_vertex:_2,fog_pars_vertex:M2,fog_fragment:S2,fog_pars_fragment:b2,gradientmap_pars_fragment:T2,lightmap_pars_fragment:E2,lights_lambert_fragment:w2,lights_lambert_pars_fragment:A2,lights_pars_begin:R2,lights_toon_fragment:I2,lights_toon_pars_fragment:P2,lights_phong_fragment:L2,lights_phong_pars_fragment:D2,lights_physical_fragment:N2,lights_physical_pars_fragment:U2,lights_fragment_begin:F2,lights_fragment_maps:B2,lights_fragment_end:O2,lightprobes_pars_fragment:z2,logdepthbuf_fragment:k2,logdepthbuf_pars_fragment:G2,logdepthbuf_pars_vertex:V2,logdepthbuf_vertex:H2,map_fragment:W2,map_pars_fragment:q2,map_particle_fragment:X2,map_particle_pars_fragment:Y2,metalnessmap_fragment:K2,metalnessmap_pars_fragment:Z2,morphinstance_vertex:$2,morphcolor_vertex:J2,morphnormal_vertex:j2,morphtarget_pars_vertex:Q2,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:rg,normal_vertex:sg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:fg,opaque_fragment:ug,packing:hg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:_g,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:wg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Ig,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Bg,background_frag:Og,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Gg,cube_frag:Vg,depth_vert:Hg,depth_frag:Wg,distance_vert:qg,distance_frag:Xg,equirect_vert:Yg,equirect_frag:Kg,linedashed_vert:Zg,linedashed_frag:$g,meshbasic_vert:Jg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:rx,meshphong_vert:sx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:fx,points_vert:ux,points_frag:hx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},$e={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Bi={basic:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:kn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:kn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new lt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:kn([$e.points,$e.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:kn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:kn([$e.common,$e.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:kn([$e.sprite,$e.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:kn([$e.common,$e.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:kn([$e.lights,$e.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Bi.physical={uniforms:kn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var yc={r:0,b:0,g:0},xx=new Je,Vh=new ht;Vh.set(-1,0,0,0,1,0,0,0,1);function vx(i,e,t,n,r,s){let o=new lt(0),a=r===!0?0:1,l,c,f=null,u=0,h=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let b=M.backgroundBlurriness>0;T=e.get(T,b)}return T}function p(M){let T=!1,b=d(M);b===null?m(o,a):b&&b.isColor&&(m(b,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,T){let b=d(T);b&&b.isCubeTexture?(c===void 0&&(c=new rt(new $t(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Zr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vh),c.material.toneMapped=Et.getTransfer(b.colorSpace)!==kt,(f!==b||u!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new rt(new At(2,2),new tn({name:"BackgroundMaterial",uniforms:Zr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Et.getTransfer(b.colorSpace)!==kt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(yc,eu(i)),t.buffers.color.setClear(yc.r,yc.g,yc.b,T,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:x,dispose:g}}function yx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(A,C,F,P,O){let D=!1,N=u(A,P,F,C);s!==N&&(s=N,c(s.object)),D=d(A,P,F,O),D&&p(A,P,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(A,C,F,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function u(A,C,F,P){let O=P.wireframe===!0,D=n[C.id];D===void 0&&(D={},n[C.id]=D);let N=A.isInstancedMesh===!0?A.id:0,X=D[N];X===void 0&&(X={},D[N]=X);let L=X[F.id];L===void 0&&(L={},X[F.id]=L);let z=L[O];return z===void 0&&(z=h(l()),L[O]=z),z}function h(A){let C=[],F=[],P=[];for(let O=0;O<t;O++)C[O]=0,F[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,C,F,P){let O=s.attributes,D=C.attributes,N=0,X=F.getAttributes();for(let L in X)if(X[L].location>=0){let U=O[L],H=D[L];if(H===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),U===void 0||U.attribute!==H||H&&U.data!==H.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function p(A,C,F,P){let O={},D=C.attributes,N=0,X=F.getAttributes();for(let L in X)if(X[L].location>=0){let U=D[L];U===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(U=A.instanceColor));let H={};H.attribute=U,U&&U.data&&(H.data=U.data),O[L]=H,N++}s.attributes=O,s.attributesNum=N,s.index=P}function x(){let A=s.newAttributes;for(let C=0,F=A.length;C<F;C++)A[C]=0}function m(A){g(A,0)}function g(A,C){let F=s.newAttributes,P=s.enabledAttributes,O=s.attributeDivisors;F[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),O[A]!==C&&(i.vertexAttribDivisor(A,C),O[A]=C)}function M(){let A=s.newAttributes,C=s.enabledAttributes;for(let F=0,P=C.length;F<P;F++)C[F]!==A[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function T(A,C,F,P,O,D,N){N===!0?i.vertexAttribIPointer(A,C,F,O,D):i.vertexAttribPointer(A,C,F,P,O,D)}function b(A,C,F,P){x();let O=P.attributes,D=F.getAttributes(),N=C.defaultAttributeValues;for(let X in D){let L=D[X];if(L.location>=0){let z=O[X];if(z===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let U=z.normalized,H=z.itemSize,ee=e.get(z);if(ee===void 0)continue;let k=ee.buffer,fe=ee.type,xe=ee.bytesPerElement,W=fe===i.INT||fe===i.UNSIGNED_INT||z.gpuType===Nl;if(z.isInterleavedBufferAttribute){let j=z.data,$=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ae=z.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let re=0;re<L.locationSize;re++)g(L.location+re,j.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let re=0;re<L.locationSize;re++)m(L.location+re);i.bindBuffer(i.ARRAY_BUFFER,k);for(let re=0;re<L.locationSize;re++)T(L.location+re,H/L.locationSize,fe,U,$*xe,(ae+H/L.locationSize*re)*xe,W)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)g(L.location+j,z.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<L.locationSize;j++)m(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,k);for(let j=0;j<L.locationSize;j++)T(L.location+j,H/L.locationSize,fe,U,H*xe,H/L.locationSize*j*xe,W)}}else if(N!==void 0){let U=N[X];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(L.location,U);break;case 3:i.vertexAttrib3fv(L.location,U);break;case 4:i.vertexAttrib4fv(L.location,U);break;default:i.vertexAttrib1fv(L.location,U)}}}}M()}function _(){w();for(let A in n){let C=n[A];for(let F in C){let P=C[F];for(let O in P){let D=P[O];for(let N in D)f(D[N].object),delete D[N];delete P[O]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let F in C){let P=C[F];for(let O in P){let D=P[O];for(let N in D)f(D[N].object),delete D[N];delete P[O]}}delete n[A.id]}function v(A){for(let C in n){let F=n[C];for(let P in F){let O=F[P];if(O[A.id]===void 0)continue;let D=O[A.id];for(let N in D)f(D[N].object),delete D[N];delete O[A.id]}}}function S(A){for(let C in n){let F=n[C],P=A.isInstancedMesh===!0?A.id:0,O=F[P];if(O!==void 0){for(let D in O){let N=O[D];for(let X in N)f(N[X].object),delete N[X];delete O[D]}delete F[P],Object.keys(F).length===0&&delete n[C]}}}function w(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function _x(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Mx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==$n&&v!==hi&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(at("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:_,samples:y}}function Sx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Hn,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!r||p===null||p.length===0||s&&!m)s?f(null):c();else{let M=s?0:n,T=M*4,b=g.clippingState||null;l.value=b,b=f(p,h,T,d);for(let _=0;_!==T;++_)b[_]=t[_];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=d;T!==x;++T,b+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var $r=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Or(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $t(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Qi});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===Yt&&(t.minFilter=Ut),new _r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_h=256,bx=3,Tx=20,Hh=256,Wh=16,Ex=3,wx=new V,Ax=new lt,br=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new rt(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=wx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Ax));let m=new _r(n,r,f);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_h,$f(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Gs?this._setSize(e.image.length===0?_h:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mh(e,!1,!1),n=Math.log2(e)-bx;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yr||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ex)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hh*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ix());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Mh(i,e,t){return new $r(i,{minFilter:Yt,generateMipmaps:e,type:ln,colorSpace:yo,depthBuffer:t})}function na(i,e,t){return new tn({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Wn,blending:Qi,depthTest:!1,depthWrite:!1})}function Rx(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cx(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ix(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sh(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bh(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Px(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Pl||d===Ll)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new $r(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Pl||d===Ll,x=d===Yr||d===Gs;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new br(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new br(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,d){return d===Pl?h.mapping=Yr:d===Ll&&(h.mapping=Gs),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("WebGLRenderer: "+n+" extension not supported."),r}}}function Dx(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?wo:Eo,b=new T(Math.ceil(M/3)*6,1),_=b.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,w=0;S<M;S+=3){let E=v[S+0],A=v[S+1],C=v[S+2];_[w++]=E,_[w++]=A,_[w++]=A,_[w++]=C,_[w++]=C,_[w++]=E}}else{g=m.version;for(let v=0,S=0;v<M;v+=3){let w=v+0,E=v+1,A=v+2;_[S++]=w,_[S++]=E,_[S++]=E,_[S++]=A,_[S++]=A,_[S++]=w}}b.version=g;let y=s.get(p);y&&e.remove(y),s.set(p,b)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function Nx(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){i.drawElements(n,h,s,u*o),t.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,u*o,d),t.update(h,n,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fx(i,e,t){let n=new WeakMap,r=new Pt;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*_*4*u),v=new So(y,b,_,u);v.type=hi,v.needsUpdate=!0;let S=T*4;for(let E=0;E<u;E++){let A=m[E],C=g[E],F=M[E],P=b*_*4*E;for(let O=0;O<A.count;O++){let D=O*S;d===!0&&(r.fromBufferAttribute(A,O),y[P+D+0]=r.x,y[P+D+1]=r.y,y[P+D+2]=r.z,y[P+D+3]=0),p===!0&&(r.fromBufferAttribute(C,O),y[P+D+4]=r.x,y[P+D+5]=r.y,y[P+D+6]=r.z,y[P+D+7]=0),x===!0&&(r.fromBufferAttribute(F,O),y[P+D+8]=r.x,y[P+D+9]=r.y,y[P+D+10]=r.z,y[P+D+11]=F.itemSize===4?r.w:1)}}h={count:u,texture:v,size:new Ne(b,_)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Bx(i,e,t,n,r){let s=new WeakMap;function o(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Ox={[If]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Xo]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Uf]:"NEUTRAL_TONE_MAPPING",[Df]:"CUSTOM_TONE_MAPPING"};function zx(i,e,t,n,r,s){let o=new vn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new it;f.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new rt(f,u),d=new Hr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,T=[],b=!1;this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let v=0;v<T.length;v++){let S=T[v];S.setSize&&S.setSize(_,y)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let y=o.width,v=o.height;T.length>0&&a===null&&(a=new vn(y,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new vn(y,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&T.some(w=>w.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ji(y,v),s===!0&&(c.format=er,c.type=Kr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let w=0;w<T.length;w++){let E=T[w];E.setSize&&E.setSize(y,v),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,y){if(m||_.toneMapping===ui&&T.length===0)return!1;if(M=y,y!==null){let v=y.width,S=y.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return b===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=ui,!0},this.hasRenderPass=function(){return b},this.end=function(_,y){_.toneMapping=g,m=!0;let v=o,S=a;for(let w=0;w<T.length;w++){let E=T[w];E.enabled!==!1&&(E.render(_,S,v,y),E.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,u.defines={},Et.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");let w=Ox[x];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(M),_.render(h,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var qh=new an,Xh=new Ji(1,1),Yh=new Co(1),Kh=new So,Zh=new al,$h=new Or,Th=[],Eh=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Th[r];if(s===void 0&&(s=new Float32Array(r),Th[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=Eh[e];t===void 0&&(t=new Int32Array(e),Eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),_n(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),_n(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),_n(t,n)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Sc(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function t3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Sc(Xh):s=qh,t.setTexture2D(e||s,r)}function n3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Zh,r)}function i3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Sc(Yh):s=$h,t.setTextureCube(e||s,r)}function r3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kh,r)}function s3(i){switch(i){case 5126:return kx;case 35664:return Gx;case 35665:return Vx;case 35666:return Hx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return Yx;case 35667:case 35671:return Kx;case 35668:case 35672:return Zx;case 35669:case 35673:return $x;case 5125:return Jx;case 36294:return jx;case 36295:return Qx;case 36296:return e3;case 35678:case 36198:case 36298:case 36306:case 35682:return t3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return r3}}function o3(i,e){i.uniform1fv(this.addr,e)}function a3(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function l3(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function c3(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function f3(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u3(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h3(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d3(i,e){i.uniform1iv(this.addr,e)}function p3(i,e){i.uniform2iv(this.addr,e)}function m3(i,e){i.uniform3iv(this.addr,e)}function g3(i,e){i.uniform4iv(this.addr,e)}function x3(i,e){i.uniform1uiv(this.addr,e)}function v3(i,e){i.uniform2uiv(this.addr,e)}function y3(i,e){i.uniform3uiv(this.addr,e)}function _3(i,e){i.uniform4uiv(this.addr,e)}function M3(i,e,t){let n=this.cache,r=e.length,s=Mc(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sc(Xh):o=qh;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function S3(i,e,t){let n=this.cache,r=e.length,s=Mc(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Zh,s[o])}function b3(i,e,t){let n=this.cache,r=e.length,s=Mc(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sc(Yh):o=$h;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function T3(i,e,t){let n=this.cache,r=e.length,s=Mc(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kh,s[o])}function E3(i){switch(i){case 5126:return o3;case 35664:return a3;case 35665:return l3;case 35666:return c3;case 35674:return f3;case 35675:return u3;case 35676:return h3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return v3;case 36295:return y3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return T3}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s3(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E3(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Ch(i,e){i.seq.push(e),i.map[e.id]=e}function w3(i,e,t){let n=i.name,r=n.length;for(ru.lastIndex=0;;){let s=ru.exec(n),o=ru.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ch(t,c===void 0?new ou(a,i,e):new au(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new lu(a),Ch(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);w3(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A3=37297,R3=0;function C3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ph=new ht;function I3(i){Et._getMatrix(Ph,Et.workingColorSpace,i);let e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case _o:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+C3(i.getShaderSource(e),a)}else return s}function P3(i,e){let t=I3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L3={[If]:"Linear",[Pf]:"Reinhard",[Lf]:"Cineon",[Xo]:"ACESFilmic",[Nf]:"AgX",[Uf]:"Neutral",[Df]:"Custom"};function D3(i,e){let t=L3[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new V;function N3(){Et.getLuminanceCoefficients(_c);let i=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function F3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function Dh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O3=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(O3,z3)}function z3(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(k3,G3)}function G3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var V3={[qr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function H3(i){return V3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W3={[Gs]:"ENVMAP_MODE_REFRACTION"};function q3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X3={[Cf]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[j0]:"ENVMAP_BLENDING_ADD"};function Y3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X3[i.combine]||"ENVMAP_BLENDING_NONE"}function K3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=q3(t),u=Y3(t),h=U3(t),d=F3(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(x=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?vt.tonemapping_pars_fragment:"",t.toneMapping!==ui?D3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,P3("linearToOutputTexel",t.outputColorSpace),N3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=cu(o),o=Dh(o,t),o=Nh(o,t),a=cu(a),a=Dh(a,t),a=Nh(a,t),o=Uh(o),a=Uh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,T=g+m+a,b=Ih(r,r.VERTEX_SHADER,M),_=Ih(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,_),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",C=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(_)||"",P=A.trim(),O=C.trim(),D=F.trim(),N=!0,X=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,b,_);else{let L=Lh(r,b,"vertex"),z=Lh(r,_,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+L+`
`+z)}else P!==""?at("WebGLProgram: Program Info Log:",P):(O===""||D==="")&&(X=!1);X&&(E.diagnostics={runnable:N,programLog:P,vertexShader:{log:O,prefix:x},fragmentShader:{log:D,prefix:m}})}r.deleteShader(b),r.deleteShader(_),v=new Hs(r,p),S=B3(r,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(p,A3)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=_,this}var Z3=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=Z3++,this.code=e,this.usedTimes=0}};function $3(i){return i===Sr||i===jo||i===Qo}function J3(i,e,t,n,r,s){let o=new Cs,a=new fu,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,w,E,A,C){let F=E.fog,P=A.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||O,D),X=h[v.type],L=n.precision;v.precision!==null&&(L=n.getMaxPrecision(v.precision),L!==v.precision&&at("WebGLProgram.getParameters:",v.precision,"not supported, using",L,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=z!==void 0?z.length:0,H=0;P.morphAttributes.position!==void 0&&(H=1),P.morphAttributes.normal!==void 0&&(H=2),P.morphAttributes.color!==void 0&&(H=3);let ee,k,fe,xe;if(X){let ze=Bi[X];ee=ze.vertexShader,k=ze.fragmentShader}else{ee=v.vertexShader,k=v.fragmentShader;let ze=a.getVertexShaderStage(v),xt=a.getFragmentShaderStage(v);a.update(v,ze,xt),fe=ze.id,xe=xt.id}let W=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),$=A.isInstancedMesh===!0,ae=A.isBatchedMesh===!0,re=!!v.map,ce=!!v.matcap,ue=!!N,Y=ue&&N.isPMREMTexture===!0,J=!!v.aoMap,Te=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,be=!!v.normalMap,Re=!!v.displacementMap,Z=!!v.emissiveMap,Ce=!!v.metalnessMap,le=!!v.roughnessMap,Le=v.anisotropy>0,G=v.clearcoat>0,We=v.diffuseRoughness>0,Pe=v.dispersion>0,ke=v.retroreflectivity>0,ge=v.iridescence>0,Q=v.sheen>0,_e=v.transmission>0,Ee=Le&&!!v.anisotropyMap,B=G&&!!v.clearcoatMap,R=G&&!!v.clearcoatNormalMap,te=G&&!!v.clearcoatRoughnessMap,ye=We&&!!v.diffuseRoughnessMap,me=ge&&!!v.iridescenceMap,De=ge&&!!v.iridescenceThicknessMap,ie=Q&&!!v.sheenColorMap,he=Q&&!!v.sheenRoughnessMap,de=!!v.specularMap,Ae=!!v.specularColorMap,K=!!v.specularIntensityMap,Se=_e&&!!v.transmissionMap,Me=_e&&!!v.thicknessMap,Be=!!v.gradientMap,Fe=!!v.alphaMap,Ge=v.alphaTest>0,je=!!v.alphaHash,ct=!!v.extensions,Oe=ui;v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let Qe=Y?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ut={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:k,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:L,batching:ae,batchingColor:ae&&A._colorsTexture!==null,instancing:$,instancingColor:$&&A.instanceColor!==null,instancingMorph:$&&A.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:ce,envMap:ue,envMapMode:ue&&N.mapping,envMapPMREM:Y,envMapMaxLod:Y?Qe.length-1:null,envMapSize:Y?Qe[0].width:null,aoMap:J,lightMap:Te,bumpMap:we,normalMap:be,displacementMap:Re,emissiveMap:Z,normalMapObjectSpace:be&&v.normalMapType===th,normalMapTangentSpace:be&&v.normalMapType===gc,packedNormalMap:be&&v.normalMapType===gc&&$3(v.normalMap.format),metalnessMap:Ce,roughnessMap:le,anisotropy:Le,anisotropyMap:Ee,clearcoat:G,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:te,diffuseRoughness:We,diffuseRoughnessMap:ye,dispersion:Pe,retroreflection:ke,iridescence:ge,iridescenceMap:me,iridescenceThicknessMap:De,sheen:Q,sheenColorMap:ie,sheenRoughnessMap:he,specularMap:de,specularColorMap:Ae,specularIntensityMap:K,transmission:_e,transmissionMap:Se,thicknessMap:Me,gradientMap:Be,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ge,alphaHash:je,combine:v.combine,mapUv:re&&d(v.map.channel),aoMapUv:J&&d(v.aoMap.channel),lightMapUv:Te&&d(v.lightMap.channel),bumpMapUv:we&&d(v.bumpMap.channel),normalMapUv:be&&d(v.normalMap.channel),displacementMapUv:Re&&d(v.displacementMap.channel),emissiveMapUv:Z&&d(v.emissiveMap.channel),metalnessMapUv:Ce&&d(v.metalnessMap.channel),roughnessMapUv:le&&d(v.roughnessMap.channel),anisotropyMapUv:Ee&&d(v.anisotropyMap.channel),clearcoatMapUv:B&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:he&&d(v.sheenRoughnessMap.channel),specularMapUv:de&&d(v.specularMap.channel),specularColorMapUv:Ae&&d(v.specularColorMap.channel),specularIntensityMapUv:K&&d(v.specularIntensityMap.channel),transmissionMapUv:Se&&d(v.transmissionMap.channel),thicknessMapUv:Me&&d(v.thicknessMap.channel),alphaMapUv:Fe&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(be||Le),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(re||Fe),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:H,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(ze=>ze.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:Z&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Rt,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&v.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)S.push(w),S.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let S=h[v.type],w;if(S){let E=Bi[S];w=xh.clone(E.uniforms)}else w=v.uniforms;return w}function T(v,S){let w=f.get(S);return w!==void 0?++w.usedTimes:(w=new K3(i,S,v,r),c.push(w),f.set(S,w)),w}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function _(v){a.remove(v)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:y}}function j3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=p,M.materialVariant=o(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let T=a(h,d,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(h,d,p,x,m,g){let M=a(h,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?r.unshift(M):t.unshift(M)}function f(h,d){t.length>1&&t.sort(h||Q3),n.length>1&&n.sort(d||Bh),r.length>1&&r.sort(d||Bh)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function ev(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Oh,i.set(n,[o])):r>=s.length?(o=new Oh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new lt};break;case"SpotLight":t={position:new V,direction:new V,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function rv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new Je,o=new Je;function a(c){let f=0,u=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,T=0,b=0,_=0,y=0,v=0,S=0,w=0,E=0;c.sort(rv);for(let C=0,F=c.length;C<F;C++){let P=c[C],O=P.color,D=P.intensity,N=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Sr?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=O.r*D,u+=O.g*D,h+=O.b*D;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],D);E++}else if(P.isSunLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=X;let H=z.getViewportCount();for(let ee=0;ee<H;ee++)n.sunShadowMatrix[x+ee]=z.getMatrix(ee),n.sunShadowCascade[x+ee]=z._cascadeData[ee];x+=H,p++}n.sun[d]=L,d++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=P.shadow.matrix,_++}n.directional[m]=L,m++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(O).multiplyScalar(D),L.distance=N,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[M]=L;let z=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,z.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[M]=z.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[M]=U,n.spotShadowMap[M]=X,v++}M++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(O).multiplyScalar(D),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=L,T++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(D),L.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[b]=L,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=E,n.version=iv++)}function l(c,f){let u=0,h=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let b=c[M];if(b.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),h++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function zh(i){let e=new sv(i),t=[],n=[],r=[];function s(u){f.camera=u,t.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ov(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new zh(i),e.set(r,[a])):s>=o.length?(a=new zh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],fv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],kh=new Je,ea=new V,su=new V;function uv(i,e,t){let n=new In,r=new Ne,s=new Ne,o=new Pt,a=new Fs,l=new yl,c={},f=t.maxTextureSize,u={[Mr]:Wn,[Wn]:Mr,[Rt]:Rt},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:av,fragmentShader:lv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new it;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(y,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===L0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=g!==this.type;F&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=y.length;P<O;P++){let D=y[P],N=D.shadow;if(N===void 0){at("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let X=N.getFrameExtents();r.multiply(X),s.copy(N.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/X.x),r.x=s.x*X.x,N.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/X.y),r.y=s.y*X.y,N.mapSize.y=s.y));let L=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=L,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===zs){if(D.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new vn(r.x,r.y,{format:Sr,type:ln,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new Ji(r.x,r.y,hi),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=$i,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tn,N.map.depthTexture.magFilter=Tn}else D.isPointLight?(N.map=new $r(r.x),N.map.depthTexture=new Co(r.x,Ti)):(N.map=new vn(r.x,r.y),N.map.depthTexture=new Ji(r.x,r.y,Ti)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=$i,this.type===qr?(N.map.depthTexture.compareFunction=L?qf:Wf,N.map.depthTexture.minFilter=Ut,N.map.depthTexture.magFilter=Ut):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tn,N.map.depthTexture.magFilter=Tn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();D.isPointLight!==!0&&N.updateMatrices(D,S);let U=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let H=0;H<z;H++){let ee=N.getCamera(H);if(D.isPointLight){let k=N.camera,fe=N.matrix,xe=D.distance||k.far;xe!==k.far&&(k.far=xe,k.updateProjectionMatrix()),ea.setFromMatrixPosition(D.matrixWorld),k.position.copy(ea),su.copy(k.position),su.add(cv[H]),k.up.copy(fv[H]),k.lookAt(su),k.updateMatrixWorld(),fe.makeTranslation(-ea.x,-ea.y,-ea.z),kh.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(kh,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,H),i.clear();else{H===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(H);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),C.viewport(o)}n=N.getFrustum(H),b(v,S,ee,D,U,this.type)}N.isPointLightShadow!==!0&&this.type===zs&&M(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,E,A)};function M(y,v){let S=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new vn(r.x,r.y,{format:Sr,type:ln}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,S,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function T(y,v,S,w){let E=null,A=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)E=A;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=E.uuid,F=v.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let O=P[F];O===void 0&&(O=E.clone(),P[F]=O,v.addEventListener("dispose",_)),E=O}if(E.visible=v.visible,E.wireframe=v.wireframe,w===zs?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=S}return E}function b(y,v,S,w,E,A){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===zs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let P=e.update(y),O=y.material;if(Array.isArray(O)){let D=P.groups;for(let N=0,X=D.length;N<X;N++){let L=D[N],z=O[L.materialIndex];if(z&&z.visible){let U=T(y,z,w,A);y.onBeforeShadow(i,y,v,S,P,U,L),i.renderBufferDirect(S,null,P,U,y,L),y.onAfterShadow(i,y,v,S,P,U,L)}}}else if(O.visible){let D=T(y,O,w,A);y.onBeforeShadow(i,y,v,S,P,D,null),i.renderBufferDirect(S,null,P,D,y,null),y.onAfterShadow(i,y,v,S,P,D,null)}}let F=y.children;for(let P=0,O=F.length;P<O;P++)b(F[P],v,S,w,E,A)}function _(y){y.target.removeEventListener("dispose",_);for(let S in c){let w=c[S],E=y.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function hv(i,e){function t(){let K=!1,Se=new Pt,Me=null,Be=new Pt(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!K&&(i.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){K=Fe},setClear:function(Fe,Ge,je,ct,Oe){Oe===!0&&(Fe*=ct,Ge*=ct,je*=ct),Se.set(Fe,Ge,je,ct),Be.equals(Se)===!1&&(i.clearColor(Fe,Ge,je,ct),Be.copy(Se))},reset:function(){K=!1,Me=null,Be.set(-1,0,0,0)}}}function n(){let K=!1,Se=!1,Me=null,Be=null,Fe=null;return{setReversed:function(Ge){if(Se!==Ge){let je=e.get("EXT_clip_control");Ge?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Se=Ge;let ct=Fe;Fe=null,this.setClear(ct)}},getReversed:function(){return Se},setTest:function(Ge){Ge?j(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Ge){Me!==Ge&&!K&&(i.depthMask(Ge),Me=Ge)},setFunc:function(Ge){if(Se&&(Ge=uh[Ge]),Be!==Ge){switch(Ge){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Ge}},setLocked:function(Ge){K=Ge},setClear:function(Ge){Fe!==Ge&&(Fe=Ge,Se&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){K=!1,Me=null,Be=null,Fe=null,Se=!1}}}function r(){let K=!1,Se=null,Me=null,Be=null,Fe=null,Ge=null,je=null,ct=null,Oe=null;return{setTest:function(Qe){K||(Qe?j(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Qe){Se!==Qe&&!K&&(i.stencilMask(Qe),Se=Qe)},setFunc:function(Qe,ut,ze){(Me!==Qe||Be!==ut||Fe!==ze)&&(i.stencilFunc(Qe,ut,ze),Me=Qe,Be=ut,Fe=ze)},setOp:function(Qe,ut,ze){(Ge!==Qe||je!==ut||ct!==ze)&&(i.stencilOp(Qe,ut,ze),Ge=Qe,je=ut,ct=ze)},setLocked:function(Qe){K=Qe},setClear:function(Qe){Oe!==Qe&&(i.clearStencil(Qe),Oe=Qe)},reset:function(){K=!1,Se=null,Me=null,Be=null,Fe=null,Ge=null,je=null,ct=null,Oe=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,T=null,b=null,_=null,y=null,v=null,S=new lt(0,0,0),w=0,E=!1,A=null,C=null,F=null,P=null,O=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=X>=1):L.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=X>=2);let z=null,U={},H=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),k=new Pt().fromArray(H),fe=new Pt().fromArray(ee);function xe(K,Se,Me,Be){let Fe=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(K,Ge),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Me;je++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Se+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ge}let W={};W[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(bs),we(!1),be(Tf),j(i.CULL_FACE),J(Qi);function j(K){f[K]!==!0&&(i.enable(K),f[K]=!0)}function $(K){f[K]!==!1&&(i.disable(K),f[K]=!1)}function ae(K,Se){return h[K]!==Se?(i.bindFramebuffer(K,Se),h[K]=Se,K===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),K===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function re(K,Se){let Me=p,Be=!1;if(K){Me=d.get(Se),Me===void 0&&(Me=[],d.set(Se,Me));let Fe=K.textures;if(Me.length!==Fe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,je=Fe.length;Ge<je;Ge++)Me[Ge]=i.COLOR_ATTACHMENT0+Ge;Me.length=Fe.length,Be=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Me)}function ce(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let ue={[Xr]:i.FUNC_ADD,[N0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};ue[F0]=i.MIN,ue[B0]=i.MAX;let Y={[O0]:i.ZERO,[z0]:i.ONE,[k0]:i.SRC_COLOR,[Af]:i.SRC_ALPHA,[X0]:i.SRC_ALPHA_SATURATE,[W0]:i.DST_COLOR,[V0]:i.DST_ALPHA,[G0]:i.ONE_MINUS_SRC_COLOR,[Rf]:i.ONE_MINUS_SRC_ALPHA,[q0]:i.ONE_MINUS_DST_COLOR,[H0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[K0]:i.ONE_MINUS_CONSTANT_COLOR,[Z0]:i.CONSTANT_ALPHA,[$0]:i.ONE_MINUS_CONSTANT_ALPHA};function J(K,Se,Me,Be,Fe,Ge,je,ct,Oe,Qe){if(K===Qi){m===!0&&($(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),K!==D0){if(K!==g||Qe!==E){if((M!==Xr||_!==Xr)&&(i.blendEquation(i.FUNC_ADD),M=Xr,_=Xr),Qe)switch(K){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",K);break}else switch(K){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",K);break}T=null,b=null,y=null,v=null,S.set(0,0,0),w=0,g=K,E=Qe}return}Fe=Fe||Se,Ge=Ge||Me,je=je||Be,(Se!==M||Fe!==_)&&(i.blendEquationSeparate(ue[Se],ue[Fe]),M=Se,_=Fe),(Me!==T||Be!==b||Ge!==y||je!==v)&&(i.blendFuncSeparate(Y[Me],Y[Be],Y[Ge],Y[je]),T=Me,b=Be,y=Ge,v=je),(ct.equals(S)===!1||Oe!==w)&&(i.blendColor(ct.r,ct.g,ct.b,Oe),S.copy(ct),w=Oe),g=K,E=!1}function Te(K,Se){K.side===Rt?$(i.CULL_FACE):j(i.CULL_FACE);let Me=K.side===Wn;Se&&(Me=!Me),we(Me),K.blending===ks&&K.transparent===!1?J(Qi):J(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),s.setMask(K.colorWrite);let Be=K.stencilWrite;a.setTest(Be),Be&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Z(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(K){A!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),A=K)}function be(K){K!==I0?(j(i.CULL_FACE),K!==C&&(K===Tf?i.cullFace(i.BACK):K===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),C=K}function Re(K){K!==F&&(N&&i.lineWidth(K),F=K)}function Z(K,Se,Me){K?(j(i.POLYGON_OFFSET_FILL),(P!==Se||O!==Me)&&(P=Se,O=Me,o.getReversed()&&(Se=-Se,Me=-Me),i.polygonOffset(Se,Me))):$(i.POLYGON_OFFSET_FILL)}function Ce(K){K?j(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function le(K){K===void 0&&(K=i.TEXTURE0+D-1),z!==K&&(i.activeTexture(K),z=K)}function Le(K,Se,Me){Me===void 0&&(z===null?Me=i.TEXTURE0+D-1:Me=z);let Be=U[Me];Be===void 0&&(Be={type:void 0,texture:void 0},U[Me]=Be),(Be.type!==K||Be.texture!==Se)&&(z!==Me&&(i.activeTexture(Me),z=Me),i.bindTexture(K,Se||W[K]),Be.type=K,Be.texture=Se)}function G(){let K=U[z];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function ke(){try{i.texSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function ge(){try{i.texSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function Ee(){try{i.texStorage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function B(){try{i.texStorage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function R(){try{i.texImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function te(){try{i.texImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function ye(K){return u[K]!==void 0?u[K]:i.getParameter(K)}function me(K,Se){u[K]!==Se&&(i.pixelStorei(K,Se),u[K]=Se)}function De(K){k.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),k.copy(K))}function ie(K){fe.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),fe.copy(K))}function he(K,Se){let Me=c.get(Se);Me===void 0&&(Me=new WeakMap,c.set(Se,Me));let Be=Me.get(K);Be===void 0&&(Be=i.getUniformBlockIndex(Se,K.name),i.uniformBlockBinding(Se,Be,Be),Me.set(K,Be))}function de(K,Se,Me){let Fe=c.get(Se).get(K);l[Fe]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,Me),l[Fe]=Me)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},z=null,U={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,T=null,b=null,_=null,y=null,v=null,S=new lt(0,0,0),w=0,E=!1,A=null,C=null,F=null,P=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:$,bindFramebuffer:ae,drawBuffers:re,useProgram:ce,setBlending:J,setMaterial:Te,setFlipSided:we,setCullFace:be,setLineWidth:Re,setPolygonOffset:Z,setScissorTest:Ce,activeTexture:le,bindTexture:Le,unbindTexture:G,compressedTexImage2D:We,compressedTexImage3D:Pe,texImage2D:R,texImage3D:te,pixelStorei:me,getParameter:ye,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:Ee,texStorage3D:B,texSubImage2D:ke,texSubImage3D:ge,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:De,viewport:ie,reset:Ae}}function dv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,R){return m?new OffscreenCanvas(B,R):Es("canvas")}function M(B,R,te){let ye=1,me=Ee(B);if((me.width>te||me.height>te)&&(ye=te/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let De=Math.floor(ye*me.width),ie=Math.floor(ye*me.height);h===void 0&&(h=g(De,ie));let he=R?g(De,ie):h;return he.width=De,he.height=ie,he.getContext("2d").drawImage(B,0,0,De,ie),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+De+"x"+ie+")."),he}else return"data"in B&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),B;return B}function T(B){return B.generateMipmaps}function b(B){i.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,R,te,ye,me,De=!1){if(B!==null){if(i[B]!==void 0)return i[B];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ie;ye&&(ie=e.get("EXT_texture_norm16"),ie||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=R;if(R===i.RED&&(te===i.FLOAT&&(he=i.R32F),te===i.HALF_FLOAT&&(he=i.R16F),te===i.UNSIGNED_BYTE&&(he=i.R8),te===i.UNSIGNED_SHORT&&ie&&(he=ie.R16_EXT),te===i.SHORT&&ie&&(he=ie.R16_SNORM_EXT)),R===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.R8UI),te===i.UNSIGNED_SHORT&&(he=i.R16UI),te===i.UNSIGNED_INT&&(he=i.R32UI),te===i.BYTE&&(he=i.R8I),te===i.SHORT&&(he=i.R16I),te===i.INT&&(he=i.R32I)),R===i.RG&&(te===i.FLOAT&&(he=i.RG32F),te===i.HALF_FLOAT&&(he=i.RG16F),te===i.UNSIGNED_BYTE&&(he=i.RG8),te===i.UNSIGNED_SHORT&&ie&&(he=ie.RG16_EXT),te===i.SHORT&&ie&&(he=ie.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RG8UI),te===i.UNSIGNED_SHORT&&(he=i.RG16UI),te===i.UNSIGNED_INT&&(he=i.RG32UI),te===i.BYTE&&(he=i.RG8I),te===i.SHORT&&(he=i.RG16I),te===i.INT&&(he=i.RG32I)),R===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGB8UI),te===i.UNSIGNED_SHORT&&(he=i.RGB16UI),te===i.UNSIGNED_INT&&(he=i.RGB32UI),te===i.BYTE&&(he=i.RGB8I),te===i.SHORT&&(he=i.RGB16I),te===i.INT&&(he=i.RGB32I)),R===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),te===i.UNSIGNED_INT&&(he=i.RGBA32UI),te===i.BYTE&&(he=i.RGBA8I),te===i.SHORT&&(he=i.RGBA16I),te===i.INT&&(he=i.RGBA32I)),R===i.RGB&&(te===i.UNSIGNED_SHORT&&ie&&(he=ie.RGB16_EXT),te===i.SHORT&&ie&&(he=ie.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),R===i.RGBA){let de=De?_o:Et.getTransfer(me);te===i.FLOAT&&(he=i.RGBA32F),te===i.HALF_FLOAT&&(he=i.RGBA16F),te===i.UNSIGNED_BYTE&&(he=de===kt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&ie&&(he=ie.RGBA16_EXT),te===i.SHORT&&ie&&(he=ie.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(B,R){let te;return B?R===null||R===Ti||R===Kr?te=i.DEPTH24_STENCIL8:R===hi?te=i.DEPTH32F_STENCIL8:R===Vs&&(te=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ti||R===Kr?te=i.DEPTH_COMPONENT24:R===hi?te=i.DEPTH_COMPONENT32F:R===Vs&&(te=i.DEPTH_COMPONENT16),te}function S(B,R){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==Tn&&B.minFilter!==Ut?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function w(B){let R=new WeakRef(B);n.get(B).__ref=R,p.add(R),x.register(B,R,R)}function E(B){let R=n.get(B).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function A(B){F(B.target)}function C(B){P(B.target)}function F(B){B.removeEventListener("dispose",A),E(B),D(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&u.delete(B)}function P(B){B.removeEventListener("dispose",C),E(B),X(B)}function O(){for(let B of p){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):F(R))}p.clear(),u.clear()}function D(B){let R=n.get(B);if(R.__webglInit===void 0)return;let te=B.source,ye=d.get(te);if(ye){let me=ye[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&N(B),Object.keys(ye).length===0&&d.delete(te)}n.remove(B)}function N(B){let R=n.get(B);i.deleteTexture(R.__webglTexture);let te=B.source,ye=d.get(te);delete ye[R.__cacheKey],o.memory.textures--}function X(B){let R=n.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let te=B.depthTexture;if(te&&te.renderTarget===B&&F(te),B.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let De=0;De<R.__webglFramebuffer[me].length;De++)i.deleteFramebuffer(R.__webglFramebuffer[me][De]);else i.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)i.deleteFramebuffer(R.__webglFramebuffer[me]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ye=B.textures;for(let me=0,De=ye.length;me<De;me++){let ie=n.get(ye[me]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(ye[me])}n.remove(B)}let L=0;function z(){L=0}function U(){return L}function H(B){L=B}function ee(){let B=L;return B>=r.maxTextures&&at("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,B}function k(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function fe(B,R){let te=n.get(B);if(B.isVideoTexture&&Q(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&te.__version!==B.version){let ye=B.image;if(ye===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(te,B,R);return}}else B.isExternalTexture&&(te.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+R)}function xe(B,R){let te=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&te.__version!==B.version){Te(te,B,R);return}else B.isExternalTexture&&(te.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+R)}function W(B,R){let te=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&te.__version!==B.version){Te(te,B,R);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+R)}function j(B,R){let te=n.get(B);if(B.version>0&&te.__version!==B.version){we(te,B,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+R)}let $={[on]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},ae={[Tn]:i.NEAREST,[Q0]:i.NEAREST_MIPMAP_NEAREST,[Yo]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Dl]:i.LINEAR_MIPMAP_NEAREST,[Yt]:i.LINEAR_MIPMAP_LINEAR},re={[ih]:i.NEVER,[Xf]:i.ALWAYS,[rh]:i.LESS,[Wf]:i.LEQUAL,[sh]:i.EQUAL,[qf]:i.GEQUAL,[oh]:i.GREATER,[ah]:i.NOTEQUAL};function ce(B,R){if(R.type===hi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ut||R.magFilter===Dl||R.magFilter===Yo||R.magFilter===Yt||R.minFilter===Ut||R.minFilter===Dl||R.minFilter===Yo||R.minFilter===Yt)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,$[R.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,$[R.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,$[R.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ae[R.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ae[R.minFilter]),R.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Tn||R.minFilter!==Yo&&R.minFilter!==Yt||R.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ue(B,R){let te=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",A),w(R));let ye=R.source,me=d.get(ye);me===void 0&&(me={},d.set(ye,me));let De=k(R);if(De!==B.__cacheKey){me[De]===void 0&&(me[De]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),me[De].usedTimes++;let ie=me[B.__cacheKey];ie!==void 0&&(me[B.__cacheKey].usedTimes--,ie.usedTimes===0&&N(R)),B.__cacheKey=De,B.__webglTexture=me[De].texture}return te}function Y(B,R,te){return Math.floor(Math.floor(B/te)/R)}function J(B,R,te,ye){let De=B.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,te,ye,R.data);else{De.sort((K,Se)=>K.start-Se.start);let ie=0;for(let K=1;K<De.length;K++){let Se=De[ie],Me=De[K],Be=Se.start+Se.count,Fe=Y(Me.start,R.width,4),Ge=Y(Se.start,R.width,4);Me.start<=Be+1&&Fe===Ge&&Y(Me.start+Me.count-1,R.width,4)===Fe?Se.count=Math.max(Se.count,Me.start+Me.count-Se.start):(++ie,De[ie]=Me)}De.length=ie+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let K=0,Se=De.length;K<Se;K++){let Me=De[K],Be=Math.floor(Me.start/4),Fe=Math.ceil(Me.count/4),Ge=Be%R.width,je=Math.floor(Be/R.width),ct=Fe,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ge,je,ct,Oe,te,ye,R.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Te(B,R,te){let ye=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ye=i.TEXTURE_3D);let me=ue(B,R),De=R.source;t.bindTexture(ye,B.__webglTexture,i.TEXTURE0+te);let ie=n.get(De);if(De.version!==ie.__version||me===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Oe=Et.getPrimaries(Et.workingColorSpace),Qe=R.colorSpace===ri?null:Et.getPrimaries(R.colorSpace),ut=R.colorSpace===ri||Oe===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let de=M(R.image,!1,r.maxTextureSize);de=_e(R,de);let Ae=s.convert(R.format,R.colorSpace),K=s.convert(R.type),Se=y(R.internalFormat,Ae,K,R.normalized,R.colorSpace,R.isVideoTexture);ce(ye,R);let Me,Be=R.mipmaps,Fe=R.isVideoTexture!==!0,Ge=ie.__version===void 0||me===!0,je=De.dataReady,ct=S(R,de);if(R.isDepthTexture)Se=v(R.format===er,R.type),Ge&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Se,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Se,de.width,de.height,0,Ae,K,null));else if(R.isDataTexture)if(Be.length>0){Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,ct,Se,Be[0].width,Be[0].height);for(let Oe=0,Qe=Be.length;Oe<Qe;Oe++)Me=Be[Oe],Fe?je&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Me.width,Me.height,Ae,K,Me.data):t.texImage2D(i.TEXTURE_2D,Oe,Se,Me.width,Me.height,0,Ae,K,Me.data);R.generateMipmaps=!1}else Fe?(Ge&&t.texStorage2D(i.TEXTURE_2D,ct,Se,de.width,de.height),je&&J(R,de,Ae,K)):t.texImage2D(i.TEXTURE_2D,0,Se,de.width,de.height,0,Ae,K,de.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Fe&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Se,Be[0].width,Be[0].height,de.depth);for(let Oe=0,Qe=Be.length;Oe<Qe;Oe++)if(Me=Be[Oe],R.format!==zn)if(Ae!==null)if(Fe){if(je)if(R.layerUpdates.size>0){let ut=iu(Me.width,Me.height,R.format,R.type);for(let ze of R.layerUpdates){let xt=Me.data.subarray(ze*ut/Me.data.BYTES_PER_ELEMENT,(ze+1)*ut/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,ze,Me.width,Me.height,1,Ae,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,Me.width,Me.height,de.depth,Ae,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,Se,Me.width,Me.height,de.depth,0,Me.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,Me.width,Me.height,de.depth,Ae,K,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,Se,Me.width,Me.height,de.depth,0,Ae,K,Me.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,ct,Se,Be[0].width,Be[0].height);for(let Oe=0,Qe=Be.length;Oe<Qe;Oe++)Me=Be[Oe],R.format!==zn?Ae!==null?Fe?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,Me.width,Me.height,Ae,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,Se,Me.width,Me.height,0,Me.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?je&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Me.width,Me.height,Ae,K,Me.data):t.texImage2D(i.TEXTURE_2D,Oe,Se,Me.width,Me.height,0,Ae,K,Me.data)}else if(R.isDataArrayTexture)if(Fe){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Se,de.width,de.height,de.depth),je)if(R.layerUpdates.size>0){let Oe=iu(de.width,de.height,R.format,R.type);for(let Qe of R.layerUpdates){let ut=de.data.subarray(Qe*Oe/de.data.BYTES_PER_ELEMENT,(Qe+1)*Oe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,de.width,de.height,1,Ae,K,ut)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ae,K,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,de.width,de.height,de.depth,0,Ae,K,de.data);else if(R.isData3DTexture)Fe?(Ge&&t.texStorage3D(i.TEXTURE_3D,ct,Se,de.width,de.height,de.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ae,K,de.data)):t.texImage3D(i.TEXTURE_3D,0,Se,de.width,de.height,de.depth,0,Ae,K,de.data);else if(R.isFramebufferTexture){if(Ge)if(Fe)t.texStorage2D(i.TEXTURE_2D,ct,Se,de.width,de.height);else{let Oe=de.width,Qe=de.height;for(let ut=0;ut<ct;ut++)t.texImage2D(i.TEXTURE_2D,ut,Se,Oe,Qe,0,Ae,K,null),Oe>>=1,Qe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let Oe=i.canvas;if(Oe.hasAttribute("layoutsubtree")||Oe.setAttribute("layoutsubtree","true"),de.parentNode!==Oe){Oe.appendChild(de),u.add(R),Oe.onpaint=Qe=>{let ut=Qe.changedElements;for(let ze of u)ut.includes(ze.image)&&(ze.needsUpdate=!0)},Oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let ut=i.RGBA,ze=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,ze,xt,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Fe&&Ge){let Oe=Ee(Be[0]);t.texStorage2D(i.TEXTURE_2D,ct,Se,Oe.width,Oe.height)}for(let Oe=0,Qe=Be.length;Oe<Qe;Oe++)Me=Be[Oe],Fe?je&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Ae,K,Me):t.texImage2D(i.TEXTURE_2D,Oe,Se,Ae,K,Me);R.generateMipmaps=!1}else if(Fe){if(Ge){let Oe=Ee(de);t.texStorage2D(i.TEXTURE_2D,ct,Se,Oe.width,Oe.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,K,de)}else t.texImage2D(i.TEXTURE_2D,0,Se,Ae,K,de);T(R)&&R.mipmapsAutoUpdate===!0&&b(ye),ie.__version=De.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function we(B,R,te){if(R.image.length!==6)return;let ye=ue(B,R),me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+te);let De=n.get(me);if(me.version!==De.__version||ye===!0){t.activeTexture(i.TEXTURE0+te);let ie=Et.getPrimaries(Et.workingColorSpace),he=R.colorSpace===ri?null:Et.getPrimaries(R.colorSpace),de=R.colorSpace===ri||ie===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ae=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let ze=0;ze<6;ze++)!Ae&&!K?Se[ze]=M(R.image[ze],!0,r.maxCubemapSize):Se[ze]=K?R.image[ze].image:R.image[ze],Se[ze]=_e(R,Se[ze]);let Me=Se[0],Be=s.convert(R.format,R.colorSpace),Fe=s.convert(R.type),Ge=y(R.internalFormat,Be,Fe,R.normalized,R.colorSpace),je=R.isVideoTexture!==!0,ct=De.__version===void 0||ye===!0,Oe=me.dataReady,Qe=S(R,Me);ce(i.TEXTURE_CUBE_MAP,R);let ut;if(R.isDepthTexture){if(Ge=v(R.format===er,R.type),ct)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ge,Me.width,Me.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ge,Me.width,Me.height,0,Be,Fe,null)}else if(Ae){je&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ge,Me.width,Me.height);for(let ze=0;ze<6;ze++){ut=Se[ze].mipmaps;for(let xt=0;xt<ut.length;xt++){let en=ut[xt];R.format!==zn?Be!==null?je?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,en.width,en.height,Be,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,Ge,en.width,en.height,0,en.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,en.width,en.height,Be,Fe,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,Ge,en.width,en.height,0,Be,Fe,en.data)}}}else{if(ut=R.mipmaps,je&&ct){ut.length>0&&Qe++;let ze=Ee(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ge,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(K){je?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Se[ze].width,Se[ze].height,Be,Fe,Se[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ge,Se[ze].width,Se[ze].height,0,Be,Fe,Se[ze].data);for(let xt=0;xt<ut.length;xt++){let xn=ut[xt].image[ze].image;je?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,xn.width,xn.height,Be,Fe,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,Ge,xn.width,xn.height,0,Be,Fe,xn.data)}}else{je?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Be,Fe,Se[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ge,Be,Fe,Se[ze]);for(let xt=0;xt<ut.length;xt++){let en=ut[xt];je?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,Be,Fe,en.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,Ge,Be,Fe,en.image[ze])}}}T(R)&&R.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),De.__version=me.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function be(B,R,te,ye,me,De){let ie=s.convert(te.format,te.colorSpace),he=s.convert(te.type),de=y(te.internalFormat,ie,he,te.normalized,te.colorSpace),Ae=n.get(R),K=n.get(te);if(K.__renderTarget=R,!Ae.__hasExternalTextures){let Se=Math.max(1,R.width>>De),Me=Math.max(1,R.height>>De);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,De,de,Se,Me,R.depth,0,ie,he,null):t.texImage2D(me,De,de,Se,Me,0,ie,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,me,K.__webglTexture,0,ke(R)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,me,K.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(B,R,te){if(i.bindRenderbuffer(i.RENDERBUFFER,B),R.depthBuffer){let ye=R.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,De=v(R.stencilBuffer,me),ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(R),De,R.width,R.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(R),De,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,De,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,B)}else{let ye=R.textures;for(let me=0;me<ye.length;me++){let De=ye[me],ie=s.convert(De.format,De.colorSpace),he=s.convert(De.type),de=y(De.internalFormat,ie,he,De.normalized,De.colorSpace);ge(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(R),de,R.width,R.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(R),de,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,de,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(B,R,te){let ye=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(R.depthTexture);me.__renderTarget=R;let De=ye?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||De.width!==R.width||De.height!==R.height)&&(De.width=R.width,De.height=R.height,R.depthTexture.needsUpdate=!0),ye?j(R.depthTexture,0):fe(R.depthTexture,0);let ie=me.__webglTexture,he=ke(R),de=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ae=R.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===$i)ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,de,ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,de,ie,0);else if(R.depthTexture.format===er)ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,de,ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,de,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(B){let R=n.get(B),te=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let ye=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ye){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=ye}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(te)for(let ye=0;ye<6;ye++)Z(R.__webglFramebuffer[ye],B,ye);else B.texture.mipmaps.length>0?Z(R.__webglFramebuffer[0],B,0):Z(R.__webglFramebuffer,B,0);else if(te){R.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ye]),R.__webglDepthbuffer[ye]===void 0)R.__webglDepthbuffer[ye]=i.createRenderbuffer(),Re(R.__webglDepthbuffer[ye],B,!1);else{let me=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,De)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Re(R.__webglDepthbuffer,B,!1);else{let me=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(B,R,te){let ye=n.get(B);R!==void 0&&be(ye.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ce(B)}function Le(B){let R=B.texture,te=n.get(B),ye=n.get(R);B.addEventListener("dispose",C),w(B);let me=B.textures,De=B.isWebGLCubeRenderTarget===!0,ie=me.length>1;if(ie||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=R.version,o.memory.textures++),De){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let de=0;de<R.mipmaps.length;de++)te.__webglFramebuffer[he][de]=i.createFramebuffer()}else te.__webglFramebuffer[he]=i.createFramebuffer()}else{if(R.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)te.__webglFramebuffer[he]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ie)for(let he=0,de=me.length;he<de;he++){let Ae=n.get(me[he]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ge(B)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){let de=me[he];te.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[he]);let Ae=s.convert(de.format,de.colorSpace),K=s.convert(de.type),Se=y(de.internalFormat,Ae,K,de.normalized,de.colorSpace,B.isXRRenderTarget===!0),Me=ke(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Se,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,te.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(te.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),ce(i.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)be(te.__webglFramebuffer[he][de],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else be(te.__webglFramebuffer[he],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);T(R)?b(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let he=0,de=me.length;he<de;he++){let Ae=me[he],K=n.get(Ae),Se=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Se=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,K.__webglTexture),ce(Se,Ae),be(te.__webglFramebuffer,B,Ae,i.COLOR_ATTACHMENT0+he,Se,0),T(Ae)&&b(Se)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(he=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ye.__webglTexture),ce(he,R),R.mipmaps.length>0)for(let de=0;de<R.mipmaps.length;de++)be(te.__webglFramebuffer[de],B,R,i.COLOR_ATTACHMENT0,he,de);else be(te.__webglFramebuffer,B,R,i.COLOR_ATTACHMENT0,he,0);T(R)?b(he):R.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&Ce(B)}function G(B){let R=B.textures;for(let te=0,ye=R.length;te<ye;te++){let me=R[te];if(T(me)&&me.mipmapsAutoUpdate===!0){let De=_(B),ie=n.get(me).__webglTexture;t.bindTexture(De,ie),b(De),t.unbindTexture()}}}let We=[];function Pe(B){if(B.samples>0){if(ge(B)===!1){let R=B.textures,te=B.width,ye=B.height,me=i.COLOR_BUFFER_BIT,De=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(B),he=R.length>1;if(he)for(let Ae=0;Ae<R.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Ae=0;Ae<R.length;Ae++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ae]);let K=n.get(R[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,te,ye,0,0,te,ye,me,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+Ae),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&We.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ae=0;Ae<R.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ae]);let K=n.get(R[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ke(B){return Math.min(r.maxSamples,B.samples)}function ge(B){let R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Q(B){let R=o.render.frame;f.get(B)!==R&&(f.set(B,R),B.update())}function _e(B,R){let te=B.colorSpace,ye=B.format,me=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||te!==yo&&te!==ri&&(Et.getTransfer(te)===kt?(ye!==zn||me!==$n)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",te)),R}function Ee(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=H,this.setTexture2D=fe,this.setTexture2DArray=xe,this.setTexture3D=W,this.setTextureCube=j,this.rebindTextures=le,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ge,this.dispose=O}function pv(i,e){function t(n,r=ri){let s,o=Et.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bf)return i.BYTE;if(n===Of)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===zn)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Ui)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===Sr)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ko||n===Zo||n===$o||n===Jo)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Gl||n===Vl||n===Hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===jo||n===Zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wl||n===ql)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return s.COMPRESSED_R11_EAC;if(n===Kl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return s.COMPRESSED_RG11_EAC;if(n===Zl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===lc||n===cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$l)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===uc||n===hc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fc)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===Qo||n===mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===dc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends Ri{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new hu,g={},M=t.getContextAttributes(),T=null,b=null,_=[],y=[],v=new Ne,S=null,w=null,E=new sn;E.viewport=new Pt;let A=new sn;A.viewport=new Pt;let C=[E,A],F=new Il,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let fe=_[k];return fe===void 0&&(fe=new Is,_[k]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(k){let fe=_[k];return fe===void 0&&(fe=new Is,_[k]=fe),fe.getGripSpace()},this.getHand=function(k){let fe=_[k];return fe===void 0&&(fe=new Is,_[k]=fe),fe.getHandSpace()};function D(k){let fe=y.indexOf(k.inputSource);if(fe===-1)return;let xe=_[fe];xe!==void 0&&(xe.update(k.inputSource,k.frame,c||o),xe.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",X);for(let k=0;k<_.length;k++){let fe=y[k];fe!==null&&(y[k]=null,_[k].disconnect(fe))}P=null,O=null,m.reset();for(let k in g)delete g[k];if(e.setRenderTarget(T),d=null,h=null,u=null,r=null,b=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),w!==null){let k=w.camera;k.fov=w.fov,k.zoom=w.zoom,k.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,W=null,j=null;M.depth&&(j=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=M.stencil?er:$i,W=M.stencil?Kr:Ti);let $={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer($),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new vn(h.textureWidth,h.textureHeight,{format:zn,type:$n,depthTexture:new Ji(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let fe=0;fe<k.removed.length;fe++){let xe=k.removed[fe],W=y.indexOf(xe);W>=0&&(y[W]=null,_[W].disconnect(xe))}for(let fe=0;fe<k.added.length;fe++){let xe=k.added[fe],W=y.indexOf(xe);if(W===-1){for(let $=0;$<_.length;$++)if($>=y.length){y.push(xe),W=$;break}else if(y[$]===null){y[$]=xe,W=$;break}if(W===-1)break}let j=_[W];j&&j.connect(xe)}}function L(k,fe){fe===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(fe.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let fe=k.near,xe=k.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),F.near=A.near=E.near=fe,F.far=A.far=E.far=xe,(P!==F.near||O!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,O=F.far),F.layers.mask=k.layers.mask|6,E.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;let W=k.parent,j=F.cameras;L(F,W);for(let $=0;$<j.length;$++)L(j[$],W);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&k.isPerspectiveCamera&&(w={camera:k,fov:k.fov,zoom:k.zoom}),z(k,F,W)};function z(k,fe,xe){xe===null?k.matrix.copy(fe.matrixWorld):(k.matrix.copy(xe.matrixWorld),k.matrix.invert(),k.matrix.multiply(fe.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(fe.projectionMatrix),k.projectionMatrixInverse.copy(fe.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=As*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(k){return g[k]};let U=null;function H(k,fe){if(f=fe.getViewerPose(c||o),p=fe,f!==null){let xe=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let W=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,W=!0);for(let re=0;re<xe.length;re++){let ce=xe[re],ue=null;if(d!==null)ue=d.getViewport(ce);else{let J=u.getViewSubImage(h,ce);ue=J.viewport,re===0&&(e.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(b))}let Y=C[re];Y===void 0&&(Y=new sn,Y.layers.enable(re),Y.viewport=new Pt,C[re]=Y),Y.matrix.fromArray(ce.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ce.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ue.x,ue.y,ue.width,ue.height),re===0&&(F.matrix.copy(Y.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),W===!0&&F.cameras.push(Y)}let j=r.enabledFeatures;if(j&&j.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let re=u.getDepthInformation(xe[0]);re&&re.isValid&&re.texture&&m.init(re,r.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let re=0;re<xe.length;re++){let ce=xe[re].camera;if(ce){let ue=g[ce];ue||(ue=new Io,g[ce]=ue);let Y=u.getCameraImage(ce);ue.sourceTexture=Y}}}}for(let xe=0;xe<_.length;xe++){let W=y[xe],j=_[xe];W!==null&&j!==void 0&&j.update(W,fe,c||o)}U&&U(k,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let ee=new Gh;ee.setAnimationLoop(H),this.setAnimationLoop=function(k){U=k},this.dispose=function(){}}},xv=new Je,Jh=new ht;Jh.set(-1,0,0,0,1,0,0,0,1);function vv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,eu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,b=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yv(i,e,t,n){let r={},s={};function o(M,T){let b=T.program;n.uniformBlockBinding(M,b,r[M.id])}function a(M,T){let b=r[M.id];b===void 0&&(p(M),b=l(M),r[M.id]=b,M.addEventListener("dispose",m));let _=T.program;n.updateUBOMapping(M,_);let y=e.render.frame;s[M.id]!==y&&(c(M),s[M.id]=y)}function l(M){let T=i.createBuffer(),b=M.__size,_=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,_),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=r[M.id],b=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,v=b.length;y<v;y++){let S=b[y];if(Array.isArray(S))for(let w=0,E=S.length;w<E;w++)f(S[w],y,w,_);else f(S,y,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,T,b,_){if(h(M,T,b,_)===!0){let y=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let w=0;w<v.length;w++){let E=v[w],A=x(E,!0);u(E,M.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function u(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function h(M,T,b,_){let y=M.value,v=T+"_"+b;if(Array.isArray(y)){_[v]===void 0&&(_[v]=[]);let S=_[v],w=!1;for(let E=0;E<y.length;E++)d(y[E],S,E)===!0&&(w=!0);return w}return d(y,_,v)}function d(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let _=T[b];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(_.equals(M)===!1)return _.copy(M),!0}}return!1}function p(M){let T=M.uniforms,b=0,_=16;for(let v=0,S=T.length;v<S;v++){let w=Array.isArray(T[v])?T[v]:[T[v]];for(let E=0,A=w.length;E<A;E++){let C=w[E],F=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(T[v])||Array.isArray(C.value),O=b;for(let N=0,X=F.length;N<X;N++){let L=F[N],z=x(L,P),U=b%_,H=U%z.boundary,ee=U+H;b+=H,ee!==0&&_-ee<z.storage&&(b+=_-ee),N===0&&(O=b),b+=z.storage}let D=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new D((b-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let y=b%_;return y>0&&(b+=_-y),M.__size=b,M.__cache={},this}function x(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):at("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:g}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Mv(){return Fi===null&&(Fi=new dn(_v,16,16,Sr,ln),Fi.name="DFG_LUT",Fi.minFilter=Ut,Fi.magFilter=Ut,Fi.wrapS=ai,Fi.wrapT=ai,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Ws=class{constructor(e={}){let{canvas:t=lh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([zl,Ol,Bl]),g=new Set([$n,Ti,Vs,Kr,Ul,Fl]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},_=null,y=null,v=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,C=null,F=null,P=null,O=null;this._outputColorSpace=zt;let D=0,N=0,X=null,L=-1,z=null,U=new Pt,H=new Pt,ee=null,k=new lt(0),fe=0,xe=t.width,W=t.height,j=1,$=null,ae=null,re=new Pt(0,0,xe,W),ce=new Pt(0,0,xe,W),ue=!1,Y=new In,J=new ll,Te=!1,we=!1,be=new Je,Re=new V,Z=new Pt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Le(){return X===null?j:1}let G=n;function We(I,q){return t.getContext(I,q)}let Pe,ke,ge,Q,_e,Ee,B,R,te,ye,me,De,ie,he,de,Ae,K,Se,Me,Be,Fe,Ge,je;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",ze,!1),G===null){let q="webgl2";if(G=We(q,I),G===null)throw We(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(I){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),dt("WebGLRenderer: "+I.message),I}function ct(){Pe=new Lx(G),Pe.init(),Fe=new pv(G,Pe),ke=new Mx(G,Pe,e,Fe),ge=new hv(G,Pe),ke.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),F=G.createFramebuffer(),P=G.createFramebuffer(),O=G.createFramebuffer(),Q=new Ux(G),_e=new j3,Ee=new dv(G,Pe,ge,_e,ke,Fe,Q),B=new Px(E),R=new B1(G),Ge=new yx(G,R),te=new Dx(G,R,Q,Ge),ye=new Bx(G,te,R,Ge,Q),Se=new Fx(G,ke,Ee),de=new Sx(_e),me=new J3(E,B,Pe,ke,Ge,de),De=new vv(E,_e),ie=new ev,he=new ov(Pe),K=new vx(E,B,ge,ye,p,l),Ae=new uv(E,ye,ke),je=new yv(G,Q,ke,ge),Me=new _x(G,Pe,Q),Be=new Nx(G,Pe,Q),Q.programs=me.programs,E.capabilities=ke,E.extensions=Pe,E.properties=_e,E.renderLists=ie,E.shadowMap=Ae,E.state=ge,E.info=Q}x!==$n&&(w=new zx(x,t.width,t.height,a,r,s));let Oe=new du(E,G);this.xr=Oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=Pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(I){I!==void 0&&(j=I,this.setSize(xe,W,!1))},this.getSize=function(I){return I.set(xe,W)},this.setSize=function(I,q,ne=!0){if(Oe.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=I,W=q,t.width=Math.floor(I*j),t.height=Math.floor(q*j),ne===!0&&(t.style.width=I+"px",t.style.height=q+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(xe*j,W*j).floor()},this.setDrawingBufferSize=function(I,q,ne){xe=I,W=q,j=ne,t.width=Math.floor(I*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(x===$n){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(re)},this.setViewport=function(I,q,ne,se){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,q,ne,se),ge.viewport(U.copy(re).multiplyScalar(Le()).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,q,ne,se){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,q,ne,se),ge.scissor(H.copy(ce).multiplyScalar(Le()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(I){ge.setScissorTest(ue=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){ae=I},this.getClearColor=function(I){return I.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,ne=!0){let se=0;if(I){let pe=!1;if(X!==null){let qe=X.texture.format;pe=m.has(qe)}if(pe){let qe=X.texture.type,Xe=g.has(qe),He=K.getClearColor(),Ze=K.getClearAlpha(),et=He.r,mt=He.g,bt=He.b;Xe?(M[0]=et,M[1]=mt,M[2]=bt,M[3]=Ze,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=et,T[1]=mt,T[2]=bt,T[3]=Ze,G.clearBufferiv(G.COLOR,0,T))}else se|=G.COLOR_BUFFER_BIT}q&&(se|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),K.dispose(),ie.dispose(),he.dispose(),Ee.dispose(),_e.dispose(),B.dispose(),ye.dispose(),te.dispose(),Ge.dispose(),je.dispose(),me.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Kn),Oe.removeEventListener("sessionend",ss),Mn.stop()};function Qe(I){I.preventDefault(),Mo("WebGLRenderer: Context Lost."),A=!0}function ut(){Mo("WebGLRenderer: Context Restored."),A=!1;let I=Q.autoReset,q=Ae.enabled,ne=Ae.autoUpdate,se=Ae.needsUpdate,pe=Ae.type;ct(),Q.autoReset=I,Ae.enabled=q,Ae.autoUpdate=ne,Ae.needsUpdate=se,Ae.type=pe}function ze(I){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xt(I){let q=I.target;q.removeEventListener("dispose",xt),en(q)}function en(I){xn(I),_e.remove(I)}function xn(I){let q=_e.get(I).programs;q!==void 0&&(q.forEach(function(ne){me.releaseProgram(ne)}),I.isShaderMaterial&&me.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,ne,se,pe,qe){q===null&&(q=Ce);let Xe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,He=Ft(I,q,ne,se,pe);ge.setMaterial(se,Xe);let Ze=ne.index,et=1;if(se.wireframe===!0){if(Ze=te.getWireframeAttribute(ne),Ze===void 0)return;et=2}let mt=ne.drawRange,bt=ne.attributes.position,tt=mt.start*et,Tt=(mt.start+mt.count)*et;qe!==null&&(tt=Math.max(tt,qe.start*et),Tt=Math.min(Tt,(qe.start+qe.count)*et)),Ze!==null?(tt=Math.max(tt,0),Tt=Math.min(Tt,Ze.count)):bt!=null&&(tt=Math.max(tt,0),Tt=Math.min(Tt,bt.count));let fn=Tt-tt;if(fn<0||fn===1/0)return;Ge.setup(pe,se,He,ne,Ze);let Xt,qt=Me;if(Ze!==null&&(Xt=R.get(Ze),qt=Be,qt.setIndex(Xt)),pe.isMesh)se.wireframe===!0?(ge.setLineWidth(se.wireframeLinewidth*Le()),qt.setMode(G.LINES)):qt.setMode(G.TRIANGLES);else if(pe.isLine){let Un=se.linewidth;Un===void 0&&(Un=1),ge.setLineWidth(Un*Le()),pe.isLineSegments?qt.setMode(G.LINES):pe.isLineLoop?qt.setMode(G.LINE_LOOP):qt.setMode(G.LINE_STRIP)}else pe.isPoints?qt.setMode(G.POINTS):pe.isSprite&&qt.setMode(G.TRIANGLES);if(pe.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))qt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Un=pe._multiDrawStarts,nt=pe._multiDrawCounts,Gn=pe._multiDrawCount,Bt=Ze?R.get(Ze).bytesPerElement:1,Cr=_e.get(se).currentProgram.getUniforms();for(let Fn=0;Fn<Gn;Fn++)Cr.setValue(G,"_gl_DrawID",Fn),qt.render(Un[Fn]/Bt,nt[Fn])}else if(pe.isInstancedMesh)qt.renderInstances(tt,fn,pe.count);else if(ne.isInstancedBufferGeometry){let Un=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,nt=Math.min(ne.instanceCount,Un);qt.renderInstances(tt,fn,nt)}else qt.render(tt,fn)};function rr(I,q,ne,se){C!==null&&I.isNodeMaterial&&C.setObject(se,I),Te===!0&&de.setState(I,ne,!1),I.transparent===!0&&I.side===Rt&&I.forceSinglePass===!1?(I.side=Wn,I.needsUpdate=!0,Ve(I,q,se),I.side=Mr,I.needsUpdate=!0,Ve(I,q,se),I.side=Rt):Ve(I,q,se)}this.compile=function(I,q,ne=null){ne===null&&(ne=I),C!==null&&C.renderStart(I,q,ne),y=he.get(ne),y.init(q),S.push(y),ne.traverseVisible(function(pe){pe.isLight&&pe.layers.test(q.layers)&&(y.pushLight(pe),pe.castShadow&&y.pushShadow(pe))}),I!==ne&&I.traverseVisible(function(pe){pe.isLight&&pe.layers.test(q.layers)&&(y.pushLight(pe),pe.castShadow&&y.pushShadow(pe))}),y.setupLights(),C!==null&&C.updateLights(y.state.lightsArray),we=this.localClippingEnabled,Te=de.init(this.clippingPlanes,we),Te===!0&&de.setGlobalState(this.clippingPlanes,q),C!==null&&Ae.render(y.state.shadowsArray,ne,q);let se=new Set;return I.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let qe=pe.material;if(qe)if(Array.isArray(qe))for(let Xe=0;Xe<qe.length;Xe++){let He=qe[Xe];rr(He,ne,q,pe),se.add(He)}else rr(qe,ne,q,pe),se.add(qe)}),y=S.pop(),C!==null&&C.renderEnd(),se},this.compileAsync=function(I,q,ne=null){let se=this.compile(I,q,ne);return new Promise(pe=>{function qe(){if(se.forEach(function(Xe){let Ze=_e.get(Xe).currentProgram;(Ze===void 0||Ze.isReady())&&se.delete(Xe)}),se.size===0){pe(I);return}setTimeout(qe,10)}Pe.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let sr=null;function xi(I){sr&&sr(I)}function Kn(){Mn.stop()}function ss(){Mn.start()}let Mn=new Gh;Mn.setAnimationLoop(xi),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(I){sr=I,Oe.setAnimationLoop(I),I===null?Mn.stop():Mn.start()},Oe.addEventListener("sessionstart",Kn),Oe.addEventListener("sessionend",ss),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(I,q);let ne=Oe.enabled===!0&&Oe.isPresenting===!0,se=w!==null&&(X===null||ne)&&w.begin(E,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(q),q=Oe.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,q,X),y=he.get(I,S.length),y.init(q),y.state.textureUnits=Ee.getTextureUnits(),S.push(y),be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?J.setFromArrayCamera(q):Y.setFromProjectionMatrix(be,li,q.reversedDepth),we=this.localClippingEnabled,Te=de.init(this.clippingPlanes,we),_=ie.get(I,v.length),_.init(),v.push(_),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let Xe=E.xr.getDepthSensingMesh();Xe!==null&&Gi(Xe,q,-1/0,E.sortObjects)}Gi(I,q,0,E.sortObjects),_.finish(),C!==null&&C.updateLights(y.state.lightsArray),E.sortObjects===!0&&_.sort($,ae),le=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,le&&K.addToRenderList(_,I),this.info.autoReset===!0&&this.info.reset(),Te===!0&&de.beginShadows();let pe=y.state.shadowsArray;if(Ae.render(pe,I,q),Te===!0&&de.endShadows(),(se&&w.hasRenderPass())===!1){let Xe=_.opaque,He=_.transmissive;if(y.setupLights(),q.isArrayCamera){let Ze=q.cameras;if(He.length>0)for(let et=0,mt=Ze.length;et<mt;et++){let bt=Ze[et];os(Xe,He,I,bt)}le&&K.render(I);for(let et=0,mt=Ze.length;et<mt;et++){let bt=Ze[et];Rr(_,I,bt,bt.viewport)}}else He.length>0&&os(Xe,He,I,q),le&&K.render(I),Rr(_,I,q)}X!==null&&N===0&&(Ee.updateMultisampleRenderTarget(X),Ee.updateRenderTargetMipmap(X)),se&&w.end(E),I.isScene===!0&&I.onAfterRender(E,I,q),Ge.resetDefaultState(),L=-1,z=null,S.pop(),S.length>0?(y=S[S.length-1],Ee.setTextureUnits(y.state.textureUnits),Te===!0&&de.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,C!==null&&C.renderEnd()};function Gi(I,q,ne,se){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){let Xe=q.isArrayCamera?J:Y;if(!I.frustumCulled||I.intersectsFrustum(Xe)){se&&Z.setFromMatrixPosition(I.matrixWorld).applyMatrix4(be);let He=ye.update(I),Ze=I.material;Ze.visible&&_.push(I,He,Ze,ne,Z.z,null,q)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=q.isArrayCamera?J:Y;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let He=ye.update(I),Ze=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Z.copy(I.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Z.copy(He.boundingSphere.center)),Z.applyMatrix4(I.matrixWorld).applyMatrix4(be)),Array.isArray(Ze)){let et=He.groups;for(let mt=0,bt=et.length;mt<bt;mt++){let tt=et[mt],Tt=Ze[tt.materialIndex];Tt&&Tt.visible&&_.push(I,He,Tt,ne,Z.z,tt,q)}}else Ze.visible&&_.push(I,He,Ze,ne,Z.z,null,q)}}}let qe=I.children;for(let Xe=0,He=qe.length;Xe<He;Xe++)Gi(qe[Xe],q,ne,se)}function Rr(I,q,ne,se){let{opaque:pe,transmissive:qe,transparent:Xe}=I;y.setupLightsView(ne),Te===!0&&de.setGlobalState(E.clippingPlanes,ne),se&&ge.viewport(U.copy(se)),pe.length>0&&or(pe,q,ne),qe.length>0&&or(qe,q,ne),Xe.length>0&&or(Xe,q,ne),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function os(I,q,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[se.id]===void 0){let tt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[se.id]=new vn(1,1,{generateMipmaps:!0,type:tt?ln:$n,minFilter:Yt,samples:Math.max(4,ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let qe=y.state.transmissionRenderTarget[se.id],Xe=se.viewport||U;qe.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);let He=E.getRenderTarget(),Ze=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(qe),E.getClearColor(k),fe=E.getClearAlpha(),fe<1&&E.setClearColor(16777215,.5),E.clear(),le&&K.render(ne);let mt=E.toneMapping;E.toneMapping=ui;let bt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),y.setupLightsView(se),Te===!0&&de.setGlobalState(E.clippingPlanes,se),or(I,ne,se),Ee.updateMultisampleRenderTarget(qe),Ee.updateRenderTargetMipmap(qe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Tt=0,fn=q.length;Tt<fn;Tt++){let Xt=q[Tt],{object:qt,geometry:Un,material:nt,group:Gn}=Xt;if(nt.side===Rt&&qt.layers.test(se.layers)){let Bt=nt.side;nt.side=Wn,nt.needsUpdate=!0,Ue(qt,ne,se,Un,nt,Gn),nt.side=Bt,nt.needsUpdate=!0,tt=!0}}tt===!0&&(Ee.updateMultisampleRenderTarget(qe),Ee.updateRenderTargetMipmap(qe))}E.setRenderTarget(He,Ze,et),E.setClearColor(k,fe),bt!==void 0&&(se.viewport=bt),E.toneMapping=mt}function or(I,q,ne){let se=q.isScene===!0?q.overrideMaterial:null;for(let pe=0,qe=I.length;pe<qe;pe++){let Xe=I[pe],{object:He,geometry:Ze,group:et}=Xe,mt=Xe.material;mt.allowOverride===!0&&se!==null&&(mt=se),He.layers.test(ne.layers)&&Ue(He,q,ne,Ze,mt,et)}}function Ue(I,q,ne,se,pe,qe){C!==null&&pe.isNodeMaterial&&C.setObject(I,pe),I.onBeforeRender(E,q,ne,se,pe,qe),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),pe.onBeforeRender(E,q,ne,se,I,qe),pe.transparent===!0&&pe.side===Rt&&pe.forceSinglePass===!1?(pe.side=Wn,pe.needsUpdate=!0,E.renderBufferDirect(ne,q,se,pe,I,qe),pe.side=Mr,pe.needsUpdate=!0,E.renderBufferDirect(ne,q,se,pe,I,qe),pe.side=Rt):E.renderBufferDirect(ne,q,se,pe,I,qe),I.onAfterRender(E,q,ne,se,pe,qe)}function Ke(I){let q=0;for(let ne of I)ne.texture!==null&&q++;return q}function Ve(I,q,ne){q.isScene!==!0&&(q=Ce);let se=_e.get(I),pe=y.state.lights,qe=y.state.shadowsArray,Xe=pe.state.version,He=me.getParameters(I,pe.state,qe,q,ne,y.state.lightProbeGridArray),Ze=me.getProgramCacheKey(He),et=se.programs;se.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,se.fog=q.fog;let mt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;se.envMap=B.get(I.envMap||se.environment,mt),se.envMapRotation=se.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",xt),et=new Map,se.programs=et,se.programVariants=new Map);let bt=et.get(Ze);if(bt!==void 0){if(se.currentProgram===bt&&se.lightsStateVersion===Xe)return pt(I,He),bt}else He.uniforms=me.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ne,He),I.onBeforeCompile(He,E),bt=me.acquireProgram(He,Ze),et.set(Ze,bt),se.uniforms=He.uniforms;let tt=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=de.uniform),pt(I,He),se.needsLights=oe(I),se.lightsStateVersion=Xe,se.needsLights&&(tt.ambientLightColor.value=pe.state.ambient,tt.lightProbe.value=pe.state.probe,tt.sunLights.value=pe.state.sun,tt.sunLightShadows.value=pe.state.sunShadow,tt.directionalLights.value=pe.state.directional,tt.directionalLightShadows.value=pe.state.directionalShadow,tt.spotLights.value=pe.state.spot,tt.spotLightShadows.value=pe.state.spotShadow,tt.rectAreaLights.value=pe.state.rectArea,tt.ltc_1.value=pe.state.rectAreaLTC1,tt.ltc_2.value=pe.state.rectAreaLTC2,tt.pointLights.value=pe.state.point,tt.pointLightShadows.value=pe.state.pointShadow,tt.hemisphereLights.value=pe.state.hemi,tt.sunShadowMatrix.value=pe.state.sunShadowMatrix,tt.sunShadowCascade.value=pe.state.sunShadowCascade,tt.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,tt.spotLightMatrix.value=pe.state.spotLightMatrix,tt.spotLightMap.value=pe.state.spotLightMap,tt.pointShadowMatrix.value=pe.state.pointShadowMatrix),se.numLightProbeGrids=Ke(y.state.lightProbeGridArray),se.currentProgram=bt,se.uniformsList=null,bt}function st(I,q,ne,se,pe){let qe=_e.get(I),Xe=qe.currentProgram.id+","+se+","+pe,He=qe.programVariants.get(Xe);return He===void 0?(He=Ve(I,q,ne),qe.programVariants.set(Xe,He)):(qe.currentProgram=He,qe.uniformsList=null,qe.outputColorSpace=se,qe.toneMapping=pe),He}function ft(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Hs.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function pt(I,q){let ne=_e.get(I);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Ft(I,q,ne,se,pe){q.isScene!==!0&&(q=Ce),Ee.resetTextureUnits();let qe=q.fog,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?q.environment:null,He=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Et.workingColorSpace,Ze=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,et=B.get(se.envMap||Xe,Ze),mt=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,bt=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ne.morphAttributes.position,Tt=!!ne.morphAttributes.normal,fn=!!ne.morphAttributes.color,Xt=ui;se.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Xt=E.toneMapping);let qt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Un=qt!==void 0?qt.length:0,nt=_e.get(se),Gn=y.state.lights;if(Te===!0&&(we===!0||I!==z)){let nn=I===z&&se.id===L;de.setState(se,I,nn)}let Bt=!1,Cr=!1;se.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Gn.state.version||pe.isBatchedMesh&&nt.batching===!1||!pe.isBatchedMesh&&nt.batching===!0||pe.isBatchedMesh&&nt.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&nt.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&nt.instancing===!1||!pe.isInstancedMesh&&nt.instancing===!0||pe.isSkinnedMesh&&nt.skinning===!1||!pe.isSkinnedMesh&&nt.skinning===!0||pe.isInstancedMesh&&nt.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&nt.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&nt.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&nt.instancingMorph===!1&&pe.morphTexture!==null||nt.envMap!==et||se.fog===!0&&nt.fog!==qe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==de.numPlanes||nt.numIntersection!==de.numIntersection)||nt.vertexAlphas!==mt||nt.vertexTangents!==bt||nt.morphTargets!==tt||nt.morphNormals!==Tt||nt.morphColors!==fn||nt.morphTargetsCount!==Un||nt.numLightProbeGrids!==Ke(y.state.lightProbeGridArray)?Bt=!0:(nt.outputColorSpace!==He||nt.toneMapping!==Xt)&&(Cr=!0):(Bt=!0,nt.__version=se.version);let Fn=nt.currentProgram;(Bt===!0||Cr===!0)&&(Fn=Cr===!0?st(se,q,pe,He,Xt):Ve(se,q,pe),C&&se.isNodeMaterial&&C.onUpdateProgram(se,Fn,nt));let ya=!1,ar=!1,Ir=!1,It=Fn.getUniforms(),Rn=nt.uniforms;if(ge.useProgram(Fn.program)&&(ya=!0,ar=!0,Ir=!0),se.id!==L&&(L=se.id,ar=!0),ya||z!==I){ge.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",I.projectionMatrix),It.setValue(G,"viewMatrix",I.matrixWorldInverse);let Sn=It.map.cameraPosition;Sn!==void 0&&Sn.setValue(G,Re.setFromMatrixPosition(I.matrixWorld)),ke.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&It.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),z!==I&&(z=I,ar=!0,Ir=!0)}if(nt.needsLights&&(Gn.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",Gn.state.sunShadowMap,Ee),Gn.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",Gn.state.directionalShadowMap,Ee),Gn.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",Gn.state.spotShadowMap,Ee),Gn.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",Gn.state.pointShadowMap,Ee)),pe.isSkinnedMesh){It.setOptional(G,pe,"bindMatrix"),It.setOptional(G,pe,"bindMatrixInverse");let nn=pe.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),It.setValue(G,"boneTexture",nn.boneTexture,Ee))}pe.isBatchedMesh&&(It.setOptional(G,pe,"batchingTexture"),It.setValue(G,"batchingTexture",pe._matricesTexture,Ee),It.setOptional(G,pe,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",pe._indirectTexture,Ee),It.setOptional(G,pe,"batchingColorTexture"),pe._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",pe._colorsTexture,Ee));let vi=ne.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&Se.update(pe,ne,Fn),(ar||nt.receiveShadow!==pe.receiveShadow)&&(nt.receiveShadow=pe.receiveShadow,It.setValue(G,"receiveShadow",pe.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&q.environment!==null&&(Rn.envMapIntensity.value=q.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Mv()),ar){if(It.setValue(G,"toneMappingExposure",E.toneMappingExposure),nt.needsLights&&Nt(Rn,Ir),qe&&se.fog===!0&&De.refreshFogUniforms(Rn,qe),De.refreshMaterialUniforms(Rn,se,j,W,y.state.transmissionRenderTarget[I.id]),nt.needsLights&&nt.numLightProbeGrids>0){let nn=b,Sn=0;for(let Vi of y.state.lightProbeGridArray)Vi.texture!==null&&(nn.textures[Sn]=Vi.texture,nn.min[Sn]=Vi.boundingBox.min,nn.max[Sn]=Vi.boundingBox.max,nn.resolution[Sn]=Vi.resolution,Sn++);for(let Vi in nn)nn[Vi].length=Sn;Rn.probesSH.value=nn.textures,Rn.probesMin.value=nn.min,Rn.probesMax.value=nn.max,Rn.probesResolution.value=nn.resolution}Hs.upload(G,ft(nt),Rn,Ee)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Hs.upload(G,ft(nt),Rn,Ee),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&It.setValue(G,"center",pe.center),It.setValue(G,"modelViewMatrix",pe.modelViewMatrix),It.setValue(G,"normalMatrix",pe.normalMatrix),It.setValue(G,"modelMatrix",pe.matrixWorld),se.uniformsGroups!==void 0){let nn=se.uniformsGroups;for(let Sn=0,Vi=nn.length;Sn<Vi;Sn++){let ku=nn[Sn];je.update(ku,Fn),je.bind(ku,Fn)}}return Fn}function Nt(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function oe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,q,ne){let se=_e.get(I);se.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),_e.get(I.texture).__webglTexture=q,_e.get(I.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ne,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let ne=_e.get(I);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,ne=0){X=I,D=q,N=ne;let se=null,pe=!1,qe=!1;if(I){let He=_e.get(I);if(He.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(G.FRAMEBUFFER,He.__webglFramebuffer),U.copy(I.viewport),H.copy(I.scissor),ee=I.scissorTest,ge.viewport(U),ge.scissor(H),ge.setScissorTest(ee),L=-1;return}else if(He.__webglFramebuffer===void 0)Ee.setupRenderTarget(I);else if(He.__hasExternalTextures)Ee.rebindTextures(I,_e.get(I.texture).__webglTexture,_e.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let mt=I.depthTexture;if(He.__boundDepthTexture!==mt){if(mt!==null&&_e.has(mt)&&(I.width!==mt.image.width||I.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(I)}}let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(qe=!0);let et=_e.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(et[q])?se=et[q][ne]:se=et[q],pe=!0):I.samples>0&&Ee.useMultisampledRTT(I)===!1?se=_e.get(I).__webglMultisampledFramebuffer:Array.isArray(et)?se=et[ne]:se=et,U.copy(I.viewport),H.copy(I.scissor),ee=I.scissorTest}else U.copy(re).multiplyScalar(j).floor(),H.copy(ce).multiplyScalar(j).floor(),ee=ue;if(ne!==0&&(se=F),ge.bindFramebuffer(G.FRAMEBUFFER,se)&&ge.drawBuffers(I,se),ge.viewport(U),ge.scissor(H),ge.setScissorTest(ee),pe){let He=_e.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,ne)}else if(qe){let He=q;for(let Ze=0;Ze<I.textures.length;Ze++){let et=_e.get(I.textures[Ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ze,et.__webglTexture,ne,He)}}else if(I!==null&&ne!==0){let He=_e.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,He.__webglTexture,ne)}L=-1};function ve(I){let q=_e.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=ke.textureFormatReadable(I.format),q.__typeReadable=ke.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,ne,se,pe,qe,Xe,He=0){if(!(I&&I.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){ge.bindFramebuffer(G.FRAMEBUFFER,Ze);try{let et=I.textures[He],mt=et.format,bt=et.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let tt=ve(et);if(tt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-se&&ne>=0&&ne<=I.height-pe&&G.readPixels(q,ne,se,pe,Fe.convert(mt),Fe.convert(bt),qe)}finally{let et=X!==null?_e.get(X).__webglFramebuffer:null;ge.bindFramebuffer(G.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,q,ne,se,pe,qe,Xe,He=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(q>=0&&q<=I.width-se&&ne>=0&&ne<=I.height-pe){ge.bindFramebuffer(G.FRAMEBUFFER,Ze);let et=I.textures[He],mt=et.format,bt=et.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let tt=ve(et);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Tt),G.bufferData(G.PIXEL_PACK_BUFFER,qe.byteLength,G.STREAM_READ),G.readPixels(q,ne,se,pe,Fe.convert(mt),Fe.convert(bt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let fn=X!==null?_e.get(X).__webglFramebuffer:null;ge.bindFramebuffer(G.FRAMEBUFFER,fn);let Xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await fh(G,Xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Tt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,qe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Tt),G.deleteSync(Xt),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,ne=0){let se=Math.pow(2,-ne),pe=Math.floor(I.image.width*se),qe=Math.floor(I.image.height*se),Xe=q!==null?q.x:0,He=q!==null?q.y:0;Ee.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,Xe,He,pe,qe),ge.unbindTexture()},this.copyTextureToTexture=function(I,q,ne=null,se=null,pe=0,qe=0){let Xe,He,Ze,et,mt,bt,tt,Tt,fn,Xt=I.isCompressedTexture?I.mipmaps[qe]:I.image;if(ne!==null)Xe=ne.max.x-ne.min.x,He=ne.max.y-ne.min.y,Ze=ne.isBox3?ne.max.z-ne.min.z:1,et=ne.min.x,mt=ne.min.y,bt=ne.isBox3?ne.min.z:0;else{let It=Math.pow(2,-pe);Xe=Math.floor(Xt.width*It),He=Math.floor(Xt.height*It),I.isDataArrayTexture?Ze=Xt.depth:I.isData3DTexture?Ze=Math.floor(Xt.depth*It):Ze=1,et=0,mt=0,bt=0}se!==null?(tt=se.x,Tt=se.y,fn=se.z):(tt=0,Tt=0,fn=0);let qt=Fe.convert(q.format),Un=Fe.convert(q.type),nt;q.isData3DTexture?(Ee.setTexture3D(q,0),nt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ee.setTexture2DArray(q,0),nt=G.TEXTURE_2D_ARRAY):(Ee.setTexture2D(q,0),nt=G.TEXTURE_2D),ge.activeTexture(G.TEXTURE0),ge.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),ge.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ge.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let Gn=ge.getParameter(G.UNPACK_ROW_LENGTH),Bt=ge.getParameter(G.UNPACK_IMAGE_HEIGHT),Cr=ge.getParameter(G.UNPACK_SKIP_PIXELS),Fn=ge.getParameter(G.UNPACK_SKIP_ROWS),ya=ge.getParameter(G.UNPACK_SKIP_IMAGES);ge.pixelStorei(G.UNPACK_ROW_LENGTH,Xt.width),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xt.height),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(G.UNPACK_SKIP_ROWS,mt),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,bt);let ar=I.isDataArrayTexture||I.isData3DTexture,Ir=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let It=_e.get(I),Rn=_e.get(q),vi=_e.get(It.__renderTarget),nn=_e.get(Rn.__renderTarget);ge.bindFramebuffer(G.READ_FRAMEBUFFER,vi.__webglFramebuffer),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Sn=0;Sn<Ze;Sn++)ar&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.get(I).__webglTexture,pe,bt+Sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.get(q).__webglTexture,qe,fn+Sn)),G.blitFramebuffer(et,mt,et+Xe,mt+He,tt,Tt,tt+Xe,Tt+He,G.DEPTH_BUFFER_BIT,G.NEAREST);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(pe!==0||I.isRenderTargetTexture||_e.has(I)){let It=_e.get(I),Rn=_e.get(q);ge.bindFramebuffer(G.READ_FRAMEBUFFER,P),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let vi=0;vi<Ze;vi++)ar?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,pe,bt+vi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,pe),Ir?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rn.__webglTexture,qe,fn+vi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rn.__webglTexture,qe),pe!==0?G.blitFramebuffer(et,mt,et+Xe,mt+He,tt,Tt,tt+Xe,Tt+He,G.COLOR_BUFFER_BIT,G.NEAREST):Ir?G.copyTexSubImage3D(nt,qe,tt,Tt,fn+vi,et,mt,Xe,He):G.copyTexSubImage2D(nt,qe,tt,Tt,et,mt,Xe,He);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ir?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(nt,qe,tt,Tt,fn,Xe,He,Ze,qt,Un,Xt.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,qe,tt,Tt,fn,Xe,He,Ze,qt,Xt.data):G.texSubImage3D(nt,qe,tt,Tt,fn,Xe,He,Ze,qt,Un,Xt):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,qe,tt,Tt,Xe,He,qt,Un,Xt.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,qe,tt,Tt,Xt.width,Xt.height,qt,Xt.data):G.texSubImage2D(G.TEXTURE_2D,qe,tt,Tt,Xe,He,qt,Un,Xt);ge.pixelStorei(G.UNPACK_ROW_LENGTH,Gn),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,Cr),ge.pixelStorei(G.UNPACK_SKIP_ROWS,Fn),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,ya),qe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(nt),ge.unbindTexture()},this.initRenderTarget=function(I){_e.get(I).__webglFramebuffer===void 0&&Ee.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ee.setTextureCube(I,0):I.isData3DTexture?Ee.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ee.setTexture2DArray(I,0):Ee.setTexture2D(I,0),ge.unbindTexture()},this.resetState=function(){D=0,N=0,X=null,ge.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Sv={"tee-blanc":"vec3(.798,.783,.754)","deb-blanc":"vec3(.798,.783,.754)","tee-noir":"vec3(.0152,.0152,.0176)"},jh={"tee-blanc":{dos:[0,-.19,.272,.4528],face:[0,-.218,.13,.0726]},"tee-noir":{dos:[0,-.19,.272,.4528]},"deb-blanc":{face:[0,-.187,.125,.0641]}},bv={"tee-blanc":{l:1568,h:1737,dos:[16,16,1024,1705],face:[1072,16,480,268]},"tee-noir":{l:1056,h:1737,dos:[16,16,1024,1705]},"deb-blanc":{l:672,h:360,face:[16,16,640,328]}},Tv=i=>Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Ev=new WeakMap,pu=new Map;function Tc(i){if(pu.has(i))return pu.get(i);let e=Tv(i),t=new DataView(e.buffer,e.byteOffset),n=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),s=4+n,o=(g,M)=>{let T=new g(e.buffer.slice(e.byteOffset+s,e.byteOffset+s+M*g.BYTES_PER_ELEMENT));return s+=Math.ceil(M*g.BYTES_PER_ELEMENT/4)*4,T},a=r.sommets,l=o(Int16Array,3*a),c=o(Int8Array,3*a),f=o(Uint16Array,2*a),u=o(Uint8Array,4*a),h=o(Uint16Array,3*r.triangles),d=new Float32Array(3*a),p=r.echelle/32767;for(let g=0;g<d.length;g++)d[g]=l[g]*p;let x=new Int8Array(4*a);for(let g=0;g<a;g++)x[4*g]=c[3*g],x[4*g+1]=c[3*g+1],x[4*g+2]=c[3*g+2];let m=new it;return m.setAttribute("position",new St(d,3)),m.setAttribute("normal",new Ds(new Ls(x,4),3,0,!0)),m.setAttribute("uv",new St(f,2,!0)),m.setAttribute("color",new St(u,4,!0)),m.setIndex(new St(h,1)),m.userData.confection=!0,m.userData.tete=r,r.modele==="deb"&&wv(m),m.computeBoundingBox(),m.computeBoundingSphere(),pu.set(i,m),Ev.set(m,r),m}function wv(i){let[e,t,,n]=jh["deb-blanc"].face,r=t-n/2,s=i.attributes.position,o=i.attributes.uv,a=i.attributes.color,l=new Float32Array(2*s.count),c=0,f=0,u=0;for(let h=0;h<s.count;h++){if(a.getZ(h)<.5)continue;let d=(o.getX(h)-.5-e)**2+(o.getY(h)-.8-r)**2;if(d>9e-4)continue;let p=1/(d+2e-5);c+=p*s.getX(h),f+=p*s.getY(h),u+=p}for(let h=0;h<s.count;h++)l[2*h]=s.getX(h)-c/u,l[2*h+1]=s.getY(h)-f/u;i.setAttribute("plan",new St(l,2))}function Ec(i,e={}){let t=document.createElement("canvas");t.width=i.width,t.height=i.height,t.getContext("2d",{willReadFrequently:!1}).drawImage(i,0,0);let r=new zr(t),s=[t],o=t;for(;o.width>1||o.height>1;){let a=document.createElement("canvas");a.width=Math.max(1,o.width>>1),a.height=Math.max(1,o.height>>1);let l=a.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(o,0,0,a.width,a.height),s.push(a),o=a}return r.mipmaps=s,r.generateMipmaps=!1,r.minFilter=Yt,r.magFilter=Ut,r.colorSpace=e.srgb===!1?ri:zt,r.anisotropy=e.aniso||8,r.needsUpdate=!0,r}var Av,Qh={value:null};function Rv(){return Av??=(async()=>{let i=new Image;i.src=window.BKvetements.coton,await i.decode();let e=512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,e,e);let r=n.getImageData(0,0,e,e).data,s=new Uint8Array(4*e*e),o=(l,c)=>r[4*((c+e)%e*e+(l+e)%e)];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let f=4*((e-1-l)*e+c);s[f]=Math.max(0,Math.min(255,128+(o(c+1,l)-o(c-1,l))*1.15)),s[f+1]=Math.max(0,Math.min(255,128+(o(c,l-1)-o(c,l+1))*1.15)),s[f+2]=o(c,l),s[f+3]=255}let a=new dn(s,e,e);a.wrapS=a.wrapT=on,a.generateMipmaps=!0,a.minFilter=Yt,a.magFilter=Ut,a.anisotropy=8,a.needsUpdate=!0,Qh.value=a})()}function ia(i,e){let t=i==="deb-blanc",n=i==="tee-noir",r=jh[i],s=bv[i],o=new ko({map:e,roughness:1,metalness:0,diffuseRoughness:1,specularIntensity:n?.16:.06,envMapIntensity:n?1.05:.74,side:Rt,vertexColors:!0});o.userData.vetement=i,o.name=i;let a=(l,c)=>{if(!r[l])return"";let[f,u,h,d]=r[l],[p,x,m,g]=s[l];return t?`{vec2 q=vec2(vPlan.x/${h.toFixed(5)}+.5,.5-vPlan.y/${d.toFixed(5)}),k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)}),dx=dFdx(q)*k,dy=dFdy(q)*k,b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`:`{vec2 q=vec2(${c?"-":""}(plat.x-${f.toFixed(4)})/${h.toFixed(5)}+.5,(${u.toFixed(4)}-plat.y)/${d.toFixed(5)});
    vec2 k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)});
    vec2 dx=vec2(${c?"-":""}ex.x/${h.toFixed(5)},-ex.y/${d.toFixed(5)})*k,dy=vec2(${c?"-":""}ey.x/${h.toFixed(5)},-ey.y/${d.toFixed(5)})*k;
    vec2 b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`};return o.customProgramCacheKey=()=>"coton16-"+i,o.onBeforeCompile=l=>{t&&(l.vertexShader=`attribute vec2 plan;varying vec2 vPlan;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPlan=plan;`),l.fragmentShader=`varying vec2 vPlan;
`+l.fragmentShader),l.uniforms.trame=Qh,l.fragmentShader=`uniform sampler2D trame;
`+l.fragmentShader.replace("#include <map_fragment>",`
   vec2 plat=vMapUv-vec2(.5,.8),ex=dFdx(vMapUv),ey=dFdy(vMapUv);
   bool envers=!gl_FrontFacing,devant=vColor.b>.5;
   float col=vColor.a*.051,ourlet=vColor.g*.051,maille=max(length(ex),length(ey));
   vec3 teinte=${Sv[i]};
   vec3 encre=teinte;float imprime=0.;
   if(!envers){if(devant)${a("face",!1)||"{}"} else ${a("dos",!0)||"{}"}}
   teinte=encre;
   float creux=1.;
   // Fil du jersey. Deux lectures, dont une en miroir, m\xEAl\xE9es par plaques : aucun motif ne se r\xE9p\xE8te \xE0 l'oeil.
   vec2 mt=plat/.084;float plaque=smoothstep(.30,.70,.5+.5*sin(plat.x*31.+1.7*sin(plat.y*23.))*cos(plat.y*27.+plat.x*11.));
   vec3 f1=texture2D(trame,mt).rgb-.502,f2=texture2D(trame,vec2(-mt.x,mt.y)+vec2(.37,.61)).rgb-.502;f2.x*=-1.;vec3 fil=mix(f1,f2,plaque)*(1.-.5*imprime);
   creux*=1.+fil.z*${n?"(.95-.6*imprime)":t?".16":".34"};
   // Fil : m\xEAme ton que le tissu, une piq\xFBre tous les 3 mm.
   #define TRAIT(d,l) (1.-smoothstep(l,l+max(.0004,fwidth(d)),abs(d)))
   float pres=1.-smoothstep(.0011,.0042,maille);
   ${t?`
    float bord=col-.0112;creux*=1.-.20*TRAIT(bord,.0003)*pres;
    float bas=min(abs(ourlet-.0145),abs(ourlet-.0195));creux*=1.-.22*TRAIT(bas,.0003)*pres*(.65+.35*sin(plat.x*2090.));
    // Tricot c\xF4tel\xE9. Il s'efface avant de scintiller, sa valeur moyenne reste.
    float cote=plat.x*2094.,df=fwidth(cote),fin=1.-smoothstep(.6,1.8,df);
    float cot=cos(cote);creux*=1.-(.10*(.5-.5*cot))*fin*step(.0112,col)-.04*(1.-fin);
   `:`
    // Bord-c\xF4te du col : c\xF4tes perpendiculaires \xE0 l'encolure.
    float ang=atan(plat.x,-(plat.y-.075))*.12*2700.,df=fwidth(ang),fin=1.-smoothstep(.8,2.4,df);
    float cotes=step(col,.0193);creux*=1.-cotes*(.16*(.5-.5*cos(ang))*fin+.07);
    creux*=1.-.50*TRAIT(col-.0200,.0005)*pres;creux*=1.-.17*TRAIT(col-.0242,.0003)*pres;
    float bas=min(abs(ourlet-.0205),abs(ourlet-.0262));creux*=1.-.26*TRAIT(bas,.0003)*pres*(.65+.35*sin(plat.x*2090.));
    // Couture d'emmanchure, pos\xE9e sur le patron.
    float yy=clamp((-.038-plat.y)/.248,0.,1.);
    float manche=.238-.050*sin(3.1416*pow(yy,.8))*(1.-.55*yy)+.030*yy*yy;
    float dm=abs(plat.x)-manche,zone=step(plat.y,-.037)*step(-.289,plat.y);
    creux*=1.-zone*(.30*TRAIT(dm,.0005)*pres+.15*exp(-abs(dm)*210.));
   `}
   ${n?"creux=creux+(1.-creux)*1.5*(1.-imprime);":""}
   float pli=clamp(mix(vColor.r,1.,.05),.001,1.);diffuseColor.rgb=teinte*creux*pow(vec3(pli),vec3(1.16,1.20,1.24))*(envers?.60:1.);
  `).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   {
    // Relief du tricot et du bord-c\xF4te, dans le sens r\xE9el du fil.
    vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
    vec3 tx=px*ey.y-py*ex.y;float lt=length(tx);
    if(lt>1e-9){float si=sign(ex.x*ey.y-ex.y*ey.x);tx=tx/lt*si;vec3 ty=(py*ex.x-px*ey.x)*si;ty/=max(length(ty),1e-9);
     normal=normalize(normal-(tx*fil.x+ty*fil.y)*${t?".35":".95"}*(gl_FrontFacing?1.:-1.));
     ${t?"normal=normalize(normal+tx*.22*sin(cote)*fin*step(.0112,col)*(imprime>0.?.8:1.));":"normal=normalize(normal+tx*.30*cotes*sin(ang)*fin);"}
    }
   }
  `).replace("#include <opaque_fragment>",`
   float rase=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.7);
   // Duvet du coton, \xE0 contre-jour.
   outgoingLight+=${n?"vec3(.0085,.0092,.0108)":"vec3(.018,.019,.022)"}*rase*(.55+.5*max(normal.y,0.))*vColor.r;
      // Vu presque de profil, le calcul de lumi\xE8re peut sortir des bornes : jamais dans un reflet, jamais \xE0 l'\xE9cran.
   if(!(dot(outgoingLight,vec3(1.))<48.))outgoingLight=diffuseColor.rgb*.35;
   #include <opaque_fragment>`)},o}var bc=new Map;async function Xs(i){if(bc.has(i))return bc.get(i);let e=(async()=>{let t=new Image;return t.src=window.BKvetements.imprimes[i],await Promise.all([t.decode(),Rv()]),ia(i,Ec(t))})();return bc.set(i,e),e.catch(()=>bc.delete(i)),e}var wc=i=>i==="deb-blanc"?"deb":"tee";async function Ys(i,e="mur"){let t=wc(i),n=e!=="mur";n&&!window.BKvetementsHD&&await window.script("visite/vetements-hd");let r=n?window.BKvetementsHD[t==="deb"?"deb":"tee-"+e]:window.BKvetements[t];if(!r)throw Error("Forme absente : "+i+" "+e);let s=new rt(Tc(r),await Xs(i)),o=new Mt;return s.name=i+" "+e,o.add(s),o}function Cv(i,e){let t=new Ci,n=new br(e);t.background=new lt(.35,.38,.43);for(let[r,s,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let f=new rt(new At(a,l),new bi({color:new lt(c,c,c)}));f.position.set(r,s,o),f.lookAt(0,0,0),t.add(f)}i.add(new Ni(16776442,14080226,1.03));for(let[r,s,o,a]of[[3,5,4,2],[-3,1,2,.64],[-2,3,-2,1.85]]){let l=new yr(16776699,a);l.position.set(r,s,o),i.add(l)}try{let r=n.fromScene(t,.04);return i.environment=r.texture,i.environmentIntensity=.46,r}finally{n.dispose();for(let r of t.children)r.geometry.dispose(),r.material.dispose()}}window.viewer=async function(i,e,t,n,r=!1){let s=(await Ys(e,"porte")).children[0],o=s.material.map.clone();o.needsUpdate=!0;let a=ia(e,o),l=s.geometry.clone(),c=new Mt;c.add(new rt(l,a));let f=()=>{l.dispose(),o.dispose(),a.dispose()};if(n.aborted){f();return}let u,h,d;function p(){d?.disconnect(),f(),h?.dispose(),u?.dispose()}try{let S=function(){n.aborted||y===i.clientWidth&&v===i.clientHeight||(y=Math.max(2,i.clientWidth),v=Math.max(2,i.clientHeight),u.setPixelRatio(r?2:Math.min(2,Math.max(1.5,devicePixelRatio))),u.setSize(y,v,!1),g.aspect=y/v,r||(g.position.z=Math.max(b.y,b.x/g.aspect)*2.34+.055),g.updateProjectionMatrix(),u.render(m,g))},x=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!x||x.isContextLost())throw Error("WebGL 2 indisponible");u=new Ws({canvas:i,context:x,alpha:!0,antialias:!0});let m=new Ci,g=new sn(r?22.62:29,1,.02,30),M=new Mt;m.add(M),M.add(c);let T=new Vt().setFromObject(c,!0),b=T.getSize(new V);if(c.position.sub(T.getCenter(new V)),r)h=Cv(m,u),g.position.z=2.5,M.position.set(0,.019,.079),M.scale.setScalar(.8*.968/Math.max(b.y,b.x));else{m.add(new Ni(16775927,12634073,1.67));for(let[w,E,A,C]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let F=new yr(16777215,C);F.position.set(w,E,A),m.add(F)}}let _=(w,E=0)=>{n.aborted||(M.rotation.set(E-(r?.031:0),w,0,"YXZ"),u.render(m,g))};M.rotation.set(r?-.031:0,t,0,"YXZ");let y=0,v=0;return d=new ResizeObserver(S),d.observe(i),S(),n.addEventListener("abort",p,{once:!0}),_}catch(x){throw p(),x}};var mu=[-1.85,1.85].map(i=>({x:i,z:-3.48,demiX:.43,demiZ:1.22,h:1.38})),sa=mu.map(({x:i,z:e,demiX:t,demiZ:n})=>[i-t-.28,i+t+.28,e-n-.28,e+n+.28]),Oi=-1.24,id=4.46,jr=.81,ra=-7.19,rd=.69,Jn=1e-8,Iv=[-2.79,2.79,ra-1,-5.44];sa.push(Iv);var ed=(i,e,t)=>Math.max(e,Math.min(i,t));function sd([i,e,t,n],r,s){return r>i+Jn&&r<e-Jn&&s>t+Jn&&s<n-Jn}function td(i,e){return e>=ra-Jn&&e<=rd+Jn&&Math.abs(i)<=(e>Oi+Jn?jr:id)+Jn&&!sa.some(t=>sd(t,i,e))}function od(i,e){e=ed(e,ra,rd),e>Oi&&Math.abs(i)>jr&&Math.abs(i)-jr>e-Oi&&(e=Oi);let t=e>Oi?jr:id;i=ed(i,-t,t);for(let n of sa)if(sd(n,i,e)){let[r,s,o,a]=n,l=Math.min(i-r,s-i,o<ra?1/0:e-o,a-e);l===i-r?i=r:l===s-i?i=s:l===e-o?e=o:e=a}return[i,e]}function Tr([i,e],[t,n]){if(!td(i,e)||!td(t,n)||e<=Oi!=n<=Oi&&Math.abs(i+(t-i)*(Oi-e)/(n-e))>jr+Jn)return!1;for(let[r,s,o,a]of sa){if(Math.max(i,t)<=r+Jn||Math.min(i,t)>=s-Jn||Math.max(e,n)<=o+Jn||Math.min(e,n)>=a-Jn)continue;if(t===i||e===n)return!1;let l=(r-i)/(t-i),c=(s-i)/(t-i),f=(o-e)/(n-e),u=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(f,u))>Math.max(0,Math.min(l,c),Math.min(f,u))+Jn)return!1}return!0}var Jr=[[-jr,Oi],[jr,Oi],...sa.flatMap(([i,e,t,n])=>t<ra?[[i,n],[e,n]]:[[i,t],[i,n],[e,t],[e,n]])],Ac=([i,e],[t,n])=>Math.hypot(i-t,e-n),nd=Jr.map(i=>Jr.map(e=>Tr(i,e)?Ac(i,e):1/0));function ad(i,e){if(Tr(i,e))return[i,e];let t=Jr.length,n=Jr.map(c=>Tr(i,c)?Ac(i,c):1/0),r=Array(t).fill(-1),s=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let f=-1;for(let h=0;h<t;h++)!s[h]&&n[h]<o&&(f===-1||n[h]<n[f])&&(f=h);if(f<0)break;s[f]=!0;let u=n[f]+Ac(Jr[f],e);u<o&&Tr(Jr[f],e)&&(o=u,a=f);for(let h=0;h<t;h++)n[f]+nd[f][h]<n[h]&&(n[h]=n[f]+nd[f][h],r[h]=f)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=r[c])l.unshift(Jr[c]);return l.unshift(i),l}function ld(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e.at(-1)+Ac(i[n-1],i[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return i.at(-1);let r=t*n,s=1;for(;s<e.length-1&&e[s]<r;)s++;let o=(r-e[s-1])/(e[s]-e[s-1]||1);return i[s-1].map((a,l)=>a+(i[s][l]-a)*o)}}}var{smoothstep:mn,lerp:pn}=wt;function vu(i,e=!1){let t={value:new Pt(0,0,0,0)};i.traverse(s=>{if(!s.isMesh)return;s.frustumCulled=!1;let o=s.material,a=s.material=o.clone(),l=o.onBeforeCompile,c=a.userData.vetement==="deb-blanc"?".268":".225";if(a.customProgramCacheKey=()=>"pli-16-"+a.userData.vetement,a.onBeforeCompile=(f,u)=>{f.uniforms.bkProfondeur||l(f,u),f.uniforms.mouvement=t;let h=`
    uniform vec4 mouvement;
    uniform vec3 patron;
    // Le c\xF4t\xE9 illustr\xE9 est toujours la face positive dans le rep\xE8re du pli.
    void rabattre(inout float x,inout float z,inout float nx,inout float nz,float ligne,float rayon,float angle,float face){
     float longueur=max(x*face-ligne,0.);
     if(longueur<=0.||angle<.00001)return;
     float a=min(angle,longueur/rayon),co=cos(a),si=sin(a);
     float reste=longueur-rayon*a;
     float d=z+rayon,avant=nx*face;
     x=face*(ligne+d*si+reste*co);
     z=d*co-reste*si-rayon;
     nx=face*(avant*co+nz*si);
     nz=nz*co-avant*si;
    }
    void plier(inout vec3 p,inout vec3 n){
     float dos=patron.z,h=patron.y,w=patron.x;
     float m=mouvement.x,b=mouvement.y,k=mouvement.z,rouleau=mouvement.w;
     if(k==0.&&rouleau==0.)return;
     p.z*=mix(1.,.092,k)*dos;n.z*=dos;
     // Deux manches, \xE9paule et ourlet. Le devant imprim\xE9 garde ses UV.
     rabattre(p.x,p.z,n.x,n.z,w*${c},w*.023,m*3.00,1.);
     rabattre(p.x,p.z,n.x,n.z,w*${c},w*.025,clamp(m+.19*sin(m*3.141593),0.,1.)*2.99,-1.);
     // \xC9craser l'empilement des manches avant de rabattre l'ourlet.
     // Le rayon interne de la seconde pliure doit rester positif.
     float couche=clamp(-p.z/h*77.,0.,1.);
     p.z=mix(p.z,max(-.022*h,p.z*.38),couche*smoothstep(.02,.58,m));
     rabattre(p.y,p.z,n.y,n.z,h*.278,h*.039,2.95*smoothstep(.56,1.,b),1.);
     float bord=mix(.285,.069,smoothstep(.70,1.,b));
     rabattre(p.y,p.z,n.y,n.z,h*bord,h*.038,b*3.06,-1.);
     p.y-=h*.5*(.278-bord)*b;
     p.z=mix(p.z,max(-.127*h,p.z*.66),smoothstep(.4,.96,b)*smoothstep(.02,.13,-p.z/h));
     // Sortie de la canette : r\xE9duire progressivement le diam\xE8tre en bas
     // du rouleau. La zone d\xE9j\xE0 extraite reprend de la largeur en premier.
     if(rouleau>.0001){
      float a=rouleau*p.x*10./w;
      float c=cos(a),sa=sin(a),rx=w*.1/rouleau;
      float z=p.z;
      p.x=(rx+z*.23)*sa;
      p.z=z*mix(1.,.23,rouleau)*c+rx*(c-1.)+w*.10*rouleau;
      n.xz=mat2(c,-sa,sa,c)*n.xz;
     }
     p.z*=dos;n.z*=dos;
    }
   `;if(f.uniforms.bkProfondeur){f.vertexShader=h+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 nBK=normal;plier(transformed,nBK);`),f.uniforms.patron=r;return}f.vertexShader=h+f.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 drape=position;
     plier(drape,objectNormal);
   `).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=drape;`),f.uniforms.patron=r},e){let f=new Fs({depthPacking:Hf});f.customProgramCacheKey=()=>"pli-profondeur-16-"+a.userData.vetement,f.onBeforeCompile=(u,h)=>{u.uniforms.bkProfondeur={value:1},a.onBeforeCompile(u,h)},s.customDepthMaterial=f}});let n=new Vt().setFromObject(i,!0).getSize(new V),r={value:new V(n.x,n.y,1)};return{taille:n,preparer(s,o,a){r.value.z=o?-1:1;let l=mn(s,.53,.802),c=l*l*(3-2*l),f=Math.acos(2*c-1)/Math.PI;t.value.set(f,1-mn(s,.515,.89),1-mn(s,.614,.905),1-mn(s,a?.446:.47,a?.641:.665))}}}var gu=new V,Rc=new Wt,Cc=new Wt,xu=new Gt,Pv=(i,e,t,n,r)=>r.position.set(i*(1-t*n),e*(1-t*n),t),Ic=new V,Pc=new V;function cd({objet:i,type:e,t,angle:n,tilt:r,profondeur:s}){let o=e==="can",a=e==="case",l=i.root,c=mn(t,.013,.285),f=mn(t,.057,.327),u=mn(t,.321,.652);i.animer(c*(1-mn(t,.728,.902)));let h=a?2.3:o?4.7:2.12,d=a?2.05:o?4.13:1.88,p=a?.93:o?1.38:1.02,x=a?-.372:o?-.321:-.292,g=pn(pn(0,a?-.385:o?-.055:0,f),a?.006:o?.31:0,mn(t,.38,.769)),T=pn(pn(-.006,a?-.039:o?-.283:-.183,f),x,u)-Math.sin(Math.PI*u)*(a?.064:o?.086:.07),b=pn(0,-.139,u);Pv(g,T,b,s,l),l.scale.setScalar(pn(pn(d,h,f),p,u)*(1-b*s));let _=pn(a?.315:o?.169:.117,a?1.098:o?.453:.246,c);l.rotation.set(pn(_,a?.271:o?.106:.119,u)+r*(1-c),pn(pn(-.43,a?-.084:o?-.29:-.16,c),-.265,u)+n*(1-c),pn(pn(a?.053:o?.018:.019,a?.04:o?.101:.067,f),a?.024:o?-.047:-.069,u)),i.ancrage.getWorldPosition(gu),l.parent&&l.parent.worldToLocal(gu)}var fd=(i,e,t,n,r)=>e.set(t,n,r).multiplyScalar(i.scale.x).applyQuaternion(i.quaternion).add(gu);function ud({objet:i,stickers:e,rangs:t=[-1,0,1],t:n,angle:r=0,tilt:s=0,profondeur:o=.4}){cd({objet:i,type:"pack",t:n,angle:r,tilt:s,profondeur:o});let a=i.root,l=1;for(let c=0;c<3;c++){let f=e[c],u=t[c],h=Math.abs(u),d=n-.02*h,p=[-.008,.008,0][c];if(f.visible=n>.2,!f.visible)continue;let x=mn(d,.241,.46),m=mn(d,.4,.67),g=mn(d,.53,.87),M=Math.sin(Math.PI*mn(d,.7,.98));fd(a,Ic,0,pn(-.12,.052,x),p);let T=pn(.12,.085,g)-.052*h*g+p*(.6+.4*(1-g)),b=1-T*o;Pc.set(u*.272*g*b,(.118-.028*h*g+.012*M)*b,T),f.position.copy(Ic).lerp(Pc,m),f.scale.setScalar(pn(.255*a.scale.x,(.7-.075*h*g)*b,m)/l),Rc.copy(a.quaternion),Cc.setFromEuler(xu.set(-.03+s*g,r*g+u*-.16*g,-u*.115*g+.02*M*(c-1),"YXZ")),f.quaternion.copy(Rc).slerp(Cc,m)}}function hd({objet:i,type:e,piece:t,pli:n,dos:r,t:s,angle:o=0,tilt:a=0,profondeur:l=.4}){let c=e==="can",f=e==="case",u=i.root;cd({objet:i,type:e,t:s,angle:o,tilt:a,profondeur:l});let h=mn(s,c?.218:.241,.448),d=mn(s,.38,.609),p=mn(s,.487,.872),x=n.taille,m=x.x,g=x.y,M=Math.min(f?.647:c?.686:.637,.76*g/m),T=f?.112:c?.097:.125,b=f?.325:c?.266:.288;fd(u,Ic,0,pn(c?-.061:f?.002:-.027,c?.072:f?.088:.132,h),0);let v=Math.sin(Math.PI*mn(s,.398,.83)),S=Math.sin(Math.PI*mn(s,.761,.956)),w=pn(.177,.079,p),E=1-w*l,A=(c?-.035:f?0:-.029)+v*(f?.018:c?-.012:-.029),C=mn(s,.672,1),F=Math.sin(C*Math.PI*2)*(1-C),P=T+v*.014-S*.009+F*.009;Pc.set(A*E,P*E,w);let O=pn(f?.708:c?.707:.704,M,p),D=b*u.scale.x;t.visible=!0,t.scale.setScalar(pn(D,O*E,d)/g),t.position.copy(Ic).lerp(Pc,d);let N=mn(s,.351,.598);Rc.setFromEuler(xu.set(0,r?Math.PI:0,f?-Math.PI/2:0,"ZYX")).premultiply(u.quaternion),Cc.setFromEuler(xu.set(-.031+(f?-.095:.065)*(1-p)+a*p,(r?Math.PI:0)+o*p+(f?.24:-.233)*(1-p)+(f?-.117:.12)*S,(f?-.11:.106)*(1-p)+(f?.021:-.021)*S+F*.019,"YXZ")),t.quaternion.copy(Rc).slerp(Cc,N),n.preparer(s,r,c)}var Lv=new Proxy({},{get:(i,e)=>window.BKdata[e+".webp"]}),dd="#d0121a",wn="#100f10",gn="#f0ebe0",qn={},yu=new Map;async function pd(){if(qn.portrait)return;let i=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","couronne"].map(async e=>{qn[e]=await i(Lv[e])}));for(let[e,t]of Object.entries(window.BKemballages||{}))qn[e]=await i(t);for(let e of["noir","blanc"]){let t=window.BKvetements?.imprimes?.["tee-"+e];t&&(qn["dos-"+e]=await i(t))}await Promise.all(Object.entries(window.BKphotos||{}).map(async([e,t])=>{qn["photo-"+e]=await i(t)}));for(let e of[wn,gn]){let t=Dt(1200,600),n=t.getContext("2d");n.drawImage(qn.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),qn["lettres"+e]=t}}var Ot=i=>qn[i];function Dt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function jt(i,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let r=new zr(i);return r.colorSpace=e?zt:ri,r.anisotropy=n,t&&(r.wrapS=r.wrapT=on,r.repeat.set(...t)),r}function Dv(i){return()=>((i=i*16807%2147483647)-1)/2147483646}function jn(i,e,t,n,{inverse:r=!1,h:s=n/1.9}={}){let o=r?gn:wn,a=r?wn:gn,l=n*.056;i.fillStyle=o,i.fillRect(e,t,n,s),i.fillStyle=a,i.fillRect(e+l,t+l,n-2*l,s-2*l);let c=Math.min((n-2*l)*.88,(s-2*l)*1.76),f=c/2;i.drawImage(qn["lettres"+o],e+(n-c)/2,t+(s-f)/2,c,f)}function Qr(i,e,t,n){i.drawImage(qn.portrait,e,t,n,n*1.162)}function md(i,e,t,n,{inverse:r=!1}={}){let s=qn[r?"dos-noir":"dos-blanc"];s?i.drawImage(s,16,16,1024,1705,e,t,n,n*1.665):oa(i,e,t,n,n*1.665)}function oa(i,e,t,n,r){let s=n/899,o=Math.min(1600-r/s,262),a=u=>t+(u-o)*s,l=t+r-a(1083),c=Math.min(.056*n,(l-.463*n)/2),f=.762*n;i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle="#d00f06",i.fillRect(e,t,n,r),i.drawImage(qn.portrait,e,a(39),n,1044*s),i.fillStyle=wn,i.fillRect(e,a(1083),n,l+1),i.fillStyle="#fdf9f0",i.fillRect(e+.073*n,a(1083)+c,.867*n,.463*n),i.drawImage(qn["lettres"+wn],e+.52*n-f/2,a(1083)+c+.2255*n-f/4,f,f/2),i.restore()}function gd(){let i=Dt(1024,595),e=i.getContext("2d");return jn(e,0,0,1024,{h:595}),jt(i)}var Nv=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function Uv(i,e,t,n,r){i.save(),i.translate(e,t),i.fillStyle=gn,i.fillRect(0,0,n,r),i.fillStyle=wn,i.textBaseline="alphabetic",i.font=`italic 700 ${n*.17}px "BK"`,i.fillText("COMPOSITION",n*.06,r*.13),i.fillText("BADDIE",n*.06,r*.245),i.font=`700 ${n*.07}px "BK"`,i.fillText("\xAE",n*.47,r*.18),Lc(i,n*.56,r*.165,n*.3,r*.08,wn),i.fillRect(n*.06,r*.28,n*.88,r*.008),i.font=`600 ${n*.096}px "BK"`,Nv.forEach(([s,o],a)=>{let l=r*(.36+a*.085);i.textAlign="left",i.fillText(s,n*.06,l),i.textAlign="right",i.fillText(o+" %",n*.94,l),i.textAlign="left";let c=n*.09+i.measureText(s).width,f=n*.78;for(let u=c;u<f;u+=n*.025)i.fillRect(u,l-2,n*.01,2)}),i.fillRect(n*.06,r*.8,n*.88,r*.14),i.fillStyle=gn,i.font=`italic 700 ${n*.115}px "BK"`,i.fillText("100 % BADDIE",n*.1,r*.9),Lc(i,n*.74,r*.83,n*.16,r*.08,gn),i.restore()}function Lc(i,e,t,n,r,s,o=4){i.fillStyle=s;let a=n/o;for(let l=0;l<o;l++)i.beginPath(),i.moveTo(e+l*a+r*.5,t),i.lineTo(e+l*a+r*.5+a*.55,t),i.lineTo(e+l*a+a*.55,t+r),i.lineTo(e+l*a,t+r),i.fill()}function Fv(i,e,t,n,r){i.fillStyle=gn,i.fillRect(e,t,n,r),i.fillStyle=wn;let s=Dv(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+s()*n*.022;i.fillRect(o,t+r*.1,a,r*.8),o+=a+1.5+s()*n*.02}}var Bv={rouge:dd,noir:"#171516",denim:"#5f7f9c",creme:gn};function xd(){let i=Dt(322,512);return i.getContext("2d").drawImage(qn.couronne,0,0,322,512),jt(i)}function vd(i){return zv("can"+Ov(i),()=>{let n=Dt(1792,1024),r=n.getContext("2d"),s=Bv[i.fond]||i.fond||dd,o=622;r.fillStyle=s,r.fillRect(0,0,1792,1024),r.fillStyle=wn,r.fillRect(0,o,1792,1024-o),r.textBaseline="alphabetic";let a=448;if(i.image){let c=i._img,f=Math.min(600/c.width,560/c.height);r.drawImage(c,a-c.width*f/2,o-c.height*f,c.width*f,c.height*f)}else r.save(),r.beginPath(),r.rect(0,0,1792,o),r.clip(),Qr(r,a-282,o-655,564),r.restore();r.fillStyle=gn,r.fillRect(a-262,o+26,524,266),r.drawImage(qn["lettres"+wn],a-240,o+39,480,240),r.fillStyle=wn,r.font='600 26px "BK"',r.fillText("\xAE",a+230,o+64),Uv(r,1100,84,374,500),r.save(),r.translate(1287,o+24),r.scale(1.12,1.12),r.translate(-1287,-o-24);let l=1115;r.strokeStyle=gn,r.lineWidth=3,r.strokeRect(l-14,o+20,372,214),r.fillStyle=gn,r.fillRect(l-8,o+72,360,156),r.font='italic 700 34px "BK"',r.fillText("EFFETS SECONDAIRES*",l+32,o+58),Lc(r,l+290,o+32,56,26,gn,3),r.beginPath(),r.moveTo(l+18,o+28),r.lineTo(l+2,o+50),r.lineTo(l+11,o+50),r.lineTo(l+6,o+64),r.lineTo(l+22,o+43),r.lineTo(l+13,o+43),r.fill(),r.fillStyle=wn,r.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,f)=>{r.fillRect(l,o+84+f*25,9,9),r.fillText(c,l+16,o+94+f*25)}),r.fillRect(l+234,o+80,2,94),r.textAlign="center",r.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,f)=>r.fillText(c,l+294,o+136+f*18)),r.strokeStyle=wn,r.lineWidth=3,r.beginPath(),r.moveTo(l+294,o+82),r.lineTo(l+316,o+116),r.lineTo(l+272,o+116),r.closePath(),r.stroke(),r.fillText("!",l+294,o+112),r.textAlign="left",r.fillRect(l,o+182,344,2),r.font='600 16px "BK"',r.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),r.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),r.fillStyle=gn,r.font='600 42px "BK"',r.fillText("330 ml \u212E",l-8,o+306),Fv(r,l+180,o+248,176,92),r.restore();for(let c of[0,896]){let f=c+(c?72:1674);r.save(),r.translate(f,0),r.fillStyle=gn,r.fillRect(-58,142,116,556),r.translate(0,698),r.rotate(-Math.PI/2),r.fillStyle=wn,r.textBaseline="middle",r.font='600 106px "BK"',r.fillText("BADDIES KILL",20,4,478),r.font='600 34px "BK"',r.fillText("\xAE",508,-34),r.restore(),r.save(),r.translate(f,714),Lc(r,-76,0,112,100,gn,3),r.restore()}return jt(n)})}var Ov=i=>i.id+"|"+i.fond+"|"+i.nom+"|"+(i.court||"")+"|"+(i.image?i.image.length:0);function zv(i,e){return yu.has(i)||yu.set(i,e()),yu.get(i)}function yd(){let i=Dt(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),jt(i)}var _u=["violet","rouge","bleu"];async function _d(){if(!window.stickerBK)throw Error("Stickers indisponibles");let i=await Promise.all(_u.map(M=>window.stickerBK(M))),e=i[0].width/i[0].height,t=1,n=.032,r=new Zn,s=e/2,o=t/2;r.moveTo(-s+n,-o),r.lineTo(s-n,-o),r.quadraticCurveTo(s,-o,s,-o+n),r.lineTo(s,o-n),r.quadraticCurveTo(s,o,s-n,o),r.lineTo(-s+n,o),r.quadraticCurveTo(-s,o,-s,o-n),r.lineTo(-s,-o+n),r.quadraticCurveTo(-s,-o,-s+n,-o);let a=new Oo(r,8),{position:l,uv:c}=a.attributes;for(let M=0;M<l.count;M++)c.setXY(M,l.getX(M)/e+.5,l.getY(M)/t+.5);let f=a.clone().rotateY(Math.PI);a.translate(0,0,.0012),f.translate(0,0,-.0012);let u=840,h=Math.round(u/e),d=[["SUR LE FRIGO","DE TON EX."],["L\xC0 O\xD9 C\u2019EST","INTERDIT."],["DANS LE DOS","DE TON CHEF."]],p=["#8a2a94","#d40a12","#0a5fa6"],x=_u.map((M,T)=>{let b=Dt(u,h),_=b.getContext("2d"),y=(w,E,A,C,F,P,O="left",D="BK")=>{_.fillStyle=F,_.textAlign=O,_.font="700 "+C+'px "'+D+'"',_.fillText(w,E,A,P)};_.fillStyle="#f4f0e6",_.fillRect(0,0,u,h),_.save(),_.rotate(-.42),_.globalAlpha=.13;for(let w=-4;w<26;w++)for(let E=-3;E<6;E++)y("BADDIES KILL  971200",E*330+w%2*165,w*62,34,"#17131a");_.restore(),_.fillStyle="#121014",_.fillRect(46,h*.055,u-92,h*.4),_.fillStyle="#f4f0e6",_.fillRect(64,h*.055+18,u-128,h*.4-36);let v=h*.055;y("\xC0 COLLER",u/2,v+h*.128,h*.098,"#121014",u-170,"center"),y(d[T][0],u/2,v+h*.236,h*.098,"#121014",u-170,"center"),y(d[T][1],u/2,v+h*.344,h*.098,p[T],u-170,"center"),_.strokeStyle="#a9a294",_.lineWidth=3,_.beginPath(),_.moveTo(0,h*.535),_.bezierCurveTo(u*.3,h*.505,u*.62,h*.565,u,h*.53),_.stroke(),_.strokeStyle="#ffffff",_.lineWidth=2,_.beginPath(),_.moveTo(0,h*.535+4),_.bezierCurveTo(u*.3,h*.505+4,u*.62,h*.565+4,u,h*.53+4),_.stroke(),y("MODE D\u2019EMPLOI",60,h*.628,h*.043,p[T],u*.7),["1.  Choisis le mauvais endroit.","2.  Colle.","3.  Nie tout."].forEach((w,E)=>y(w,60,h*.682+E*h*.047,h*.036,"#121014",u-240,"left","Arial"));let S=Ot("couronne");if(S){let w=Dt(150,238),E=w.getContext("2d");E.drawImage(S,0,0,150,238),E.globalCompositeOperation="source-in",E.fillStyle=p[T],E.fillRect(0,0,150,238),_.drawImage(w,u-196,h*.605,h*.105,h*.105*238/150)}_.fillStyle="#121014",_.fillRect(60,h*.835,u-120,3);for(let w=60,E=T*7+3;w<330;){E=(E*37+11)%101;let A=2+E%6;_.fillRect(w,h*.858,A,h*.072),w+=A+2+E%5}return y("N\xB0 971200",u-60,h*.892,h*.04,"#121014",300,"right"),y("GEN\xC8VE  \xB7  NON REMBOURSABLE",u-60,h*.928,h*.024,"#121014",360,"right"),new Ht({map:jt(b),roughness:.62,envMapIntensity:.6})}),m=new Mt,g=i.map((M,T)=>{let b=jt(M),_=new Mt;return _.name="Sticker "+_u[T],_.add(new rt(a,new Ht({map:b,emissiveMap:b,emissive:16777215,emissiveIntensity:.16,roughness:.33})),new rt(f,x[T])),m.add(_),_});return{groupe:m,liste:g}}var Md={id:"chips",pose:"face"},ca=.24;function la(i=46,e=48){let t=window.BKchips,n=t.larg.length,r=(u,h)=>{let d=h*(n-1),p=Math.min(n-2,Math.floor(d)),x=d-p;return u[p]*(1-x)+u[p+1]*x},s=[],o=[],a=[],l=[];for(let u=0;u<=i;u++){let h=u/i;l.push(.5-.5*Math.cos(Math.PI*h)*(1-.24*Math.sin(Math.PI*h)**2))}let c=(u,h)=>Math.sin(u*12.7+h*7.1)*Math.sin(u*5.3-h*11.9+1.3);for(let u=0;u<=i;u++){let h=l[u],d=(.5-h)*t.h/923,p=r(t.larg,h),x=r(t.ep,h),m=Math.min(1,Math.max(0,(Math.min(h,1-h)-.052)/.05));for(let g=0;g<e;g++){let M=2*Math.PI*g/e,T=Math.cos(M),b=Math.sin(M),y=p*Math.sign(T)*Math.abs(T)**.8,v=x*Math.sign(b)*Math.abs(b)**.86;o.push(y,d,Math.sign(b)*(Math.abs(b)<.02?0:1));let S=1-Math.min(1,Math.min(h,1-h)/.34),w=Math.sin(y*58+Math.sign(d)*3)*.0075+Math.sin(y*31-d*22)*.006;v+=Math.sign(b)*Math.abs(b)**.5*m*(S**1.5*w+.0045*c(y*2.2,d*1.6)),v+=(1-m)*.006*Math.sin(y*21+(h<.5?0:2)),s.push(y,d,v)}}for(let u=0;u<i;u++)for(let h=0;h<e;h++){let d=u*e+h,p=u*e+(h+1)%e;a.push(d,p,d+e,p,p+e,d+e)}let f=new it;return f.setAttribute("position",new Ye(s,3)),f.setAttribute("plat",new Ye(o,3)),f.setIndex(a),f.computeVertexNormals(),f.computeBoundingBox(),f.computeBoundingSphere(),f}var aa,Ks,Sd={value:0},bd={value:0};async function Mu(i=!1){let e=window.BKchips;aa||(aa=new Image,aa.src=e.atlas,await aa.decode()),Ks||(Ks=new an(aa),Ks.colorSpace=zt,Ks.anisotropy=8,Ks.needsUpdate=!0);let t=new Ht({map:Ks,roughness:.3,metalness:.1,envMapIntensity:i?.95:.7}),n=r=>{let[s,o,a]=e.zones[r];return"vec3("+[(s+a)/e.l,923/e.l,r==="dos"?299/304:1].map(l=>l.toFixed(6)).join(",")+")"};return t.customProgramCacheKey=()=>"sachet-"+i,t.onBeforeCompile=r=>{r.uniforms.irreel=Sd,r.uniforms.temps=bd,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 plat;varying vec3 vPlat;varying vec3 vNo;varying vec3 vPo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlat=plat;vNo=normal;vPo=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPlat;varying vec3 vNo;varying vec3 vPo;uniform float irreel,temps;`).replace("#include <map_fragment>",`
   {vec3 no=normalize(vNo);float v=1.-(.5-vPlat.y*${(923/e.h).toFixed(6)});
    vec3 F=${n("face")},A=${n("dos")},P=${n("profil")};
    vec2 uf=vec2(F.x+vPlat.x*F.y,v),ua=vec2(A.x-vPlat.x*A.y*A.z,v),up=vec2(P.x-sign(no.x)*vPo.z*P.y,v);
    vec3 cf=texture2D(map,uf).rgb,ca=texture2D(map,ua).rgb,cp=texture2D(map,up).rgb;
    vec3 corps=mix(ca,cf,step(0.,vPo.z));
    float bord=smoothstep(.72,.93,abs(no.x))*smoothstep(.0,.10,.5-abs(vPlat.y)*1.0+.02);
    vec3 c=mix(corps,cp,bord);
    diffuseColor.rgb=c*.94;
    ${i?`// \xAB Je suis qu'un concept \xBB : le film se dissout, il ne reste que le maillage.
    if(irreel>.001){float b=fract(sin(dot(floor(vPo.xy*vec2(74.,58.)),vec2(12.9898,78.233)))*43758.5453),s=irreel*1.25-.25*(vPo.y+.5);if(b<s)discard;diffuseColor.rgb+=vec3(1.1,.05,.02)*smoothstep(.10,.0,b-s);}`:""}}`)},t}async function Td(){let i=new Mt,e=la(92,88),t=new rt(e,await Mu(!0)),n=new Br(new zo(la(30,30)),new pr({color:16722456,transparent:!0,opacity:0,depthWrite:!1}));n.scale.setScalar(.997),n.visible=!1,t.frustumCulled=!1,i.add(t,n);let r=new Vt().setFromObject(t).getSize(new V);return{m:i,pli:{taille:r,preparer(){}},concept(s,o){Sd.value=s,bd.value=o,n.visible=s>.01,n.material.opacity=Math.min(1,s*1.6)*.9,t.visible=s<.995}}}function Dn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new it;l.morphTargetsRelative=a;let c=0;for(let f=0;f<i.length;++f){let u=i[f],h=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=i[h].attributes.position.count}l.setIndex(u)}for(let f in s){let u=Ed(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){let d=[];for(let x=0;x<o[f].length;++x)d.push(o[f][x][h]);let p=Ed(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Ed(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new St(o,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<t;p++){let x=f.getComponent(h,p);a.setComponent(h+u,p,x)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var cn={l:.2,h:.317,p:.072},Xn={l:.364,h:.1175,p:.0728},ha=.364,ua={devant:.735,dos:.655},wd={rouge:"#da080a",bleu:"#0a74c4",violet:"#a236ac"},Zs=2048,fa={face:[0,0,2048,662],dessus:[0,672,2048,410],bout:[0,1094,410,662],uniEtui:[8,1772,392,96],paquet:[424,1094,592,938],droite:[1030,1094,213,938],gauche:[1256,1094,213,938],fond:[1484,1094,556,200],uni:[1484,1310,556,200],interieur:[1484,1526,556,240],collerette:[1484,1782,556,240]},Dc=(i,e,t)=>{let[n,r,s,o]=fa[i];return[(n+1.5+e*(s-3))/Zs,1-(r+1.5+(1-t)*(o-3))/Zs]};function Ad(i,e,t,n,r){let s=[],o=[],a=[],l=i/2,c=e/2,f=t/2,u=[[[1,0,0],[0,0,-1],[0,1,0],t,e],[[-1,0,0],[0,0,1],[0,1,0],t,e],[[0,1,0],[1,0,0],[0,0,-1],i,t],[[0,-1,0],[1,0,0],[0,0,1],i,t],[[0,0,1],[1,0,0],[0,1,0],i,e],[[0,0,-1],[-1,0,0],[0,1,0],i,e]],h=[];u.forEach(([p,x,m,g,M],T)=>{let b=s.length/3,_=p[0]?l:p[1]?c:f,y=[-1,-1,1,1],v=[0,1,1,0];for(let S=0;S<4;S++)for(let w=0;w<4;w++){let E=y[w],A=y[S],C=1-v[w],F=1-v[S],P=E*(g/2-(C?n*.293:n)),O=A*(M/2-(F?n*.293:n)),D=_-(C||F?n*.293:0);for(let L=0;L<3;L++)s.push(p[L]*D+x[L]*P+m[L]*O);let N=[0,1,2].map(L=>p[L]+x[L]*E*(C?1:0)+m[L]*A*(F?1:0)),X=Math.hypot(...N);h.push(N[0]/X,N[1]/X,N[2]/X),o.push(...Dc(r[T],P/g+.5,O/M+.5))}for(let S=0;S<3;S++)for(let w=0;w<3;w++){let E=b+S*4+w;a.push(E,E+1,E+5,E,E+5,E+4)}});let d=new it;return d.setAttribute("position",new Ye(s,3)),d.setAttribute("normal",new Ye(h,3)),d.setAttribute("uv",new Ye(o,2)),d.setIndex(a),d.userData.emballage=!0,d}var Rd=()=>Ad(Xn.l,Xn.h,Xn.p,.0022,["bout","bout","dessus","uniEtui","face","face"]),Cd=()=>Ad(cn.l,cn.h,cn.p,.0035,["droite","gauche","uni","fond","paquet","paquet"]);function Id(){let{l:i,h:e,p:t}=Xn,n=(s,o,a,l,c,f,u,h=1)=>{let d=new At(c,f),p=new Je().makeBasis(new V(...o),new V(...a),new V(...s));p.setPosition(...l);let x=d.attributes.uv;for(let m=0;m<4;m++)x.setXY(m,...Dc(u,x.getX(m),x.getY(m)));return d.applyMatrix4(p)},r={gauche:n([-1,0,0],[0,0,1],[0,1,0],[-i/2,0,0],t,e,"bout"),dessus:n([0,1,0],[1,0,0],[0,0,-1],[0,e/2,0],i,t,"dessus"),dessous:n([0,-1,0],[1,0,0],[0,0,1],[0,-e/2,0],i,t,"uniEtui"),avant:n([0,0,1],[1,0,0],[0,1,0],[0,0,t/2],i,e,"face"),dos:n([0,0,-1],[-1,0,0],[0,1,0],[0,0,-t/2],i,e,"face"),droite:n([1,0,0],[0,0,-1],[0,1,0],[i/2,0,0],t,e,"bout")};return{fourreau:Dn([r.gauche,r.dessus,r.dessous,r.avant,r.dos]),bout:r.droite}}function Pd(){let{l:i,h:e,p:t}=cn,n=i/2,r=e/2,s=t/2,o=e*(ua.devant-.5),a=e*(ua.dos-.5),l=()=>{let P=[],O=[],D=[];return{poly(N,X,L){let z=P.length/3;N.forEach((U,H)=>{P.push(...U),O.push(...Dc(X,...L[H]))});for(let U=1;U<N.length-1;U++)D.push(z,z+U,z+U+1)},fin(){let N=new it;return N.setAttribute("position",new Ye(P,3)),N.setAttribute("uv",new Ye(O,2)),N.setIndex(D),N.computeVertexNormals(),N}}},c=P=>P/e+.5,f=P=>P/t+.5;function u(P){let O=l(),D=P?-r:o,N=P?o:r,X=P?-r:a,L=P?a:r;O.poly([[-n,D,s],[n,D,s],[n,N,s],[-n,N,s]],"paquet",[[0,c(D)],[1,c(D)],[1,c(N)],[0,c(N)]]),O.poly([[n,X,-s],[-n,X,-s],[-n,L,-s],[n,L,-s]],"paquet",[[0,c(X)],[1,c(X)],[1,c(L)],[0,c(L)]]),O.poly([[n,D,s],[n,X,-s],[n,L,-s],[n,N,s]],"droite",[[0,c(D)],[1,c(X)],[1,c(L)],[0,c(N)]]),O.poly([[-n,X,-s],[-n,D,s],[-n,N,s],[-n,L,-s]],"gauche",[[0,c(X)],[1,c(D)],[1,c(N)],[0,c(L)]]),P?O.poly([[-n,-r,-s],[n,-r,-s],[n,-r,s],[-n,-r,s]],"fond",[[0,1],[1,1],[1,0],[0,0]].map(([ce,ue])=>[ce,1-ue])):O.poly([[-n,r,s],[n,r,s],[n,r,-s],[-n,r,-s]],"uni",[[0,0],[1,0],[1,1],[0,1]]);let z=.0022,U=n-z,H=s-z,ee=[[0,0],[1,0],[1,1],[0,1]],k=P?-r+z:0,fe=P?-r+z:o,xe=P?o:r-z,W=P?-r+z:a,j=P?a:r-z;O.poly([[U,fe,H],[-U,fe,H],[-U,xe,H],[U,xe,H]],"interieur",ee),O.poly([[-U,W,-H],[U,W,-H],[U,j,-H],[-U,j,-H]],"interieur",ee),O.poly([[U,W,-H],[U,fe,H],[U,xe,H],[U,j,-H]],"interieur",ee),O.poly([[-U,fe,H],[-U,W,-H],[-U,j,-H],[-U,xe,H]],"interieur",ee),P||O.poly([[-U,r-z,-H],[U,r-z,-H],[U,r-z,H],[-U,r-z,H]],"interieur",ee);let $=(ce,ue,Y,J)=>O.poly(P?[ce,ue,Y,J]:[J,Y,ue,ce],"interieur",ee),ae=P?N:D,re=P?L:X;return $([-n,ae,s],[n,ae,s],[U,ae,H],[-U,ae,H]),$([n,ae,s],[n,re,-s],[U,re,-H],[U,ae,H]),$([n,re,-s],[-n,re,-s],[-U,re,-H],[U,re,-H]),$([-n,re,-s],[-n,ae,s],[-U,ae,H],[-U,re,-H]),O.fin()}let h=u(!0),d=u(!1).translate(0,-a,s),p=l(),x=.0048,m=n-x,g=s-x,M=r-.017,T=o+e*.028,b=i*.135,_=e*.022,y=o-e*.12,v=[[0,0],[1,0],[1,1],[0,1]],S=[[-m,y],[m,y],[m,M-_],[m-_,M],[m-b+_*.6,M],[m-b,M-_],[m-b,T+_],[m-b-_,T],[-m+b+_,T],[-m+b,T+_],[-m+b,M-_],[-m+b-_*.6,M],[-m+_,M],[-m,M-_]],w=new Zn(S.map(P=>new Ne(...P))),E=new Li(w,{depth:.0016,bevelEnabled:!1});E.clearGroups();let A=E.attributes.uv;for(let P=0;P<A.count;P++)A.setXY(P,...Dc("collerette",.5,.5));E.translate(0,0,g-.0016);let C=P=>P.index?P.toNonIndexed():P,F=Dn([C(E)]);for(let P of[-1,1])for(let O of[1,-1]){let D=m-(O<0?.0016:0),N=[[P*D,y,g],[P*D,y,-g],[P*D,M-.012,-g],[P*D,M-_,g]];p.poly(P*O>0?N:N.slice().reverse(),"collerette",v)}return{corps:h,couvercle:d,collerette:Dn([F,C(p.fin())]),charniere:[0,a,-s],lignes:{yf:o,yb:a,creux:T}}}var kv={bleu:[0,.655],violet:[.022,.735]},Gv={bleu:"#0075c9",violet:"#af37af"},Vv=(i,e)=>e&&Gv[i]||wd[i];function Ld(i,e){let t=i==="rouge"&&!matchMedia("(pointer:coarse)").matches?1:.5,n=Dt(Zs*t,Zs*t),r=n.getContext("2d");r.scale(t,t),r.imageSmoothingQuality="high";let s=Vv(i,e),o="#0d0b0c",a=(x,m,g,M,T)=>{r.fillStyle=T,r.fillRect(x,m,g,M)};a(0,0,Zs,Zs,s);let l=(x,m)=>{let[g,M,T,b]=fa[x];r.save(),r.translate(g,M),r.beginPath(),r.rect(0,0,T,b),r.clip(),a(0,0,T,b,s),m?.(T,b),r.restore()};function c(x,m,g,M,T,b=.3){if(r.save(),r.beginPath(),r.rect(x,m,g,M),r.clip(),i==="rouge"||!e){let _=Ot("portrait"),y=g*_.height/_.width;r.drawImage(_,x,m+T-y*.23,g,y)}else{let[_,y]=kv[i],v=(y-_)*e.height,S=g*v/e.width;r.drawImage(e,0,_*e.height,e.width,v,x,m+Math.min(0,(M-S)*b),g,S)}r.restore()}function f(x,m,g,M,T){a(x,m,g,M,o),a(x+T,m+T,g-2*T,M-2*T,gn);let b=Math.min((g-2*T)*.88,(M-2*T)*.86*2);r.drawImage(Ot("lettres"+wn),x+(g-b)/2,m+(M-b/2)/2,b,b/2)}let u=Ot("cartouche"),h=Ot("cartouche-bout"),d=.4455;l("face",(x,m)=>{u?r.drawImage(u,0,0,x,m):(c(0,0,x*d,m,20),f(x*d,0,x*(1-d),m,26)),i!=="rouge"&&e&&(a(0,0,x*d,m,s),c(0,0,x*d,m,0,.22))}),l("bout",(x,m)=>{h?r.drawImage(h,0,0,x,m):(c(0,0,x,m*.63,16),f(0,m*.63,x,m*.37,12)),i!=="rouge"&&e&&(a(0,0,x,m*.63,s),c(0,0,x,m*.63,0,.3))}),l("dessus",(x,m)=>{let g=x*.272,M=m*.76;if(u?(a((x-g)/2,(m-M)/2,g,M,o),r.drawImage(u,u.width*.4635,u.height*.045,u.width*.522,u.height*.91,(x-g)/2+9,(m-M)/2+9,g-18,M-18)):f((x-g)/2,(m-M)/2,g,M,9),i==="rouge"){let T=Ot("portrait"),b=x*.375,_=b*T.height/T.width;r.save(),r.beginPath(),r.rect(0,m-36,x*d,36),r.clip(),r.drawImage(T,x*.055,m-36-_*.188,b,_),r.restore()}}),l("uniEtui"),l("uni"),l("paquet",(x,m)=>{i!=="rouge"&&e?r.drawImage(e,0,e.height*.045,e.width,e.height*.955,0,0,x,m):oa(r,0,0,x,m);let g=m*(1-ua.devant);a(0,g-1.4,x,2.2,"#0009"),a(0,g+.8,x,1.4,"#ffffff3d")});for(let[x,m]of[["droite",["Une seule baddie","peut mener \xE0 une","addiction s\xE9v\xE8re"]],["gauche",["Fr\xE9quenter une baddie","peut d\xE9clencher une","calvitie pr\xE9coce"]]])l(x,(g,M)=>{let T=M*.7;a(0,T,g,M-T,o),a(8,T+13,g-16,M-T-26,"#f8f6f0"),r.save(),r.translate(g/2,T+(M-T)/2),r.rotate(-Math.PI/2),r.fillStyle=o,r.textAlign="center",r.textBaseline="middle",r.font="700 45px BK",m.forEach((y,v)=>r.fillText(y,0,(v-1)*51,M-T-50)),r.restore(),r.strokeStyle="#0008",r.lineWidth=2,r.beginPath();let b=M*(1-ua.devant),_=M*(1-ua.dos);x==="droite"?(r.moveTo(0,b),r.lineTo(g,_)):(r.moveTo(0,_),r.lineTo(g,b)),r.stroke()});l("fond",(x,m)=>{a(0,0,x,m,o),r.fillStyle="#fff",r.textAlign="center",r.font="700 47px BK",r.fillText("World Kultur\u2122",x*.32,74),r.font="700 34px BK",r.fillText("x",x*.32,112),r.font="700 45px BK",r.fillText("oSe",x*.32,158);let g=Ot("couronne");if(g){let M=Dt(g.width,g.height),T=M.getContext("2d");T.drawImage(g,0,0),T.globalCompositeOperation="source-in",T.fillStyle=wd.rouge,T.fillRect(0,0,M.width,M.height);let b=m*.7;r.drawImage(M,x*.72,m*.15,b*g.width/g.height,b)}});{let[x,m,g,M]=fa.interieur;a(x,m,g,M,"#ece6da")}{let[x,m,g,M]=fa.collerette;a(x,m,g,M,i==="rouge"?"#c40a0d":s)}r.globalAlpha=.24;for(let x of["paquet","droite","gauche","uni","fond"]){let[m,g,M,T]=fa[x];r.strokeStyle="#fff",r.lineWidth=2.2,r.strokeRect(m+2,g+2,M-4,T-4)}r.globalAlpha=1;let p=Ec(n,{aniso:8});return new Ht({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.16,roughness:.42,metalness:0,envMapIntensity:.7})}function Dd(){let t=Dt(1024,256),n=t.getContext("2d");n.fillStyle="#f3c91a",n.fillRect(0,0,1024,256),n.fillStyle="#100e0f",n.save(),n.beginPath(),n.rect(0,0,1024,256),n.clip();for(let s of[0,222])for(let o=-60;o<1084;o+=64)n.beginPath(),n.moveTo(o,s+34),n.lineTo(o+32,s+34),n.lineTo(o+66,s),n.lineTo(o+34,s),n.fill();n.restore(),n.font="700 176px BK",n.textAlign="center",n.textBaseline="middle";for(let s of[1024*.25,1024*.75])n.fillText("SOON",s,256/2+6,430);let r=Ec(t,{aniso:8});return r.wrapS=on,new Ht({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.2,roughness:.5,side:Rt})}var Ei={r:.036,h:.15};function da(i=16){let{r:e,h:t}=Ei,n=f=>f*t,r=new Jt([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([f,u])=>new Ne(f,n(u))),i),s=r.attributes.uv,o=r.attributes.position;for(let f=0;f<s.count;f++)s.setXY(f,s.getX(f),wt.clamp((o.getY(f)/t-.045)/.9,0,1));let a=f=>new Jt(f.map(([u,h])=>new Ne(u,n(h))),i),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:r,metal:Dn([l,c])}}var Nd=i=>{let e=vd(i);return new Ht({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var $s=Math.PI/2,nr=wt.smoothstep;function zi(i,e=0,t=0,n=0){let r=new Mt;return r.position.set(e,t,n),i.add(r),r}function di(i,e,t,n=0,r=0,s=0){let o=new rt(e,t);return o.position.set(n,r,s),i.add(o),o}var ns=(i,e=.65,t=0,n={})=>new Ht({color:i,roughness:e,metalness:t,...n}),Nc;function Hv(){if(Nc)return Nc;let i=345,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let s=0;s<n.length;s++)n[s]=238+17*e();for(let s=0;s<16384;s++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let r=new dn(n,t,t,Ui);return r.generateMipmaps=!0,r.minFilter=Yt,r.magFilter=Ut,r.wrapS=r.wrapT=on,r.needsUpdate=!0,Nc=ns(16777215,.82,.018,{vertexColors:!0,bumpMap:r,bumpScale:.0026,side:Rt}),Nc}function bu(i){let e=[];function t(s,o,a=0){let l=new lt(o),c=s.attributes.position,f=s.attributes.uv,u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-f.getY(h));u[3*h]=d*l.r,u[3*h+1]=d*l.g,u[3*h+2]=d*l.b}s.setAttribute("color",new St(u,3)),e.push(s)}function n(s,o,a,l,c,f,u,h=0,d=0,p=0,x=0){let m=new $t(l,c,f);m.rotateX(d),m.rotateY(p),m.rotateZ(x),m.translate(s,o,a),t(m,u,h)}function r(){di(i,Dn(e),Hv())}return{ajouterPli:t,panneau:n,terminer:r}}var es;function Ud(i){es??=Pd();let e=new Mt,{l:t,h:n,p:r}=cn,[s,o,a]=es.charniere;di(e,es.corps,i.mat),di(e,es.collerette,i.mat);let l=zi(e,s,o,a);di(l,es.couvercle,i.mat);let c=bu(e);c.panneau(0,o,a+4e-4,t-.006,.0024,.0012,15986146,.1),c.terminer();let f=di(e,new At(t-.012,r-.012).rotateX(-$s),ns(1774098,.95),0,es.lignes.yf-n*.3,0);f.name="fond";let u=zi(e,0,es.lignes.creux-.012,0);return{root:e,largeur:t,hauteur:n,ancrage:u,animer(h){l.rotation.x=-1.93*nr(h,0,.88)+.07*nr(h,.87,1)}}}var Su;function Fd(i){Su??=Id();let e=new Mt,{l:t,h:n,p:r}=Xn,s=r/2,o=n/2,a=zi(e),l=zi(e);di(a,Su.fourreau,i.mat),di(l,Su.bout,i.mat);let c=bu(a),f=bu(l),u=13286823,h=15327697;for(let g of[-1,1]){c.panneau(0,0,g*(s-.0013),t-9e-4,n-.001,.0018,u,.56),c.panneau(0,g*(o-.0013),0,t-9e-4,.0018,r-.0044,u,.6),f.panneau(0,-.006,g*(s-.0052),.354,.096,.0034,h,.21),f.panneau(0,.0424,g*(s-.006),.353,.0022,.0046,16183260);for(let M of[-.169,.169])f.panneau(M,-.007,g*(s-.0073),.012,.09,.0011,13813685,.32)}f.panneau(0,-o+.0045,0,.357,.0045,r-.01,13682871),f.panneau(-.174,-.006,0,.004,.096,r-.012,12827042,.36),f.panneau(.179,0,0,.005,n-.006,r-.006,15195594,.22);let d=r-.016,p=new At(.349,d+.05,70,22),x=p.attributes.position;for(let g=0;g<x.count;g++){let M=x.getX(g),T=-x.getY(g),b=Math.abs(T),_=d/2,y=Math.sign(T)*Math.min(b,_),v=Math.max(0,b-_),S=.0016*Math.sin(171*M+63*T)+.0011*Math.sin(365*M-165*T)+9e-4*Math.sin(97*M+240*T);x.setXYZ(g,M,-o+.0085+v*1.5+S*(v>0?.5:1)+.004*Math.max(0,Math.abs(M)-.155)*30,y*(1-.05*v*20)+(v>0?-Math.sign(T)*(.0014+Math.abs(S)):0))}p.computeVertexNormals(),di(l,p,ns(1512730,.62,.02,{side:Rt,envMapIntensity:.8})),c.terminer(),f.terminer();let m=zi(l,0,-.004,0);return{root:e,largeur:t,hauteur:n,ancrage:m,animer(g){let M=nr(g,0,1);a.position.x=-.182*M,l.position.x=.166*M}}}function Wv(i,e,t){let n=new Li(i,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-$s),n}function pa(i,e=80){return new Jt(i.map(([t,n])=>new Ne(.001*t,.001*n)),e)}function Er(i,e,t){return new En(i*.001,e*.001,7,80).rotateX(-$s).translate(0,t*.001,0)}function wr(i,e,...t){let n=Dn(t);n.clearGroups(),di(i,n,e)}function qv(){let i=new Zn;i.moveTo(-.0038,6e-4),i.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),i.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),i.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),i.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),i.closePath();let e=new Pi;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new Pi;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),i.holes.push(e,t),Wv(i,74e-5,39e-5)}function ts(i,e,t,n,r,s=24){return new Lt(.001*i,.001*i,.001*e,s).rotateZ($s).translate(.001*t,.001*n,.001*r)}function Bd(i){let e=new Mt,t=da(80),n=-Ei.h/2,r=Ei.h*.955+n,s=ns(12172997,.37,.67),o=ns(15000806,.23,.69),a=ns(4737361,.37,.62);di(e,t.corps,i.mat,0,n,0).rotation.y=-$s;let l=pa([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=pa([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),f=pa([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),u=f.attributes.position,h=[];for(let _=0;_<u.count;_++){let y=.032+.37*nr(u.getY(_),.029,.07);h.push(.85*y,.93*y,y)}f.setAttribute("color",new Ye(h,3)),di(e,f,ns(10921901,.53,.42,{vertexColors:!0})),wr(e,s,c,l),wr(e,o,Er(29.72,.14,71.98),Er(27.91,.09,73.46)),wr(e,a,Er(29.64,.15,70.26),Er(25.97,.265,69.87));let d=zi(e);d.rotation.y=-.94,wr(d,o,ts(.89,9,0,73.78,-27.58),ts(1.13,2,-3.45,73.78,-27.58),ts(1.13,2,3.45,73.78,-27.58));let p=zi(d,0,.07378,-.02758),x=zi(p,0,-.00285,.02758),m=new $t(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);wr(p,s,m,ts(1.08,4.76,0,0,0));let g=pa([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);wr(x,s,g),wr(x,o,Er(25.41,.2,-.01),Er(20.64,.09,.13),Er(15.82,.14,-.59),Er(13.13,.14,-.59),pa([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),ts(.97,7.53,0,1.59,15.9));let M=zi(x,0,.00159,.0159);di(M,qv(),o);let T=new En(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-$s).translate(0,77e-5,-.0169);wr(M,s,T,ts(1.08,1.72,-2.61,0,0),ts(1.08,1.72,2.61,0,0));let b=zi(e,0,r,0);return{root:e,largeur:Ei.r*2,hauteur:Ei.h,ancrage:b,animer(_){M.rotation.x=1.025*nr(_,0,.264)-.936*nr(_,.31,.89),p.rotation.x=-.088*nr(_,.115,.22)-2.483*nr(_,.205,.917)+.062*nr(_,.905,1)}}}var{smoothstep:Od,lerp:Js}=wt,Xv={pack:Ud,case:Fd,can:Bd};function ma(i,e){let t=new Ci,n=new sn(42,1,.012,70);t.environment=i.scene.environment,t.environmentIntensity=.49,t.add(new Ni(16775927,13751520,.74));for(let[S,w,E,A]of[[3,3.1,5.2,1.72],[-3,1,2,.6],[-2,3,-2,1.75]]){let C=new yr(16776699,A);C.position.set(S,w,E),t.add(C)}let r=new Mt;t.add(r);let s=new Map,o=new Map,a=new Map,l,c,f,u,h=null,d=null,p=S=>S.type==="mur"||S.type==="chips",x=new Mt,m=new V,g=new Wt,M=new V,T=new Wt,b=new Gt,_=S=>{let w=S.produit.modele||S.produit.id;return w==="stickers"||w==="chips"?w:w+(S.type==="mur"?"/cintre":"/porte")};async function y(S){let[w,E]=S.split("/"),A=await Ys(w,E);o.set(S,{m:A,pli:vu(A)})}let v={scene:t,camera:n,voile:0,neuf:!1,foyer:new V(.35,.5,1.7),haute(S){let w=_(S);return a.has(w)||a.set(w,(w==="stickers"?_d().then(E=>{h=E}):w==="chips"?Td().then(E=>{d=E,o.set(w,E)}):y(w)).then(()=>{v.neuf=!0}).catch(()=>a.delete(w))),a.get(w)},installer(S){l=S;let w=S.type+"/"+S.style+"/"+S.code;if(c=null,r.position.set(0,0,0),r.scale.setScalar(1),r.quaternion.identity(),p(S)||(s.has(w)||s.set(w,Xv[S.type](S,i)),c=s.get(w),r.add(c.root)),S.type==="pack"){u=null,f=h?.groupe||x,f.visible=!0,r.add(f),v.cadrer();return}if(S.type==="chips"){({m:f,pli:u}=d||{m:x,pli:{taille:new V(1,1,1),preparer(){}}}),d?.concept(0,0),r.add(f),v.cadrer();return}let E=_(S);if(!o.has(E)&&!o.has(S.modele)){let A=S.modele.clone();A.position.set(0,0,0),A.rotation.set(0,0,0),A.scale.setScalar(1),A.traverse(C=>{C.isMesh&&(C.material=i.portant.matieres[S.produit.modele])}),o.set(S.modele,{m:A,pli:vu(A)})}({m:f,pli:u}=o.get(E)||o.get(S.modele)),r.add(f),v.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let S=new Je().multiplyMatrices(e.matrixWorldInverse,l.matrice);l.type==="can"&&S.multiply(new Je().makeRotationY(Math.PI*.5)),S.decompose(m,g,M)},rendre({vol:S,geste:w,angle:E,tilt:A,zone:C,sansBoite:F=0,rangs:P,lecture:O=0,concept:D=0,secousse:N=0}){let X=2*Math.tan(e.fov*Math.PI/360),L=(C.x+C.width*.5)/innerWidth-.5,z=.5-(C.y+C.height*.5)/innerHeight,U=Od(S,0,1),H=l.produit.pose==="dos",ee=Js(X,.43,U),k=ee*n.aspect,fe=ee*C.height/innerHeight,xe=k*C.width/innerWidth;n.fov=Math.atan(ee*.5)*360/Math.PI,n.updateProjectionMatrix();let W=Math.max(.01,-m.z)*X/ee;if(v.voile=U*.995,v.foyer.set(L+.5,z+.5,n.aspect),p(l)){l.type==="chips"&&d&&f!==d.m&&(r.remove(f),{m:f,pli:u}=d,r.add(f)),l.type==="chips"&&d?.concept(D,performance.now()/1e3);let $=Math.min(fe*(C.width<C.height?.71:.758)/u.taille.y,xe*.839/u.taille.x);if(f.visible=!0,u.preparer(1,H,!1),f.position.set(Js(m.x/W,L*k,U),Js(m.y/W,z*ee+.035*fe,U)+.042*ee*Math.sin(U*Math.PI),-1),f.scale.setScalar(Js(M.x/W,$,U)*(1+O*.72)*(1-N*.025)),O){let ae=$*1.72*O;f.position.x+=.118*ae,f.position.y-=.165*ae}T.setFromEuler(b.set(-.04+A,(H?Math.PI:0)+E,N*.07*Math.sin(performance.now()*.045),"YXZ")),f.quaternion.copy(g).slerp(T,U);return}if(l.type==="pack"&&h&&f!==h.groupe&&(r.remove(f),f=h.groupe,f.visible=!0,r.add(f)),w<.2&&l.type!=="pack"){let $=_(l);o.has($)&&f!==o.get($).m&&(r.remove(f),{m:f,pli:u}=o.get($),r.add(f))}let j=Math.min(xe*.972,fe*.915);if(r.position.set(L*k,z*ee+.022*fe,-1),r.scale.setScalar(j),r.quaternion.identity(),c.root.visible=F<1,l.type!=="pack"?hd({objet:c,type:l.type,piece:f,pli:u,dos:H,t:w,angle:E,tilt:A,profondeur:j}):h&&ud({objet:c,stickers:h.liste,rangs:P,t:w,angle:E,tilt:A,profondeur:j}),F>0){let $=Od(F,0,1);c.root.scale.multiplyScalar(Math.max(.001,1-$)),c.root.position.y-=$*.068,f.position.x*=1-$,f.position.y=Js(f.position.y,.021,$),f.scale.lerp(M.clone().setScalar(.782*(1-f.position.z*j)/Math.max(u.taille.x,u.taille.y)),$)}if(U<1){let $=c.root,ae=M.x/W/$.scale.x;T.copy($.quaternion).invert().premultiply(g);let re=m.clone().divideScalar(W);re.z=-1,re.sub($.position.clone().multiplyScalar(ae).applyQuaternion(T)),r.quaternion.slerp(T,1-U),r.position.lerp(re,1-U),r.position.y+=Math.sin(Math.PI*U)*.047*ee,r.scale.setScalar(Js(ae,j,U))}},preparer(){f.visible=!0;for(let S of h?.liste||[])S.visible=!0},textures(){let S=new Set;return r.traverse(w=>{for(let E of Object.values(w.material||{}))E?.isTexture&&S.add(E)}),S},ranger(){l&&(c&&r.remove(c.root),r.remove(f),l=null,v.voile=0)}};return v}function zd(i){let e=new Mt;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new rt(new mr(o-a,o,48),new bi({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),r=t(.094,.012,16773598),s=0;return e.visible=!1,i.add(e),{placer(o,a){s=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}s+=o;let l=s*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,r.material.opacity=.88}}}var Yv=new Hr(-1,1,1,-1,0,1),Tu=class extends it{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},Kv=new Tu,Uc=class{constructor(e){this._mesh=new rt(Kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function kd(i,e,t,n){let r=new vn(1,1,{type:ln,samples:n?0:2}),s=()=>new vn(1,1,{type:ln,depthBuffer:!1,stencilBuffer:!1}),o=s(),a=s(),l=s(),c=s(),f=new Uc(null),u={value:new Ne},h={value:1},d=(y,v)=>new tn({uniforms:y,fragmentShader:v,depthTest:!1,depthWrite:!1,blending:Qi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:r.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),x=d({src:{value:null},stepUV:{value:new Ne}},`
  uniform sampler2D src;uniform vec2 stepUV;varying vec2 v;
  void main(){
   vec2 s=stepUV;
   vec3 c=texture2D(src,v).rgb*.25;
   c+=(texture2D(src,v+s).rgb+texture2D(src,v-s).rgb
      +texture2D(src,v+vec2(s.x,-s.y)).rgb+texture2D(src,v+vec2(-s.x,s.y)).rgb)*.1875;
   gl_FragColor=vec4(c,1.);
  }`),m=d({src:{value:r.texture},soft:{value:a.texture},halo:{value:c.texture},pixel:u,reveal:h},`
  uniform sampler2D src,soft,halo;uniform vec2 pixel;uniform float reveal;varying vec2 v;
  void main(){
   vec3 base=texture2D(src,v).rgb;
   vec3 low=.25*(texture2D(src,v+vec2(pixel.x,0.)).rgb+texture2D(src,v-vec2(pixel.x,0.)).rgb+
       texture2D(src,v+vec2(0.,pixel.y)).rgb+texture2D(src,v-vec2(0.,pixel.y)).rgb);
   vec3 rgb=base+clamp(.24*(base-low),-.022,.092);
   vec3 core=texture2D(soft,v).rgb, glow=texture2D(halo,v).rgb;
   vec2 dx=vec2(20.*pixel.x,0.);
   vec3 streak=texture2D(soft,v+dx).rgb+texture2D(soft,v-dx).rgb;
   rgb+=.033*core+.058*glow+.006*streak*vec3(.81,.92,1.);
   float l=dot(rgb,vec3(.2126,.7152,.0722));
   vec2 d=v-.5;
   rgb=mix(vec3(l),rgb,.979);
   rgb+=vec3(.003,.005,.009)*(1.-smoothstep(.0,.24,l));
   rgb*=1.-.26*smoothstep(.138,.53,dot(d,d));
   if(reveal<1.){
    float delta=v.x-.26*v.y-mix(-.51,1.4,reveal);
    float shine=exp(-92.*delta*delta);
    rgb*=mix(.48,1.,smoothstep(.05,.81,reveal))+.43*shine;
    rgb+=vec3(.17,.14,.12)*shine*min(1.0,2.*l);
   }
   gl_FragColor=vec4(max(rgb,vec3(.0)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   // Tramage fixe sous le niveau d'un ton 8 bits, sans fourmillement temporel.
   gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)/255.;
  }`),g=null,M=0,T=d({src:{value:null},intensite:{value:0},foyer:{value:new V(.35,.5,1.7)}},`
  uniform sampler2D src;uniform float intensite;uniform vec3 foyer;varying vec2 v;
  void main(){
   vec3 col=texture2D(src,v).rgb;
   float lum=dot(col,vec3(.21,.72,.07));
   vec3 assombri=mix(col,vec3(lum),.58)*.039+vec3(.008,.004,.005);
   // Fond de studio derri\xE8re l'objet : sans lui, le t-shirt noir dispara\xEEt. Rouge d'un c\xF4t\xE9, bleu de l'autre, comme la rue.
   vec2 p=(v-foyer.xy)*vec2(foyer.z,1.);float r=dot(p*vec2(1.,.82),p*vec2(1.,.82));
   float cote=smoothstep(-.42,.42,p.x);
   assombri+=(vec3(.060,.054,.066)+mix(vec3(.034,.0,.004),vec3(.0,.008,.044),cote))*exp(-r*7.5)*(.82+.18*(1.-smoothstep(-.5,.5,p.y)));
   gl_FragColor=vec4(mix(col,assombri,intensite),1.);
  }`);function b(y,v){f.material=y,i.setRenderTarget(v),f.render(i)}function _(y,v,S,w){x.uniforms.src.value=y.texture,x.uniforms.stepUV.value.set(S/y.width,w/y.height),b(x,v)}return{target:r,reveal:h,setSize(y,v){r.setSize(y,v),u.value.set(1/y,1/v);for(let[S,w]of[[o,2],[a,4],[l,8],[c,8]])S.setSize(Math.ceil(y/w),Math.ceil(v/w))},render(y=null,v=!1){if(y){if(M&&(clearTimeout(M),M=0),!g||v){g||(g=new vn(1,1,{type:ln}));let E=Math.min(1,1280/r.width,1080/r.height);g.setSize(Math.round(r.width*E),Math.round(r.height*E)),i.setRenderTarget(g),i.render(e,t),T.uniforms.src.value=g.texture}T.uniforms.intensite.value=y.voile,y.foyer&&T.uniforms.foyer.value.copy(y.foyer),b(T,r);let w=i.autoClear;i.autoClear=!1,i.clearDepth(),i.render(y.scene,y.camera),i.autoClear=w}else g&&!M&&(M=setTimeout(()=>{g.dispose(),g=null,T.uniforms.src.value=null,M=0},5500)),i.setRenderTarget(r),i.render(e,t);let S=i.autoClear;i.autoClear=!1,b(p,o),_(o,a,1.17,1.05),_(a,l,1.65,1.25),_(l,c,1.75,1.35),b(m,null),i.autoClear=S}}}function Gd(i){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,r={x:1,y:1,gain:1,bords:!i.matches},s=0,o=0;try{let f=JSON.parse(localStorage.getItem(t));if(f){for(let u of["x","y"])f[u]===-1&&(r[u]=-1);f.gain>=.5&&f.gain<=1.8&&(r.gain=Number(f.gain)),typeof f.bords=="boolean"&&(r.bords=f.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(r))}catch{}},l=(f,u)=>{let h=Math.max(0,Math.min(1,(Math.abs(f)-u)/(1-u)));return Math.sign(f)*h*h*(3-2*h)},c=()=>{s=o=0,n=0};return{stop:c,parametres:()=>({...r}),modifier(f){c(),Object.assign(r,f),a()},glisser(f,u,h,d){let p=f.pointerType==="touch",x=r.gain*(f.buttons===2?-1:1),m=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*u*m*(p?r.x:1),x*h*m*(p?r.y:1)]},avancer(f,u,h){if(!u||!r.bords){c();return}let d=-l(2*u.x/innerWidth-1,.705)*1.76,p=-l(2*u.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-f*13);s+=(d-s)*x,o+=(p-o)*x,h(s*f*r.gain,o*f*r.gain)}}}var Zv={pack:[cn.l,cn.h,cn.p],can:[Ei.r*2,Ei.h,Ei.r*2],case:[Xn.l,Xn.h,Xn.p],chips:[.66,1.01,.18]},$v=new V,is=new V,Fc=new Si,Bc=new V,Jv={id:"stickers",pose:"face"};async function Vd({serie:i,produits:e,espace:t,models:n}){let r=T=>!window.editionsDisponibles||window.editionsDisponibles.includes(T),s=[],o=new Map,a=Cd(),l={},c={},f=await Promise.all(Object.entries(window.BKportraits||{}).map(async([T,b])=>{let _=new Image;return _.src=b,await _.decode(),[T,_]}));for(let[T,b]of f){let _=new an(b);_.colorSpace=zt,_.needsUpdate=!0,_.anisotropy=4,l[T]=_}for(let T of["rouge","bleu","violet"])c[T]=Ld(T,l[T]?.image);let u=c.rouge,h=Rd();function d(T,b,_,y="rouge"){let v=T.replace(/[0-9]+$/,""),S=Number(T.slice(v.length)),w=(v==="can"?t.canettes:t.comptoir)[S],E=b[0].clone();v==="can"&&E.multiply(new Je().makeTranslation(0,Ei.h/2,0));let A=Zv[v],C=v==="pack",F=v==="chips",P={uid:T+"-"+s.length,code:T,type:v,style:y,mat:_,matrices:b,matrice:E,produit:C?Jv:F?Md:e[w],modele:C||F?null:n[w],disponible:r(y),inv:E.clone().invert(),centre:new V().setFromMatrixPosition(E),box:new Vt().setFromCenterAndSize($v,new V(...A))};return s.push(P),o.has(T)||o.set(T,[]),o.get(T).push(P),P}function p(T,b,_,y,v,S,w,E="rouge"){let A=c[E]||u;return d(b,[i(T,a,A,_,y,v,S,S,S,0,w)],A,E)}function x(T,b,_="rouge"){let y=c[_]||u;return d("case"+b,[i(T,h,y,0,0,0)],y,_)}function m(T,b,_,y,v){let S=null,w=1/0,E=null,A=1/0;for(let C of o.get(T)||[]){if(!C.disponible||v&&C.style!==v)continue;is.copy(C.centre).project(_);let F=((is.x-y.x)*_.aspect)**2+(is.y-y.y)**2;if(is.z>=-1&&is.z<=1&&F<w&&Math.abs(is.x)<=1&&Math.abs(is.y)<=1&&(S=C,w=F),Fc.copy(b).applyMatrix4(C.inv),Fc.intersectBox(C.box,Bc)){let P=Bc.applyMatrix4(C.matrice).distanceToSquared(b.origin);P<A&&(A=P,E=C)}}return E||S}function g(T,b){let _=1/0,y=null;for(let v of o.get(T)||[]){if(Fc.copy(b).applyMatrix4(v.inv),!Fc.intersectBox(v.box,Bc))continue;let S=Bc.applyMatrix4(v.matrice).distanceToSquared(b.origin);S<_&&(_=S,y=v)}return!!y&&!y.disponible}function M(T){let b=e.findIndex(v=>v.id===T);if(b<0)return null;let _=n[b];_.updateWorldMatrix(!0,!1);let y=_.matrixWorld.clone();return{uid:"mur-"+T,type:"mur",style:"collection 01",modele:_,matrice:y,produit:e[b],centre:new V().setFromMatrixPosition(y)}}return{units:s,portraits:l,paquet:p,etui:x,ajouter:d,chercher:m,indisponible:g,pack:u,simple:a,portant:M}}async function jv(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i.src):Uint8Array.from(atob(i.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),r=Uint16Array.from({length:256},(l,c)=>To.toHalfFloat((c/255)**2*6)),s=0;function o(l){let c=[];for(let f=0;f<6;f++){let u=new Uint16Array(l*l*4);for(let h=0;h<u.length;h+=4)u[h]=r[n[s++]],u[h+1]=r[n[s++]],u[h+2]=r[n[s++]],u[h+3]=15360;c.push(new dn(u,l,l,zn,ln))}return c}let a=new Or(o(i.w));a.type=ln,a.format=zn,a.minFilter=Yt,a.magFilter=Ut,a.generateMipmaps=!1;for(let l=1;l<i.count;l++)a.mipmaps.push({image:o(i.w>>l)});if(s!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function Hd(i,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await jv(window.BKenv)}catch(a){console.warn(a.message)}let n=new $r(128,{type:ln}),r=new _r(.08,26,n);t.mesh.visible=!1,r.position.set(0,1.52,-4.28),r.update(i,e),t.mesh.visible=!0;let s=new br(i),o=s.fromCubemap(n.texture);if(s.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=i.getContext(),f="",u=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),m=new Uint8Array(p*p*3);i.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let g=0,M=0;g<x.length;g+=4,M+=3)for(let T=0;T<3;T++)m[M+T]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[g+T])/6)));for(let g=0;g<m.length;g+=16384)f+=String.fromCharCode(...m.subarray(g,g+16384));u+=m.length}i.setRenderTarget(null),window.sondePrete={w:a,count:l,size:u,src:btoa(f)}}return o.texture}var Ie={nuit:"#121014",creme:"#f5ecd9",rouge:"#da080a",bleu:"#2b5bff",or:"#e8b44c",gris:"#76707c",violet:"#7a2fb0"};function yt(i,e,t,n,r,s,o){i.save(),i.translate(t,n),i.scale(r/256,s/160),i.beginPath(),i.rect(0,0,256,160),i.clip(),i.lineCap=i.lineJoin="round",i.textAlign="center",i.textBaseline="middle",(Au[e]||Au.griffes)(Qv(i),o),i.restore()}var wu=7,Eu=()=>(wu=Math.imul(wu,1664525)+1013904223>>>0)/4294967296;function Qv(i){return{c:i,f(t){i.fillStyle=t,i.fillRect(0,0,256,160)},r(t,n,r,s,o){i.fillStyle=o,i.fillRect(t,n,r,s)},rr(t,n,r,s,o,a){i.fillStyle=a,i.beginPath(),i.roundRect(t,n,r,s,o),i.fill()},e(t,n,r,s,o,a=0){i.fillStyle=o,i.beginPath(),i.ellipse(t,n,r,s,a,0,7),i.fill()},p(t,n){i.fillStyle=t,i.fill(new Path2D(n))},l(t,n,r){i.strokeStyle=t,i.lineWidth=n,i.stroke(new Path2D(r))},t(t,n,r,s,o,a,l="BK"){i.font="700 "+s+"px "+l,i.fillStyle=o,i.fillText(t,n,r,a)},m(t,n,r,s,o,a){let l=Ot(t);if(!l)return;if(!a){i.drawImage(l,n,r,s,o);return}let c=Dt(Math.round(s*2),Math.round(o*2)),f=c.getContext("2d");f.drawImage(l,0,0,c.width,c.height),f.globalCompositeOperation="source-in",f.fillStyle=a,f.fillRect(0,0,c.width,c.height),i.drawImage(c,n,r,s,o)}}}var Au={griffes(i,e=Ie.rouge){i.f(e);for(let t=0;t<4;t++){let n=78+t*42,r=[0,-8,-6,6][t];i.p(Ie.nuit,`M${n+22} ${6+r} C${n+14} ${40+r} ${n+2} 84 ${n-34} ${152+r} C${n-22} 118 ${n-14} 92 ${n-9} 72 L${n-17} 76 L${n-3} 54 C${n+4} 36 ${n+10} 20 ${n+22} ${6+r}Z`),i.l(Ie.creme,1.6,`M${n+15} ${22+r}Q${n+6} 60 ${n-14} 108`)}},chapka(i,e=Ie.rouge){i.f(e),i.m("portrait",58,-20,140,163)},dame(i){i.f(Ie.creme),i.rr(62,-34,132,228,12,Ie.nuit),i.rr(66,-30,124,220,9,Ie.creme),i.m("portrait",76,14,104,121);for(let[e,t,n]of[[80,14,1],[176,146,-1]])i.c.save(),i.c.translate(e,t),i.c.scale(n,n),i.t("D",0,-1,23,Ie.nuit,30),i.p(Ie.nuit,"M0 13C-10 22 -9 31 -2 28L-4 35H4L2 28C9 31 10 22 0 13Z"),i.c.restore();i.l(Ie.rouge,2,"M66 80H76M180 80H190")},tours(i){let e=i.c.createLinearGradient(0,0,0,160);e.addColorStop(0,"#0c1030"),e.addColorStop(1,"#3c2a6b"),i.f(e),i.e(198,36,19,19,Ie.creme),i.e(206,31,17,17,"#141636");for(let[t,n,r,s]of[[-6,54,46,1],[54,42,22,2],[102,62,60,3],[170,46,34,4],[220,46,70,5]]){i.r(t,r,n,160,Ie.nuit);for(let o=r+9;o<152;o+=12)for(let a=t+6;a<t+n-8;a+=10){let l=(a*7+o*13+s*31)%9;l<3&&i.r(a,o,6,7,l?Ie.or:"#ffeeb8")}}i.l("#000",2,"M-4 24Q120 60 260 14");for(let t of[40,96,150])i.l(Ie.nuit,4,`M${t} ${36+t%7}q8 9 -1 12`)},bus(i){i.f("#10131f");for(let e=0;e<24;e++)i.r(e*47%256,e*29%150,1.5,14,"#ffffff1c");i.p("#fff3c23a","M60 112L-20 170H110ZM196 112L276 170H146Z"),i.rr(48,18,160,120,15,Ie.rouge),i.rr(54,50,148,54,7,"#0b0d14"),i.r(127,50,2,54,Ie.rouge),i.rr(66,25,124,20,4,"#050505"),i.t("971  >  1200",128,36,17,Ie.or,114,"Code"),i.p("#7fa3ff33","M60 54L104 54L78 100H60ZM138 54H160L136 100H132Z"),i.r(48,112,160,9,Ie.creme);for(let e of[70,186])i.e(e,122,12,12,"#fff8dd"),i.e(e,122,7,7,"#fff");i.r(110,124,36,9,"#111"),i.rr(60,136,20,12,3,"#050505"),i.rr(176,136,20,12,3,"#050505")},voiture(i){i.f("#0a0a10"),i.p("#1b1a22","M26 128V88L52 66L76 34H180L204 66L230 88V128Z"),i.p("#0f1420","M82 40H174L192 66H64Z"),i.p("#3a4668","M84 42H120L96 65H68Z"),i.r(32,80,192,17,"#520004"),i.r(36,83,184,8,"#ff2a1c"),i.r(40,85,176,3,"#ffd0b8"),i.rr(98,102,60,15,2,Ie.creme),i.t("GE 971200",128,110,12,Ie.nuit,54,"Code"),i.r(30,126,196,8,"#050507"),i.p("#ff2a1c4d","M36 138H220L236 160H20Z");for(let e=0;e<26;e++)i.r(24+e*41%208,139+e*7%20,12+e%5*7,1.4,"#ff8a7066");for(let e of[60,196])i.e(e,132,17,7,"#000")},des(i,e=Ie.nuit){i.f(e);let t=(n,r,s,o,a)=>{i.c.save(),i.c.translate(n,r),i.c.rotate(s),i.rr(-34,-34,72,72,13,"#0006"),i.rr(-36,-36,72,72,13,Ie.creme),i.rr(-36,24,72,12,8,"#d5c8ae");for(let[l,c]of{1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[o])i.e(l*20,c*20-2,7.5,7.5,a);i.c.restore()};t(88,92,-.25,6,Ie.nuit),t(172,72,.34,1,Ie.rouge),i.l(Ie.or,4,"M22 26l14 14M20 60h18M56 14l6 18")},cassette(i,e=Ie.rouge){i.f(e),i.c.save(),i.c.translate(128,82),i.c.rotate(-.07),i.rr(-92,-58,188,122,10,"#0006"),i.rr(-94,-60,188,120,10,Ie.nuit),i.rr(-82,-49,164,66,5,Ie.creme),i.r(-82,-49,164,18,Ie.rouge),i.t("BK TAPE    971 / 1200",0,-39,14,Ie.creme,150),i.rr(-56,-24,112,34,17,Ie.nuit);for(let t of[-35,35]){i.e(t,-7,14,14,Ie.creme);for(let n=0;n<6;n++)i.e(t+9*Math.cos(n*1.047),-7+9*Math.sin(n*1.047),2.6,2.6,Ie.nuit);i.e(t,-7,5,5,Ie.nuit)}i.r(-18,-15,36,15,"#3b2c28"),i.p("#29262c","M-54 60L-46 28H46L54 60Z");for(let t of[-28,0,28])i.e(t,47,4,4,Ie.creme);i.c.restore()},bombe(i,e=Ie.bleu){i.f(e);let t=i.c.createRadialGradient(196,40,4,196,40,86);t.addColorStop(0,Ie.creme),t.addColorStop(1,"#fff0"),i.f(t);for(let n=0;n<70;n++){let r=n*2.4,s=8+n*1.05;i.e(196+s*Math.cos(r),40+s*Math.sin(r)*.8,1+n%3,1+n%3,"#ffffffb5")}i.rr(62,56,64,112,8,Ie.nuit),i.p("#c9ccd2","M64 58Q66 40 84 38H104Q122 40 124 58Z"),i.rr(84,18,20,22,4,Ie.rouge),i.r(102,24,7,6,Ie.creme),i.r(62,78,64,54,Ie.rouge),i.t("BK",94,106,46,Ie.creme,56),i.r(68,56,5,104,"#ffffff30")},levres(i,e="#e98aa6"){i.f(e),i.p(Ie.nuit,"M34 78Q74 26 110 44Q128 54 146 44Q182 26 222 78Q178 138 128 138Q78 138 34 78Z"),i.p(Ie.rouge,"M42 77Q78 34 110 51Q128 60 146 51Q178 34 214 77Q170 78 128 80Q86 78 42 77Z"),i.p("#a50008","M46 81Q90 88 128 86Q166 88 210 81Q170 130 128 130Q86 130 46 81Z"),i.p(Ie.creme,"M70 77Q128 70 186 77Q128 88 70 77Z"),i.l("#ffffff9e",5,"M78 58Q92 48 106 56M92 112Q120 122 150 112"),i.c.save(),i.c.translate(150,84),i.c.rotate(.32),i.r(0,-7,84,14,Ie.creme),i.r(0,-7,24,14,Ie.or),i.r(84,-7,8,14,"#ff5a1f"),i.c.restore(),i.l("#ffffffb0",4,"M240 104q-14 -16 2 -30q14 -14 0 -30")},oeil(i,e=Ie.creme){i.f(e),i.p(Ie.nuit,"M16 84Q70 20 142 30Q206 38 244 78Q190 138 116 134Q54 128 16 84Z"),i.p("#fff","M30 84Q78 40 140 46Q196 52 230 78Q182 122 118 120Q66 114 30 84Z"),i.e(132,82,37,37,Ie.bleu),i.e(132,82,37,37,"#0002"),i.e(132,82,20,20,Ie.nuit),i.e(121,69,9,9,"#fff");for(let t=0;t<7;t++)i.l(Ie.nuit,6,`M${48+t*28} ${50-10*Math.sin(t*.52)}l${-12+t*4} ${-24-4*Math.sin(t*.52)}`);i.l(Ie.rouge,3,"M36 84q14 4 26 -2M222 80q-14 6 -24 2")},cerises(i,e="#f2b9c6"){i.f(e),i.l("#2c5a35",6,"M96 104Q104 52 150 22Q160 60 170 92"),i.p("#2f7a42","M150 22Q188 4 214 26Q184 48 150 22Z");for(let[t,n]of[[88,112],[176,104]])i.e(t,n,33,32,Ie.nuit),i.e(t,n,29,28,Ie.rouge),i.e(t-10,n-10,7,9,"#fff9",.5),i.e(t-9,n+2,6,7,Ie.nuit),i.e(t+9,n+2,6,7,Ie.nuit),i.p(Ie.nuit,`M${t-3} ${n+13}h6l-3 -6Z`),i.l(Ie.nuit,2.5,`M${t-9} ${n+20}h18M${t-5} ${n+16}v8M${t} ${n+16}v8M${t+5} ${n+16}v8`)},talon(i,e=Ie.violet){i.f(e),i.p("#0005","M40 150H232V156H40Z"),i.p(Ie.nuit,"M46 52Q70 30 94 48Q132 104 214 116Q232 122 232 140H168Q118 134 88 96Q82 116 80 148H70Q70 96 46 52Z"),i.p(Ie.rouge,"M88 96Q118 134 168 140H232L230 134H172Q124 128 88 90Z"),i.p("#fff5","M62 50Q76 42 88 54Q112 86 146 102Q104 92 62 50Z"),i.p(Ie.or,"M58 58l8 -5l4 8l-8 4Z")},telephone(i,e=Ie.or){i.f(e),i.rr(76,8,104,148,9,Ie.nuit),i.rr(90,22,76,26,3,"#8fb7a0"),i.t("ALL\xD4 ?",128,36,20,Ie.nuit,66,"Code");for(let t=0;t<4;t++)for(let n=0;n<3;n++)i.rr(98+n*22,58+t*20,17,14,3,Ie.creme),i.t("123456789*0#"[t*3+n],106.5+n*22,66+t*20,12,Ie.nuit,12,"Code");i.p(Ie.rouge,"M40 26Q56 16 66 30L62 54L56 56V108L64 112L66 134Q54 146 40 138Q30 82 40 26Z"),i.l(Ie.nuit,5,"M50 138Q54 166 90 150")},chat(i,e=Ie.rouge){i.f(e),i.p(Ie.nuit,"M58 160Q44 96 62 66L54 10L98 44Q128 34 158 44L202 10L194 66Q212 96 198 160Z");for(let[t,n]of[[98,1],[158,-1]])i.p("#f4e04d",`M${t-20*n} 84Q${t} 60 ${t+22*n} 92Q${t} 106 ${t-20*n} 84Z`),i.e(t,86,4,14,Ie.nuit);i.p("#e78b9b","M120 112H136L128 121Z"),i.l(Ie.creme,2,"M128 121v9M128 130q-12 9 -20 2M128 130q12 9 20 2M92 118L44 108M92 126L42 132M164 118L212 108M164 126L214 132")},briquet(i,e=Ie.nuit){i.f(e);let t=i.c.createRadialGradient(128,46,3,128,46,82);t.addColorStop(0,"#ffb43f8c"),t.addColorStop(1,"#ff7a0000"),i.f(t),i.p("#ff7a1c","M128 2Q164 40 144 70Q128 84 112 70Q92 42 128 2Z"),i.p("#ffe27a","M128 26Q148 50 138 68Q128 76 118 68Q108 52 128 26Z"),i.rr(98,82,60,90,6,Ie.rouge),i.r(98,82,60,17,"#c9ccd2"),i.e(112,84,9,9,"#54555c"),i.r(130,72,20,12,Ie.nuit),i.t("BK",128,128,40,Ie.creme,50),i.r(103,100,5,60,"#fff5")},bandana(i,e=Ie.rouge){i.f(e),i.c.strokeStyle=Ie.creme;for(let[t,n,r]of[[52,50,.5],[204,50,2.6],[52,122,-.6],[204,122,3.7]]){i.c.save(),i.c.translate(t,n),i.c.rotate(r),i.l(Ie.creme,4,"M-26 0C-26 -22 4 -26 22 -8C34 6 26 16 14 12C2 8 4 -4 -2 -6C-10 -8 -10 6 0 14C-16 18 -26 12 -26 0Z"),i.e(-8,2,4,4,Ie.creme);for(let s=0;s<7;s++)i.e(-30+s*9,-27+Math.abs(s-3)*3,2.2,2.2,Ie.creme);i.c.restore()}i.e(128,82,28,28,Ie.creme),i.e(128,82,22,22,Ie.nuit);for(let t=0;t<8;t++)i.e(128+15*Math.cos(t*.785),82+15*Math.sin(t*.785),4,4,Ie.creme);i.e(128,82,6,6,e);for(let t=0;t<20;t++)for(let n of[6,154])i.e(6+t*13,n,2.6,2.6,Ie.creme)},leopard(i,e="#e0a350"){i.f(e),wu=91;for(let t=0;t<6;t++)for(let n=0;n<9;n++){let r=n*31+t%2*15+Eu()*8-6,s=t*30+Eu()*8,o=Eu()*3;i.c.save(),i.c.translate(r,s),i.c.rotate(o),i.e(0,0,8,6,"#a8672a");for(let a=0;a<3;a++)i.c.rotate(2.1),i.p(Ie.nuit,"M6 -9Q15 -3 11 7Q6 11 4 7Q9 0 3 -6Z");i.c.restore()}},damier(i){for(let e=0;e<5;e++)for(let t=0;t<8;t++)i.r(t*32,e*32,32,32,(t+e)%2?Ie.nuit:Ie.creme)},coeur(i,e=Ie.nuit){i.f(e),i.p(Ie.rouge,"M128 146C54 100 40 66 58 38C76 14 110 20 128 50C146 20 180 14 198 38C216 66 202 100 128 146Z"),i.p(e,"M128 46L142 70L118 86L138 108L124 150L128 114L104 92L128 74Z"),i.l("#ff8a7a",6,"M72 50Q78 36 92 38")},huit(i,e=Ie.bleu){i.f(e),i.e(132,88,66,66,"#0004"),i.e(128,82,66,66,Ie.nuit),i.e(114,66,31,31,Ie.creme),i.t("8",114,68,50,Ie.nuit,40),i.e(158,112,9,6,"#fff3",.8)},couronne(i,e=Ie.nuit){i.f(e),i.m("couronne",86,8,90,143,Ie.rouge)},plaque(i){i.f("#b9b5c4");for(let e=0;e<7;e++)i.r(0,10+e*24,256,e%2?2:4,Ie.nuit);i.rr(56,34,144,96,6,Ie.nuit),i.l("#c9a368",2.5,"M62 40H194V124H62Z"),i.t("GEN\xC8VE",128,52,17,Ie.creme,120,"Barlow"),i.t("POLICE DEPARTMENT",128,68,14,Ie.creme,124),i.t("N\xB0  971200",128,88,15,Ie.creme,110,"Code"),i.t("OBJET : BEING BAD",128,108,14,Ie.creme,118,"Code")},neon(i){i.f("#0b0b14");let e=(t,n)=>{for(let[r,s]of[[18,"22"],[10,"55"],[5,"ff"]])i.l(n+s,r,t);i.l("#fff",1.6,t)};e("M52 40V112H84Q104 108 102 92Q100 78 82 76H52M82 76Q98 72 96 57Q94 40 78 40H52","#ff2d3c"),e("M128 40V112M128 78L168 40M128 76L170 112","#ff2d3c"),e("M52 132H172M196 40V112","#2b5bff")},sucette(i,e="#f4a6bd"){i.f(e),i.r(122,86,10,80,Ie.creme),i.e(127,62,50,50,Ie.nuit),i.e(127,62,46,46,Ie.rouge),i.l(Ie.creme,9,"M127 62q6 -16 18 -6q14 16 -8 30q-32 10 -40 -20q-2 -40 38 -44q42 4 42 42"),i.l("#fff8",4,"M92 40q8 -14 22 -18")},flaque(i){let e=i.c.createLinearGradient(0,0,0,160);e.addColorStop(0,"#141729"),e.addColorStop(1,"#05060a"),i.f(e);for(let t=0;t<40;t++)i.r(t*53%256,t*31%100,1.4,16,"#a9c2ff30");for(let[t,n]of[[60,Ie.rouge],[128,Ie.bleu],[200,Ie.or]]){i.rr(t-16,30,32,34,3,n);for(let r=0;r<12;r++)i.r(t-20+r*7%12-r%3*4,92+r*5,30-r*5%14,3,n+"99")}i.r(0,84,256,3,"#2b2f45")}},p4=Object.keys(Au);var js=5,Wd=3,ot=400,ey=[{t:"BEING BAD",a:"LES BADDIES",s:"FACE A",f:"#e9e2d2",photo:"a5"},{t:"PLEIN PHARE",a:"RAP DE PARKING",s:"PIED AU PLANCHER",f:"#0a0a10",m:"voiture",e:Ie.creme},{t:"140 M\xC8TRES",a:"LE JET",s:"ENREGISTR\xC9 SOUS LA DOUCHE",jet:!0},{t:"NEUF VIES",a:"DJ CARTOUCHE",s:"UNE SEULE PLATINE",f:Ie.or,m:"chat",mf:Ie.or,e:Ie.nuit},{t:"GWO KA 971",a:"\xC9LECTRIQUE",s:"POINTE-\xC0-PITRE  >  P\xC2QUIS",f:Ie.nuit,m:"couronne",mf:Ie.nuit,e:Ie.creme},{t:"\xC0 CROQUER",a:"ZOUK DE MINUIT",s:"SANS NOYAU",f:"#f2b9c6",m:"cerises",mf:"#f2b9c6",e:Ie.nuit},{t:"ALL\xD4 ?",a:"SLOWS DU R\xC9PONDEUR",s:"APR\xC8S LE BIP",f:Ie.creme,m:"telephone",mf:Ie.creme,e:Ie.rouge},{t:"BADDIES KILL",a:"LE SINGLE",s:"45 TOURS DE P\xC2T\xC9 DE MAISONS",officiel:!0},{t:"BOULE NOIRE",a:"DUB DE L\u2019AUBE",s:"DERNI\xC8RE POCHE",f:Ie.bleu,m:"huit",mf:Ie.bleu,e:Ie.creme},{t:"FAUVE",a:"FUNK DU 3e SOUS-SOL",s:"NE PAS NOURRIR",f:"#e0a350",m:"leopard",plein:!0,e:Ie.creme},{t:"BISOUS FROIDS",a:"COLD WAVE",s:"BONS BAISERS DU FRIGO",f:"#e98aa6",m:"levres",mf:"#e98aa6",e:Ie.nuit},{t:"3 H 17",a:"TECHNO DES P\xC2QUIS",s:"L\u2019HEURE EST BONNE",f:"#0c1030",m:"tours",e:"#ffd94a"},{t:"TALON D\u2019OR",a:"DISCO \xC0 AIGUILLE",s:"33 TOURS, 12 CENTIM\xC8TRES",f:Ie.violet,m:"talon",mf:Ie.violet,e:Ie.or},{t:"DERNIER FEU",a:"BLUES DU COMPTOIR",s:"POUR LA ROUTE",f:Ie.nuit,m:"briquet",mf:Ie.nuit,e:"#ff8a3c"},{t:"PIP\xC9S",a:"SWING TRUQU\xC9",s:"ON REJOUE ?",f:"#1c6b4f",m:"des",mf:"#1c6b4f",e:Ie.creme}];function qd(i,{b:e,pl:t,mesh:n,serie:r,std:s,print:o,blanc:a,ombre:l}){let c=733,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=o(js*ot,Wd*ot,U=>ey.forEach((H,ee)=>{U.save(),U.translate(ee%js*ot,Math.floor(ee/js)*ot),U.beginPath(),U.rect(0,0,ot,ot),U.clip();let k=(W,j,$,ae,re)=>{U.fillStyle=re,U.fillRect(W,j,$,ae)},fe=(W,j,$,ae,re,ce,ue="left")=>{U.textAlign=ue,U.textBaseline="alphabetic",U.fillStyle=re,U.font="700 "+ae+"px BK",U.fillText(W,j,$,ce)},xe=(W,j,$,ae,re,ce,ue="left")=>{U.font="700 100px BK";let Y=Math.min(re,100*ae/U.measureText(W).width);return fe(W,j,$,Y,ce,ae,ue),Y};if(k(0,0,ot,ot,H.f||Ie.nuit),H.photo){let W=Ot("photo-"+H.photo);if(W){let j=Math.max(ot/W.width,ot/W.height);U.save(),U.filter="grayscale(1) contrast(1.25)",U.drawImage(W,(ot-W.width*j)/2,(ot-W.height*j)*.25,W.width*j,W.height*j),U.restore()}U.globalCompositeOperation="multiply",k(0,0,ot,ot,"#ff3a34"),U.globalCompositeOperation="source-over",xe(H.t,20,86,360,92,Ie.creme),fe(H.a,20,ot-30,30,Ie.creme,250),fe(H.s,ot-20,ot-30,30,Ie.creme,100,"right")}else if(H.officiel)k(0,0,ot,ot,"#d00f06"),Qr(U,58,-66,284),k(0,264,ot,136,Ie.nuit),jn(U,16,276,214,{h:110}),fe(H.a,246,318,40,Ie.creme,138),fe(H.s,246,350,19,"#ff5a4a",138),fe("BK 001",246,378,19,Ie.creme,138);else if(H.jet){let W=U.createLinearGradient(0,0,0,ot);W.addColorStop(0,"#040816"),W.addColorStop(.62,"#12296a"),W.addColorStop(1,"#050a1a"),k(0,0,ot,ot,W);for(let j=0;j<46;j++)k(f()*ot,250+f()*14,3,3,j%3?"#ffd98a":"#fff4d0");k(0,266,ot,2,"#ffffff40");for(let j=0;j<900;j++){let $=f(),ae=$*214,re=206-$*$*$*34-f()*f()*70*$*$,ce=1+f()*2.6;U.fillStyle="rgba(226,240,255,"+(.1+.5*(1-$)*f()).toFixed(2)+")",U.beginPath(),U.arc(re+(f()-.5)*(5+26*$),266-ae,ce,0,7),U.fill()}U.fillStyle="#f4f9ff",U.beginPath(),U.moveTo(203,266),U.quadraticCurveTo(204,120,190,56),U.quadraticCurveTo(212,120,211,266),U.fill();for(let j=0;j<40;j++)k(120+f()*170,270+f()*60,8+f()*26,1.5,"#dcebff"+(j%2?"40":"22"));xe(H.t,20,ot-54,360,76,"#ffffff"),fe(H.a,20,40,30,"#9fd0ff",200),fe(H.s,20,ot-26,21,"#9fd0ff",360)}else if(H.plein)yt(U,H.m,-120,0,640,ot,H.mf),k(0,132,ot,136,Ie.nuit),xe(H.t,ot/2,240,360,122,H.e,"center"),fe(H.a,ot/2,ot-20,34,Ie.nuit,360,"center"),fe(H.s,ot/2,44,30,Ie.nuit,360,"center");else{let W=ee%3;W===0?(yt(U,H.m,-72,108,544,340,H.mf),k(0,0,ot,112,H.f),xe(H.t,20,88,360,92,H.e),fe(H.a,20,ot-26,32,H.e,240),fe(H.s,ot-18,ot-26,18,H.e,120,"right")):W===1?(yt(U,H.m,-88,-6,576,360,H.mf),k(0,300,ot,100,H.e),xe(H.t,18,370,250,80,H.f),fe(H.a,ot-16,334,26,H.f,122,"right"),fe(H.s,ot-16,364,17,H.f,122,"right")):(U.save(),U.beginPath(),U.arc(ot/2,184,150,0,7),U.clip(),yt(U,H.m,-72,14,544,340,H.mf),U.restore(),U.strokeStyle=H.e,U.lineWidth=7,U.beginPath(),U.arc(ot/2,184,150,0,7),U.stroke(),xe(H.t,ot/2,378,364,60,H.e,"center"),fe(H.a,16,32,24,H.e,150),fe(H.s,ot-16,32,18,H.e,150,"right"))}U.strokeStyle="#ffffff12",U.lineWidth=5,U.beginPath(),U.arc(ot/2,ot/2,ot*.455,0,7),U.stroke(),U.strokeStyle="#00000018",U.lineWidth=3,U.beginPath(),U.arc(ot/2,ot/2,ot*.468,0,7),U.stroke();for(let W=0;W<700;W++)k(f()*ot,f()*ot,1+f()*1.6,1+f()*1.6,W%2?"#ffffff12":"#00000014");for(let[W,j]of[[0,0],[ot,0],[0,ot],[ot,ot]]){let $=U.createRadialGradient(W,j,0,W,j,26);$.addColorStop(0,"#fff6e24d"),$.addColorStop(1,"#fff6e200"),k(W-26,j-26,52,52,$)}U.restore()})),h=s(16777215,.42,.02,{map:u,emissiveMap:u,emissive:16777215,emissiveIntensity:.16,envMapIntensity:.55}),d=s(13616820,.8),p=s(723725,.24,.12,{envMapIntensity:1.5}),x=s(5976605,.42,.05),m=s(1708307,.85),g=s(2496281,.8),M=s(11732491,.5),T=[],b=[],_=[],y=[],v=.292,S=.0046,w=-.2,E=new Je,A=new Gt,C=new V,F=new Wt,P=new V(1,1,1),O=new Lt(.139,.139,.0022,44).rotateX(Math.PI/2);O.userData.loin=new Lt(.139,.139,.0022,20).rotateX(Math.PI/2);let D=(U,H,ee,k,fe,xe)=>{let W=T.length/3;F.setFromEuler(A.set(fe,0,xe)),E.compose(C.set(H,ee,k),F,P);let j=new V(0,0,1).applyQuaternion(F);for(let[$,ae]of[[0,0],[1,0],[1,1],[0,1]])C.set(($-.5)*v,(ae-.5)*v,S/2+4e-4).applyMatrix4(E),T.push(C.x,C.y,C.z),_.push(j.x,j.y,j.z),b.push((U%js+.004+.992*$)/js,1-(Math.floor(U/js)+.004+.992*(1-ae))/Wd);y.push(W,W+1,W+2,W,W+2,W+3)};function N(U,H,ee){e(i,x,U,H-.011,.52,.948,.022,.25),e(i,x,U,H+.003,.64,.948,.01,.012),e(i,M,U,H-.011,.6465,.948,.006,.003),ee.forEach((k,fe)=>{let xe=U+(fe-1)*.314+(f()-.5)*.008,W=(f()-.5)*.018,j=.592,$=(ue,Y=0)=>[xe+Y,H+.002+v/2*Math.cos(w),j-v/2*Math.sin(-w)-ue];for(let ue=1;ue<4;ue++){let[Y,J,Te]=$(.011*ue,(f()-.5)*.012);e(i,ue%2?d:p,Y,J-.001*ue,Te,v,v,S,w,0,(f()-.5)*.016)}if(k%3===1){let[ue,Y,J]=$(.0062,.034);r(i,O,p,ue,Y,J,1,1,1,w,0,0)}let[ae,re,ce]=$(0);e(i,d,ae,re,ce,v,v,S,w,0,W),D(k,ae,re,ce,w,W)})}e(i,m,-.492,1.815,.342,.95,1.6,.014),e(i,m,.492,2.42,.342,.95,.4,.014);for(let U=0;U<11;U++)e(i,g,-.492+(U-5)*.088,1.815,.351,.01,1.6,.006);for(let U=0;U<11;U++)e(i,g,.492+(U-5)*.088,2.42,.351,.01,.4,.006);for(let U=0;U<4;U++)N(-.492,1.052+U*.348,[0,1,2].map(H=>9-3*U+H));N(.492,2.246,[12,13,14]);let X=o(1024,128,(U,H,ee)=>{U.fillStyle=Ie.nuit,U.fillRect(0,0,H,ee),U.fillStyle=Ie.rouge,U.fillRect(0,0,190,ee),U.textAlign="center",U.textBaseline="middle",U.fillStyle=Ie.creme,U.font="700 104px BK",U.fillText("97.1",95,70,170),U.font="700 88px BK",U.fillText("LES DISQUES DE MINUIT",606,70,800)});e(i,x,-.492,2.516,.628,.95,.132,.03),t(i,s(16777215,.5,0,{map:X,emissiveMap:X,emissive:16777215,emissiveIntensity:.42}),-.492,2.516,.6445,.92,.112),e(i,a,-.492,2.44,.616,.9,.006,.03);let L=new it;L.setAttribute("position",new Ye(T,3)),L.setAttribute("normal",new Ye(_,3)),L.setAttribute("uv",new Ye(b,2)),L.setIndex(y);let z=new rt(L,h);z.name="disques",i.add(z)}var Zd=1536,$d=1600,ty=[["RIVELAC","#095772","#e9d8a1"],["RIVELAC","#c4a06a","#222d39"],["VESPRAL","#952436","#f8db94"],["VESPRAL","#162239","#e7c476"],["ASTONNE","#095b43","#d2ecbf"],["ASTONNE","#423227","#d5aa5e"],["PR\xC9VAN","#d33323","#ffdc78"],["PR\xC9VAN","#1c5798","#c1effd"],["CAVAGNE","#2a2a2a","#ffdc72"],["CAVAGNE","#d98e2a","#281911"],["NORD 46","#5b90af","#f6f9ff"],["NORD 46","#236064","#d7ecdb"],["BELRIVE","#b9322e","#fff4ce"],["BELRIVE","#815a90","#fcddaf"],["ORMEL","#4d3e2d","#cfa571"],["ORMEL","#102638","#d1dce8"]],Xd=[["FRAISE","#c81630","#ff7389","GRIFFES","griffes"],["CITRON","#d9a80d","#fff3a0","LARMES","oeil"],["COLA","#4b1f73","#c09ef0","PESTES","chat"],["CASSIS","#17131a","#e98aa6","BISOUS","levres"],["CERISE","#a3123c","#ff9fb4","OSSELETS","cerises"],["BONBON","#1d46d0","#ffd94a","SUCETTE","sucette"]],ny=[["MENTHE FORTE","#121014","#da080a"],["HALEINE FROIDE","#1d46d0","#9fd0ff"],["GLACIALE","#0d5c63","#9ff3ee"],["FRUITS ROUGES","#8d0408","#ffa8ba"],["CITRON VERT","#2f6b2a","#d7f976"],["NUIT POLAIRE","#392569","#b1c2ff"]],Jd=i=>[192*(i%8),192*(i>>3),128,192],jd=i=>[192*(i%8)+128,192*(i>>3),64,192],iy=i=>[192*(i%8),384+32*(i>>3),192,32],Qd=i=>[192*i,448,192,256],ep=i=>[256*i,704,256,128],Qs=i=>[512*i,832,512,192],tp=i=>[1152+i%3*128,448+128*(i>=3),128,128],Yd=[["cervin","4478 M","D\u2019EGO","#1d46d0"],["edelweiss","FLEUR BLEUE","JAMAIS","#121014"],["vache","LA MEUH","NE R\xC9POND PLUS","#da080a"],["croix","SUISSE","MAIS PAS NEUTRE","#da080a"],["bus","NOCTAMBUS","971 / 1200","#27357e"],["chapka","CHAPKA","PAR TOUS LES TEMPS","#8d0408"],["griffes","GEN\xC8VE","\xC7A GRIFFE","#121014"],["tours","1200","LA NUIT","#6a2599"]],np=i=>[192*i,1280,192,128],ip=i=>[192*i,1408,192,192],ry=[["BK TAPE 01","#da080a"],["PLEIN PHARE","#121014"],["3 H 17","#1d46d0"],["LAVOMATIC","#e8b44c"],["C\u0152URS BRIS\xC9S","#6a2599"],["MINUIT ET DEMI","#17324a"],["971 / 1200","#f5ecd9"],["SANS REFRAIN","#8d0408"]],rp=i=>[128*i,1024,128,128],sp=i=>[256*i,1152,256,128],op=i=>[1024+256*i,1024,256,128];function sy(i){let e="#fff9e9",t="#171a1f";function n([u,h,d,p],x,m){i.save(),i.translate(u,h),i.beginPath(),i.rect(0,0,d,p),i.clip(),i.fillStyle=x,i.fillRect(0,0,d,p),i.textAlign="center",m?.(),i.restore()}function r(u,h,d,p,x,m,g="BK"){i.font="700 "+x+"px "+g,i.fillStyle=p,i.fillText(u,h,d,m)}function s(u,h,d,p,x){i.fillStyle=x,i.fillRect(u,h,d,p)}function o(u,h,d,p){i.fillStyle=p,i.beginPath(),i.arc(u,h,d,0,Math.PI*2),i.fill()}function a(u,...h){i.fillStyle=u,i.beginPath();for(let d=0;d<h.length;d+=2)i.lineTo(h[d],h[d+1]);i.fill()}function l(u,h){let d=i.createLinearGradient(0,0,u,0);for(let[p,x]of[[0,"#0007"],[.065,"#fff3"],[.12,"#fff0"],[.8,"#fff0"],[.97,"#0003"],[1,"#0007"]])d.addColorStop(p,x);s(0,0,u,h,d)}ty.forEach(([u,h,d],p)=>{n(Jd(p),h,()=>{let x=p>>1;if(x===0||x===5)a(e,0,13,26,34,41,20,78,61,97,32,128,64,128,125,0,125),a(h,0,40,25,48,41,31,78,72,97,43,128,74,128,125,0,125),r(u,64,98,e,34,112);else if(x===1||x===4){s(0,13,128,3,d),s(0,110,128,3,d);for(let m=0;m<40;m++)i.save(),i.translate(64,53),i.rotate(m*Math.PI/20),s(-1,-30,2,16,d),i.restore();o(64,53,21,d),o(64,53,18,h),r(u[0],64,62,d,25,26,"Georgia"),r(u,64,101,d,26,111,"Georgia")}else if(x===2||x===7)s(10,9,108,102,d),s(12,11,104,98,h),s(15,14,98,92,d),s(16,15,96,90,h),r(u[0],64,70,d,66,74,"Georgia"),s(25,75,78,1,d),r(u,64,96,e,18,89,"Georgia");else{s(0,0,128,120,e),s(0,0,128,19,h);for(let m=0;m<4;m++)a(h,12+26*m,60,28+26*m,25,41+26*m,25,25+26*m,60);r(u,64,91,h,31,113),s(0,102,128,18,h)}r(p%2?"S\xC9RIE   II":"S\xC9RIE   I",64,122,e,9,96,"Code"),s(0,31,128,2,"#0005"),s(0,33,128,1,"#fff6"),s(0,126,128,66,t),s(6,132,116,55,e),r("FUMER",64,155,t,23,99,"Arial"),r("TUE",64,179,t,25,97,"Arial"),l(128,192)}),n(jd(p),h,()=>{s(0,31,64,2,"#0004"),s(0,121,64,71,e);for(let x=7;x<58;x+=3)s(x,129,1+x%2,43,t);r("20",32,106,d,28,40),l(64,192)}),n(iy(p),e,()=>{s(0,0,10,32,h),r(u,56,23,t,20,84);for(let x=104;x<141;x+=3)s(x,7,1+x%2,16,t);r(String(21+p),165,24,t,23,35,"Code")})}),Xd.forEach(([u,h,d,p,x],m)=>{n(tp(m),[d,"#dc3563","#fdec55","#704997","#ff6329","#7fcc22"][m]),n(Qd(m),h,()=>{for(let M=0;M<9;M++){let T=21+70*(M%3)+11*(M%2),b=153+43*(M/3|0)+5*(M%2);o(T-4,b+2,29,"#34184166"),o(T,b,27,d),o(T,b,20,"#ffffff3d"),o(T,b,8,h),o(T-12,b-11,4,"#fffa")}for(let M of[8,239])for(let T=0;T<4;T++)s(0,M+T*3,192,1,"#0005");let g=m===1||m===2||m===5;s(0,19,192,138,g?e:"#121014"),yt(i,x,0,81,192,74),r(p,96,62,g?h:e,46,166),r("ACIDUL\xC9, COMME ELLE",96,78,g?t:d,16,160),s(26,165,140,41,e),r(u,96,194,"#311339",31,131),l(192,256)})}),ny.forEach(([u,h,d],p)=>{n(ep(p),h,()=>{p===2||p===3||p===5?(yt(i,["oeil","cerises","tours"][p===5?2:p-2],7,7,92,114),r(p===2?"P\xC2QUIS":p===3?"MORSURE":"3 H 17",176,68,e,53,134),s(100,79,160,29,d),r(u,176,101,"#091830",19,136,"Arial")):(a(d,0,119,256,65,256,128,0,128),a("#ffffff3c",0,12,175,0,0,38),r(p===4?"ZESTE":"GIVR\xC9",108,78,e,80,170),s(48,88,203,26,d),r(u,152,109,"#101d36",19,179,"Arial"),o(218,41,26,d),r("10",218,49,"#192a38",27,31)),l(256,128)})}),n(Qs(0),"#121014",()=>{for(let u=0;u<6;u++)o(88*u+34,8+u%2*166,35,Xd[u][2]);s(0,36,512,102,"#121014"),r("\xC7A COLLE AUX DENTS",255,113,e,86,418),r("ET ALORS ?",255,150,"#ffde49",30,235)}),n(Qs(1),"#083e6d",()=>{s(0,161,512,31,"#28b2cc"),r("CHEWING-GUM",256,104,e,91,460),r("SANS SUCRES",256,143,"#79effe",31,244,"Arial")}),n(Qs(2),"#fbede1",()=>{s(0,7,512,11,"#cc2726"),s(0,174,512,11,"#cc2726"),r("UN SEUL. UN.",256,118,"#da080a",104,438),r("ON TE VOIT \xC0 LA CAM\xC9RA",256,160,t,34,400)});function c(u,h,d,p,x){if(["cervin","edelweiss","vache"].includes(u)){ay(i,u,h,d,p,x);return}if(u!=="croix"){yt(i,u,h,d,p,x);return}s(h,d,p,x,"#d3101f");let m=x*.36,g=h+p/2,M=d+x/2;s(g-m,M-m*.31,2*m,m*.62,e),s(g-m*.31,M-m,m*.62,2*m,e)}Yd.forEach(([u,h,d,p],x)=>n(rp(x),p,()=>{s(5,5,118,118,e),c(u,8,8,112,76),r(h,64,104,p,20,108,"BK"),r(d,64,118,t,12,108)})),[[0,e],[2,"#fff0d2"],[3,"#da080a"],[6,"#121014"],[1,"#17465f"],[5,"#f5ecd9"]].forEach(([u,h],d)=>n(sp(d),h,()=>{let[p,x]=Yd[u];for(let m of[0,128])c(p,m+26,16,76,58),r(x,m+64,102,d>1&&d<5?e:"#121014",21,76)})),ry.forEach(([u,h],d)=>n(np(d),h,()=>{let p=d===3||d===6?t:e;s(0,0,192,128,h),i.fillStyle="#0006",i.beginPath(),i.roundRect(5,5,182,118,7),i.fill(),i.fillStyle=t,i.beginPath(),i.roundRect(8,7,176,114,6),i.fill(),s(17,15,158,66,"#f5ecd9"),s(17,15,158,20,h),r(u,96,32,p,19,150),i.fillStyle=t,i.beginPath(),i.roundRect(48,42,96,31,15),i.fill();for(let x of[66,126])o(x,57,11,"#f5ecd9"),o(x,57,5,t);s(60,96,72,20,"#2a272c")})),[["dame","CARTES","54, DONT UNE REINE","#da080a"],["des","D\xC9S PIP\xC9S","GARANTIS","#121014"],["briquet","ALLUMETTES","DERNI\xC8RE CHANCE","#e8b44c"],["tours","FEUILLES","LONGUES COMME LA NUIT","#1d46d0"],["couronne","PIN\u2019S","NE PAS PORTER SAGEMENT","#121014"],["leopard","FAUX ONGLES","GRIFFES INCLUSES","#da080a"],["bandana","LACETS","ROUGES, FORC\xC9MENT","#8d0408"],["huit","PORTE-BONHEUR","NON REMBOURS\xC9","#6a2599"]].forEach(([u,h,d,p],x)=>n(ip(x),p,()=>{yt(i,u,0,38,192,112),s(0,0,192,40,p);let m=x===2?t:e;r(h,96,31,m,33,180),s(0,148,192,44,p),r(d,96,176,m,20,182)}));for(let[u,h,d]of[[0,"MAGNET","4.50"],[1,"MUG","9.90"]])n(op(u),"#fbf8de",()=>{s(0,0,256,30,"#d3101f"),r(h+" SOUVENIR",128,23,e,22,236,"Arial"),r("CHF "+d,128,98,t,62,226)})}function Ru(i){return Ru.map??=i(1024,192,e=>{e.fillStyle="#fff7e6",e.fillRect(0,0,1024,192),e.fillStyle="#da080a",e.fillRect(0,0,230,192),e.fillRect(794,0,230,192),e.textAlign="center",e.fillStyle="#fff7e6",e.font="700 128px BK",e.fillText("24",115,142),e.fillText("24",909,142),e.fillStyle="#121014",e.font="700 150px BK",e.fillText("TABAC",512,150,520)})}function oy(i){return i(256,640,e=>{let t=(n,r,s,o,a,l)=>{e.save(),e.translate(n,r),e.rotate(a),e.fillStyle="#0005",e.fillRect(-s/2+3,-o/2+5,s,o),l(s,o),e.restore()};e.textAlign="center",t(128,120,216,170,-.04,(n,r)=>{e.fillStyle="#f5ecd9",e.fillRect(-n/2,-r/2,n,r),e.fillStyle="#121014",e.font="700 46px BK",e.fillText("HORS SERVICE",0,-22,196),e.font="700 30px BK",e.fillText("COMME TON EX",0,20,190),e.fillStyle="#da080a",e.fillText("(\xC7A MARCHE QUAND M\xCAME)",0,58,200)}),t(120,330,150,150,.09,(n,r)=>yt(e,"griffes",-n/2,-r/2,n,r)),t(150,470,180,100,-.07,(n,r)=>{e.fillStyle="#121014",e.fillRect(-n/2,-r/2,n,r),e.fillStyle="#fff",e.font="700 60px BK",e.fillText("971",0,24,160)}),t(100,575,150,94,.05,(n,r)=>yt(e,"couronne",-n/2,-r/2,n,r))})}function ay(i,e,t,n,r,s){i.save(),i.translate(t,n),i.scale(r/256,s/160),i.beginPath(),i.rect(0,0,256,160),i.clip();let o=(c,f,u,h,d)=>{i.fillStyle=d,i.fillRect(c,f,u,h)},a=(c,f)=>{i.fillStyle=c,i.fill(new Path2D(f))},l=(c,f,u,h,d)=>{i.fillStyle=d,i.beginPath(),i.ellipse(c,f,u,h,0,0,7),i.fill()};if(e==="cervin")o(0,0,256,160,"#1a1440"),l(206,38,17,17,"#f5ecd9"),a("#3d3a78","M0 118L46 78L74 98L104 70L172 112L214 76L256 108V160H0"),a("#121014","M52 146L112 40Q124 14 142 18L150 34L204 146"),a("#f5ecd9","M112 40Q124 14 142 18L150 34L163 61L150 56L141 78L130 52L118 88L104 74L92 96L88 84"),a("#da080a","M0 134Q60 116 128 136T256 128V160H0");else if(e==="edelweiss"){o(0,0,256,160,"#121014");for(let[c,f,u]of[[9,62,"#c9c4b4"],[9,46,"#f5ecd9"]])for(let h=0;h<c;h++)i.save(),i.translate(128,80),i.rotate(h*2*Math.PI/c+(f<50?.35:0)),a(u,"M-9 0Q-15 "+-f*.6+" 0 "+-f+"Q15 "+-f*.6+" 9 0"),i.restore();for(let c=0;c<7;c++){let f=c*Math.PI/3,u=c===6?0:14;l(128+u*Math.cos(f),80+u*Math.sin(f),8,8,"#e8b44c")}}else o(0,0,256,160,"#e8b44c"),a("#f5ecd9","M70 58Q128 34 186 58Q182 132 128 144Q74 132 70 58"),a("#121014","M70 58Q92 44 112 46Q108 88 80 100Q70 82 70 58M186 58Q168 47 152 45Q152 74 180 92Q186 76 186 58"),a("#121014","M72 62Q38 48 30 66Q46 86 74 78M184 62Q218 48 226 66Q210 86 182 78"),a("#c9b48a","M92 46Q78 34 82 16Q92 32 106 42M164 46Q178 34 174 16Q164 32 150 42"),a("#121014","M80 68H176V80Q170 96 152 94Q136 92 134 78H122Q120 92 104 94Q86 96 80 80Z"),l(128,120,33,20,"#eba58f"),l(115,118,5,7,"#7c3a30"),l(141,118,5,7,"#7c3a30"),i.strokeStyle="#e8b44c",i.lineWidth=5,i.beginPath(),i.arc(128,132,26,.35,2.8),i.stroke();i.restore()}function Kd(i,e,t){let n=[],r=[],s=[],o=[],a=new V,l=new Gt,c=new Wt,f=new $t;function u(d,p,x,m,g,M,T,b,_=0,y=0,v=0,S){let{position:w,normal:E,uv:A}=d.attributes,C=n.length/3;c.setFromEuler(l.set(_,y,v));for(let F=0;F<w.count;F++){a.fromBufferAttribute(w,F).set(a.x*M,a.y*T,a.z*b).applyQuaternion(c),n.push(x+a.x,m+a.y,g+a.z),a.fromBufferAttribute(E,F).set(a.x/M,a.y/T,a.z/b).normalize().applyQuaternion(c),r.push(a.x,a.y,a.z);let[P,O,D,N]=S&&F<8?S:p,X=wt.clamp(A.getX(F),0,1);s.push((P+3+X*(D-6))/Zd,1-(O+3+(1-A.getY(F))*(N-6))/$d)}for(let F of d.index.array)o.push(F+C)}function h(){let d=new it;d.setAttribute("position",new Ye(n,3)),d.setAttribute("normal",new Ye(r,3)),d.setAttribute("uv",new Ye(s,2)),d.setIndex(o),e(i,d,t,0,0,0)}return{ajouter:u,paquet:(...d)=>u(f,...d),poser:h}}function ly(){let i=new $t(1,1,1,4,8,1),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),s=e.getZ(t),o=.05+Math.pow(Math.max(0,1-4*r*r),.6)*(.58+.42*Math.cos(n*Math.PI));e.setXYZ(t,n*(1+.05*Math.cos(2*Math.PI*r)),r,s*o+.038*Math.cos(16*n+r*4))}return i.computeVertexNormals(),i}function ap(i,{groupe:e,b:t,pl:n,mesh:r,serie:s,tube:o,joint:a,black:l,acier:c,inoxNoir:f,inoxClair:u,ombre:h,blanc:d,chrome:p,std:x,print:m}){let g=4589,M=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,T=m(Zd,$d,sy),b=x(16777215,.48,.03,{map:T,emissiveMap:T,emissive:16777215,emissiveIntensity:.21,envMapIntensity:.46}),_=x(4343114,.58,.2);function y(S,w,E,A,C,F=.104,P=0){S.paquet(Jd(w),E,A+F/2,C,.067,F,.03,0,P,0,jd(w))}for(let S of[-1,1]){let w=e(S*3.53,0,0,0,i);t(w,l,0,.074,.305,1.888,.143,.61),t(w,a,0,.542,.343,1.992,.843,.686);for(let E=0;E<4;E++){let A=(E-1.5)*.49;for(let[C,F]of[[.433,.59],[.843,.209]])t(w,_,A,C,.697,.483,F,.034),t(w,l,A,C+F*.34,.715,.147,.027,.019),t(w,u,A,C+F*.34+.008,.729,.158,.012,.02);o(w,p,A+.193,.884,.717,.015,.013,"z"),t(w,a,A+.193,.884,.725,.004,.015,.003)}if(t(w,f,0,.981,.378,2.01,.047,.756),t(w,u,0,1.004,.378,2.01,.012,.753),S<0){n(w,h,0,.009,.55,3.8,1.37,-Math.PI/2);continue}t(w,a,0,1.828,.18,1.992,1.639,.31);for(let E of[-.984,0,.984])t(w,_,E,1.846,.381,.032,1.671,.628),t(w,f,E,1.834,.696,.027,1.637,.009);t(w,f,0,2.663,.38,2.015,.094,.76),t(w,d,0,2.611,.644,1.936,.009,.118),qd(w,{b:t,pl:n,mesh:r,serie:s,std:x,print:m,blanc:d,ombre:h}),n(w,h,0,.009,.55,3.8,1.37,-Math.PI/2)}v();function v(){let S=e(-5.64,0,7.81,Math.PI/2,i),w=Kd(S,r,b),E=x(11732491,.42,.22),A=.96;t(S,l,0,1.12,-.02,A+.05,1.8,.22),t(S,E,0,1.12,.05,A,1.76,.2),t(S,f,0,1.12,.151,A-.05,1.7,.012),t(S,d,0,1.885,.15,A-.14,.156,.03),n(S,x(16777215,.6,0,{map:Ru(m),emissive:16777215,emissiveMap:Ru.map,emissiveIntensity:.9}),0,1.885,.167,A-.16,.15);for(let C=0;C<3;C++){let F=1.38-C*.27;t(S,a,-.095,F+.055,.14,.7,.205,.02);for(let P=0;P<8;P++){let O=-.095+(P-3.5)*.0855,D=(P*3+C*5)%16;for(let N=0;N<2;N++)y(w,D,O,F-.032-N*.002,.165-N*.034,.118,(M()-.5)*.03);t(S,u,O,F-.072,.168,.074,.026,.03),t(S,l,O,F-.072,.185,.036,.01,.004)}n(S,x(13425370,.12,.2,{transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:1.6}),-.095,F+.055,.186,.71,.205)}t(S,u,.375,1.31,.16,.15,.44,.016),t(S,l,.375,1.455,.17,.1,.055,.006),t(S,l,.375,1.375,.17,.052,.007,.006);for(let C=0;C<4;C++)for(let F=0;F<3;F++)t(S,a,.375+(F-1)*.036,1.3-C*.034,.17,.026,.022,.008);t(S,l,-.095,.475,.15,.7,.17,.03),t(S,u,-.095,.565,.168,.72,.018,.03),t(S,u,-.095,.392,.168,.72,.018,.03),n(S,x(16777215,.85,0,{map:oy(m),alphaTest:.4}),.362,.83,.16,.2,.5),n(S,h,0,.011,.2,1.5,.8,-Math.PI/2),w.poser()}return S=>{let w=Kd(S,r,b),E=x(13425370,.16,.22,{transparent:!0,opacity:.09,depthWrite:!1,envMapIntensity:1.55}),A=new Lt(.5,.47,1,20,1,!0,-Math.PI/2),C=new ji(.5,18),F=new En(.027,.0062,6,10,Math.PI),P=[1032,1056,20,14];function O(re,ce,ue){w.paquet(op(re),ce,ue-.009,.437,.066,.027,.004)}function D(re,ce,ue){t(S,u,re,ce+.071,.345,.88,.138,.006,-.16);for(let Y=0;Y<8;Y++)w.paquet(rp((Y*3+(ue>0?4:0))%8),re+(Y-3.5)*.107,ce+.07+(Y%2?.008:-.006),.3535,.098,.092,.007,-.16,0,(M()-.5)*.1);O(0,re-.3,ce),O(0,re+.3,ce)}function N(re,ce,ue){for(let Y=0;Y<7;Y++){let J=(Y+(ue>0?3:0))%6,Te=re+(Y-3)*.124-.008,we=.365,be=(M()-.5)*.5;w.ajouter(A,sp(J),Te,ce+.047,we,.079,.094,.079,0,be,0),w.ajouter(C,P,Te,ce+.083,we,.074,.074,1,-Math.PI/2),w.ajouter(F,P,Te+.039*Math.cos(be),ce+.047,we-.039*Math.sin(be),1,1.15,1,0,be,-Math.PI/2)}O(1,re-.3,ce),O(1,re+.3,ce)}for(let re of[-1,1]){let ce=re*1.79;t(S,l,ce,.51,.245,.927,.711,.043);for(let ue of[-1,1])t(S,f,ce+ue*.469,.51,.352,.029,.74,.229),t(S,u,ce+ue*.469,.51,.467,.011,.738,.008);for(let ue of[.157,.866])t(S,f,ce,ue,.36,.932,.033,.206),t(S,c,ce,ue,.466,.935,.011,.012);t(S,d,ce,.842,.381,.893,.008,.063);for(let ue=0;ue<4;ue++){let Y=.201+ue*.164;if(t(S,_,ce,Y,.348,.907,.014,.154),t(S,a,ce,Y,.429,.907,.029,.012),ue===2){D(ce,Y+.007,re);continue}if(ue===3){N(ce,Y+.007,re);continue}if(ue===1)for(let J=0;J<6;J++)w.paquet(np((J+(re<0?0:2))%8),ce+(J-2.5)*.147,Y+.052,.386,.136,.09,.022,-.07,(M()-.5)*.1,0);else for(let J=0;J<7;J++)w.paquet(ip((J+(re<0?0:1))%8),ce+(J-3)*.124,Y+.062,.386,.108,.112,.036,-.05,(M()-.5)*.12,0)}n(S,E,ce,.51,.454,.9,.677)}let X=-2.185,L=e(X,1.047,.17,0,S),z=ly();t(L,a,0,.007,0,.404,.014,.361),t(L,_,0,.244,-.173,.398,.48,.017),w.paquet(Qs(0),X,1.464,.013,.392,.145,.009);for(let re=0;re<3;re++){let ce=.019+re*.11,ue=.115-re*.111;t(L,l,0,ce,ue,.405,.016,.117),t(L,f,0,ce+.024,ue+.055,.402,.033,.009);for(let Y of[-1,1])t(L,a,.199*Y,ce+.031,ue,.01,.054,.113);for(let Y=0;Y<4;Y++){let J=(Y-1.5)*.094;for(let Te=0;Te<2;Te++){let we=(M()-.5)*.07;w.ajouter(z,Qd((re*2+(Y>>1))%6),X+J,1.129+ce,.175+ue-.044*Te,.085,.147,.041,-.137,we,we*.65)}}}n(L,h,0,.004,.034,.64,.59,-Math.PI/2);let U=1.847,H=1.045,ee=.38;t(S,a,U,H+.01,ee,.543,.018,.215),t(S,f,U,H+.04,ee+.108,.543,.047,.009);for(let re=0;re<=6;re++)t(S,_,U+(re-3)*.089,H+.041,ee,.004,.053,.212);for(let re=0;re<5;re++){let ce=.013+.012*re;t(S,a,U,H+.013+ce/2,ee+.078-.037*re,.541,ce,.037)}for(let re=0;re<6;re++)for(let ce=0;ce<(re===4?3:5);ce++)w.paquet(ep(re),U+(re-2.5)*.089,H+.048+.012*ce,ee+.078-.037*ce,.082,.047,.016,-.53,0,0);w.paquet(Qs(1),U,H+.031,ee+.117,.17,.057,.006),n(S,h,U,1.053,ee,.724,.421,-Math.PI/2);let k=2.272,fe=1.05,xe=.252,W=x(15005437,.105,.2,{transparent:!0,opacity:.18,depthWrite:!1,envMapIntensity:2}),j=[[.008,.001],[.09,.001],[.1,.014],[.1,.218],[.094,.232],[.079,.243],[.079,.256]];r(S,new Jt(j.map(re=>new Ne(...re)),24),W,k,fe,xe),o(S,u,k,fe+.258,xe,.085,.023),o(S,p,k,fe+.249,xe,.087,.006),o(S,f,k,fe+.276,xe,.022,.018),o(S,p,k,fe+.285,xe,.027,.007);let $=new fi(1,8,5);for(let re=0;re<6;re++)for(let[ce,ue]of[[.077,13],[.042,7],[0,1]])if(!(re<5&&ce<.07))for(let Y=0;Y<ue;Y++){let J=(Y+re%2*.5)*Math.PI*2/ue;w.ajouter($,tp(Math.floor(M()*6)),k+ce*Math.sin(J),fe+.026+re*.032+(M()-.5)*.007,xe+ce*Math.cos(J),.018,.017,.018)}let ae=new Lt(.101,.101,.046,14,1,!0,-.655,1.31);w.ajouter(ae,Qs(2),k,fe+.112,xe,1,1,1),n(S,h,k,1.052,xe,.382,.362,-Math.PI/2),w.poser()}}var lp=[{l:.7004,rang:0,x:.1988,c:[[.0036,.9936],[.0013,.9808],[.0025,.7596],[.0025,.0192],[.0058,.0065],[.0097,.0021],[.0225,4e-4],[.2777,.0026],[.4224,.0026],[.4777,.0143],[.5288,.0312],[.5756,.0568],[.6139,.0873],[.6394,.1152],[.653,.1341],[.6791,.1852],[.6912,.2235],[.7004,.2873],[.6956,.3554],[.683,.4022],[.6704,.4319],[.6369,.483],[.6112,.5085],[.5841,.5279],[.5806,.5341],[.5821,.5383],[.6096,.5639],[.6397,.6021],[.657,.6362],[.671,.683],[.6756,.7383],[.6709,.7851],[.6573,.8361],[.6437,.8657],[.6309,.8863],[.6111,.9127],[.5945,.9297],[.5458,.9643],[.5075,.9821],[.4777,.9911],[.4352,.9994],[.048,.9994],[.014,.9987]],t:[[[.1998,.8064],[.2097,.8097],[.3331,.8097],[.3714,.8092],[.3969,.8112],[.4182,.8076],[.4437,.7976],[.4565,.7877],[.4728,.7681],[.4826,.7468],[.4879,.7255],[.4877,.7128],[.4813,.6872],[.47,.6617],[.4588,.6489],[.4267,.6264],[.3969,.618],[.2012,.618],[.1965,.6234],[.1952,.6319],[.1952,.7936],[.1962,.8021]],[[.2008,.4319],[.2097,.4338],[.4054,.4338],[.4309,.4278],[.4479,.4197],[.465,.4077],[.4786,.3936],[.4947,.3675],[.5005,.3511],[.5053,.3213],[.5049,.3],[.4955,.2617],[.4836,.2405],[.4692,.2241],[.4565,.2141],[.4309,.2016],[.3884,.1924],[.2309,.1924],[.2097,.1926],[.2012,.1963],[.1972,.2064],[.1972,.4192],[.1972,.4277]]]},{l:.8001,rang:0,x:.8697,c:[[.2876,.995],[.2833,.9892],[.2779,.9725],[.2117,.7342],[1e-4,.0066],[.0027,.0024],[.011,2e-4],[.1727,2e-4],[.1855,.0023],[.1915,.0109],[.2438,.1896],[.2493,.198],[.2578,.2009],[.3727,.2011],[.5003,.2011],[.5301,.2006],[.5376,.1981],[.5515,.164],[.5982,.0161],[.6067,.0034],[.6194,.0019],[.7471,.0019],[.7896,.0041],[.7977,.0066],[.8001,.0151],[.7902,.0492],[.7012,.3215],[.4677,.9895],[.4578,.997],[.4365,.9988],[.2961,.9988]],t:[[[.3812,.6838],[.3854,.6828],[.3907,.6704],[.4754,.4066],[.4748,.3955],[.4663,.3919],[.3088,.3919],[.3023,.3938],[.2997,.3981],[.3681,.6491],[.3759,.6746]]]},{l:.6634,rang:0,x:1.675,c:[[.0059,.9893],[2e-4,.9723],[.0042,.9255],[.0098,.4745],[.0136,.2447],[.0136,.0065],[.0227,.0012],[.0312,1e-4],[.2822,1e-4],[.3461,.0046],[.4014,.0176],[.4482,.0352],[.4907,.0604],[.5248,.0881],[.5517,.1171],[.5758,.1516],[.5944,.1852],[.6149,.232],[.6285,.2703],[.6451,.3298],[.6582,.4022],[.6625,.4532],[.6625,.5511],[.6582,.5894],[.6448,.6617],[.6147,.7553],[.5758,.8312],[.5558,.8617],[.5353,.8872],[.5035,.9192],[.478,.9397],[.4269,.9694],[.3673,.9898],[.3333,.9955],[.2482,.9977],[.0184,.9977],[.0104,.9936]],t:[[[.1989,.7979],[.2227,.8006],[.312,.8006],[.3333,.7948],[.3546,.7858],[.3801,.7696],[.4014,.7478],[.4244,.7128],[.441,.6745],[.4535,.6277],[.4627,.5596],[.4645,.4872],[.4584,.4064],[.4493,.3596],[.4318,.3085],[.4073,.266],[.3886,.2439],[.3681,.2277],[.3503,.2178],[.312,.2051],[.2525,.2014],[.2184,.2023],[.2099,.2039],[.2018,.2107],[.2018,.6574],[.1952,.7638],[.1953,.7893]]]},{l:.6632,rang:0,x:2.3813,c:[[.0057,.9913],[7e-4,.9681],[.0038,.8745],[.008,.6277],[.008,.0235],[.0152,.0065],[.019,.0022],[.0269,1e-4],[.1971,.001],[.295,.001],[.3545,.009],[.4014,.022],[.4524,.0467],[.495,.0739],[.5294,.1043],[.5611,.1426],[.5897,.1852],[.6192,.249],[.632,.283],[.6449,.3298],[.6534,.3724],[.6628,.4405],[.6628,.5468],[.6494,.6447],[.6359,.7],[.6231,.7383],[.6074,.7766],[.5806,.8277],[.5439,.8787],[.495,.9272],[.4439,.9611],[.3928,.9826],[.3375,.9954],[.2907,.9988],[.0993,.9972],[.0142,.9972]],t:[[[.2014,.7961],[.2099,.7998],[.3035,.7998],[.3503,.7862],[.3831,.7638],[.407,.7383],[.4273,.7043],[.4406,.6702],[.4536,.6192],[.4584,.5766],[.4597,.5085],[.4597,.4277],[.449,.3681],[.4354,.3225],[.4186,.2873],[.3906,.249],[.3758,.2354],[.3545,.2217],[.312,.2055],[.2737,.2005],[.2184,.2002],[.2099,.2014],[.2021,.2065],[.2007,.6107],[.2007,.7851]]]},{l:.2087,rang:0,x:3.0992,c:[[.0057,.9998],[1e-4,.9871],[.0037,.9105],[.0084,.6509],[.0084,.0127],[.017,.0042],[.028,6e-4],[.1642,6e-4],[.194,.0021],[.2025,.0049],[.2078,.0127],[.2068,.0297],[.2043,.2595],[.2043,.9913],[.1982,.9999],[.1812,1.0046],[.0153,1.0046]],t:[]},{l:.5853,rang:0,x:3.3952,c:[[.0044,1.0005],[6e-4,.9911],[.0012,.9741],[.0012,.7018],[.0068,.5996],[.0068,.3912],[.0105,.3273],[.0105,.021],[.0131,.0082],[.0172,.0037],[.0257,7e-4],[.115,.0013],[.532,.0013],[.5745,.0044],[.5823,.0082],[.5845,.021],[.5845,.1869],[.5817,.1954],[.577,.1997],[.5618,.2013],[.2129,.2013],[.2054,.2039],[.2015,.2125],[.2015,.4209],[.2037,.4294],[.2129,.4324],[.2427,.4345],[.515,.4345],[.523,.438],[.5286,.4465],[.5279,.455],[.5279,.6167],[.5192,.6233],[.4937,.6243],[.2086,.6243],[.2001,.6281],[.1979,.6379],[.1979,.8039],[.2001,.8106],[.2044,.8152],[.5618,.8152],[.5747,.8209],[.5782,.8337],[.5782,.9953],[.5753,1.0038],[.5703,1.0085],[.5618,1.0077],[.0172,1.0077]],t:[]},{l:.6798,rang:0,x:4.0101,c:[[.1129,.9713],[.0818,.9383],[.0599,.9042],[.0404,.8617],[.0309,.8276],[.0257,.7979],[.0261,.7255],[.0391,.6745],[.0517,.6447],[.0687,.6149],[.0954,.5809],[.1171,.5588],[.1554,.5279],[.2277,.4824],[.3937,.3952],[.4322,.3681],[.449,.3504],[.4621,.3298],[.4677,.3128],[.469,.283],[.4632,.2575],[.454,.2405],[.4343,.2192],[.4149,.206],[.3809,.1935],[.3469,.1877],[.3256,.1879],[.2958,.1924],[.2703,.2016],[.249,.2134],[.232,.2272],[.2181,.2447],[.2017,.283],[.1965,.3171],[.196,.3554],[.1895,.3647],[.0873,.3647],[.0107,.3611],[.0042,.3554],[2e-4,.3383],[4e-4,.3],[.0049,.2575],[.0181,.2064],[.036,.1639],[.057,.1298],[.0816,.1001],[.1001,.0822],[.1426,.0509],[.1724,.0352],[.215,.0186],[.2448,.0098],[.2958,7e-4],[.3767,7e-4],[.432,.009],[.466,.0177],[.5085,.0341],[.5382,.049],[.569,.0703],[.5925,.0916],[.6194,.1213],[.6467,.1639],[.6631,.2022],[.6756,.249],[.6798,.2915],[.6755,.3383],[.6625,.3851],[.6494,.4149],[.6286,.449],[.6086,.4745],[.5851,.4994],[.5426,.5358],[.4657,.5851],[.3086,.665],[.2648,.6915],[.2431,.7128],[.2316,.7298],[.2221,.7596],[.2217,.7766],[.2267,.7979],[.2349,.8149],[.2489,.8319],[.266,.8452],[.3001,.859],[.3213,.8627],[.3511,.8627],[.3724,.8584],[.3995,.8489],[.4192,.8365],[.4368,.8191],[.451,.7979],[.4585,.7808],[.4636,.7596],[.4654,.7255],[.4703,.7167],[.4788,.7154],[.666,.7154],[.6714,.7213],[.6724,.7298],[.6719,.7596],[.6673,.7893],[.654,.8404],[.6325,.8872],[.6064,.9265],[.5858,.951],[.5383,.9904],[.5,1.0125],[.4617,1.0284],[.432,1.0374],[.3894,1.0461],[.3298,1.0495],[.283,1.0462],[.2362,1.0371],[.2107,1.0293],[.1682,1.0107],[.1341,.9899]],t:[]},{l:.7856,rang:1,x:1.2394,c:[[.003,.9864],[5e-4,.975],[.0027,.3665],[.0039,.1708],[.0039,.0134],[.0072,.0061],[.0157,.0027],[.1987,.0027],[.2072,.0036],[.2114,.0067],[.2138,.0176],[.2138,.3112],[.2182,.3197],[.2692,.3836],[.2846,.4006],[.2923,.4036],[.2969,.4006],[.3143,.3751],[.5476,.0069],[.5561,.0021],[.5646,.0017],[.7093,.0017],[.7433,1e-4],[.7773,.0024],[.784,.0049],[.7841,.0134],[.7738,.0304],[.5462,.3878],[.4395,.558],[.4345,.5708],[.4455,.5898],[.7518,.9764],[.7554,.9835],[.7536,.9877],[.7263,.9899],[.5093,.9899],[.5003,.9877],[.4909,.9792],[.461,.9409],[.2847,.7112],[.2202,.6303],[.2157,.6276],[.2114,.6294],[.2097,.6346],[.2097,.9622],[.2071,.9835],[.2029,.9875],[.1944,.9898],[.0157,.9898]],t:[]},{l:.2257,rang:1,x:2.0654,c:[[.0024,.9856],[2e-4,.9755],[.0044,.7925],[.0072,.5032],[.0072,.0139],[.0152,.0043],[.0279,.0013],[.1726,.0013],[.2066,.001],[.2213,.0054],[.2255,.0139],[.2235,.0692],[.2223,.2224],[.218,.5458],[.218,.9797],[.2086,.9883],[.1981,.9905],[.0152,.9905],[.0067,.9892]],t:[]},{l:.6384,rang:1,x:2.3975,c:[[.0065,.9888],[.0012,.9808],[1e-4,.9723],[.0042,.8829],[.0081,.5936],[.0081,.0192],[.0149,.0065],[.0235,.0012],[.032,1e-4],[.232,.0019],[.4234,.0025],[.5766,.0025],[.6234,.0044],[.6357,.0107],[.638,.0235],[.638,.1894],[.6364,.2022],[.6319,.2082],[.6234,.2107],[.5681,.2101],[.249,.2101],[.232,.2103],[.2247,.2149],[.2205,.2235],[.2204,.7128],[.2204,.9042],[.218,.9808],[.212,.9893],[.2022,.9918],[.015,.9918]],t:[]},{l:.6549,rang:1,x:3.0915,c:[[.0102,.9852],[.0018,.9687],[.0019,.9474],[.0019,.7645],[.014,.5985],[.0151,.4368],[.0151,.0326],[.0165,.0114],[.0187,.005],[.0273,7e-4],[.0485,3e-4],[.6272,3e-4],[.6442,.0019],[.6517,.0071],[.6545,.0199],[.6545,.1816],[.6532,.1943],[.648,.2028],[.6357,.205],[.24,.205],[.2323,.2071],[.2272,.2113],[.2261,.4581],[.2274,.7304],[.227,.8283],[.227,.973],[.2187,.9857],[.1974,.9888],[.023,.9888]],t:[]}];function fy(){let i=Dt(640,400),e=i.getContext("2d"),t=jt(i),n=(o,a,l,c,f)=>{e.fillStyle=f,e.fillRect(o,a,l,c)},r=(o,a,l,c,f)=>{e.fillStyle=f,e.font="500 "+c+"px Code",e.fillText(o,a,l)},s=(o,a)=>{n(0,0,640,400,"#d7e0e0"),n(0,0,640,55,"#163044"),r("CAISSE 01",20,36,23,"white"),r("GEN\xC8VE",516,36,21,"#adcece"),n(14,70,346,175,"#fbfcf9"),r(o?"BADDIES KILL":"EN ATTENTE",32,108,22,"#1b2e35"),n(32,132,309,2,"#ced4d8"),r(o+" ARTICLE"+(o>1?"S":""),32,173,23,"#1b2e35"),n(14,258,346,124,"#234254"),r("TOTAL",31,295,23,"#d5e8eb"),r(o?a:"0 \u20AC",31,357,43,"#fff");for(let l=0;l<12;l++){let c=374+l%3*84,f=70+Math.floor(l/3)*68;n(c,f,77,61,"#f8f8f6"),r("789456123C0,"[l],c+30,f+39,26,"#163044")}n(374,342,245,40,"#227c68"),r("ENCAISSER",437,369,21,"white"),t.needsUpdate=!0};return s(0,""),{map:t,afficherVente:s}}function uy(i,{groupe:e,b:t,pl:n,plaque:r,cible:s,tube:o,metal:a,chrome:l,acier:c,black:f,joint:u,laque:h,rubber:d,print:p,std:x}){let m=e(1.808,1.044,-.004,-.31,i);m.scale.setScalar(.79),t(m,d,0,.009,0,.501,.017,.302),t(m,f,0,.04,0,.527,.053,.331),t(m,h,0,.069,0,.509,.011,.317),o(m,u,0,.098,0,.065,.052),o(m,c,0,.211,0,.049,.204),o(m,l,0,.126,0,.05,.008),o(m,a,0,.313,-.018,.056,.201,"x");let g=e(0,.358,0,0,m);g.rotation.x=-.14,r(g,u,0,0,0,.628,.383,.089,.021),t(g,f,0,0,-.061,.312,.238,.035);for(let b=0;b<9;b++)t(g,u,0,.104-b*.007,-.08,.256,.003,.004);for(let b of[-.282,.282])for(let _ of[-.157,.157])o(g,c,b,_,-.049,.005,.006,"z");let M=p(256,256,b=>{b.fillStyle="#24272a",b.fillRect(0,0,256,256),b.strokeStyle="#e3e3da",b.lineWidth=7,b.lineCap="round",b.beginPath(),b.roundRect(38,93,82,69,9),b.stroke(),b.fillStyle="#e3e3da",b.fillRect(38,107,82,12);for(let _=0;_<4;_++)b.beginPath(),b.arc(103,128,40+_*20,-.61,.61),b.stroke()});t(m,f,-.218,.041,.217,.196,.079,.231),o(m,c,-.218,.094,.187,.041,.17,"x");let T=e(-.218,.121,.232,0,m);return T.rotation.x=-1.05,r(T,h,0,0,0,.189,.191,.037,.018),n(T,x(16777215,.48,.12,{map:M}),0,0,.0225,.163,.163),s(T,"cart",0,0,.018,.202,.201,.05,"Passer \xE0 la caisse"),m}function cp(i,e){let{groupe:t,b:n,pl:r,plaque:s,tube:o,curve:a,metal:l,chrome:c,acier:f,black:u,joint:h,ink:d,laque:p,rubber:x,inoxClair:m,inoxNoir:g,ombre:M,lit:T,std:b,print:_}=e,y=Math.PI/2,v=t(0,0,0,Math.PI,i),S=uy(i,e),{map:w,afficherVente:E}=fy(),A=t(-1.454,1.044,.334,-.057,v);n(A,h,0,.012,0,.26,.024,.195),n(A,p,0,.025,0,.235,.009,.176),o(A,l,0,.04,0,.049,.029),o(A,g,0,.126,0,.038,.212),o(A,c,0,.123,0,.039,.006),o(A,f,0,.21,0,.031,.145,"x");let C=t(0,.224,.042,0,A);C.rotation.x=-.367,s(C,u,0,0,0,.387,.25,.037,.014),n(C,p,0,0,.022,.376,.239,.004),r(C,T(16777215,.82,w),0,0,.025,.366,.229),n(C,h,0,0,-.027,.239,.161,.018);for(let L=0;L<9;L++)n(C,u,0,.024+L*.0057,-.037,.19,.003,.004);for(let L of[-.176,.176])for(let z of[-.103,.103])o(C,f,L,z,-.022,.003,.004,"z");let F=t(-1.454,.804,.443,0,v);n(F,u,0,0,0,.568,.181,.091),n(F,p,0,0,.05,.55,.155,.012),n(F,h,0,-.023,.058,.322,.007,.005),n(F,u,0,.041,.059,.239,.038,.006),n(F,m,0,.053,.068,.232,.012,.018),o(F,c,.213,.008,.06,.017,.01,"z"),n(F,u,.213,.008,.066,.004,.017,.003);for(let L of[-.258,.258])for(let z of[-.057,.057])o(F,f,L,z,.058,.004,.004,"z");for(let L=0;L<8;L++){let z=(L-3.5)*.581,U=L===1?.594:.779;if(n(v,d,z,.107+U/2,.416,.571,U,.018),n(v,g,z,U+.005,.431,.164,.028,.021),n(v,m,z,U+.013,.446,.173,.013,.012),L===0||L===7)for(let H=0;H<6;H++)n(v,u,z,.318+H*.024,.426,.401,.011,.004)}n(v,l,0,.066,.409,4.647,.067,.028),o(v,f,0,.18,.501,.017,4.452,"x");for(let L of[-2.19,0,2.19])o(v,l,L,.18,.46,.014,.092,"z"),o(v,f,L,.18,.428,.033,.009,"z");let P=t(-1.898,1.044,.355,.458,v),O=b(16250089,.9,.01);n(P,x,0,.008,0,.157,.016,.176),n(P,h,0,.075,0,.167,.127,.186),n(P,p,0,.151,-.025,.162,.042,.131,.1),n(P,u,0,.141,.049,.121,.011,.022),n(P,O,0,.189,.064,.082,.107,.002,.29);let D=_(208,256,L=>{L.fillStyle="#f7f4e9",L.fillRect(0,0,208,256),L.fillStyle="#242525",L.textAlign="center",L.font="700 25px BK",L.fillText("BADDIES KILL",104,33),L.font="500 13px Code",L.fillText("GEN\xC8VE",104,53);for(let z=74;z<157;z+=18)L.fillRect(19,z,67+z%5*8,4),L.fillRect(148,z,38,4);for(let z=19;z<188;z+=4)L.fillRect(z,182,1+z*z%7%3,36)});r(P,b(16777215,.9,.01,{map:D}),0,.19,.066,.081,.101,.29),n(P,f,.052,.11,.094,.035,.012,.007);for(let L=0;L<5;L++)n(P,u,.084,.045+L*.01,-.021,.003,.004,.084);let N=t(-1.057,1.033,.316,-.54,v);n(N,h,0,.013,0,.126,.026,.162),n(N,g,0,.029,0,.074,.012,.086),n(N,u,0,.083,0,.043,.144,.049,-.27),n(N,f,0,.098,.021,.027,.039,.017,-.27),n(N,p,0,.173,-.007,.086,.074,.128,.3),n(N,d,0,.155,.056,.076,.056,.009,.3),n(N,m,0,.15,.062,.059,.006,.003,.3);for(let[L,z,U]of[[-1.228,.191,1.033],[-2.098,.214,1.044]])o(v,g,L,U+.002,z,.029,.006),o(v,u,L,U+.006,z,.021,.005);a(v,u,.004,[[-1.017,1.046,.252],[-.988,1.047,.182],[-1.026,1.043,.144],[-1.145,1.043,.161],[-1.22,1.059,.196],[-1.228,1.038,.191]]),a(v,u,.005,[[-1.335,1.057,.308],[-1.292,1.051,.289],[-1.26,1.057,.21],[-1.228,1.038,.191]]),a(v,u,.005,[[-1.934,1.095,.276],[-1.967,1.067,.229],[-2.063,1.052,.199],[-2.098,1.078,.207],[-2.098,1.05,.214]]),n(v,x,-.77,.009,1.012,2.62,.017,.682),r(v,M,-.77,.008,1.012,3.54,.99,-y);let X=t(1.448,0,.795,0,v);return r(X,M,0,.011,0,.85,.85,-y),o(X,u,0,.021,0,.208,.042),o(X,f,0,.064,0,.063,.078),o(X,c,0,.338,0,.026,.5),o(X,u,0,.571,0,.13,.034),o(X,p,0,.622,0,.185,.071),o(X,x,0,.658,0,.174,.018),{afficherVente:E,pos:S}}function fp(i,e,t,n){let r=n,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Dt(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let f=(s()-.5)*53,u=0;for(let h=0;h<e;h++){let d=4*(c*e+h);u=.96*u+(s()-.5)*16;let p=128;i==="inox"&&(p+=f+u+(s()-.5)*29),i==="toile"&&(p+=31*Math.cos((h+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(h%8>3?2:0))*Math.PI*.5)+s()*12),i==="gomme"&&(p+=Math.cos((h+c)*Math.PI/6)*43+Math.cos((h-c)*Math.PI/6)*43+s()*11),l.data[d]=l.data[d+1]=l.data[d+2]=p,l.data[d+3]=255}}if(a.putImageData(l,0,0),i==="inox")for(let c=0;c<480;c++){let f=s()*e,u=s()*t;a.strokeStyle=s()<.52?"#fff5":"#0004",a.lineWidth=s()+.17,a.beginPath(),a.moveTo(f,u),a.lineTo(f+s()**4*117,u+(s()-.5)*20),a.stroke()}return jt(o,{srgb:!1,rep:[1,1],aniso:8})}function hy(i){let e=[],n=0;for(let s of[0,1]){let o=lp.filter(c=>c.rang===s),a=o[0].x;for(let c of o){let f=h=>h.map(([d,p])=>new Ne(i*(n+c.x-a+d),i*p)),u=new Zn(f(c.c));u.holes=c.t.map(h=>new Pi(f(h))),e.push(u)}let l=o.at(-1);n+=l.x+l.l-a+.3}let r=new Li(e,{depth:.052,bevelSegments:2,bevelSize:.0028,bevelThickness:.0042,curveSegments:2});return r.center(),r}function up({groupe:i,b:e,pl:t,mesh:n,serie:r,cible:s,tube:o,curve:a,metal:l,chrome:c,acier:f,black:u,joint:h,ombre:d,produits:p,espace:x,sign:m,print:g,lit:M,std:T,stock:b,couronne:_,reel:y}){let v=Math.PI/2,S=T(1184791,.39,.62),w=T(2763054,.52,.62),E=fp("inox",2048,512,876),A=fp("gomme",768,384,445);A.repeat.set(1.75,1.35);let C=(le,Le=.77,G=.68)=>T(le,G,Le,{roughnessMap:E,bumpMap:E,bumpScale:.00125,envMapIntensity:1.04}),F=C(12501451),P=C(4605513,.73,.77),O=T(1447707,.88,.12,{bumpMap:A,bumpScale:.0026,roughnessMap:A}),D=T(2303274,.47,.29,{bumpMap:E,bumpScale:3e-4}),N=M(16775666,1.36),X=M(16060964,1.75),L=T(16513519,.43,.09,{emissive:16776436,emissiveIntensity:.28}),z=T(13015905,.39,.61),U=T(5841191,.42,.08),H=T(6503467,.58,.02),ee=T(13609586,.41,.53),k=i(0,0,-8.51),fe=(le,Le,G,We,Pe,ke,ge,Q,_e=.02)=>{let Ee=ke/2-_e,B=ge/2-_e,R=new Zn;R.moveTo(-Ee,-B-_e),R.lineTo(Ee,-B-_e),R.quadraticCurveTo(Ee+_e,-B-_e,Ee+_e,-B),R.lineTo(Ee+_e,B),R.quadraticCurveTo(Ee+_e,B+_e,Ee,B+_e),R.lineTo(-Ee,B+_e),R.quadraticCurveTo(-Ee-_e,B+_e,-Ee-_e,B),R.lineTo(-Ee-_e,-B),R.quadraticCurveTo(-Ee-_e,-B-_e,-Ee,-B-_e);let te=new Li(R,{depth:Q,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});te.translate(0,0,-Q/2);let ye=te.attributes.uv;for(let me=0;me<ye.count;me++)ye.setXY(me,ye.getX(me)/ke+.5,ye.getY(me)/ge+.5);return n(le,te,Le,G,We,Pe)},xe=(le,Le,G,We,Pe=.012)=>{o(le,u,Le,G,We,Pe*1.29,.006,"z"),o(le,F,Le,G,We+.004,Pe,.007,"z"),e(le,h,Le,G,We+.008,Pe*.26,Pe*1.34,.002,0,0,.8)},W=ap(k,{groupe:i,b:e,pl:t,mesh:n,serie:r,tube:o,joint:h,black:u,acier:f,inoxNoir:P,inoxClair:F,ombre:d,blanc:N,chrome:c,std:T,print:g});e(k,S,0,1.71,.075,4.99,3.39,.26);for(let le=-49;le<=49;le++){let Le=le*.049;e(k,l,Le,1.78,.24,.046,1.91,.068),e(k,w,Le+.019,1.78,.277,.005,1.91,.009)}for(let le of[-1,1])e(k,H,le*2.444,1.889,.41,.13,2.38,.57),e(k,ee,le*2.398,1.88,.716,.013,2.36,.063);fe(k,H,0,3.019,.48,5.067,.744,.468,.037),fe(k,ee,0,3.014,.73,5.02,.715,.055,.04),fe(k,U,0,3.014,.766,4.994,.681,.032,.033),fe(k,ee,0,3.014,.789,4.873,.59,.01,.067),fe(k,U,0,3.014,.8,4.85,.567,.01,.062);let j=hy(.375);j.computeBoundingBox();let $=j.boundingBox.max.x*2;n(k,j,[L,z],0,3.016,.834,Math.min(1.12,4.1/$),1,.85),e(k,H,0,3.413,.51,5.143,.053,.686),e(k,ee,0,3.388,.816,5.109,.011,.036);for(let le of[2.623,1.205])e(k,P,0,le,.459,4.82,.072,.525),e(k,ee,0,le,.733,4.85,.016,.035);e(k,N,0,2.57,.594,4.75,.019,.182);let ae=.316,re=new Set,ce=Dd(),ue=ha,Y=cn.l*ue,J=cn.h*ue,Te=cn.p*ue,we=Y+.0058;function be(le,Le,G,We,Pe,ke,ge=0){let Q=i(le,Le,G,0,k);Q.rotation.z=ge;let _e=(te,ye,me,De,ie,he,de)=>{let Ae=new At(te,ye),K=Ae.attributes.uv;for(let Se=0;Se<4;Se++)K.setX(Se,me+K.getX(Se)*(De-me));n(Q,Ae,ce,ie,0,he,1,1,1,0,de,0)},Ee=We/(Pe*4)*1,B=.25,R=Math.min(.25,Ee*.5);_e(We,Pe,B-R,B+R,0,ke/2+.0025,0);for(let te of[-1,1])_e(ke,Pe,.5,.5+ke/(Pe*4),te*(We/2+.0015),0,te*v)}for(let le=0;le<4;le++){let Le=1.262+le*ae;for(let G of[-1,1]){let We=+(G>0),Pe=We?"violet":"bleu",ke=G*(le?1.12:1.36),ge=le?1.45:2;e(k,P,ke,Le-.01,.49,ge,.012,.27),e(k,le?w:P,ke,Le-.008,.627,ge,.014,.009),le&&e(k,N,ke,Le-.018,.606,ge-.03,.004,.014);let Q=le===2?0:le===1&&We===1?8:null,_e=Q===null?0:10;if(le===0||Q!==null){let Ee=le===0?5:2,B=le===0?.592:.6+Q*we,R=le===0?.388:.384;for(let ye=0;ye<Ee;ye++)for(let me=0;me<2;me++){let De=G*(B+ye*R),ie=i(De,Le+.0025+Xn.h*(.5+me)+me*.001,.588-me*.003,(y()-.5)*.012,k);b.etui(ie,We,ye===4?Pe:"rouge")}le===0&&be(G*(B+4*R),Le+Xn.h,.588,Xn.l+.012,.082,Xn.p+.004,G*.16);let te=s(k,"case"+We,G*(B+(Ee-1)*R/2),Le+.124,.62,(Ee-1)*R+.376,.254,.132);te.userData.etui=!0}if(le>0){for(let Ee=0;Ee<18;Ee++)for(let B=0;B<2;B++){if(Q!==null&&Ee>=Q&&Ee<Q+_e)continue;let R=G*(.452+Ee*we),te=.59+(y()-.5)*.006,ye=Ee>=14&&le===2,me=b.paquet(k,"pack"+We,R,Le+.002+J*(.5+B)+B*8e-4,te,ue,ye?0:(y()-.5)*.05,ye?Pe:"rouge");re.add(me.mat)}le===2&&be(G*(.452+15.5*we),Le+J*.98,.59,4*we+.006,.092,Te+.006,G*.055)}if(le===1){let Ee=g(512,854,B=>md(B,0,0,512,{inverse:!We}));e(k,S,G*2.114,2.047,.562,.508,.907,.161),t(k,M(16777215,.82,Ee),G*2.114,2.047,.658,.47,.784);for(let B of[-1,1])e(k,P,G*2.114+B*.24,2.042,.668,.009,.864,.013);s(k,"pack"+We,G*2.114,2.043,.68,.478,.865,.068)}}}for(let le of re)le.roughness=.6,le.metalness=0,le.envMapIntensity=.42,le.color.setScalar(.86),le.emissiveIntensity=.16;fe(k,S,0,1.895,.6,.66,1.27,.07,.03),fe(k,P,0,1.895,.585,.7,1.31,.06,.035),t(k,_,0,2.127,.645,.285,.453);let Re=g(512,270,le=>jn(le,0,0,512,{h:270,inverse:!0}));t(k,M(16777215,.87,Re),0,1.671,.646,.515,.272);for(let[le,Le]of x.comptoir.entries()){let G=le?1:-1,We=i(G*1.372,0,.6,0,k),Pe=s(We,"pack"+le,0,2.032,.02,1.96,.935,.12,"Stickers",10);Pe.userData.piece=!0,Pe.userData.tarif="Stickers",Pe.userData.rank=le}function Z(le){e(le,h,0,.51,-.092,4.67,.975,.632),e(le,S,0,.51,.309,2.624,.824,.238),e(le,D,0,.083,.32,4.677,.126,.248),e(le,D,0,.894,.313,4.677,.056,.235),fe(le,D,0,.49,.43,2.603,.812,.037,.044);for(let ge=-1;ge<=1;ge++)e(le,S,ge*.85,.5,.443,.841,.748,.023);for(let ge of[-1,1]){e(le,S,ge*2.302,.495,.303,.066,.829,.259),e(le,F,2.302*ge,.496,.442,.068,.769,.052);for(let Q of[.15,.814])xe(le,2.302*ge,Q,.471,.016)}e(le,H,0,.955,0,4.84,.115,1.109);let Le=T(12044247,.47,.77,{map:E,bumpMap:E,roughnessMap:E,bumpScale:.0018,envMapIntensity:1.04});e(le,Le,0,1.015,0,4.865,.033,1.116);let G=(ge,Q,_e,Ee,B=1.034)=>t(le,d,ge,B,Q,_e,Ee,-v);for(let ge of[-1,1]){G(ge*1.77,.048,1.59,1.46,1.048);for(let Q=0;Q<5;Q++)G(ge*(1.364+Q*.16),ge<0?.224:-.07,.327,.61,1.049),e(le,l,ge*(.959+Q*.086),1.032,-.343,.034,.001,.194,0,-.52,0)}for(let ge of[-.985,.985])G(ge,.03,.8,.52,1.046);G(1.58,.129,.582,.48,1.052);for(let ge of[-.214,0,.212])G(ge,-.238,.495,.636,1.05);for(let ge=0;ge<3;ge++){let Q=ge-1;e(le,P,Q*.21,1.053,-.24,.198,.013,.13),e(le,u,Q*.21,1.067,-.178,.187,.014,.006)}for(let ge of[-.526,.535])o(le,F,0,1.012,ge,.021,4.856,"x");for(let ge of[.083,.891,.984])o(le,c,0,ge,.487,.015,4.655,"x");e(le,X,0,.107,.473,4.526,.012,.017);for(let ge of[-1,1]){e(le,S,ge*1.875,1.036,.011,1.038,.009,1.008);for(let Q=0;Q<15;Q++)e(le,l,ge*1.875,1.042,-.438+Q*.063,.996,.003,.006)}e(le,O,0,1.037,.018,1.79,.019,.742);for(let ge of[-1,1])e(le,S,0,1.047,.018+ge*.352,1.751,.003,.007),e(le,l,ge*.866,1.049,.016,.006,.003,.704);t(le,m("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-v);let We=M(16777215,.93,g(2048,72,(ge,Q,_e)=>{ge.fillStyle="#242528",ge.fillRect(0,0,Q,_e),ge.fillStyle="#d3d3cc";for(let Ee=0;Ee<=200;Ee++)ge.fillRect(23+10*Ee,5,Ee%10?1:3,Ee%10?Ee%5?10:17:23);ge.font="500 23px Code";for(let Ee=0;Ee<=20;Ee++)ge.fillText(String(Ee).padStart(2,"0"),13+Ee*100,57)}));t(le,We,0,1.033,.475,2.05,.063,-v),e(le,ee,0,.981,.557,4.834,.009,.012),t(le,d,0,.01,.51,8,2.1,-v),W(le);let{afficherVente:Pe,pos:ke}=cp(le,{groupe:i,b:e,pl:t,plaque:fe,cible:s,tube:o,curve:a,metal:l,chrome:c,acier:f,black:u,joint:h,ink:S,laque:D,rubber:O,inoxClair:F,inoxNoir:P,ombre:d,lit:M,std:T,print:g});return{plaque:fe,inoxClair:F,led:X,afficherVente:Pe,pos:ke}}function Ce(le){let Le=.09+.91*le;L.emissiveIntensity=Le*.28,X.color.setHex(16060964).multiplyScalar(Le*1.75),N.color.setHex(16775666).multiplyScalar(Le*1.36),_.color.setHex(13112361).multiplyScalar(Le*.78)}return{cadre:k,comptoir:Z,eclairer:Ce}}function hp({scene:i,print:e,std:t,acier:n,joint:r,black:s,b:o,tube:a,solOmbre:l}){let c=159,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=e(1024,1024,T=>{let b="#f0e5c7",_="#17191c",y="#a32230",v=(w,E,A,C,F)=>{T.fillStyle=F,T.fillRect(w,E,A,C)},S=(w,E,A,C,F,P,O="BK")=>{T.font="700 "+C+'px "'+O+'"',T.fillStyle=F,T.textAlign="center",T.fillText(w,E,A,P)};v(0,0,1024,1024,_),v(24,22,976,432,y),v(33,31,958,414,"#292929"),v(39,37,946,402,b),v(42,40,940,396,"#232326"),S("BADDIES KILL",512,284,186,b,834),S("G E N \xC8 V E",512,365,31,b,650,"Arial");for(let w=0;w<1024;w+=5)v(w,0,2,480,"#00000039");for(let w=0;w<69e3;w++)v(f()*1024,f()*474,.8+f()*3,1+f()*3,w%3?"#00000029":"#ffffdd23");for(let w=0;w<4;w++){T.save(),T.translate(w*256,496);let E=["#17131a","#da080a","#17131a","#2b5bff"][w];v(0,0,256,282,E),v(8,8,240,266,b),v(12,12,232,258,E),yt(T,["levres","sucette","briquet","dame"][w],19,21,218,139),S(["LA DALLE","DU SUCRE","DU FEU","DU STYLE"][w],128,216,51,b,211),S(["SAL\xC9","SANS REGRET","S\u2019IL TE PLA\xCET","SI TU PEUX"][w],128,250,20,b,200,"Arial"),T.restore()}v(0,792,148,232,"#ece8d9"),S("BK   KIOSQUE",74,826,24,_,128);for(let w=0;w<8;w++)v(13,841+w*13,19+f()*53,3,_),v(102,841+w*13,28,3,_);for(let w=12;w<136;w+=4)v(w,967,1+f()*2,32,_);for(let w=0;w<3;w++){let E=160+w*288;v(E,792,288,232,b),v(E+4,796,280,224,_),v(E+7,799,274,218,b),S(["CROUSTILLE","\xC7A COLLE","NOIR"][w],E+144,868,56,y,252),S(["971","BK","85 %"][w],E+144,975,120,_,241)}}),h=[],d=[],p=[];function x(T,b,_,y,v,S,w,E,A,C,F,P){let O=new Je().makeRotationFromEuler(new Gt(S,w,E,"YXZ")).setPosition(T,b,_),D=h.length/3;for(let N=0;N<4;N++){let X=N%2,L=N>>1;h.push(...new V((X-.5)*y,(L-.5)*v,0).applyMatrix4(O).toArray()),d.push((A+2+X*(F-4))/1024,1-(C+2+(1-L)*(P-4))/1024)}p.push(D,D+1,D+2,D+2,D+1,D+3)}let m=Math.PI/2;o(i,s,0,.005,-4.891,1.868,.01,.891),x(0,.011,-4.891,1.85,.871,-m,0,0,0,0,1024,473);for(let[T,b,_]of[[-1.228,-3.22,.47],[3.04,-.951,-.82],[-4.12,-4.62,-.48]])x(T,.0098,b,.071,.122,-m,_,0,0,792,148,232),l(i,T,b,.207,.26);for(let T of[-1,1]){let b=T*1.85;for(let _ of[-1,1]){let y=b+_*.445;a(i,n,y,.071,-3.48,.014,2.38,"z");for(let w of[-2.32,-3.48,-4.64])a(i,r,y,.041,w,.019,.069);if(a(i,n,b,.071,-3.48+_*1.215,.014,.85,"x"),_>0)continue;let v=(T>0?2:0)+(_>0?1:0),S=-3.48+_*1.254;o(i,s,b,.858,S,.146,.155,.009),o(i,n,b,.887,S-_*.019,.044,.014,.045),x(b,.858,S+_*.005,.142,.152,0,_>0?0:Math.PI,0,v*256,496,256,282)}for(let _=0;_<3;_++){let y=-2.9-_*.57,v=b-T*.453,S=[.602,.853,1.086][_];o(i,n,v+T*.016,S+.035,y,.06,.008,.024),o(i,r,v,S,y,.009,.076,.094),x(v-T*.005,S,y,.092,.074,0,-T*m,0,160+288*((_+(T>0?1:0))%3),792,288,232)}}let g=new it;g.setAttribute("position",new Ye(h,3)),g.setAttribute("uv",new Ye(d,2)),g.setIndex(p),g.computeVertexNormals();let M=new rt(g,t(16777215,.91,0,{map:u}));M.layers.set(2),i.add(M)}function dp(i,e){let n=Dt(1536,1536),r=n.getContext("2d"),s=Dt(384,192),o=s.getContext("2d"),a=54304,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;r.fillStyle="#d2cabc",r.fillRect(0,0,1536,1536),r.globalAlpha=.31,r.drawImage(i.image,0,0,1536,1536),r.globalAlpha=1;for(let u=0;u<8;u++)for(let h=-1;h<4;h++){let d=e();if(h===-1)continue;let p=(h+u%2*.5)*384,x=u*192;o.clearRect(0,0,384,192),o.fillStyle=["#85674f22","#90775817","#efe0c92b","#fffae72c","#75583e12"][Math.floor(d*5)],o.fillRect(0,0,384,192);let m=(l()-.5)*.51;for(let g=0;g<8;g++){let M=l()*240-24;o.beginPath(),o.moveTo(0,M);for(let T=1;T<=100;T++)M+=(l()-.5)*4.7+m*4,o.lineTo(T*4,M+Math.sin(T*.13)*5);o.strokeStyle="#8269500c",o.lineWidth=5+l()*9,o.stroke(),o.strokeStyle=g%2?"#7253341c":"#fffbef40",o.lineWidth=.6+l()*1.2,o.stroke()}for(let g=0;g<580;g++){let M=l()*384,T=l()*192,b=.4+l()**4*3.3;o.fillStyle=g%3?"#5d482b3d":"#fffbea73",o.fillRect(M,T,b,.45+l()*.96)}o.lineWidth=1,o.strokeStyle="#f8eedcd9",o.strokeRect(1.7,1.7,380.6,188.6),o.lineWidth=2.7,o.strokeStyle="#5e574c",o.strokeRect(0,0,384,192),r.drawImage(s,p,x),p+384>1536&&r.drawImage(s,p-1536,x)}let c=jt(n,{rep:[1,1]}),f=1/(Math.sqrt(2)*2.4);return c.matrixAutoUpdate=!1,c.matrix.set(12.4*f,8.65*f,0,-12.4*f,8.65*f,0,0,0,1),c}function pp({scene:i,std:e,lit:t,b:n,pl:r,print:s,groupe:o,serie:a,tube:l,sphere:c,metal:f,acier:u,joint:h,black:d,blanc:p,normalMap:x,map:m,reel:g}){let M=Math.PI/2,T=s(512,512,E=>{E.fillStyle="#c9c8c0",E.fillRect(0,0,512,512);for(let A=0;A<44e3;A++)E.fillStyle=A%4?"#5d594e28":"#ffffff81",E.fillRect(g()*512,g()*512,.6+g()*1.7,.7+g()*1.3);E.strokeStyle="#74736e",E.lineWidth=4,E.strokeRect(4,4,504,504),E.strokeStyle="#f9f8f3",E.lineWidth=2,E.strokeRect(1,1,510,510)});T.wrapS=T.wrapT=on,T.repeat.set(19,14);let b=e(16777215,.91,0,{map:T,emissive:16777215,emissiveMap:T,emissiveIntensity:.026});r(i,b,0,3.478,-4.34,11.78,8.68,M);let _=t(16774632,1.02,s(128,128,E=>{E.fillStyle="#fffef9",E.fillRect(0,0,128,128);for(let A=0;A<9;A++)E.strokeStyle="rgba(103,108,116,"+.39/(A+1)+")",E.lineWidth=2,E.strokeRect(A,A,128-A*2,128-A*2)}));for(let E=-8;E<=8;E+=4)for(let A=1;A<=12;A+=3){let C=E*.62,F=-(A+.5)*.62;n(i,p,C,3.462,F,.605,.022,.605),(A===10||(E/4+(A-1)/3)%2===0)&&r(i,_,C,3.448,F,.583,.583,M)}let y=o(-1.24,3.429,-3.72);n(y,p,0,0,0,1.15,.095,1.15),n(y,h,0,-.05,0,1.094,.012,1.094),n(y,p,0,-.074,0,.92,.05,.92);for(let E of[-1,1])n(y,p,E*.51,-.059,0,.023,.02,1),n(y,p,0,-.059,E*.51,1.05,.02,.023);for(let E=0;E<28;E++)n(y,u,0,-.1,(E-13.5)*.024,.59,.006,.012);n(y,f,.38,-.1,.38,.07,.009,.021);let v=e(4737098,.67,.09,{map:m,normalMap:x,normalScale:new Ne(.29,.29)}),S=e(14210507,.87,0,{normalMap:x,normalScale:new Ne(.18,.18)});n(i,S,0,1.76,-8.7,12.4,3.55,.13);let w=e(11245184,.46,.43);for(let E of[-1,1]){n(i,v,E*5.88,1.74,-4.31,.16,3.49,8.64),n(i,S,E*5.79,1.736,-.655,.04,3.47,1.31);for(let A=0;A<7;A++)n(i,w,E*5.79,1.737,-1.32-A*1.193,.035,3.47,.019);n(i,f,E*5.75,.068,-4.25,.1,.132,8.5),n(i,f,E*4.86,.068,-8.56,1.85,.132,.093);for(let A of[-1.22,-7.77]){let C=o(E<0&&A===-1.22?-3.48:E*4.4,3.44,A);E<0&&A===-1.22&&(C.position.set(-3.536,3.233,-1.131),l(C,u,0,.126,0,.026,.228),l(C,p,0,.229,0,.081,.035)),l(C,p,0,0,0,.103,.071),a(C,c,d,0,-.036,0,.081,.075,.081),E<0&&A===-1.22?(a(C,c,u,.036,-.08,-.057,.024,.024,.024),a(C,c,d,.046,-.085,-.073,.017,.017,.017)):a(C,c,u,-E*.038,-.078,A<-3?.045:-.045,.019,.019,.019)}}}var Cu=Math.PI/2;function dy(){let i=Dt(2048,1024),e=i.getContext("2d");e.scale(2,2);let t=(o,a,l,c,f)=>{e.fillStyle=f,e.fillRect(o,a,l,c)},n=(o,a,l,c,f,u)=>{e.fillStyle=u,e.font="700 "+c+"px BK",e.textAlign="center",e.fillText(o,a,l,f)},r=(o,a,l,c,f,u=0)=>{e.fillStyle=f,e.beginPath(),e.ellipse(o,a,l,c,u,0,Math.PI*2),e.fill()},s=o=>{let a=e.createLinearGradient(0,0,256,0);return o.forEach((l,c)=>a.addColorStop(c/(o.length-1),l)),a};for(let o=0;o<2;o++){e.save(),e.translate(o*256,0);let a=o?"#0c6953":"#14589b",l=o?"#accebd":"#b8d7e5",c=o?"#769585":"#7893aa";t(0,0,256,512,s([c,l,"#edf6ff","#78939b","#415563",l,"#eef7fb","#748da2","#f9ffff",c,l,"#e1f8fe",c,"#627985",l,"#f1ffff",c]));for(let f=0;f<21;f++){let u=f<7?61+f*18:355+(f-7)*11;t(0,u,256,2,"#20416075"),t(0,u+3,256,2,"#ffffffa6")}for(let f=0;f<70;f++){let u=f*121%256,h=f*89%510;t(u,h,1+f%3*.65,7+f%4*19,f%4?"#fff5":"#25344929")}t(0,0,256,35,a),t(0,33,256,3,"#0e293b");for(let f=0;f<256;f+=5)t(f,13,1.5,20,"#ffffff66");t(0,12,256,1,"#ffffff77"),t(0,36,256,5,a),t(0,182,256,162,"#f6f7ee"),t(0,182,256,6,a),t(0,332,256,12,a),yt(e,"tours",0,188,256,49),n(o?"BULLE":"NUIT",128,278,60,78,a),n(o?"EAU GAZEUSE":"EAU PLATE",128,301,17,78,a),n("P\xC2QUIS  \xB7  1,5 L",128,321,13,80,a),t(17,252,11,45,a),n("CH",22,277,10,9,"#fff");for(let f=179;f<236;f+=2)t(f,245,f%4*.33+.36,37,"#263b44");for(let f=0;f<5;f++)t(35,251+f*9,38-f%2*7,2,c);e.restore()}for(let o=0;o<2;o++){e.save(),e.translate(512+o*256,0),t(0,0,256,314,o?"#e3421c":"#f1ae30");for(let a=0;a<256;a+=4)t(a,0,1.3,18,"#fffa"),t(a,298,1.3,15,"#fffa");r(128,104,97,48,"#981d16",-.1),r(128,97,97,48,"#ffe792",-.1),e.save(),e.translate(128,97),e.rotate(-.1),e.font="900 62px Arial",e.textAlign="center",e.fillStyle="#19273b",e.fillText("CRAC",0,22,178),e.restore();for(let a=0;a<4;a++){let l=55+a*43,c=195+11*Math.sin(a*2),f=Math.sin(a*11)*.72;r(l,c+5,47,24,"#854015",f),r(l,c,47,24,"#ffd164",f),r(l-4,c-8,34,11,"#ffe599",f)}n(o?"PIMENT BITUME":"SEL DE M\xC8RE",128,269,25,200,"#412216"),t(0,0,256,314,s(["#0003","#fff4","#fff0","#fff0","#fff2","#0004"])),e.restore()}t(512,320,512,192,"#c29a6e"),t(520,329,496,174,"#a37d55"),t(522,331,492,170,"#cca375"),n("CRAC",648,439,90,201,"#5d442c"),n("9  \xD7  150 g",648,474,29,180,"#634931"),t(791,364,182,115,"#f2eee1"),n("FRAGILE, COMME TON EGO",882,390,21,148,"#2d2925");for(let o=804;o<965;o+=4)t(o,406,1+o%3,51,"#231f18");return jt(i,{aniso:4})}function mp(i,e,t=!1){let n=t?[[0,0],[.045,.012],[.045,.235],[.014,.29],[.016,.317],[0,.317]]:[[0,.004],[.036,0],[.044,.01],[.0455,.02],[.043,.031],[.0455,.038],[.0455,.065],[.043,.07],[.045,.074],[.045,.102],[.043,.106],[.043,.205],[.0455,.209],[.0455,.229],[.0435,.234],[.045,.239],[.0425,.25],[.032,.267],[.014,.282],[.014,.288],[.018,.289],[.018,.292],[.014,.2925],[.0156,.295],[.0156,.315],[.0138,.317],[0,.317]],r=new Jt(n.map(([a,l])=>new Ne(a,l)),e),s=r.attributes.uv,o=r.attributes.position;for(let a=0;a<s.count;a++){let l=s.getX(a),c=n[a%n.length][1];if(!t&&c<.02){let f=Math.cos(10*Math.PI*l);o.setY(a,c+.0034*(1+f))}s.setXY(a,(i+.006+.988*l)*.25,.005+.99*c/.317)}return r}function gp(i){let e=new At(1,1,4,4),{position:t,uv:n}=e.attributes;for(let r=0;r<t.count;r++){let s=t.getX(r),o=t.getY(r);t.setXYZ(r,s*(.92+.32*o*o),o,(1-4*s*s)*(1-4*o*o)*(.5+.046*Math.sin(30*s+11*o))),n.setXY(r,.502+.25*i+.246*n.getX(r),.392+.599*n.getY(r))}return e.computeVertexNormals(),e}function py(){let i=new $t(.286,.305,.193,12,8,6),{position:e,uv:t,normal:n}=i.attributes;for(let r=0;r<e.count;r++){let s=e.getX(r),o=e.getY(r),a=e.getZ(r),l=s-wt.clamp(s,-.093,.093),c=a-wt.clamp(a,-.0465,.0465),f=wt.smoothstep(o,.062,.157),u=Math.sin(93*s+5*o)*Math.cos(62*a+29*o),h=.0494-.022*f+.0011*u,d=Math.min(1,h/Math.hypot(l,c)),p=n.getY(r)>.1;e.setXYZ(r,s+l*(d-1),o+(o>.146?.0017*u:0),a+c*(d-1)),(p||n.getY(r)<-.1)&&t.setY(r,.34+.43*t.getY(r))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function my(){let i=new At(.032,.19,1,16),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=-e.getY(t),s=Math.abs(r)/.095,o=.323+.012*(1-s*s)-.051*s**6;e.setXYZ(t,n,o,r*(1-.013*s))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function xp({groupe:i,serie:e,std:t,print:n,solOmbre:r,b:s}){let o=t(16777215,.28,.1,{map:dy(),envMapIntensity:.85}),a=t(11701089,.88),l=t(7820347,.94),c=[0,1].map(_=>{let y=mp(_,10);return y.userData.loin=mp(_,6,!0),y}),f=t(16777215,.19,.12,{transparent:!0,depthWrite:!1,opacity:.67,envMapIntensity:1.55,map:n(512,512,_=>{_.fillStyle="#def1fb38",_.fillRect(0,0,512,512);for(let y=0;y<56;y++){let v=y*173%512,S=y%2?0:512;_.fillStyle=y%3?"#ffffff8c":"#49749042",_.beginPath(),_.moveTo(v,S),_.lineTo(v+3+y%11,S),_.lineTo((v-256)*.74+256,S+(S?-1:1)*(39+y%6*31)),_.fill()}_.fillStyle="#ffffffc2",_.fillRect(0,388,512,3),_.fillRect(0,462,512,2),_.fillStyle="#15456c",_.fillRect(0,392,512,69),_.fillStyle="#fff",_.font="700 54px BK",_.textAlign="center",_.fillText("6 \xD7 1,5 L",256,444,175);for(let y of[118,394])_.fillStyle="#ffffffbc",_.fillRect(y-13,421,26,8),_.fillRect(y-4,412,8,26)})}),u=t(16777215,.38,.07,{side:Rt,map:n(96,512,_=>{_.fillStyle="#efece6",_.fillRect(0,0,96,512),_.fillStyle="#3873a3",_.fillRect(0,0,4,512),_.fillRect(92,0,4,512);for(let y of[0,461])_.fillRect(0,y,96,51);_.translate(48,256),_.rotate(-Cu),_.font="700 51px BK",_.textAlign="center",_.textBaseline="middle",_.fillText("6 \xD7 1,5 L",0,0,216);for(let y of[-145,145])for(let v=0;v<3;v++)_.fillRect(y+8*v,-25,3,50)})}),h=py(),d=my(),p=[-1.855,-2.16,-2.473,-3.711,-4.02,-5.57,-5.875,-6.185,-6.5];for(let[_,y]of p.entries()){let v=i(-4.769+.006*Math.cos(_*13.8),0,y,Cu+.036*Math.cos(23*_)),S=_<3||_>6?0:1;s(v,a,0,.003,0,.29,.006,.2);for(let w of[-1,1])s(v,a,0,.014,w*.098,.29,.028,.004),s(v,l,0,.028,w*.098,.29,.001,.004),s(v,a,w*.143,.014,0,.004,.028,.192);for(let w=0;w<3;w++)for(let E=0;E<2;E++)e(v,c[S],o,.093*(w-1),.006,(E-.5)*.093,1,1,1,0,Math.PI+.38*Math.cos(21*_+7*w+E)+(_===2&&w===1?1.69:0));e(v,h,f,0,.174,0),e(v,d,u,0,.005,0),r(v,0,0,.66,.48)}let x=i(-5.25,0,-1.05,2.13),m=new At(.414,.15),g=m.attributes.uv;for(let _=0;_<g.count;_++)g.setXY(_,.504+.49*g.getX(_),.005+.365*g.getY(_));s(x,a,0,.134,0,.532,.268,.354),s(x,l,0,.262,0,.534,.004,.356),s(x,a,0,.275,0,.53,.014,.352);for(let _ of[-1,1])s(x,a,.262*_,.409,0,.009,.268,.352),s(x,a,0,.355,.171*_,.517,.165,.009),s(x,l,0,.435,.171*_,.517,.003,.01);e(x,m,o,0,.137,.178),e(x,m,o,0,.355,.176);let M=new At(.147,.044),T=t(16777215,.78,0,{map:n(256,80,_=>{_.fillStyle="#ac8052",_.fillRect(0,0,256,80);for(let[y,v]of[[5,"#deb67e"],[0,"#2d2117"]])_.fillStyle=v,_.beginPath(),_.roundRect(10,9+y,236,56,28),_.fill()})});for(let _ of[-1,1]){for(let y of[.205,.489])e(x,M,T,.268*_,y,0,1,1,1,0,Cu*_);s(x,l,.265*_,.519,0,.006,.003,.352),s(x,a,.262*_,.55,0,.009,.017,.352)}s(x,a,0,.255,.177,.066,.049,.004);let b=[gp(0),gp(1)];for(let _=0;_<3;_++)for(let y=0;y<3;y++){if(_===0&&y===1)continue;let v=i((y-1)*.164,.413+_*.016,(_-1)*.105,.056*Math.sin(y*3+_),x);v.rotation.x=-.1,v.rotation.z=.057*Math.cos(_+y*6);for(let S of[0,Math.PI])e(v,b[(_+y)%2],o,0,0,0,.16,.245,.093,0,S)}r(x,0,0,1.26,.91)}function gy(i,e,t,n){let r=new $t(1,1,1,5,5,5),s=r.attributes.position,o=r.attributes.normal,a=new V(i/2-n,e/2-n,t/2-n),l=new V,c=new V;for(let f=0;f<s.count;f++){l.fromBufferAttribute(s,f),c.set(Math.sign(l.x),Math.sign(l.y),Math.sign(l.z)).multiply(a);for(let u of["x","y","z"])l[u]=Math.sign(l[u])*Math.max(0,Math.abs(l[u])-.101);l.normalize(),o.setXYZ(f,l.x,l.y,l.z),c.addScaledVector(l,n),s.setXYZ(f,c.x,c.y,c.z)}return r}function vp(i,{bois:e,laiton:t,vert:n,feuille:r}){let{groupe:s,b:o,pl:a,mesh:l,serie:c,tube:f,metal:u,chrome:h,acier:d,alum:p,blanc:x,black:m,joint:g,ombre:M,lit:T,std:b,print:_,cible:y}=i,v=Math.PI/2,S=s(-3.53,0,-8.51),w=b(16773074,.36,.04),E=b(7422252,.51),A=b(1514267,.3,.2),C=T(16770747,1.3),F=b(4662551,.38,.04),P=b(7353390,.48),O=(Z,Ce,le,Le,G,We,Pe,ke,ge)=>l(Z,gy(We,Pe,ke,ge),Ce,le,Le,G),D=(Z,Ce=20)=>new Jt(Z.map(le=>new Ne(...le)),Ce),N=(Z,Ce,le,Le,G,We=1.015)=>a(Z,M,Ce,We,le,Le,G,-v),X=_(1024,512,Z=>{Z.fillStyle="#efe8d5",Z.fillRect(0,0,1024,512);for(let Ce=0;Ce<7;Ce++)for(let le=-1;le<10;le++){let Le=(le+.5*(Ce%2))*102.4,G=Ce*73.14;Z.fillStyle=["#7b9783","#698e80","#678678","#809786","#749583"][(le*7+Ce*Ce+14)%5],Z.fillRect(Le+1,G+1,100,71),Z.fillStyle="#ffffff33",Z.fillRect(Le+2,G+2,98,2),Z.fillRect(Le+2,G+2,2,68),Z.fillStyle="#0003",Z.fillRect(Le+2,G+68,98,3),Z.fillRect(Le+98,G+2,3,68)}});o(S,E,0,1.827,.005,1.99,1.645,.22),a(S,b(16777215,.32,.01,{map:X,bumpMap:X,bumpScale:.0014}),0,1.487,.116,1.914,.968);for(let Z of[-1,1])o(S,e,Z*.978,1.816,.362,.057,1.628,.735),o(S,E,Z*.978,1.841,.728,.051,1.59,.015);let L=_(1024,256,Z=>{Z.fillStyle="#ebe3ce",Z.fillRect(0,0,1024,256);for(let Ce=0;Ce<7200;Ce++)Z.fillStyle=["#59302038","#82614144","#fffeff9c","#c89f8844"][Ce%4],Z.fillRect((487*Ce+.113*Ce*Ce)%1024,(Ce*131+.39*Ce*Ce)%256,1+Ce%3,.6+Ce%2)});O(S,b(16777215,.42,0,{map:L}),0,1.003,.39,2.025,.038,.805,.01),o(S,e,0,2.26,.359,1.936,.589,.641),o(S,E,0,1.967,.367,1.969,.043,.66),o(S,t,0,1.982,.701,1.97,.008,.01),o(S,C,0,1.941,.582,1.831,.009,.041),o(S,E,0,2.554,.368,2.025,.047,.737),o(S,e,0,2.596,.356,2.062,.047,.786);let z=_(1536,426,Z=>{Z.fillStyle="#fff0ce",Z.fillRect(0,0,1536,426),Z.strokeStyle="#975431",Z.lineWidth=4,Z.strokeRect(16,16,1504,394),Z.lineWidth=1.6,Z.strokeRect(24,24,1488,378),Z.fillStyle="#8c4732",Z.fillRect(788,57,3,312),Z.textAlign="center",Z.font="700 236px BK",Z.fillStyle="#da080a",Z.fillText("CAF\xC9",400,262,624),Z.font="500 33px Code",Z.fillText("NOIR, COMME TON REGARD",398,333,548);for(let[Ce,le]of["Espresso","Cr\xE8me","Cappuccino","Chocolat chaud"].entries()){let Le=113+76*Ce;Z.textAlign="left",Z.fillStyle="#3e2920",Z.font="700 58px BK",Z.fillText(le.toUpperCase(),860,Le,409),Z.font="500 42px Code",Z.textAlign="right",Z.fillText(["2.50","3.20","4.00","4.50"][Ce],1440,Le),Ce<3&&(Z.fillStyle="#b59575",Z.fillRect(860,Le+22,580,2))}});a(S,b(16777215,.64,0,{map:z,emissive:16777215,emissiveMap:z,emissiveIntensity:.15}),0,2.268,.684,1.806,.504);for(let Z=0;Z<4;Z++){let Ce=(Z-1.5)*.49;for(let[le,Le]of[[.433,.589],[.844,.208]])o(S,e,Ce,le,.714,.482,Le,.043),o(S,n,Ce,le,.738,.435,Le-.051,.008),o(S,t,Ce,le+Le*.29,.75,.154,.013,.019)}let U=s(-.1,1.022,.415,0,S);N(S,-.1,.424,.839,.836,1.023),O(U,n,0,.313,-.05,.435,.591,.454,.042),O(U,A,0,.282,.045,.36,.486,.306,.025),O(U,w,0,.474,.083,.446,.275,.357,.037),O(U,A,0,.478,.264,.408,.225,.026,.013),O(U,d,0,.043,.022,.458,.066,.619,.021),o(U,A,0,.081,.224,.414,.011,.197);for(let Z=-13;Z<=13;Z++)o(U,p,Z*.0145,.088,.23,.008,.004,.161);for(let Z of[-1,1])f(U,m,Z*.176,.01,.256,.024,.021),o(U,w,Z*.197,.214,.171,.035,.272,.091),o(U,t,Z*.197,.218,.221,.015,.248,.007),f(U,h,Z*.016,.275,.247,.009,.035),f(U,g,Z*.016,.258,.247,.007,.006),f(U,t,Z*.163,.48,.284,.024,.017,"z"),f(U,m,Z*.163,.48,.296,.019,.009,"z"),o(U,x,Z*.163,.491,.302,.0018,.011,.002);f(U,h,.147,.219,.248,.008,.19),f(U,m,.147,.135,.248,.012,.038),H();function H(){O(U,m,0,.327,.218,.163,.104,.125,.02),O(U,h,0,.311,.278,.143,.044,.024,.011),o(U,C,0,.287,.277,.098,.004,.013)}let ee=b(10659737,.24,.14,{transparent:!0,opacity:.39,depthWrite:!1,envMapIntensity:1.68,side:Rt});for(let Z of[-1,1]){let Ce=Z*.105;f(U,m,Ce,.619,-.06,.092,.026),c(U,D([[.068,0],[.093,.055],[.093,.133],[.088,.134],[.088,.056],[.064,.002]],24),ee,Ce,.626,-.06),c(U,D([[.065,0],[.087,.052],[.087,Z<0?.102:.081],[.001,Z<0?.102:.081]],20),F,Ce,.626,-.06),f(U,A,Ce,.764,-.06,.098,.014);for(let le=0;le<38;le++){let Le=le*2.399,G=.076-.015*(le%4);c(U,i.sphere,le%4?F:E,Ce+Math.cos(Le)*G,.626+(Z<0?.102:.081)+Math.sin(Le*4)*.005,-.06+Math.sin(Le)*G,.011,.006,.007,.4,Le,.31)}}let k=D([[.031,0],[.032,.005],[.044,.106],[.045,.108],[.045,.111],[.042,.112],[.041,.106],[.029,.007],[.001,.007]],28),fe=new Lt(.0416,.0372,.036,28,1,!0);function xe(Z,Ce,le,Le,G,We){c(Z,k,We,Ce,le,Le),c(Z,fe,n,Ce,le+.057,Le),G&&f(Z,We,Ce,le+.11+G*.004,Le,.043,G*.008);for(let Pe=0;Pe<=G;Pe++)f(Z,w,Ce,le+.11+Pe*.008,Le,.045,.0037);G&&f(Z,E,Ce,le+.112+G*.008,Le,.041,.001)}xe(U,0,.091,.249,0,r);let W=l(U,new Lt(1,1,.0018,24),b(12021811,.32),0,.107,.249);W.scale.set(.029,1,.029);let j=[-1,1].map(Z=>l(U,new Lt(.0025,.0018,1,8),b(8405527,.27),Z*.016,.228,.247));j.forEach(Z=>Z.visible=!1);let $=_(624,350,()=>{}),ae=$.image.getContext("2d");function re(Z){ae.fillStyle="#0b211e",ae.fillRect(0,0,624,350),ae.fillStyle="#fbebca",ae.textAlign="center",ae.font="bold 60px Georgia",ae.fillText("Espresso",312,79),ae.fillRect(242,179,140,6),ae.fillRect(267,105,90,64),ae.strokeStyle="#fbebca",ae.lineWidth=10,ae.beginPath(),ae.arc(359,134,22,-1.57,1.57),ae.stroke(),ae.fillStyle=Z===1?"#ca994b":"#f6deb1",ae.fillRect(36,214,552,108),ae.fillStyle="#172321",ae.font="700 50px Arial",ae.fillText(["Servir","En cours\u2026","Pr\xEAt !"][Z],312,285),$.needsUpdate=!0}re(0),a(U,T(16777215,1.04,$),0,.479,.278,.248,.14),y(U,"cafe",0,.359,.027,.598,.791,.641),y(S,"cafe",0,2.25,.677,1.937,.56,.052);let ce=-1;function ue(){ce>=0||(ce=0,re(1))}function Y(Z,Ce){if(ce<0)return;ce+=Z;let le=ce>.22&&ce<1.88&&!Ce;for(let Le of j)Le.visible=le;W.position.y=Ce||ce>1.88?.204:.113+Math.min(.091,Math.max(0,ce-.22)*.055),W.scale.x=W.scale.z=.029+.011*(W.position.y-.107)/.097;for(let Le of j)le&&(Le.scale.y=.255-W.position.y,Le.position.y=.255-Le.scale.y/2);ce-Z<1.88&&ce>=1.88&&re(2),ce>4.1&&(ce=-1,re(0))}for(let Z=0;Z<3;Z++){let Ce=-.81+Z*.152;o(S,n,Ce,1.097,.369,.146,.15,.166),xe(S,Ce,1.144,.372,[10,18,14][Z],Z===1?P:r),o(S,t,Ce,1.169,.45,.144,.009,.009),N(S,Ce,.42,.297,.3,1.024)}O(S,n,-.74,1.117,.603,.292,.19,.226,.025),O(S,d,-.74,1.211,.604,.289,.011,.223,.005),o(S,m,-.74,1.219,.603,.209,.006,.034);for(let Z=0;Z<4;Z++)o(S,r,-.74,1.25+Z*.006,.605,.183,.068,.003,.34-Z*.19);f(S,E,-.484,1.088,.614,.062,.131),f(S,t,-.484,1.151,.614,.063,.008);for(let Z=0;Z<21;Z++)o(S,e,-.484+Math.sin(7*Z)*.044,1.164+Math.sin(Z)*.027,.61+Math.cos(Z*13)*.041,.009,.127,.002,0,.72*Z,.17*Math.cos(7*Z));let J=D([[.001,0],[.042,.002],[.047,.015],[.047,.209],[.046,.222],[.04,.234],[.023,.248],[.018,.255],[.017,.296],[.001,.296]],24),Te=new Lt(.0475,.0475,.132,28,1,!0,-Math.PI,2*Math.PI),we=[["Vanille","#edcd84",9721627],["Noisette","#b5754b",5713689],["Caramel","#ac4426",7418133]];o(S,e,.527,1.051,.526,.588,.059,.272);for(let Z of[-1,1])o(S,E,.527+Z*.286,1.108,.526,.017,.108,.272);for(let[Z,[Ce,le,Le]]of we.entries()){let G=s(.527+(Z-1)*.164,1.082,.521,[.13,0,-.17][Z],S),We=_(768,320,Pe=>{Pe.fillStyle="#fff3d4",Pe.fillRect(0,0,768,320),Pe.fillStyle=le,Pe.fillRect(0,5,768,12),Pe.fillRect(0,298,768,15),Pe.fillStyle="#38201a",Pe.textAlign="center",Pe.font="bold 26px Georgia",Pe.fillText("SIROP",384,52),Pe.save(),Pe.translate(384,121);let ke=(ge,Q,_e,Ee,B,R=0)=>{Pe.fillStyle=B,Pe.beginPath(),Pe.ellipse(ge,Q,_e,Ee,R,0,Math.PI*2),Pe.fill()};if(Z===0){ke(11,7,9,83,"#432e22",1.03),ke(4,17,7,77,"#8a502b",1.11);for(let ge=0;ge<6;ge++)Pe.rotate(Math.PI/3),ke(0,-29,13,28,"#ecba53"),ke(0,-29,10,26,"#fffbea");ke(0,0,16,15,"#cb7436")}else if(Z===1){ke(24,-22,54,23,"#536337",-.52),ke(-37,-31,47,19,"#728948",.6);for(let ge of[-25,24])ke(ge,13,34,37,"#79351e"),ke(ge-4,9,27,34,"#ab5c2a"),ke(ge-14,4,5,21,"#d49560",.16),ke(ge,40,25,11,"#cc9e68")}else for(let ge=0;ge<3;ge++)Pe.save(),Pe.translate(ge===2?0:ge*64-31,ge===2?-24:24),Pe.rotate(ge*.14-.08),Pe.fillStyle="#9e481c",Pe.fillRect(-28,-20,59,43),Pe.fillStyle="#d77929",Pe.fillRect(-28,-20,56,35),Pe.fillStyle="#ffc15d",Pe.fillRect(-28,-20,56,8),Pe.restore();Pe.restore(),Pe.fillStyle="#391814",Pe.font="bold 54px Georgia",Pe.fillText(Ce,384,235,220),Pe.font="500 23px Code",Pe.fillText("70 cl",384,278);for(let ge=0;ge<20;ge++)Pe.fillRect(602+5*ge,168,ge%4+1,75);for(let ge=0;ge<12;ge++)Pe.fillRect(63,41+ge*16,134-ge%4*11,5)});c(G,J,b(Le,.16,.11,{envMapIntensity:1.55}),0,0,0),c(G,Te,b(16777215,.53,0,{map:We}),0,.121,0),f(G,g,0,.288,0,.023,.042),f(G,t,0,.27,0,.0235,.005),f(G,w,0,.326,0,.008,.039),o(G,m,0,.349,.029,.022,.013,.087),o(G,m,0,.341,.068,.018,.02,.014),N(S,G.position.x,.521,.177,.177,1.082)}f(S,t,.527,1.123,.646,.006,.59,"x");let be=_(320,442,Z=>{Z.fillStyle="#e2b681",Z.fillRect(0,0,320,442),Z.fillStyle="#59311e";for(let Ce of[11,422])Z.fillRect(7,Ce,306,4);Z.fillStyle="#fbebca",Z.fillRect(27,89,266,267),yt(Z,"levres",39,109,242,137),Z.fillStyle="#2e3529",Z.font="700 62px BK",Z.fillText("NUIT BLANCHE",46,312,228)}),Re=b(16777215,.65,0,{map:be});for(let Z of[-1,1]){let Ce=Z<0?-.652:.568;o(S,e,Ce,1.518,.262,.567,.028,.298),o(S,t,Ce,1.514,.414,.567,.01,.006);for(let Le of[-1,1])o(S,t,Ce+Le*.214,1.438,.164,.015,.138,.093);for(let Le=0;Le<3;Le++){let G=Ce+(Le-1)*.157;Z<0?(O(S,Le===1?P:E,G,1.652,.27,.135,.235,.079,.011),a(S,Re,G,1.652,.311,.133,.228),o(S,e,G,1.777,.263,.14,.025,.014)):(f(S,Le===2?P:n,G,1.636,.27,.063,.208),f(S,t,G,1.749,.27,.064,.019),f(S,E,G,1.767,.27,.019,.017)),N(S,G,.268,.261,.243,1.534)}let le=s(2.435*Z,0,-7.11,Z*v);o(le,e,0,.489,0,1.405,.862,.055),o(le,n,0,.491,.03,1.32,.741,.01),o(le,E,0,.937,0,1.457,.038,.078)}return{maj:Y,servir:ue}}function yp(i,e,{bois:t,laiton:n,vert:r,feuille:s}){let{b:o,pl:a,print:l,std:c,verre:f,chrome:u,cible:h}=i,d=[["Jackpot","des","#17141b","#e8b44c",2],["Garde \xE0 vue","plaque","#4a4560","#f5ecd9",5],["Mauvaise pioche","dame","#b9060a","#ffe383",2],["Noctambus","bus","#27357e","#ffcf4b",3],["Mauvais \u0153il","oeil","#6a2599","#ffd1ef",2],["La poisse","chat","#121014","#ff4a3d",5],["3 h 17","tours","#14265b","#e2c784",3],["Boule noire","huit","#1f49d6","#ffffff",2],["Coup de griffe","griffes","#8d0408","#ffd9b0",2],["Lingot","couronne","#17141b","#e8b44c",5],["\xC0 croquer","cerises","#c2456a","#fff0c9",2],["C\u0153ur bris\xE9","coeur","#241d2b","#ff6a5a",3],["Plein phare","voiture","#15151b","#ff5a3c",3],["Talon d\u2019or","talon","#5c2387","#ffcb6a",3]],p=1536,x=[],m=l(p,p,E=>{let A=(P,O,D,N,X)=>{E.fillStyle=X,E.fillRect(P,O,D,N)},C=(P,O,D,N,X,L,z="BK")=>{E.font="bold "+N+"px "+z,E.fillStyle=X,E.fillText(P,O,D,L)},F=(P,O,D,N,X,L,z)=>{let U=E.createLinearGradient(P,O,P+D,O+N);["#889498","#d7dcd9","#a4a8aa","#efefe4","#a3acb0"].forEach((H,ee)=>U.addColorStop(ee/4,H)),E.save(),E.translate(P,O);for(let H=0;H<L;H++)for(let ee=0;ee<X;ee++){let k=D/X,fe=N/L,xe=ee*k,W=H*fe;E.beginPath(),E.roundRect(xe+2,W+2,k-4,fe-4,z?Math.min(k,fe)*.46:4),E.fillStyle=U,E.fill(),E.strokeStyle="#fcf8dd",E.lineWidth=1.5,E.stroke(),E.textAlign="center",C(["?","\u2605","\u2726","7","?"][z],xe+k*.5,W+fe*.75,fe*.65,"#536268",k*.7,"Arial")}E.restore()};d.forEach(([P,O,D,N,X],L)=>{let z=L>=9,U=z?300:512,H=z?500:336,ee=z?(L-9)*U:L%3*U,k=z?1008:Math.floor(L/3)*H;x.push([ee+3,k+3,U-6,H-6]),E.save(),E.translate(ee,k),E.beginPath(),E.rect(0,0,U,H),E.clip(),A(0,0,U,H,D),E.save(),E.translate(U*.37,H*.38);for(let W=0;W<23;W++)E.rotate(Math.PI*2/23),E.fillStyle="#ffedb624",E.beginPath(),E.moveTo(0,0),E.lineTo(620,0),E.lineTo(620,70),E.fill();E.restore(),E.strokeStyle=N,E.lineWidth=4,E.strokeRect(9,9,U-18,H-18),E.textAlign="left",C("S\xC9RIE   "+(L+11)+"   /   971",20,32,14,"white",140,"Arial"),E.save(),E.translate(20,99),E.rotate(-.048);let fe="BK",xe=z?54:74;for(let[W,j]of[[4,"#1b1529"],[1,N],[-1,"#fff9d7"]])C(P,W,W,xe,j,U-(z?92:119),fe);E.restore(),E.fillStyle=N,E.beginPath(),E.arc(U-48,51,z?27:33,0,Math.PI*2),E.fill(),E.textAlign="center",C(X+".\u2013",U-48,65,41,"#201726",49),z?(yt(E,O,21,119,258,150),F(22,282,256,131,L===11?2:3,2,L%5)):L%3===1?(yt(E,O,274,114,213,136),F(23,110,239,146,3,3,L%5)):(yt(E,O,21,113,210,141),F(247,110,242,146,L%2?3:2,L%2?3:2,L%5)),C(L%2?"3 PAREILS, TU PLEURES":"GRATTE, NE REGARDE PAS",U/2,H-55,20,N,U-57,"Arial"),A(0,H-41,U,41,"#faf6e9");for(let W=0;W<31;W++)A(14+W*3,H-35,W%3+1,26,"#231929");C("SP\xC9CIMEN",U/2,H-15,16,"#282420",U*.27,"Arial"),C("GE "+(20348+L*713),U-57,H-15,16,"#1a1b1b",79,"Code"),E.restore()})}),g=[],M=[],T=[],b=c(16777215,.49,.055,{map:m,emissiveMap:m,emissive:16777215,emissiveIntensity:.097}),_=f.clone();_.opacity=.032,_.envMapIntensity=.55,_.roughness=.43;let y=.478;o(e,t,y,1.595,.763,.966,1.165,.14),o(e,r,y,1.513,.832,.931,1.004,.024);for(let E of[-1,1])o(e,n,y+E*.468,1.532,.857,.012,1.015,.072);let v=l(1024,144,E=>{E.fillStyle="#121014",E.fillRect(0,0,1024,144),E.fillStyle="#e8b44c",E.font="700 100px BK",E.textAlign="center",E.fillText("GRATTE, ON SAIT JAMAIS",512,108,960)});a(e,c(16777215,.49,0,{map:v}),y,2.099,.836,.918,.115);function S(E,A,C,F,P){let[O,D,N,X]=x[E],L=g.length/3;o(e,s,A,C,.862,F,P,.029);for(let[z,U]of[[0,0],[1,0],[1,1],[0,1]])g.push(A+(z-.5)*F,C+(U-.5)*P,.878),M.push((O+z*N)/p,1-(D+(1-U)*X)/p);T.push(L,L+1,L+2,L,L+2,L+3),o(e,_,A,C,.882,F+.004,P+.005,.004),o(e,u,A,C-P*.5-.004,.88,.054,.005,.014)}for(let[E,A]of[0,.174,.348,.522,.812].entries()){let C=E===3,F=C?5:4,P=C?.265:.142,O=.919/F,D=1.055+A;o(e,n,y,D-.008,.86,.92,.01,.054);for(let N=0;N<F;N++){let X=y+(N-(F-1)/2)*O;S(C?9+N:[0,1,3,6,5,8,2,4,7,3,0,5,4,2,6,1][(E>3?3:E)*4+N],X,D+P*.5,O-.011,P),N&&o(e,r,X-O/2,D+P*.5,.859,.007,P+.024,.049)}}let w=new it;w.setAttribute("position",new Ye(g,3)),w.setAttribute("uv",new Ye(M,2)),w.setIndex(T),w.computeVertexNormals(),e.add(new rt(w,b)),h(e,"billets",y,1.59,.866,.961,1.155,.052)}async function xy({print:i,std:e,scene:t}){let n=new Map,r=2048,s=[0,6,1,1,2,2,5,5,3,7,3,1,6,0,5,4,4,7,4,4],o=i(r,r,u=>{let h="#121014",d="#f5ecd9",p="#da080a",x="#e8b44c",m="#121014",g="#f5ecd9",M=(C,F,P,O,D)=>{u.fillStyle=D,u.fillRect(C,F,P,O)},T=(C,F,P,O,D,N,X="BK")=>{u.font="700 "+O+'px "'+X+'"',u.fillStyle=D,u.fillText(C,F,P,N)},b=(C,F,P)=>{u.strokeStyle=F,u.lineWidth=P,u.stroke(new Path2D(C))};function _(C,F,P,O,D,N,X){n.set(C,[F+2,P+2,O-4,D-4]),u.save(),u.translate(F,P),u.beginPath(),u.rect(0,0,O,D),u.clip(),M(0,0,O,D,N),X(O,D),u.restore()}function y(C,F){M(C,F,71,35,"white");for(let P=0;P<20;P++)M(C+5+P*3,F+3,P%3?1:2,25,h)}function v(C,F,P,O,D){let N=Math.min(C.width,C.height*O/D),X=N*D/O;u.drawImage(C,(C.width-N)/2,(C.height-X)*.37,N,X,F,P,O,D)}let S=C=>Ot("photo-"+C);[["La Nuit","Calvitie pr\xE9coce : l\u2019enqu\xEAte pi\xE9tine","plaque","#f5eee1",h],["Le Matin Tard","Le bus de 4 h \xE9tait \xE0 l\u2019heure","bus","#f7f2e3","#181419"],["Sport de Rue","Elle gagne sans courir","des","#ffeece","#a50509"],["BADDIES","HORS-S\xC9RIE","m0","#fff"],["MUGSHOT","OBJET : BEING BAD","m1","#da080a"],["SANS FILTRE","LE NUM\xC9RO QUI RIT","m2","#da080a"],["BITUME","PORTI\xC8RE OUVERTE","m3","#fff"],["3 H 17","RAYON FROID","m5","#fff"],["NOCTURNE","DE DOS, C\u2019EST PIRE","m4","#ff3b30"],["LA BANDE","ILS \xC9TAIENT QUATRE","m6","#fff"],["ALL\xC9E 3","COURSES \xC0 DEUX","m7","#ffd94a"],["ESCALIER C","PERSONNE NE DESCEND","m8","#da080a"]].forEach(([C,F,P,O,D],N)=>_("p"+N,2+N%6*340,2+Math.floor(N/6)*432,336,428,N<3?O:h,()=>{if(N<3){M(12,13,310,2,D),T("N\xBA "+(24+N*3)+"     /     \xC9DITION DE NUIT",14,31,11,D,236,"Arial"),T("3.50",279,31,13,D,40,"Arial"),T(C,11,101,62,D,311,"Georgia"),M(12,111,312,4,D),T(F,13,150,32,h,307,"Georgia"),yt(u,P,13,164,213,132);for(let L=0;L<4;L++)for(let z=0;z<(L?14:31);z++)M(L?12+(L-1)*77:235,(L?305:171)+z*7,(L?65:86)-z*37%15,z===0?5:3,"#222a30ce")}else{let L=S(P);if(L){let H=Math.max(336/L.width,428/L.height),ee=L.width*H,k=L.height*H;u.drawImage(L,(336-ee)/2,(428-k)*.4,ee,k)}let z=u.createLinearGradient(0,0,0,428);for(let[H,ee]of[[0,"#000b"],[.24,"#0003"],[.5,"#0000"],[.76,"#0002"],[1,"#000c"]])z.addColorStop(H,ee);M(0,0,336,428,z),u.font="700 112px BK";let U=u.measureText(C).width;u.save(),u.translate(14,98),u.scale(308/U,1),u.fillStyle=O,u.fillText(C,0,0),u.restore(),T("N\xBA "+(N+8)+"      971 / 1200      8.90 CHF",15,118,13,"#fff",300,"Arial"),M(14,362,232,38,g),T(F,22,392,30,h,216)}y(253,383);let X=u.createLinearGradient(0,0,336,0);for(let[L,z]of[[0,"#0006"],[.022,"#fff5"],[.06,"#0001"],[.68,"#fff0"],[.95,"#fff2"],[1,"#0004"]])X.addColorStop(L,z);M(0,0,336,428,X)})),["USB-C","\xC9COUTEURS","PRISE CH","POWER BANK","CARTE SIM","PILES AA","C\xC2BLE 2 M","MICRO SD"].forEach((C,F)=>_("m"+F,2+F*256,866,252,348,F===4?"#da080a":F%3===0?h:"#f4f3e8",()=>{let P=F===4||F%3===0?d:h,O=[p,"#2b5bff",x,p][F%4];if(M(0,0,252,12,O),M(104,23,44,7,"#19191c"),T(C,16,85,47,P,222),T(["60 W","ST\xC9R\xC9O","EU  /  CH","5000 mAh","PREPAID","4 \xD7 1.5 V","FAST","64 GB"][F],19,115,20,P,196,"Arial"),F===0||F===6){for(let D=0;D<4;D++)b("M174 165 C16 100 19 307 150 268 C222 247 186 172 149 161 L97 142","#d4d7d2",6),u.translate(2,4);M(64,126,37,29,"#aaa"),M(43,132,22,17,"white"),M(161,134,25,32,"#eee")}else if(F===1)for(let D of[74,164])M(D,165,18,77,h),u.beginPath(),u.ellipse(D+7,168,26,34,.5,0,7),u.fill(),b("M"+(D+9)+" 231q-7 51 "+(126-D)+" 62",h,4);else if(F===4||F===7){M(66,145,118,129,F===4?d:h),M(85,191,78,59,x);for(let D=0;D<4;D++)M(84,193+D*16,80,2,"#966923");M(126,190,2,58,"#966923")}else{for(let D=0;D<(F===5?4:1);D++){let N=F===5?51+D*38:70;M(N,144,F===5?31:115,133,F===2?"#c2cac8":"#373e43"),M(N,144,F===5?31:115,19,F===5?x:"#727e83")}if(F===2)for(let D=0;D<3;D++)M(85+D*33,D===1?184:218,13,15,h);F===3&&T("\u2022\u2022\u2022\u2022",92,195,22,"white",70,"Arial")}M(0,310,252,38,O),T("d\xE9pannage",13,337,19,h,140,"Arial"),y(175,312)})),["PRESSE","MOBILE","CHOCOLATS","SOUVENIRS"].forEach((C,F)=>_(C,2+F%3*680,1572+Math.floor(F/3)*152,676,148,F%2?"#da080a":h,()=>{M(13,11,650,3,"#fff8"),M(13,134,650,3,"#fff8"),u.textAlign="center",T(["LECTURES","D\xC9PANNAGE","LA DALLE","LE N\xC9CESSAIRE"][F],338,112,108,d,599,"BK")}));for(let C=0;C<4;C++)_("prix"+C,2,1402+C*40,734,38,"#2c3032",()=>{for(let F=0;F<5;F++){let P=s[C*5+F],O=20+F*147;M(O,1,106,36,d),T(["9.90","12.\u2013","6.50","24.\u2013","4.90","5.50","14.\u2013","18.\u2013"][P],O+34,30,31,h,65),T("CHF",O+5,28,12,h,26,"Arial");for(let D=0;D<11;D++)M(O+5+D*2.35,7,D%3?1:2,9,h)}});_("abo",3,1878,1240,166,"#e7e2cc",()=>{T("PLUS DE CR\xC9DIT ?     NOUS NON PLUS.",46,113,89,h,1160)})}),a=e(16777215,.52,.025,{map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.235,envMapIntensity:.35}),l=new Map;function c(u,h,d,p,x,m,g,M=0,T=0){let[b,_,y,v]=n.get(h),S=new Je().makeRotationFromEuler(new Gt(M,0,T)).setPosition(d,p,x);u.updateWorldMatrix(!0,!1),S.premultiply(u.matrixWorld);let w=Math.floor(S.elements[12]/1.8);l.has(w)||l.set(w,{p:[],uv:[],i:[]});let{p:E,uv:A,i:C}=l.get(w),F=E.length/3;for(let[P,O]of[[0,0],[1,0],[1,1],[0,1]]){let D=new V((P-.5)*m,(O-.5)*g,0).applyMatrix4(S);E.push(D.x,D.y,D.z),A.push((b+P*y)/r,1-(_+(1-O)*v)/r)}C.push(F,F+1,F+2,F,F+2,F+3)}function f(){for(let{p:u,uv:h,i:d}of l.values()){let p=new it;p.setAttribute("position",new Ye(u,3)),p.setAttribute("uv",new Ye(h,2)),p.setIndex(d),p.computeVertexNormals(),t.add(new rt(p,a))}}return{plaque:c,finir:f,articles:s}}function vy({std:i,print:e}){let t=3819,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=e(512,512,s=>{s.fillStyle="#6f4129",s.fillRect(0,0,512,512);for(let o=0;o<2250;o++){let a=n()*523-5,l=n()*615-100;s.beginPath(),s.moveTo(a,l),s.bezierCurveTo(a-3,l+22,a+5,l+69,a+1,l+137),s.lineWidth=.25+n()**4*3,s.strokeStyle=n()>.4?"#24100640":"#d9995c3d",s.stroke()}for(let o=0;o<8;o++)s.fillStyle=o%3===0?"#1c0b0430":"#ffc97910",s.fillRect(o*64,0,64,512),s.fillStyle="#2b140aab",s.fillRect(o*64,0,1.3,512)});return i(16777215,.61,.04,{map:r,bumpMap:r,bumpScale:.0018,envMapIntensity:.35})}async function _p(i,e){let{groupe:t,b:n,pl:r,serie:s,tube:o,metal:a,acier:l,chrome:c,alum:f,blanc:u,black:h,joint:d,verre:p,ombre:x,lit:m,std:g,print:M,scene:T}=i,{plaque:b,finir:_,articles:y}=await xy(i),v=vy(i),S=g(14200688,.37,.62),w=g(2755343,.36,.16),E=g(15590087,.8),A=g(6890786,.49),C=m(16770747,1.13),F=Math.PI/2;function P(ee,k,fe,xe,W,j){n(ee,v,0,k,j,xe,W,.064),n(ee,S,0,k,j+.035,xe-.026,W-.019,.007),b(ee,fe,0,k,j+.04,xe-.038,W-.028)}for(let ee of[-1,1]){let k=t(ee*1.85,0,-2.588);n(k,v,0,.661,.02,.846,1.134,.043),n(k,d,0,.126,.153,.844,.062,.309);for(let xe of[-1,1])n(k,v,xe*.408,.65,.146,.032,1.119,.292),n(k,S,xe*.408,.65,.294,.034,1.117,.005),n(k,v,xe*.412,1.239,.146,.022,.172,.291);if(P(k,1.272,ee<0?"PRESSE":"MOBILE",.85,.19,.272),n(k,a,0,1.34,.12,.799,.018,.235),n(k,C,0,1.175,.255,.764,.005,.03),ee<0)for(let xe=0;xe<4;xe++){let W=.161+xe*.246;n(k,w,0,W,.166,.79,.012,.25);for(let j=0;j<3;j++){let $=(j-1)*.251+.004*Math.sin(xe+j),ae=xe===3?.25:.226,re=xe===3?-.24:-.208,ce=t($,W+ae*.5+.011,.238-.004*((xe+2*j)%3),0,k);ce.rotation.x=re,ce.rotation.z=.019*Math.sin(xe*24+j*2),n(ce,E,0,0,-.013,.228,ae,.036);for(let ue=1;ue<=2;ue++)n(ce,u,-.004*ue,.003*ue,-.038-.006*ue,.225,ae,.005);b(ce,"p"+(xe*3+j),0,0,.0056,.228,ae),n(ce,l,-.114,0,-.013,.001,ae,.035)}n(k,w,0,W+.012,.284,.789,.033,.02),o(k,S,0,W+.05,.279,.005,.811,"x");for(let j=-1;j<=1;j+=2)o(k,S,j*.126,W+.029,.279,.004,.045);r(k,x,0,W+.009,.205,.994,.251,-F)}else{let xe=M(512,512,W=>{W.fillStyle="#313538",W.fillRect(0,0,512,512);for(let j=0;j<32;j++)for(let $=0;$<32;$++)W.fillStyle="#151719",W.beginPath(),W.arc(8+$*16,8+j*16,2.1,0,7),W.fill()});r(k,g(16777215,.66,.2,{map:xe}),0,.658,.043,.782,1.013);for(let W=0;W<4;W++){let j=1.108-W*.223;for(let $=0;$<5;$++){let ae=($-2)*.15,re=y[W*5+$],ce=re%3===0?d:re===4?A:u;o(k,c,ae,j,.164,.0038,.255,"z"),o(k,c,ae,j+.006,.288,.0038,.016);let ue=1+(W*13+$*7)%3;for(let Y=0;Y<ue;Y++){let J=.245-Y*.048;n(k,ce,ae,j-.077,J-.015,.117,.17,.029),b(k,"m"+re,ae,j-.077,J+8e-4,.117,.17),!Y&&re!==4&&n(k,p,ae,j-.094,J+.004,.104,.093,.007)}}n(k,l,0,j+.037,.243,.786,.034,.03),b(k,"prix"+W,0,j+.037,.259,.754,.033)}n(k,d,0,.208,.18,.784,.094,.191),b(k,"abo",0,.208,.277,.764,.084)}for(let xe of[-1,1])n(k,v,xe*.424,.636,-.013,.018,1.086,.072);let fe=t(ee*1.85,0,-3.48,-ee*F);n(fe,v,0,1.114,.412,1.73,.039,.014),n(fe,S,0,1.131,.434,1.734,.005,.009),n(fe,S,.33,.859,.444,.589,.112,.014),b(fe,ee>0?"SOUVENIRS":"CHOCOLATS",.33,.859,.452,.572,.098);for(let xe of[-1,1])n(fe,v,xe*.857,.629,.423,.026,1.11,.025)}let O=t(5.72,0,-4.63,-F);for(let ee of[.12,.78,2.53])n(O,v,0,ee,.912,5.878,.053,.019),n(O,S,0,ee-.025,.923,5.878,.006,.003);for(let ee of[-2.88,-.96,.96,2.88])n(O,v,ee,1.32,.743,.058,2.47,.081);for(let ee=0;ee<48;ee++){let k=(ee-23.5)*.053;n(e,v,k,.504,.462,.049,.743,.014)}for(let ee of[.143,.857])n(e,S,0,ee,.477,2.56,.014,.017);o(e,S,0,.21,.507,.015,2.508,"x");for(let ee of[-1.22,-.41,.41,1.22])o(e,S,ee,.21,.48,.012,.058,"z");for(let ee of[-1,1]){let k=t(2.337*ee,0,0,ee*F,e);n(k,v,0,.5,0,.788,.794,.015),n(k,S,0,.89,.009,.809,.014,.011)}let D={bois:v,laiton:S,vert:w,feuille:E},N=vp(i,D),X=t(3.53,0,-8.51);yp(i,X,D),n(X,v,0,2.659,.77,2.017,.09,.037),n(X,S,0,2.61,.775,2.013,.009,.037);let L=t(1.335,1.036,.319,-.13,e);n(L,w,0,.022,0,.226,.018,.226);for(let ee of[-1,1])n(L,S,ee*.108,.039,0,.006,.036,.224);n(L,E,-.006,.044,0,.164,.027,.206);let z=M(256,320,ee=>{ee.fillStyle="#fffae8",ee.fillRect(0,0,256,320),ee.fillStyle="#b72919",ee.font="700 31px BK",ee.fillText("GRILLE   /   01",14,36);for(let k=0;k<10;k++)for(let fe=0;fe<8;fe++)ee.strokeStyle="#c13b23",ee.strokeRect(14+fe*29,52+k*24,21,19),ee.font="13px Arial",ee.fillText(String(k*8+fe+1),17+fe*29,67+k*24)});r(L,g(16777215,.79,0,{map:z}),-.006,.058,0,.164,.206,-F),o(L,h,.09,.037,-.004,.006,.142,"z"),o(L,S,.09,.037,.071,.005,.014,"z");let U=M(384,384,ee=>{ee.fillStyle="#fffae7",ee.fillRect(0,0,384,384),ee.translate(192,192);for(let fe=0;fe<60;fe++)ee.fillStyle="#182328",ee.fillRect(fe%5?-2:-5,-174,fe%5?4:10,fe%5?12:34),ee.rotate(Math.PI/30);let k=[3,17];for(let[fe,xe,W,j]of[[(k[0]+k[1]/60)/12,16,104,"#172024"],[k[1]/60,9,147,"#172024"],[.71,4,125,"#ab231a"]])ee.save(),ee.rotate(fe*Math.PI*2),ee.fillStyle=j,ee.fillRect(-xe/2,-W,xe,W+25),ee.restore();ee.beginPath(),ee.arc(0,0,11,0,7),ee.fill()});o(X,a,0,3.142,-.04,.264,.163,"z"),o(X,S,0,3.142,.053,.254,.034,"z");let H=new ji(.238,48);return s(X,H,m(16777215,.82,U),0,3.142,.072),_(),N}function Mp({p:i,caseAtlas:e,rects:t,boite:n,rond:r,forme:s,texte:o,degrade:a,film:l,H:c,PI:f}){let{nuit:u,creme:h,rouge:d,bleu:p,or:x,violet:m}=Ie,g=()=>n(-6,-6,268,268,a(0,0,256,0,"#0005","#fff2","#fff0","#fff0","#fff1","#fff0","#0004")),M=(D,N,X,L,z=236,U=128,H="BK")=>o(D,N,X,L,'700 "'+H+'"',z,U);[[u,"NUIT NOIRE","85 % SANS PITI\xC9","tours",h],[d,"LAIT PAS SAGE","NOISETTES EN BANDE ORGANIS\xC9E","levres",h],[x,"SEL & REGRETS","FLEUR DE SEL","coeur",u],[m,"MENTHE MORTELLE","FRA\xCECHEUR SUSPECTE","talon",h],[h,"BLANC SEC","CONDENS\xC9, 18 MOIS FERME","des",u],[p,"DERNIER CARR\xC9","ON NE PARTAGE PAS","huit","#fff"]].forEach(([D,N,X,L,z],U)=>e("choc"+U,D,()=>{let H=U%2;yt(i,L,-6,H?-6:78,268,168),n(-6,H?160:-6,268,H?102:86,D),M(N,H?196:36,N.length>11?46:58,z,238),M(X,H?228:66,17,z,226),H?M("CHOCOLAT  \u2022  100 g",249,13,z,226):(n(-6,234,268,30,D),M("CHOCOLAT  \u2022  100 g  \u2022  GEN\xC8VE",248,14,z,226)),g()})),e("choc6",x,()=>{n(-6,-6,268,268,a(0,0,290,50,"#723909","#ffc559","#ffeda4","#eca23c","#fff0a7","#a66720"));for(let N of[6,12])i.strokeStyle="#6b3a08",i.lineWidth=N===6?3:1,i.strokeRect(N,N,256-2*N,256-2*N);let D=Ot("couronne");D&&(i.globalCompositeOperation="multiply",i.drawImage(D,92,22,72,114),i.globalCompositeOperation="source-over"),M("LINGOT",170,74,"#50240c",220),M("LE SEUL QUI BRILLE",212,20,"#50240c",210),M("750 \u2030 CACAO",236,15,"#50240c",200),g()});for(let[D,N,X]of[["A",u,h],["B",d,h]])e("dos"+D,N,()=>{i.translate(0,256),i.rotate(-c),n(0,10,256,5,X),n(0,241,256,5,X),M("BK CACAO",92,74,X,156,94),M("INTERDIT AUX GENTILS",172,26,X,156,95),n(192,28,51,200,h);for(let L=196;L<240;L+=3)n(L,42,1+L%2,160,u)});[0,2,4].forEach(D=>t["doschoc"+D]=t.dosA),[1,3,5,6].forEach(D=>t["doschoc"+D]=t.dosB);let b=[["jour","neon","CE SOIR","OU JAMAIS",u,h],["carte0","chapka","BAL DES BADDIES","TENUE FROIDE EXIG\xC9E",d,h],["carte1","coeur","KARAOK\xC9","DES C\u0152URS BRIS\xC9S",u,h],["carte2","huit","BINGO DE MINUIT","PERDANTS BIENVENUS",p,"#fff"],["carte3","cassette","SOUND SYSTEM","LAVOMATIC, 3 H",x,u]];for(let[D,N,X,L,z,U]of b)e(D,z,()=>{yt(i,N,-6,40,268,160,z),n(-6,-6,268,50,z),M(X,24,50,U,240),n(-6,196,268,68,z),M(L,216,29,U,238),M("971  \xD7  1200     ENTR\xC9E LIBRE, SORTIE DIFFICILE",242,13,U,240)});[[d,"PIMENT BITUME"],[p,"SEL DE M\xC8RE"],[m,"VINAIGRE & RANCUNE"],["#1a1719","FROMAGE QUI TUE"]].forEach(([D,N],X)=>e("sel"+X,D,()=>{for(let L=0;L<17;L++){let z=L*2*f/17;s("#ffffff26",127,91,127+Math.cos(z)*212,91+Math.sin(z)*212,127+Math.cos(z+.13)*212,91+Math.sin(z+.13)*212)}r(127,81,93,47,"#0008",-.11),r(127,77,93,46,X===3?d:"#ffd94a",-.11),i.save(),i.translate(124,75),i.rotate(-.11),o("CRAC",2,70,X===3?h:u,"900 Arial",186,0),i.restore();for(let L=0;L<5;L++){i.save(),i.translate(55+L*37,166+12*Math.sin(L*3)),i.rotate(-.7+L*.38),r(1,5,49,24,"#1a060077"),r(0,1,49,23,"#b56218"),r(0,-3,49,23,a(0,-24,0,42,"#e28d22","#fff5a2","#f9b72a","#c76c22"));for(let z=0;z<16;z++)r(z*37%74-37,z*19%28-18,1.4,1.4,X===0?"#b11a10":"#79230288");i.restore()}n(-6,206,268,30,u),M(N,221,24,h,236),l()})),e("sel4","#a30a12",()=>{let D=Ot("chips");D?i.drawImage(D,-6,-6,268,268):(n(-6,150,268,112,u),M("BADDIES",178,54,h),M("KILL",226,54,h))}),[["#e4447a","GRIFFES","FRAISE QUI PIQUE","griffes"],["#f0b91c","LARMES","CITRON, SANS EXCUSES","oeil"],["#5a2a86","PETITES PESTES","COLA ACIDE","chat"],["#17151a","BISOUS NOIRS","R\xC9GLISSE","levres"]].forEach(([D,N,X,L],z)=>e("mix"+z,D,()=>{yt(i,L,8,74,240,132),i.strokeStyle=h,i.lineWidth=5,i.strokeRect(8,74,240,132),M(N,42,N.length>9?47:62,z===1?u:h,236),n(-6,212,268,32,h),M(X,228,23,u,232),l()})),[[h,"LES INSOLENTS","PUR BEURRE, MAUVAIS CARACT\xC8RE","damier",u],[u,"CROQUE-MITAINE","CACAO","chat",h],[p,"LES MIETTES","CE QU\u2019IL RESTE","telephone","#fff"],[d,"DERNIER BISCUIT","NOISETTE","dame",h]].forEach(([D,N,X,L,z],U)=>{e("sable"+U,D,()=>{yt(i,L,-6,84,268,122),n(-6,-6,268,92,D),M(N,40,N.length>12?48:54,z,240),M(X,71,18,z,234),n(-6,204,268,60,D),M("8 BISCUITS  \u2022  180 g",226,22,z,230)}),U!==1&&e("dossable"+U,D,()=>{i.translate(0,256),i.rotate(-c),M(N,110,62,z,240),M("GEN\xC8VE",168,28,z,200)})}),t.dossable1=t.dosA,e("mug0",h,()=>{for(let D of[64,192])jn(i,D-54,72,108,{h:60})}),e("mug1",d,()=>{for(let D of[64,192])M("MAUVAISE",96,42,h,112,D),M("HUMEUR",138,48,h,112,D),M("PERMANENTE",172,20,h,108,D)}),e("mug2",u,()=>{for(let D of[64,192]){let N=Ot("couronne");if(N){let X=document.createElement("canvas");X.width=90,X.height=143;let L=X.getContext("2d");L.drawImage(N,0,0,90,143),L.globalCompositeOperation="source-in",L.fillStyle=d,L.fillRect(0,0,90,143),i.drawImage(X,D-36,44,72,114)}M("CAF\xC9 NOIR, REGARD NOIR",192,15,h,116,D)}});for(let D=0;D<3;D++)e("heure"+D,[u,h,d][D],()=>{let N=D===1?u:h;i.save(),i.translate(128,128);for(let X=0;X<60;X++){let L=X%5?2:7;n(-L/2,-117,L,L*2.5,N),i.rotate(f/30)}i.restore(),M("3 H 17",80,22,N),M("GEN\xC8VE",98,11,N);for(let[X,L,z]of[[3.28/12*2*f,10,58],[17/60*2*f,6,94],[D===2?0:f*.78,3,103]])i.save(),i.translate(128,128),i.rotate(X),n(-L*.5,-z,L,z+12,L===3?x:N),i.restore();r(128,128,8,8,x)});e("ecrin","#17171a",()=>{M("3 H 17",92,72,x),M("\xC7A NE FERME JAMAIS",176,30,x,220)}),e("bracelet","#232126",()=>{for(let D=0;D<8;D++){n(0,D*32,256,30,a(0,D*32,0,30,"#444","#fff","#878c91","#b5babc","#4e5154"));for(let N of[63,193])n(N,D*32,4,30,"#393840")}}),e("ajours","#33343a",()=>{for(let D=0;D<4;D++)for(let N=0;N<8;N++)n(24+64*D,8+32*N,16,16,"#111015")});for(let D=0;D<2;D++)e("pellicule"+D,D?d:u,()=>{M(D?"FLASH":"NUIT",60,76,D?h:x),n(-6,112,268,78,D?x:h),M(D?"800":"400",152,76,u),M("135  \u2022  36 POSES",222,26,h)});[[u,"BLACKBOOK","CARNET DE TAGS","couronne",h],[h,"GARDER LE SILENCE","MANUEL PRATIQUE","plaque",u],[d,"P\xC2QUIS BY NIGHT","GUIDE DE SURVIE","neon",h]].forEach(([D,N,X,L,z],U)=>e("guide"+U,D,()=>{yt(i,L,-6,78,268,140),n(-6,-6,268,86,D),M(N,34,N.length>12?42:54,z,240),M(X,66,22,z,230),n(-6,214,268,50,D),M("971  /  1200",238,24,z,200)})),[[d,"ROUGE 971"],[p,"BLEU 1200"],["#17151a","NOIR 3 H 17"]].forEach(([D,N],X)=>e("fer"+X,D,()=>{for(let L of[64,192])n(L-58,70,116,96,h),M("BK",112,84,X===2?d:u,96,L),M("SPRAY",154,24,u,96,L),M(N,196,24,h,112,L),M("400 ml",222,17,h,100,L)})),e("briquet","#fff",()=>{let D=Ot("couronne");if(D){i.save(),i.globalCompositeOperation="source-over";let N=document.createElement("canvas");N.width=120,N.height=190;let X=N.getContext("2d");X.drawImage(D,0,0,120,190),X.globalCompositeOperation="source-in",X.fillStyle=u,X.fillRect(0,0,120,190),i.drawImage(N,68,44),i.restore()}});for(let[D,N]of[d,u].entries())e("bandana"+D,N,()=>{yt(i,"bandana",-6,-6,134,134,N),yt(i,"bandana",128,-6,134,134,N),yt(i,"bandana",-6,128,134,134,N),yt(i,"bandana",128,128,134,134,N)});let E=[["CHIPS 150 g","3.90"],["BONBONS","2.50"],["CHOCOLAT","4.80"],["BISCUITS","5.20"],["FLYER","0.\u2013"],["MUG","9.90"],["MONTRE","29.90"],["FILM 36","12.50"],["CARNET","7.50"],["BRIQUET","2.\u2013"],["BOMBE","11.\u2013"],["BANDANA","9.90"]],A=(D,N)=>{i.scale(1,2.7),o(D,19,18,u,"700 Arial",112,61),o("CHF",20,16,u,"700 Arial",47,151);for(let X=9;X<110;X+=4)n(X,38,1+X*7%3,36,u);o(N,55,47,u,'700 "BK"',128,182),n(0,86,256,4,"#c4c0ac")};E.forEach(([D,N],X)=>e("prix"+X,[2,7,9].includes(X)?"#ffdc86":"#fbf8de",()=>{if(X){A(D,N);return}for(let[L,...z]of[[0,D,N],[128,"CHIPS BK 125 g","?.??"]])i.save(),i.translate(0,L),i.scale(1,.5),A(...z),i.restore()}));let[C,F,P,O]=t.prix0;t.prix12=[C,F,P,O/2],t.prix0=[C,F+O/2,P,O/2]}var ir=Math.PI,Nn=ir/2;function bp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function yy(){let i=matchMedia("(pointer:coarse)").matches?1536:2048,e=Dt(i,i),t=e.getContext("2d"),n=i/8,r={},s=bp(194),o="#fffcf0",a="#141f34",l="#ecc47d",c="#d61629",f=(M,T,b,_,y)=>{t.fillStyle=y,t.fillRect(M,T,b,_)},u=(M,T,b,_,y,v=0)=>{t.fillStyle=y,t.beginPath(),t.ellipse(M,T,b,_,v,0,ir*2),t.fill()},h=(M,...T)=>{t.fillStyle=M,t.beginPath();for(let b=0;b<T.length;b+=2)t.lineTo(T[b],T[b+1]);t.fill()};function d(M,T,b,_=o,y='700 "BK"',v=224,S=128){t.fillStyle=_,t.textAlign="center",t.textBaseline="middle",t.font=y.replace(" "," "+b+"px "),t.fillText(M,S,T,v)}function p(M,T,b,_,...y){let v=t.createLinearGradient(M,T,M+b,T+_);return y.forEach((S,w)=>v.addColorStop(w/(y.length-1),S)),v}let x=0;function m(M,T,b){let _=x%8*n,y=Math.floor(x/8)*n,v=n/268;t.save(),t.beginPath(),t.rect(_,y,n,n),t.clip(),t.translate(_+6*v,y+6*v),t.scale(v,v),f(-6,-6,268,268,T),b&&b(),t.restore(),r[M]=[(_+6*v)/i,1-(y+262*v)/i,256*v/i,256*v/i],x++}m("uni","#fff"),m("tablette","#36373a",()=>{f(-6,-6,268,268,p(0,0,0,256,"#121215","#202023","#292a2c","#353639"))});function g(){for(let M=0;M<2;M++){let T=M?243:1;f(0,T,256,12,"#25092622");for(let b=0;b<256;b+=4)f(b,T,1.3,12,"#fffa");for(let b=0;b<32;b++){let _=s()*256;h(s()<.5?"#fffeef27":"#24091c2a",_,T+6,_+6,T+6,_+17*s()-8,T+(M?-1:1)*s()*55)}}f(0,0,256,256,p(0,0,256,0,"#0003","#fff4","#fff0","#fff0","#fff0","#fff1","#fff0","#fff2","#0004"))}if(Mp({p:t,caseAtlas:m,rects:r,boite:f,rond:u,forme:h,texte:d,degrade:p,film:g,H:Nn,PI:ir}),x>64)throw Error("Planche des rayons pleine");return{map:jt(e,{aniso:4}),rects:r}}var Ct=(i,e,t,n,r=0,s=0,o=0)=>new Je().makeRotationFromEuler(new Gt(r,s,o,"YXZ")).setPosition(e,t,n).premultiply(i);function _y(i){let e=new $t,t=new At,n=new Lt(.5,.46,1,18,1,!0,-Nn),r=new Lt(.45,.4,1,18,1,!0),s=r.attributes.normal,o=r.index.array;for(let y=0;y<s.array.length;y++)s.array[y]*=-1;for(let y=0;y<o.length;y+=3)[o[y],o[y+2]]=[o[y+2],o[y]];let a=new mr(.45,.5,18),l=new ji(.5,18),c=new En(.026,.006,6,10,ir*1.04),f=new mr(.414,.5,20),u=new Lt(.5,.5,1,20),h=new Jt([[.001,0],[.049,0],[.075,.029],[.08,.063],[.071,.102],[.08,.113],[.077,.119],[.069,.117],[.049,.101],[.001,.095]].map(y=>new Ne(...y)),24,-Nn);for(let y=0;y<h.attributes.uv.count;y++)h.attributes.uv.setY(y,h.attributes.position.getY(y)/.119);let d=new fi(.5,9,6),p=new Jt([[0,-.52],[.115,-.34],[.42,.12],[.45,.32],[.36,.44],[0,.49]].map(y=>new Ne(...y)),9),x=new En(.022,.005,5,8,ir),m=new Lt(.5,.5,1,12,1,!0,-Nn),g=new At(1,1,4,4),M=g.attributes.position;for(let y=0;y<M.count;y++){let v=M.getX(y),S=M.getY(y),w=1-4*S*S,E=(1-4*v*v)*w*(.523+.044*Math.sin((v+S)*26));M.setXYZ(y,v*(1-.09*w),S-.043*v*v,E)}g.computeVertexNormals();let T=new Map,b=y=>(T.has(y)||T.set(y,new lt(y)),T.get(y));function _(){let y=[],v=[],S=[],w=[],E=[],A=new V,C=new V;function F(O,D,N,X,L,z="uni",U=16777215,H=.84){let ee=y.length/3,k=O.attributes,fe=b(U),xe=i[z],W=O===e&&i["dos"+z];for(let j=0;j<k.position.count;j++){A.fromBufferAttribute(k.position,j);let $=H+(1-H)*(A.y+.5),ae=k.uv.getX(j),re=k.uv.getY(j),[ce,ue,Y,J]=W&&j<8?W:xe;O===e&&z!=="uni"&&(j<8?W||(ae=j<4?.97-ae*.015:.015+ae*.015):j<12?re=.984-re*.115:j<16&&(re=.125-re*.11)),w.push(ce+Y*ae,ue+J*re),A.set(A.x*N,A.y*X,A.z*L).applyMatrix4(D),y.push(A.x,A.y,A.z),C.fromBufferAttribute(k.normal,j),C.set(C.x/N,C.y/X,C.z/L).transformDirection(D),v.push(C.x,C.y,C.z),S.push(fe.r*$,fe.g*$,fe.b*$)}for(let j of O.index.array)E.push(ee+j)}function P(O,D){let N=new it;for(let[L,z]of[["position",y],["normal",v],["uv",w],["color",S]])N.setAttribute(L,new Ye(z,L==="uv"?2:3));N.setIndex(E);let X=new rt(N,D);return O.add(X),X}return{ajouter:F,finir:P}}return{lot:_,bloc:e,plan:t,tasse:n,interieur:r,bord:a,disque:l,anse:c,lunette:f,boitier:u,sachet:g,bidon:m,pot:h,fruit:d,carotte:p,poignee:x}}var My={sel:0,mix:1,choc:2,pile:2,sable:3,carte:4,mug:5,heure:6,film:7,guide:8,feu:9,fer:10,bandana:11},Sy={sel:.172,mix:.129,choc:.093,pile:.191,sable:.131,carte:.136,mug:.15,heure:.119,film:.052,guide:.105,feu:.25,fer:.078,bandana:.19},by=[15854297,12718106,1512730];function Sp(i,e,t,n){let{groupe:r,cible:s,solOmbre:o}=i,{lot:a,bloc:l,plan:c,tasse:f,interieur:u,bord:h,disque:d,anse:p,lunette:x,boitier:m,sachet:g}=e,{bidon:M,pot:T,fruit:b,carotte:_,poignee:y}=e,v=a(),S=a(),w=v.ajouter,E=bp(n?881:675),A=r(n?1.85:-1.85,0,-3.48),C=new Je,F=2105638,P=3684928,O=9343384,D=16579056,N=(W,j,$,ae,re,ce,ue,Y=F,J="uni")=>w(l,Ct(W,j,$,ae),re,ce,ue,J,Y),X=(W,j,$,ae,re,ce,ue,Y=0,J=0,Te=16777215)=>w(c,Ct(W,j,$,ae,Y,J),re,ce,1,ue,Te);function L(W,j){let $=by[j];w(f,Ct(W,0,.059,0),.099,.118,.099,"mug"+j,16777215,.45),w(u,Ct(W,0,.067,0),.099,.102,.099,"uni",D,.18),w(d,Ct(W,0,.016,0,-Nn),.08,.08,1,"uni",9867914),w(h,Ct(W,0,.118,0,-Nn),.099,.099,1,"uni",D),w(p,Ct(W,.05,.059,0,0,0,-ir*.52),1,1.28,1,"uni",$)}function z(W,j){N(W,0,.024,0,.108,.048,.155,P),N(W,0,.046,0,.101,.012,.149,1053207),X(W,0,.0521,.038,.084,.05,"ecrin",-Nn);let $=Ct(W,0,.049,-.003,-.45);N($,0,.067,-.032,.107,.153,.023,F),N($,0,.067,-.018,.094,.141,.009,4078144),S.ajouter(l,Ct($,0,.067,-.01),.025,.134,.009,"bracelet",j===2?16371069:D),S.ajouter(m,Ct($,0,.067,.002,Nn),.06,.015,.06,"uni",O),S.ajouter(x,Ct($,0,.067,.01),.061,.061,1,"uni",j===2?16504459:D),S.ajouter(m,Ct($,.031,.067,.001,0,0,Nn),.009,.006,.009,"uni",D),w(d,Ct($,0,.067,.0107),.051,.051,1,"heure"+j)}function U(W,j,$,ae,re){let ce=Ct(W,0,ae*.5+re*.045,0,-.09);w(l,ce,$,ae,re,j,16777215,.52)}function H(W,j,$,ae){let re=Ct(W,0,ae*.5+.002,0,-.04,0,(E()-.5)*.11);for(let ce of[0,ir])w(g,Ct(re,0,0,0,0,ce),$,ae,.106,j,16777215,.48)}function ee(W,j,$){if(j==="sel"&&$===4&&window.BKchips?.atlas){A.updateWorldMatrix(!0,!1),(i.sachets??=[]).push(new Je().multiplyMatrices(A.matrixWorld,Ct(W,0,.002,0,-.05,0,(E()-.5)*.05)));return}if(j==="sel"&&H(W,"sel"+$,$===4?.186:.168,$===4?.274:.24),j==="mix"&&H(W,"mix"+$,.127,$%2?.164:.188),j==="fer"){let ae=[14158354,2841599,2104610][$];w(M,Ct(W,0,.083,0),.066,.166,.066,"fer"+$,16777215,.62),w(m,Ct(W,0,.003,0),.067,.006,.067,"uni",11120050),w(m,Ct(W,0,.169,0),.066,.006,.066,"uni",12172738),w(m,Ct(W,0,.176,0),.052,.01,.052,"uni",13028046),w(m,Ct(W,0,.198,0),.046,.036,.046,"uni",ae)}if(j==="feu"){let ae=[14288906,1578522,2841599,15919832,8007600,15250508,14288906];N(W,0,.012,0,.226,.024,.118,1315350);for(let re=0;re<3;re++){let ce=.024+re*.017,ue=.036-re*.036;N(W,0,ce-.006,ue-.002,.222,.012+re*.02,.034,1907231);for(let Y=0;Y<7;Y++){let J=(Y-3)*.0305;w(l,Ct(W,J,ce+.031,ue,0,0,(E()-.5)*.07),.0235,.062,.0115,"briquet",ae[(Y+re*2)%7]),w(l,Ct(W,J,ce+.069,ue),.0225,.014,.0112,"uni",12106946)}}}if(j==="bandana")for(let ae=0;ae<4+Math.floor(E()*3);ae++)w(l,Ct(W,(E()-.5)*.006,.0095+ae*.018,(E()-.5)*.008,-Nn,(E()-.5)*.08,0),.166,.166,.0165,"bandana"+$,16777215,.8);if(j==="choc"){let ae=4+Math.floor(E()*4);for(let re=0;re<ae;re++)U(Ct(W,0,0,-re*.024),"choc"+(re&&$===6?4:$),.086,.181,.019)}if(j==="pile"){let ae=4+Math.floor(E()*5);for(let re=0;re<ae;re++){let ce=Ct(W,(E()-.5)*.004,.01+re*.02,(E()-.5)*.01,-Nn,(E()-.5)*.055,Nn);w(l,ce,.086,.181,.019,"choc"+$)}}if(j==="sable"&&U(W,"sable"+$,.128,$===2?.121:$===3?.176:.156,$===2?.081:.069),j==="carte"){let ae=$?"carte"+($-1):"jour";for(let re=2;re>=0;re--){let ce=re*.014;re&&N(W,0,ce*.5,-re*.016,.12,ce,.024,F),U(Ct(W,(E()-.5)*.005,ce,-re*.016),ae,.124,.175,.005)}}if(j==="guide")for(let ae=0;ae<4;ae++)U(Ct(W,0,0,-ae*.018),"guide"+$,.095,.2,.015);if(j==="mug"&&L(Ct(W,-.009,0,0,0,(E()-.5)*.49),$),j==="heure"&&z(W,$),j==="film")for(let ae=0;ae<2+(E()>.32?1:0);ae++)N(W,0,.032+ae*.064,0,.05,.064,.043,16777215,"pellicule"+$)}function k(W,j,$,ae,re,ce){let ue=Ct(W,0,ae,0),Y=$-.015;N(ue,0,-.009,Y*.5,j,.018,Y,P),N(ue,0,-.014,Y,j,.034,.014,F),N(ue,0,.002,Y,j,.004,.015,O),N(ue,0,-.031,Y+.002,j,.005,.015,P);let J=(j-.026)/re.length;for(let Te=0;Te<re.length;Te++){let[we,be]=re[Te],Re=(Te-(re.length-1)/2)*J,Z=Math.max(1,Math.floor(J/Sy[we])),Ce=Y-({mug:.072,heure:.09,choc:.06,pile:.075,sable:.065,carte:.06,film:.06,guide:.06,feu:.07,fer:.055,bandana:.1}[we]||.09),le=["mug","sable","sel","mix","pile","fer"].includes(we),Le=E()*.014;X(ue,Re,5e-4,Y*.49,J,Y*.95,"tablette",-Nn);for(let We=0;We<Z;We++){if(Z>2&&We!==0&&E()<.052&&!ce)continue;let Pe=Re+(We-(Z-1)*.5)*(J/Z),ke=be,ge=we==="choc"&&be===6&&We===0||we==="heure"&&be===2&&We===1;be===6&&!ge&&(ke=4),we==="heure"&&be===2&&!ge&&(ke=We%2);let Q=ge?we==="heure"?.278:.336:Ce-E()*.013-Le;if(ee(Ct(ue,Pe,.001,Q,0,(E()-.5)*.11),we,ke),we==="sel"&&ke===4){let _e=new V(Pe,.137,Q-.03).applyMatrix4(ue);s(A,"chips0",_e.x,_e.y,_e.z,.178,.276,.178)}if(le&&E()>.13){let _e=Q-.122;ee(Ct(ue,Pe,.001,_e,0,(E()-.5)*.15),we,ke)}if(ge){let _e=new V(Pe,we==="heure"?.107:.095,Q).applyMatrix4(ue);s(A,we==="heure"?"souvenir2":"souvenir1",_e.x,_e.y,_e.z,we==="heure"?.146:.119,.222,.177)}}if((we==="carte"||we==="choc"||we==="guide")&&(N(ue,Re,.017,Y-.029,J-.011,.036,.009,F),N(ue,Re,.036,Y-.029,J-.011,.003,.009,O)),ce){let We=we==="choc"?.255:we==="sel"||we==="pile"||we==="mug"?.293:.166,Pe=we==="carte"||we==="guide"?.103:.067;N(ue,Re,Pe/2,Y-We,J-.006,Pe,.007,P),N(ue,Re,Pe,Y-We,J-.006,.003,.009,O);for(let ke of[-1,1])N(ue,Re+ke*(J-.005)/2,.023,Y-We*.52,.003,.046,We*.944,P)}let G=Re+J*.041;N(ue,G,-.014,Y+.009,.087,.033,.004,P),X(ue,G,-.014,Y+.0115,.081,.028,"prix"+(we==="sel"&&be===4&&window.BKchips?.atlas?12:My[we])),Te>0&&ae<1.131&&(N(ue,Re-J*.5,.014,Y*.57,.003,.026,Y*.82,P),N(ue,Re-J*.5,.01,Y-.004,.013,.023,.005,O))}}N(C,0,.048,0,.825,.096,2.38,F),N(C,0,.62,0,.035,1.15,1.746,F);for(let W of[-1,1]){N(C,0,.627,W*.875,.832,1.145,.021,P);for(let j of[-.395,.395])N(C,j,.627,W*.875,.027,1.165,.032,F)}let fe={p:"sel",g:"mix",t:"choc",a:"pile",b:"sable",c:"carte",m:"mug",h:"heure",f:"film",v:"guide",k:"feu",d:"fer",n:"bandana"};function xe(W,j,$,ae,re){let ce=Ct(C,Math.sin(W)*j,0,Math.cos(W)*j,0,W),ue=[.126,.386,.642,.895,1.132];for(let Y=0;Y<5;Y++){let J=re[Y].split(" ").map(Te=>[fe[Te[0]],Number(Te[1])]);k(ce,$,ae,ue[Y],J,Y===4)}for(let Y of[-1,1]){let J=Y*($/2-.022);N(ce,J,.647,.011,.029,1.119,.024,P);for(let Te=0;Te<4;Te++)X(ce,J,.246+Te*.25,.024,.022,.201,"ajours")}}n?(xe(-Nn,.022,1.736,.408,["d0 d1 d2 d0 d1","n0 n1 d2 n1 n0","f0 f1 v0 v1 v2","m1 m0 m2 k0 m0","c0 c1 h2 c2 c4"]),xe(Nn,.022,1.736,.408,["d2 d0 d1 d2 d0","n1 n0 n1 n0 n1","f1 k0 f0 k0","v2 m2 v0 m1 v1","m2 m1 v1 c3 c4"]),xe(ir,.889,.85,.331,["d0 d1","n0 n1","f0 f1 k0","v0 v1 v2","c2 c1 c4"])):(xe(Nn,.022,1.736,.408,["p2 p1 p0 p3 p2","p3 p4 p1 p4 p1","g1 g0 g2 g3 g1 g2","b1 b3 b2 b3 b1 b0","t6 t1 a0 a4 t2 t3"]),xe(-Nn,.022,1.736,.408,["b0 b2 b1 b3 b2","p1 p2 p3 p0 p1","b1 b0 b3 b2 b0","g2 g1 g0 g3 g0 g1","p4 p1 b0 p0 b3"]),xe(ir,.889,.85,.331,["b3 b0 b2","t5 t4 t2","g3 g0 g2","t1 t2 t3","p4 p4"]));for(let W of[-.83,0,.83])o(A,0,W,2.18,2.32);v.finir(A,t.carton),n&&S.finir(A,t.inox)}function Tp(i){let{map:e,rects:t}=yy(),n=_y(t),r=(o,a)=>new Ht({map:e,vertexColors:!0,roughness:o,metalness:a,envMapIntensity:.46}),s={carton:r(.58,.035),inox:r(.26,.64)};Sp(i,n,s,!1),Sp(i,n,s,!0)}function Ep({reel:i,serie:e}){let t=[["NUIT","EAU PLATE","#1d2a6b","#f1f8fe","#2b5bff","tours"],["DISTANT","TH\xC9 FROID","#a8431f","#ffe3a6","#7c1b14","levres"],["CLASH","AGRUMES QUI PIQUENT","#f1a916","#17131a","#da080a","griffes"],["BULLE","EAU GAZEUSE","#0b5c66","#e2fbff","#c4d6db","oeil"],["AM\xC8RE","LIMONADE","#efcb4d","#17131a","#17131a","coeur"],["EMBROUILLE","JUS DE RAISIN","#571234","#f5e3bc","#271c29","des"],["DISCORDE","JUS DE POMME","#80a436","#fff8c6","#17131a","cerises"],["BONNE POIRE","NECTAR","#77411a","#fff2c3","#e3b13e","sucette"]],n=Dt(1024,1024),r=n.getContext("2d");for(let[a,[l,c,f,u,h,d]]of t.entries()){r.save(),r.translate(a%4*256,Math.floor(a/4)*512);let p=a===0||a===4,x=a===0||a===3,m=p?"#b4d2df":a===6?"#cc9334":a===7?"#d8ae5b":f;r.fillStyle=m,r.fillRect(0,0,256,512);let g=r.createLinearGradient(0,0,256,0);[0,.15,.23,.27,.39,.45,.53,.6,.77,.89,1].forEach((y,v)=>g.addColorStop(y,v%2?"#ffffff54":"#001a3035")),r.fillStyle=g,r.fillRect(0,0,256,512);for(let y=0;y<52;y++)r.fillStyle=y%4?"#ffffff46":"#16233533",r.fillRect(89*y%256,58+147*y%440,1+y%3*.65,7+y%4*19);r.fillStyle=h,r.fillRect(0,0,256,46);for(let y=0;y<256;y+=5)r.fillStyle="#fff5",r.fillRect(y,3,1,32),r.fillStyle="#131b2744",r.fillRect(y+2,3,1,32);r.fillStyle="#160f1166",r.fillRect(0,39,256,4),r.fillStyle="#fff7",r.fillRect(0,48,256,3),r.fillStyle="#f8fbf62b",r.fillRect(0,55,256,18),r.fillStyle="#14203465",r.fillRect(0,46,256,4),r.fillStyle="#fffee729";for(let y=0;y<20;y++)r.fillRect(y*13,8,2,38);for(let y=0;y<4;y++)r.fillStyle="#ffffff45",r.fillRect(0,392+y*22,256,4),r.fillStyle="#08121738",r.fillRect(0,398+y*22,256,6);r.fillStyle="#ffffff69",r.fillRect(0,94,256,6),r.fillRect(0,124,256,2);let M=a>=5,T=a===2||a===4,b=M?360:T?388:330,_=M?145:T?178:161;r.fillStyle=u,r.fillRect(0,_,256,b-_),r.fillStyle=f,r.fillRect(0,_+4,256,4),r.fillRect(0,b-8,256,4),r.textAlign="center",M?(r.font="700 42px BK",r.fillText(l,128,197,102),yt(r,d,76,205,104,97),r.fillStyle=f,r.fillRect(0,309,256,35),r.fillStyle=u,r.font="700 22px BK",r.fillText(c,128,335,97)):T?(r.font="700 58px BK",r.fillText(l,128,237,98),yt(r,d,72,246,112,89),r.font="700 22px BK",r.fillText(c,128,366,93)):(yt(r,d,65,171,126,69),r.font="700 54px BK",r.fillText(l,128,284,99),r.font="700 21px BK",r.fillText(c,128,311,97)),r.fillStyle=f,r.font="500 15px Code",r.fillText("50 cl",215,244,42);for(let y=188;y<238;y+=2)r.fillRect(y,251,y%4*.33+.36,37);for(let y=0;y<7;y++)r.fillRect(23,244+y*9,38-y%2*7,2);r.fillStyle="#10192661",r.fillRect(0,489,256,23),r.restore()}let s=new Ht({map:jt(n,{aniso:4}),roughness:.27,metalness:.18,envMapIntensity:.97,vertexColors:!0}),o=t.map((a,l)=>{let c=[.218,.198,.232,.218,.232,.195,.181,.181][l],f=l===2||l===4?[[.001,0],[.035,.014],[.039,.06],[.037,.53],[.031,.64],[.015,.775],[.014,.91],[.017,.925],[.017,.97],[.001,.97]]:l>=5?[[.001,0],[.041,.018],[.044,.077],[.044,.685],[.041,.75],[.024,.826],[.023,.9],[.026,.916],[.026,.986],[.001,1]]:[[.001,0],[.038,.014],[.041,.068],[.039,.72],[.038,.756],[.018,.851],[.016,.9],[.019,.91],[.019,.99],[.001,1]],u=l===2||l===4,h=l>=5,d=u?.015:h?.023:.016,p=d+.003,x=u?[[.035,.575],[.03,.638],[.024,.683],[.017,.729]]:h?[[.043,.731],[.041,.758],[.033,.795],[.025,.822]]:[[.039,.734],[.038,.763],[.034,.791],[.024,.824]],m=[...f.slice(0,4),...x,[d,.855],[d,.888],[p,.898],[p,.91],[d,.916],[p,.924],[p,.982],[p-.002,.995],[.001,1]];function g(b,_=1){let y=b>6?m:f,v=new Jt(y.map(([E,A])=>new Ne(E*(A<.85?.87:.92),c*A)),b),S=v.attributes.uv,w=new Float32Array(S.count*3);for(let E=0;E<S.count;E++){let A=y[E%y.length][1],C=_*(A<.025?.48:1);w.fill(C,3*E,3*E+3),S.setXY(E,(l%4+.004+S.getX(E)*.992)/4,1-(Math.floor(l/4)+.003+(1-A)*.994)/2)}return v.setAttribute("color",new St(w,3)),v}let M=g(5,.42).rotateY(.41).translate(.013,0,.089),T=Dn([g(13),M]);return T.userData.loin=g(5),T});return(a,l,c,f,u)=>e(a,o[u],s,l,c,f,1,1,1,0,Math.PI+(i()-.5)*.238)}var Iu={x:2.196,y:2.134,z:-6.392,yaw:2.13,pitch:-.335};function Ty(i,{groupe:e,b:t,tube:n,serie:r,sphere:s,mesh:o,cible:a,joint:l,black:c,metal:f,acier:u,alum:h,chrome:d,blanc:p,red:x}){let{x:m,y:g,z:M,yaw:T,pitch:b}=Iu;t(i,u,0,.147,-.129,.066,.247,.035);for(let v of[-.023,.023])t(i,f,v,.15,-.148,.008,.204,.008);t(i,c,0,.247,-.015,.181,.009,.071),t(i,f,0,.262,-.037,.184,.023,.227),t(i,u,0,.243,.027,.184,.045,.016),t(i,l,0,.243,-.057,.184,.043,.018);for(let v of[-.067,.067])n(i,d,v,.239,.037,.007,.006,"z"),t(i,c,v,.239,.041,.002,.009,.002,0,0,.72),n(i,u,v,.275,-.073,.008,.008);n(i,h,.006,.283,.046,.048,.022),n(i,f,.006,.301,.046,.038,.019),r(i,s,u,.006,.322,.046,.035,.034,.035),n(i,d,.006,.316,.046,.012,.085,"x");let _=e(m,g,M);_.rotation.set(-b,T-Math.PI,0,"YXZ"),n(_,h,0,0,-.091,.066,.136,"z"),n(_,p,0,0,-.077,.067,.098,"z"),n(_,u,0,0,-.154,.061,.018,"z"),n(_,c,0,0,-.019,.062,.015,"z"),n(_,d,0,0,-.016,.036,.009,"z"),n(_,l,0,0,-.01,.032,.011,"z"),n(_,f,0,0,-.006,.026,.008,"z"),r(_,s,c,0,0,-.004,.022,.022,.004),r(_,s,d,-.009,.008,-.001,.004,.004,.0015);for(let v=0;v<8;v++){let S=v*Math.PI/4;n(_,v===6?x:u,Math.cos(S)*.047,Math.sin(S)*.047,-.011,.005,.003,"z")}n(_,l,0,0,-.17,.014,.025,"z");let y=new Pn([[-.038,.414,-.032],[-.045,.425,-.128],[0,.381,-.18],[0,.28,-.163],[0,.176,-.157],[0,.094,-.158],[-.05,.013,-.179],[-.107,-.116,-.124],[-.105,-.134,-.088]].map(v=>new V(...v)));o(i,new Ln(y,35,.006,7),c,0,0,0);for(let v of[.094,.21])t(i,l,0,v,-.149,.074,.013,.031);a(_,"cam04",0,0,-.073,.161,.161,.179)}function Ey(i,{b:e,pl:t,mesh:n,tube:r,metal:s,black:o,acier:a,chrome:l,joint:c,ombre:f}){let u=1.044-i.position.y,h=-.326;t(i,f,h,u+.004,-.043,.39,.33,-Math.PI/2),e(i,o,h,u+.005,-.043,.164,.012,.123),e(i,a,h,u+.015,-.043,.156,.013,.117);for(let p of[-.058,.058])for(let x of[-.084,-.002])r(i,l,h+p,u+.023,x,.006,.005),e(i,s,h+p,u+.026,x,.002,.001,.008,0,.7);r(i,s,h,u+.04,-.076,.03,.04),r(i,a,h,u/2,-.076,.021,-u-.044),r(i,s,h,0,-.076,.029,.103),r(i,l,h,.052,-.076,.023,.005);for(let p of[u+.085,-.36,-.069])r(i,c,h,p,-.076,.025,.02);e(i,s,-.282,0,-.109,.112,.049,.036,0,.644),e(i,a,-.119,0,-.142,.238,.047,.03);for(let p of[-.238,0])r(i,c,p,0,-.142,.027,.077),r(i,l,p,.039,-.142,.016,.005);e(i,s,0,0,-.12,.048,.057,.058),e(i,a,0,0,-.096,.133,.133,.016);for(let p of[-.05,.05])for(let x of[-.05,.05])r(i,s,p,x,-.106,.006,.005,"z");for(let p=0;p<20;p++)e(i,c,(p-9.5)*.021,.116,-.09,.013,.021,.003);let d=new Pn([[-.094,-.126,-.088],[-.139,-.161,-.14],[-.246,-.136,-.147],[h,-.069,-.101],[h,-.36,-.101],[h,u+.085,-.101],[h+.033,u+.054,-.082],[h+.039,u+.02,-.041]].map(p=>new V(...p)));n(i,new Ln(d,27,.005,6),o,0,0,0),r(i,c,h+.039,u+.022,-.041,.014,.006)}async function wp(i,e){let{groupe:t,b:n,pl:r,metal:s,black:o,acier:a,tube:l,cible:c,lit:f}=i,u=(C,F,P,O,D,N)=>{let X=t(C,F,P,O),L=D*9/16;return n(X,o,0,0,-.015,D+.058,L+.066,.066),n(X,s,0,0,-.06,D*.66,L*.72,.058),n(X,a,0,-L/2-.022,.019,.066,.006,.003),c(X,N,0,0,.022,D+.058,L+.066,.045),X},h=u(-3.74,2.38,-.55,Math.PI-.46,1.63,"tele");for(let C of[-.32,.32])l(h,s,C,.797,-.091,.021,.62);let d=t(-3.43,3.062,-7.31,.46);d.scale.setScalar(.82);let{joint:p,rouge:x,alum:m,sign:g}=i,M=t(0,0,0,0,d);M.rotation.x=.138,n(M,s,0,0,-.218,.976,.687,.418),n(M,o,0,0,-.017,.966,.663,.048),n(M,p,-.069,.013,.008,.794,.604,.032),n(M,a,-.069,.013,.021,.748,.567,.009),n(M,s,-.069,.013,.028,.74,.558,.009),n(M,o,.402,-.047,.015,.128,.471,.014);for(let C=0;C<19;C++)n(M,s,.401,-.243+C*.012,.025,.104,.005,.009);for(let C of[.216,.11])l(M,a,.398,C,.021,.043,.019,"z"),l(M,s,.398,C,.037,.035,.021,"z"),n(M,m,.403,C+.015,.049,.004,.021,.004);n(M,x,.378,-.012,.025,.016,.009,.008),r(M,g("BK    /    ARCHIVES","#efe8d8","#1e2022",1,5),-.066,-.306,.015,.202,.036);let T=t(-.069,.013,.036,0,M);c(M,"retro",0,0,.032,.986,.684,.044),n(M,p,0,-.354,-.211,1.019,.025,.493);for(let C of[-.501,.501])n(M,a,C,-.18,-.22,.014,.366,.076),l(M,s,C,0,-.22,.046,.054,"x"),n(d,s,C,.177,-.216,.026,.354,.058);n(d,a,0,.349,-.216,1.04,.047,.067),l(d,s,0,.431,-.216,.051,.163),n(d,s,0,.494,-.216,.308,.026,.204);let b=.75,_=u(2.305,1.777,-6.437,-1.6,b,"cam04");Ey(_,i),Ty(_,i);let y=new In,v=new Je,S=null,w=null;async function E(C,F,P,O){let D=await e(P),N=document.createElement("video");N.muted=!0,N.playsInline=!0,N.preload="none",N.loop=!0;let X=new Ro(N);X.colorSpace=zt;let L=f(16777215,O,D),z=P==="retro",U=z?F*.75:F*9/16;z&&(L.customProgramCacheKey=()=>"bk-tube09",L.onBeforeCompile=W=>W.fragmentShader=W.fragmentShader.replace("#include <map_fragment>",`
    vec2 p=vMapUv*2.-1.;
    vec2 u=p*(.946+.046*dot(p,p));
    vec2 bord=max(abs(u)-.83,0.);
    float fondu=1.-smoothstep(.15,.168,length(bord));
    vec4 video=texture2D(map,.5+.5*u);
    #ifdef DECODE_VIDEO_TEXTURE
      video=sRGBTransferEOTF(video);
    #endif
    float lignes=1.-.086*cos(904.78*u.y)*(1.-smoothstep(.003,.01,fwidth(u.y)));
    diffuseColor.rgb*=mix(vec3(.006),video.rgb*lignes*(1.-.19*dot(p,p))+.014,fondu);
   `)),r(C,L,0,0,.02,F,U);let H=W=>{L.map!==W&&(L.map=W,L.needsUpdate=!0)};N.onplaying=()=>H(X),N.onerror=()=>{H(D),N.dataset.blocked="1"},C.updateWorldMatrix(!0,!1);let ee=new V(0,0,1).transformDirection(C.matrixWorld),k=new V,fe=new V().setFromMatrixPosition(C.matrixWorld),xe=new Vt(new V(-F/2,-U/2,.019),new V(F/2,U/2,.021)).applyMatrix4(C.matrixWorld);return{v:N,maj(W,j,$){let ae=y.intersectsBox(xe)&&k.subVectors(W.position,fe).dot(ee)>.12;if(j||$||!ae){N.paused||N.pause(),$&&H(D);return}if(N.ended&&(N.currentTime=0),!(!N.paused||N.dataset.blocked)){if(!N.hasAttribute("src")){if(z&&location.protocol==="file:"&&!window.BKretro){!w&&typeof window.script=="function"&&(w=window.script("visite/retro").catch(()=>null));return}location.protocol==="file:"&&!window.BKtele&&!S&&typeof window.script=="function"&&(S=window.script("visite/tele").catch(()=>null));let re=location.protocol==="file:"?z?window.BKretro:window.BKtele?.[P+".mp4"]:"media/films/"+P+".mp4";if(!re)return;N.src=re,N.dataset.film=P}N.play().catch(re=>{re.name!=="AbortError"&&(N.dataset.blocked="1")})}}}}let A=await Promise.all([E(h,1.63,"kiosque",1.35),E(_,b,"surveillance",1.12),E(T,.73,"retro",1.34)]);return{videos:A.map(C=>C.v),maj(C,F,P,O){C.updateMatrixWorld(),y.setFromProjectionMatrix(v.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));for(let D of A)D.maj(C,P,O)}}}var An=Math.PI,eo=An/2,Lu=(i,e,t)=>{let n=new it;return n.setAttribute("position",new Ye(i,3)),t&&n.setAttribute("uv",new Ye(t,2)),n.setIndex(e),n.computeVertexNormals(),n};function Ap(i=33,e=10){let t=[],n=[],r=[];for(let s=0;s<i;s++){let o=2*s/(i-1)-1,a=Math.abs(o),l=.212*o,c=-.012-.052*a**1.45-.004*a**6,f=-.016*a**2,u=.0075+.0115*a**2.2,h=.0125-.002*a;for(let d=0;d<e;d++){let p=2*An*d/e;t.push(l,c+h*Math.sin(p),-(f+u*Math.cos(p))),r.push(o*2,d/e*.4)}if(s<i-1)for(let d=0;d<e;d++){let p=s*e+d,x=s*e+(d+1)%e;n.push(p,p+e,x,x,p+e,x+e)}}for(let[s,o]of[[0,1],[(i-1)*e,-1]])for(let a=1;a<e-1;a++)o>0?n.push(s,s+a,s+a+1):n.push(s,s+a+1,s+a);return Lu(t,n,r)}var wy=[[.08,.047,.05,.004],[.03,.048,.051,.007],[.004,.058,.055,.01],[-.018,.088,.058,.012],[-.036,.124,.063,.012],[-.06,.15,.07,.01],[-.1,.156,.08,.006],[-.15,.152,.09,.002],[-.205,.146,.095,0],[-.26,.136,.09,.002],[-.32,.124,.083,.004],[-.37,.119,.08,.006],[-.42,.128,.086,.008],[-.48,.146,.097,.01],[-.56,.164,.108,.014],[-.64,.17,.112,.016]];function Ay(i,e){let t=[];for(let n=0;n<=(i.length-1)*e;n++){let r=n/e,s=Math.min(Math.floor(r),i.length-2),o=r-s,a=[i[Math.max(s-1,0)],i[s],i[s+1],i[Math.min(s+2,i.length-1)]];t.push(i[0].map((l,c)=>.5*(2*a[1][c]+(a[2][c]-a[0][c])*o+(2*a[0][c]-5*a[1][c]+4*a[2][c]-a[3][c])*o*o+(-a[0][c]+3*a[1][c]-3*a[2][c]+a[3][c])*o**3)))}return t}function Ry(i=.003,e=3,t=44){let n=Ay(wy,e),r=[],s=[],o=[],a=(p,x,m,g,M=1)=>{for(let T=0;T<t;T++){let b=2*An*T/t,_=Math.cos(b),y=Math.sin(b),v=.88,S=(x*M-i)*Math.sign(_)*Math.abs(_)**v,w=g-(m*M-i)*Math.sign(y)*Math.abs(y)**v;if(y>0){let E=0;for(let A of[-.068,.068]){let C=(p+.188)/(p>-.188?.05:.04);E+=Math.exp(-(((S-A)/.05)**2)-C*C)}w-=.04*E*Math.min(1,y*2.2)}r.push(S,p,-w),o.push(T/t*3,p*3)}};for(let[p,x,m,g]of n)a(p,x,m,g);let[l,c,f,u]=n.at(-1);a(l-.012,c,f,u,.965),a(l-.018,c,f,u,.86);let h=n.length+2;for(let p=0;p<h-1;p++)for(let x=0;x<t;x++){let m=p*t+x,g=p*t+(x+1)%t;s.push(m,m+t,g,g,m+t,g+t)}let d=r.length/3;r.push(0,l-.018,-u),o.push(0,0);for(let p=0;p<t;p++)s.push(d,(h-1)*t+(p+1)%t,(h-1)*t+p);return Lu(r,s,o)}function Pu({l:i,p:e,h:t,haut:n,cote:r,encolure:s,graine:o=1}){let a=o*7919,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=[l()*6,l()*6,l()*6,l()*6],f=56,u=[],h=[],d=[],p=[],x=[],m=[];for(let E=0;E<=4;E++){let A=-eo+E*An/4*.95;u.push([Math.cos(A),.25+.25*Math.sin(A)])}for(let E=0;E<=4;E++){let A=-eo*.92+E*(An*.96)/4;u.push([Math.cos(A)*1.02,.75+.25*Math.sin(A)])}let g=t*.27,M=.03,T=(E,A,C,F)=>{h.push(E,A,C);let P=r==="dos"?-E:E,O=n-(C+e/2);d.push(P+.5,O+.8),m.push(P,O+.2191);let D=Math.max(0,Math.hypot(P,(O-s.y)*1.05)-s.r);p.push(Math.round(255*Math.max(.32,Math.min(1,F))),255,r==="dos"?0:255,Math.round(255*Math.min(1,D/.051)))},b=E=>{let A=i/2-M,C=e/2-M,F=4*(A+C)+2*An*M,P=(E%1+1)%1*F;for(let[O,D,N,X,L,z]of[[2*C,A+M,-C,1,0,0],[An/2*M,A,C,0,0,1],[2*A,A,C+M,0,1,2],[An/2*M,-A,C,0,0,3],[2*C,-A-M,C,-1,0,4],[An/2*M,-A,-C,0,0,5],[2*A,-A,-C-M,0,-1,6],[An/2*M,A,-C,0,0,7]]){if(P<=O+1e-9){let U=P/O;if(z===0)return[D,N+2*C*U,1,0];if(z===2)return[D-2*A*U,N,0,1];if(z===4)return[D,N-2*C*U,-1,0];if(z===6)return[D+2*A*U,N,0,-1];let H={1:0,3:eo,5:An,7:-eo}[z]+U*eo;return[D+M*Math.cos(H),N+M*Math.sin(H),Math.cos(H),Math.sin(H)]}P-=O}return[i/2,0,1,0]},_=(E,A)=>.0022*Math.sin(26*E+9*A+c[0])+.0014*Math.sin(61*E-17*A+c[1])+.0011*Math.sin(23*A+c[2]);for(let E=0;E<f;E++){let[A,C,F,P]=b(E/f),O=1+.1*Math.sin(E/f*4*An+c[3]);u.forEach(([D,N],X)=>{let L=g*(D-1)*O,z=_(A,C);T(A+F*L+F*.0016*Math.sin(E*1.7+c[1]),t*N+(X>4?z:z*.3),C+P*L,X===4||X===5?.42:X<3?.45+.1*X:.8+.05*(X-6))})}let y=u.length;for(let E=0;E<f;E++)for(let A=0;A<y-1;A++){let C=E*y+A,F=(E+1)%f*y+A;x.push(C,C+1,F,F,C+1,F+1)}let v=h.length/3,S=7;for(let E=1;E<=S;E++){let A=1-E/S;for(let C=0;C<f;C++){let[F,P,O,D]=b(C/f),N=(F-O*g)*A,X=(P-D*g)*A,L=_(N,X);T(N,t*(.995+.045*(1-A*A))+L,X,.98)}}for(let E=0;E<f;E++){let A=E*y+y-1,C=(E+1)%f*y+y-1,F=v+E,P=v+(E+1)%f;x.push(A,F,C,C,F,P)}for(let E=0;E<S-1;E++)for(let A=0;A<f;A++){let C=v+E*f+A,F=v+E*f+(A+1)%f;x.push(C,C+f,F,F,C+f,F+f)}let w=new it;return Object.assign(w.userData,{l:i,p:e,h:t}),w.setAttribute("position",new Ye(h,3)),w.setAttribute("uv",new Ye(d,2)),w.setAttribute("plan",new Ye(m,2)),w.setAttribute("color",new St(new Uint8Array(p),4,!0)),w.setIndex(x),w.computeVertexNormals(),w}function Cy(i,e,t){let s=[],o=[];for(let a=0;a<30;a++){let l=2*An*a/30;for(let c=0;c<6;c++){let f=2*An*c/6;s.push((i+t*Math.cos(f))*Math.cos(l),t*.62*Math.sin(f),(e+t*Math.cos(f))*Math.sin(l))}}for(let a=0;a<30;a++)for(let l=0;l<6;l++){let c=a*6+l,f=(a+1)%30*6+l,u=a*6+(l+1)%6,h=(a+1)%30*6+(l+1)%6;o.push(c,u,f,f,u,h)}return Lu(s,o)}async function Rp(i,{atelier:e,produits:t,models:n,travee:r,base:s,rail:o}){let{groupe:a,b:l,pl:c,mesh:f,serie:u,tube:h,curve:d,chrome:p,acier:x,metal:m,joint:g,ombre:M,print:T,lit:b,std:_,reel:y}=i,v=T(256,64,($,ae,re)=>{$.fillStyle="#8a4f2a",$.fillRect(0,0,ae,re);for(let ce=0;ce<130;ce++)$.fillStyle=ce%3?"#4b230f38":"#e0a06a2e",$.fillRect(0,y()*re,ae,.6+y()*2.2)});v.wrapS=v.wrapT=on;let S=_(16777215,.36,.04,{map:v,envMapIntensity:.8}),w=_(1512730,.5,.1),E=_(1315351,.62,.06,{envMapIntensity:.7}),A=_(13211982,.28,.85),C=Ap(),F=Ap(13,6);C.userData.loin=F;let P=[],O=new Map,D=new Pn([[-.019,.15,0],[-.0215,.166,0],[-.012,.183,0],[.004,.1865,0],[.0185,.177,0],[.0215,.16,0],[.012,.143,0],[.001,.128,0],[0,.1,0],[0,.012,0]].map($=>new V(...$))),N=new Ln(D,34,.0022,7,!1);N.userData.loin=new Ln(D,12,.0024,4,!1);let X=.1865-.0022,L=T(512,320,($,ae,re)=>{$.fillStyle="#f3ead8",$.fillRect(0,0,ae,re),$.fillStyle="#121014",$.fillRect(0,0,ae,10),$.fillRect(0,re-10,ae,10)});for(let $=0;$<t.length;$++){let ae=t[$],re=($-(t.length-1)/2)*r,ce=n[$],ue=ce.children[0],Y=ue.geometry.userData.tete,J=ce.scale.x,Te=wc(ae.modele)==="deb",[we,be,Re]=Y.centre,Z=a(re,0,o.z,0,e),Ce=(await Xs(ae.modele)).map,le=ia(ae.modele,Ce),Le={value:new Pt},G=le.onBeforeCompile;le.customProgramCacheKey=()=>"coton16-pend-"+ae.modele,le.onBeforeCompile=(Pe,ke)=>{G(Pe,ke),Pe.uniforms.retard=Le,Pe.vertexShader=`uniform vec4 retard;
`+Pe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    {float ch=clamp((${(Y.taille[1]/2-.05).toFixed(4)}-position.y)/${Y.taille[1].toFixed(4)},0.,1.),c2=ch*ch;
     float bras=smoothstep(.17,.30,abs(position.x));
     transformed.x+=retard.x*c2;transformed.z+=retard.y*(c2+bras*.35)+retard.w*sin(position.x*9.+ch*5.)*c2;
     float a=retard.z*c2,co=cos(a),si=sin(a);transformed.xz=mat2(co,-si,si,co)*transformed.xz;}`)},ue.material=le,ue.frustumCulled=!0;let We=ae.pose==="dos"?An:0;if(Te){let Pe=s+.86,ke=new Mt;ke.position.set(0,Pe,.1),ke.rotation.y=.16,Z.add(ke);let ge=f(ke,Ry(),E,0,0,0,J,J,J);ge.name="buste",ce.position.set(we*J,be*J,Re*J),ce.rotation.y=0,ke.add(ce);for(let B of[-1,1]){let R=new Mt;R.position.set(B*.14*J,-.062*J,-.01*J),R.rotation.z=B*(An/2-.55)*-1+(B>0?An:-An)*0,ke.add(R),f(R,i.sphere,E,0,0,0,.0445*J,.05*J,.0445*J),f(R,i.rond,E,0,.02*J,0,.0405*J,.045*J,.0405*J),f(R,i.rond,S,0,.0445*J,0,.0375*J,.006*J,.0375*J),f(R,i.sphere,A,0,.0485*J,0,.007*J,.004*J,.007*J)}let Q=(B,R,te,ye,me=-.006)=>f(ke,i.rond,B,0,R*J,me*J,te*J,ye*J,te*J);Q(S,.0885,.0485,.018),Q(A,.0985,.05,.004);let _e=f(ke,i.sphere,S,0,.128*J,-.006*J,.021*J,.026*J,.021*J);Q(A,.1045,.012,.01);let Ee=Pe-.66*J-s;f(ke,i.rond,A,0,-.66*J-Ee/2,-.016*J,.0125,Ee,.0125),f(ke,i.rond,w,0,s-Pe+.014,-.016*J,.155,.024,.155),f(ke,i.rond,A,0,s-Pe+.028,-.016*J,.15,.004,.15),P.push({id:ae.id,g:ke,axe:ke.rotation.y,retard:Le,u:re,buste:!0,etat:new Float32Array(10),phase:$*2.1}),O.set(ae.id,{x:re,y:Pe})}else{let ke=o.y+.004;h(Z,p,0,ke,.235/2-.02,.0095,.235+.04,"z"),u(Z,i.sphere,p,0,ke,.235+.004,.0135,.0135,.0135),l(Z,p,0,o.y,0,.034,.058,.052);let ge=new Mt;ge.position.set(0,ke+.0095,.235-.036),Z.add(ge);let Q=new Mt;Q.position.y=-X*J,Q.rotation.y=We,ge.add(Q),f(Q,N,p,0,0,0,J,J,J),f(Q,C,S,0,0,0,J,J,J).name="cintre",ce.position.set(we*J,be*J,Re*J),ce.rotation.y=0,Q.add(ce),f(Q,i.rond,w,0,.02*J,0,.0085*J,.02*J,.0085*J),P.push({id:ae.id,g:ge,axe:0,retard:Le,u:re,etat:new Float32Array(10),phase:$*2.1}),O.set(ae.id,{x:re,y:ke});let _e=await Xs(ae.modele);for(let Ee=1;Ee<=2;Ee++){let B=a(0,ke+.0095-X*J,.19899999999999998-Ee*.07,We+(y()-.5)*.09,Z);u(B,N,p,0,0,0,J,J,J),u(B,C,S,0,0,0,J,J,J),u(B,ue.geometry,_e,we*J,be*J,Re*J*.34,J*.995,J,J*.34)}}}let z=Tc(window.BKvetements.loin),U=Tc(window.BKvetements.debLoin),H=1.16,ee={};for(let $ of t)ee[$.modele]=await Xs($.modele);let k=($,ae,re)=>{let ce=wc(ae)==="deb"?U:z,ue=ce.userData.tete,Y=a($,o.y+.022-X*H,o.z,re*eo+(y()-.5)*.15,e);Y.rotation.z=(y()-.5)*.03,u(Y,N,p,0,0,0,H,H,H,0,0),u(Y,C,S,0,0,0,H,H,H),u(Y,ce,ee[ae],ue.centre[0]*H,ue.centre[1]*H,ue.centre[2]*H*.3,H,H,H*.3)},fe=t.length*r/2;for(let $=0;$<=t.length;$++){let ae=($-t.length/2)*r,re=$===0||$===t.length,ce=4;for(let ue of[-1,1])if(!($===0&&ue<0||$===t.length&&ue>0))for(let Y=0;Y<ce;Y++)k(ae+ue*(.085+Y*.066+y()*.008),t[ue>0?$:$-1].modele,ue>0?1:-1)}let xe=1.16,W={"tee-blanc":[1,2,3].map($=>Pu({l:.262*xe,p:.335*xe,h:.034,haut:-.062,cote:"devant",encolure:{y:-.04,r:.075},graine:$})),"tee-noir":[4,5,6].map($=>Pu({l:.3*xe,p:.335*xe,h:.034,haut:-.062,cote:"dos",encolure:{y:-.03,r:.075},graine:$})),"deb-blanc":[7,8].map($=>Pu({l:.215*xe,p:.25*xe,h:.026,haut:-.075,cote:"devant",encolure:{y:-.06,r:.055},graine:$}))},j={};for(let $ in W)j[$]=await Xs($);return{actifs:P,tas:W,matieres:j,encolurePliee:Cy,cache:O,bois:S,laiton:A,cintreGeo:C,crochet:N}}function Cp(i,e){let t=new V,n=new V,r=new V,s=!1,o=0,a=0,l=new Map(i.actifs.map(u=>[u.id,u])),c=matchMedia("(prefers-reduced-motion: reduce)");return{get nombre(){return i.actifs.length},pousser:(u,h=0,d=0,p=0)=>{let x=l.get(u);if(!x||c.matches)return;let m=x.etat;m[1]+=h,m[3]+=d,m[5]+=p,o=1},etat:()=>i.actifs.map(u=>[u.id,...u.etat].map(h=>typeof h=="number"?+h.toFixed(4):h)),charger:()=>Promise.resolve(i.actifs.length),avancer(u,h,d,p){let x=p?0:1;o+=(x-o)*Math.min(1,u*3),a+=u,d.getWorldPosition(t);let m=s?n.subVectors(t,n).divideScalar(Math.max(u,.001)):n.set(0,0,0),g=m.x,M=m.z,T=Math.hypot(g,M);n.copy(t),s=!0;for(let b of i.actifs){let _=b.etat,y=Math.min(6,Math.ceil(u/.012)),v=u/y;b.g.getWorldPosition(r);let S=Math.hypot(r.x-t.x,r.z-t.z),w=Math.max(0,1-S/2.1)**2,E=T>4?0:1,A=x*(.1*Math.sin(h*.43+b.phase)*Math.sin(h*.19+b.phase*2)+.05*Math.sin(h*1.13+b.phase*3)),C=E*w*M*1.7,F=E*w*(g*1.2+Math.abs(M)*.5)+A*.35,P=E*w*M*3.4+A*1.1;for(let D=0;D<y;D++)_[1]+=v*(C-21*_[0]-1.5*_[1]),_[0]+=v*_[1],_[3]+=v*(F-19*_[2]-1.7*_[3]),_[2]+=v*_[3],_[5]+=v*(P-5.2*_[4]-1.05*_[5]),_[4]+=v*_[5],_[7]+=v*(-(_[6]+_[0]*.3)*62-_[7]*4.6),_[6]+=v*_[7],_[9]+=v*(-(_[8]+_[2]*.34)*54-_[9]*4.2),_[8]+=v*_[9];let O=(D,N)=>N*Math.tanh(D/N);b.buste?b.g.rotation.y=b.axe+O(_[4]*.1,.05):b.g.rotation.set(O(-_[2],.22),b.axe+O(_[4],.42),O(_[0],.2),"YXZ"),b.retard.value.set(O(_[6]*(b.buste?.35:.9),.09),O(_[8]*(b.buste?.5:1),.1),O(-_[5]*(b.buste?.03:.085),.22),O(_[9]*.02+A*.012,.014))}}}}var pi=class extends $t{constructor(e,t,n,r,s){let o=r*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new V(e/2,t/2,n/2),c=new V,f=c.clone(),u=l.clone().addScalar(-s),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),f.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),m=5/o;c[p]=Math.sign(c[p])*(x<m?x*u[p]/m:u[p]+s*(x-m)/(1-m))}f.copy(c).clamp(u.clone().negate(),u),c.sub(f).normalize(),h.setXYZ(d,c.x,c.y,c.z),f.addScaledVector(c,s),a.setXYZ(d,f.x,f.y,f.z)}}};var Iy={A:[[[0,1],[.18,.42],[.4,-.06],[.56,.45],[.7,1.06]],[[.08,.66],[.42,.6],[.78,.62]]],B:[[[.12,.02],[.08,.5],[.04,1.02]],[[-.04,.06],[.42,-.04],[.62,.16],[.44,.4],[.12,.47],[.52,.5],[.72,.76],[.44,1.02],[-.02,1]]],D:[[[.12,0],[.08,.5],[.05,1]],[[-.06,.04],[.46,.02],[.74,.44],[.52,.9],[-.02,1.02]]],E:[[[.62,.02],[.14,.06],[.1,.48],[.06,.94],[.66,.98]],[[.1,.5],[.5,.46]]],G:[[[.66,.12],[.34,-.02],[.04,.44],[.2,.98],[.62,.88],[.66,.56],[.38,.56]]],H:[[[.1,-.02],[.06,.5],[.02,1.04]],[[.04,.54],[.6,.44]],[[.66,-.06],[.6,.5],[.58,1.08]]],I:[[[.12,0],[.08,.5],[.04,1.02]]],K:[[[.1,-.02],[.06,.5],[.02,1.04]],[[.64,-.04],[.12,.52],[.36,.66],[.74,1.1]]],L:[[[.12,0],[.06,.55],[.04,.98],[.36,1],[.66,.9]]],N:[[[.04,1.02],[.1,.02],[.36,.5],[.6,1],[.66,-.04]]],O:[[[.38,0],[.06,.28],[.1,.84],[.42,1],[.7,.62],[.6,.1],[.3,.02]]],S:[[[.64,.1],[.3,-.02],[.08,.24],[.36,.48],[.62,.7],[.36,1],[-.02,.88]]],V:[[[0,0],[.2,.56],[.34,1.02],[.5,.44],[.74,-.08]]],e:[[[.1,.7],[.5,.62],[.44,.4],[.16,.44],[.06,.76],[.24,1],[.56,.9]]],o:[[[.3,.44],[.06,.62],[.14,.96],[.44,.94],[.5,.6],[.26,.46]]],0:[[[.34,0],[.06,.34],[.1,.86],[.38,1],[.62,.58],[.54,.12],[.3,.02]]],1:[[[-.04,.26],[.26,-.04],[.2,.5],[.16,1.04]]],2:[[[.02,.2],[.28,-.02],[.56,.18],[.4,.52],[.02,.98],[.7,.94]]],3:[[[.04,.08],[.4,-.02],[.54,.22],[.22,.44],[.6,.62],[.44,.98],[-.02,.92]]],7:[[[-.04,.06],[.6,-.02],[.36,.48],[.2,1.06]],[[.14,.52],[.58,.44]]],9:[[[.56,.12],[.22,0],[.06,.28],[.28,.5],[.58,.26],[.52,.66],[.36,1.06]]]," ":[]};function Ip(i,e,t,n,r,s,{graine:o=7,plume:a=.15,angle:l=-.75,coulures:c=3,pente:f=-.1,serre:u=.8}={}){let h=o*104729,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;i.save(),i.translate(t,n),i.transform(1,0,f,1,0,0),i.fillStyle=s,i.strokeStyle=s;let p=r*a,x=Math.cos(l)*p/2,m=Math.sin(l)*p/2,g=[],M=0;for(let T of e){let b=Iy[T]||[],_=.42;for(let y of b){let v=y.map(([E,A])=>[M+(E+(d()-.5)*.05)*r*.82,(A+(d()-.5)*.05)*r]);for(let E of y)_=Math.max(_,E[0]);let S=v.length,w=[];for(let E=0;E<S-1;E++)for(let A=0;A<14;A++){let C=A/14,F=[v[Math.max(0,E-1)],v[E],v[E+1],v[Math.min(S-1,E+2)]];w.push([0,1].map(P=>.5*(2*F[1][P]+(F[2][P]-F[0][P])*C+(2*F[0][P]-5*F[1][P]+4*F[2][P]-F[3][P])*C*C+(-F[0][P]+3*F[1][P]-3*F[2][P]+F[3][P])*C**3)))}w.push(v[S-1]);for(let E=1;E<w.length;E++){let A=1-.35*(E/w.length)**3,[C,F]=[w[E-1],w[E]];i.beginPath(),i.moveTo(C[0]-x*A,C[1]-m*A),i.lineTo(C[0]+x*A,C[1]+m*A),i.lineTo(F[0]+x*A,F[1]+m*A),i.lineTo(F[0]-x*A,F[1]-m*A),i.closePath(),i.fill(),i.lineWidth=p*.24,i.lineJoin=i.lineCap="round",i.stroke()}for(let E of[w[0],w.at(-1)])E[1]>r*.7&&g.push(E)}M+=(_+.13)*r*u}for(let T=0;T<c&&g.length;T++){let b=g[Math.floor(d()*g.length)],_=r*(.18+d()*.55),y=p*(.1+d()*.1);i.beginPath(),i.moveTo(b[0]-y*1.6,b[1]),i.quadraticCurveTo(b[0]-y,b[1]+_*.3,b[0]-y*.8,b[1]+_),i.arc(b[0],b[1]+_,y*.95,Math.PI,0,!0),i.quadraticCurveTo(b[0]+y,b[1]+_*.3,b[0]+y*1.6,b[1]),i.fill()}for(let T=0;T<r*.5;T++){let b=d()*M,_=(d()*1.3-.15)*r,y=.3+d()**4*r*.012;i.globalAlpha=.35+d()*.5,i.beginPath(),i.arc(b,_,y,0,7),i.fill()}return i.restore(),M}var Qt=Math.PI/2,Du=Math.PI,Kt="#121014",Ar="#f0ebe0",Qn="#da080a",Pp="#aaa4b2";async function Lp(i){let{scene:e,print:t,std:n,lit:r,groupe:s,serie:o,b:a,tube:l,mesh:c,cible:f,chrome:u,acier:h,metal:d,black:p,joint:x,ombre:m,pl:g,rond:M,sphere:T}=i,b=4817,_=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,y={b0:[0,0,680,640],b1:[684,0,680,640],b2:[1368,0,680,640],mur:[0,644,560,1400],photos:[564,644,760,1140],credit:[1328,644,360,240],camera:[1692,644,356,240],porte:[1328,888,360,240],fumer:[1692,888,356,240],tapis:[1328,1132,720,330],loi:[1328,1466,356,480],perdu:[1688,1466,360,480],ardoise:[564,1788,370,256],caution:[938,1788,190,256],colis:[1132,1788,192,256],rouge:[1328,1950,60,60],noir:[1392,1950,60,60]},v=2048,S=t(v,v,Q=>{let _e=(ie,he,de,Ae,K)=>{Q.fillStyle=K,Q.fillRect(ie,he,de,Ae)},Ee=(ie,he,de,Ae,K,Se,Me="left",Be="BK")=>{Q.fillStyle=K,Q.textAlign=Me,Q.font="700 "+Ae+'px "'+Be+'"',Q.fillText(ie,he,de,Se)},B=(ie,he)=>{let[de,Ae,K,Se]=y[ie];Q.save(),Q.translate(de,Ae),Q.beginPath(),Q.rect(0,0,K,Se),Q.clip(),he(K,Se),Q.restore()},R=(ie,he,de,Ae="#ffffff0c",K="#00000016")=>{for(let Se=0;Se<de;Se++)_e(_()*ie,_()*he,1+_()*3,1+_()*2.4,Se%2?Ae:K)},te=(ie,he,de,Ae,K,Se=.4)=>{let Me=Ot("photo-"+ie);if(!Me){_e(he,de,Ae,K,Pp);return}let Be=Math.max(Ae/Me.width,K/Me.height),Fe=Me.width*Be,Ge=Me.height*Be;Q.save(),Q.beginPath(),Q.rect(he,de,Ae,K),Q.clip(),Q.drawImage(Me,he+(Ae-Fe)/2,de+(K-Ge)*Se,Fe,Ge),Q.restore()},ye=(ie,he,de,Ae,K,Se,Me)=>{Q.save(),Q.translate(ie,he),Q.rotate(K),Q.beginPath();let Be=9;for(let Fe=0;Fe<=de;Fe+=Be)Q.lineTo(Fe-de/2,-Ae/2+_()*5*(_()<.2?4:1));for(let Fe=0;Fe<=Ae;Fe+=Be)Q.lineTo(de/2-_()*5*(_()<.15?5:1),Fe-Ae/2);for(let Fe=de;Fe>=0;Fe-=Be)Q.lineTo(Fe-de/2,Ae/2-_()*5*(_()<.2?5:1));for(let Fe=Ae;Fe>=0;Fe-=Be)Q.lineTo(-de/2+_()*5*(_()<.15?5:1),Fe-Ae/2);Q.closePath(),Q.shadowColor="#0007",Q.shadowBlur=9,Q.shadowOffsetY=3,Q.fillStyle=Se,Q.fill(),Q.shadowColor="transparent",Q.clip(),Q.translate(-de/2,-Ae/2),Me?.(de,Ae);for(let Fe=0;Fe<6;Fe++){let Ge=_()*Ae;_e(0,Ge,de,1.4,Fe%2?"#00000017":"#ffffff24")}Q.restore()};_e(0,0,v,v,Kt),B("b0",(ie,he)=>{_e(0,0,ie,he,"#b9b1a2"),R(ie,he,2600);for(let de=0;de<30;de++){let Ae=150+_()*110,K=de%5;ye(_()*ie,_()*he,Ae,Ae*1.42,(_()-.5)*.24,["#d9d2c2","#cfc7b7","#c4bcab","#e2dbcb","#bdb5a6"][K],(Se,Me)=>{if(Q.globalAlpha=.2,K<3)Qr(Q,0,8,Se),jn(Q,Se*.02,Se*1.17,Se*.96,{h:Se*.32});else{let Be=Ot("couronne");Q.drawImage(Be,Se*.22,Me*.12,Se*.56,Se*.89)}Q.globalAlpha=1})}for(let de=0;de<10;de++)ye(_()*ie,_()*he,40+_()*70,30+_()*60,_()*3,"#e9e2d3")}),B("b1",(ie,he)=>{let de=Q.createLinearGradient(0,0,0,he);de.addColorStop(0,"#5a1016"),de.addColorStop(1,"#34080d"),_e(0,0,ie,he,de),R(ie,he,3e3,"#ffffff08","#00000018");let Ae=document.createElement("canvas");Ae.width=ie,Ae.height=he;let K=Ae.getContext("2d"),Se=Ot("couronne");for(let Me=0;Me<5;Me++)for(let Be=0;Be<4;Be++)K.drawImage(Se,Me*150+Be%2*75-40,Be*178+10,66,105);K.globalCompositeOperation="source-in",K.fillStyle="#7d1b22",K.fillRect(0,0,ie,he),Q.globalAlpha=.55,Q.drawImage(Ae,0,0),Q.globalAlpha=1});let me=(ie,he,de,Ae,K)=>{_e(0,0,ie,he,Pp);let Se=Q.createLinearGradient(0,0,ie,0);Se.addColorStop(0,"#5c566630"),Se.addColorStop(.3,"#ffffff10"),Se.addColorStop(1,"#4b455440"),_e(0,0,ie,he,Se),R(ie,he,2600);for(let Me=60;Me<=250;Me+=5){let Be=he*(1-(Me/100-de)/(Ae-de));if(Be<0||Be>he||Me<100&&K||Me>200)continue;let Fe=Me%10===0;if(_e(Fe?ie*.13:ie*.05,Be-(Fe?2.4:.9),Fe?ie*.74:ie*.9,Fe?4.8:1.8,"#17131a"),Fe&&K)for(let[Ge,je]of[[ie*.035,"left"],[ie*.965,"right"]])Ee(String(Me),Ge,Be+9,27,"#17131a",ie*.1,je,"Arial")}};B("b2",(ie,he)=>me(ie,he,.83,2.55,!0)),B("mur",(ie,he)=>{me(ie,he,0,3.27,!0);for(let de=0;de<26;de++){Q.strokeStyle="#17131a22",Q.lineWidth=1+_()*2,Q.beginPath();let Ae=_()*ie,K=he*(.72+_()*.27);Q.moveTo(Ae,K),Q.lineTo(Ae+(_()-.5)*60,K+(_()-.5)*24),Q.stroke()}Ee("ON REGARDE L\u2019OBJECTIF.",ie/2,he*.232,44,"#17131a",ie*.7,"center"),Ee("ON NE SOURIT PAS. ENFIN SI.",ie/2,he*.262,27,"#17131a",ie*.62,"center")}),B("photos",(ie,he)=>{_e(0,0,ie,he,"#7d5733");for(let Ae=0;Ae<9e3;Ae++)_e(_()*ie,_()*he,1+_()*4,1+_()*3,["#a37a4a66","#4a301a66","#c39a6633"][Ae%3]);ye(ie/2,66,ie*.88,92,-.012,Ar,(Ae,K)=>{Ee("CLIENTES FID\xC8LES",Ae/2,72,74,Kt,Ae*.94,"center")});let de=["R\xC9CIDIVISTE","TOUJOURS \xC0 L\u2019HEURE","PAIE EN SOURIRES","NE REND PAS LA MONNAIE","ENTR\xC9E PAR LA PORTE","SORTIE PAR LE CHARME","MULTIR\xC9CIDIVISTE","ALIBI EN B\xC9TON","A VU L\u2019HEURE"];for(let Ae=0;Ae<9;Ae++){let K=134+Ae%3*246+(_()-.5)*12,Se=262+Math.floor(Ae/3)*322+(_()-.5)*10;Q.save(),Q.translate(K,Se),Q.rotate((_()-.5)*.09),Q.shadowColor="#000a",Q.shadowBlur=10,Q.shadowOffsetY=4,_e(-112,-128,224,276,"#f7f3ea"),Q.shadowColor="transparent",te("c"+Ae,-101,-117,202,206,.35),Ee(de[Ae],0,124,27,Kt,200,"center"),Q.fillStyle=Ae%3?Qn:"#2b5bff",Q.beginPath(),Q.arc(0,-122,7,0,7),Q.fill(),Q.fillStyle="#fff9",Q.beginPath(),Q.arc(-2,-124,2.2,0,7),Q.fill(),Q.restore()}ye(ie*.5,he-34,ie*.62,46,.012,"#e8b44c",Ae=>Ee("LA MAISON VOUS A RECONNUES.",Ae/2,34,30,Kt,Ae*.92,"center"))});let De=(ie,he,de,Ae)=>B(ie,(K,Se)=>{_e(0,0,K,Se,de),_e(5,5,K-10,Se-10,he);let Me=0,Be=Ae.reduce((Fe,Ge)=>Fe+Ge[1]*1.02,0);Me=(Se-Be)/2;for(let[Fe,Ge,je]of Ae)Me+=Ge*.9,Ee(Fe,K/2,Me,Ge,je||de,K-34,"center"),Me+=Ge*.12;R(K,Se,300)});De("credit","#f5ecd9",Kt,[["PAS DE CR\xC9DIT.",56],["PAS DE MONNAIE.",56],["PAS DE QUESTIONS.",56,Qn]]),De("camera","#ffd21e",Kt,[["SOURIEZ,",58],["VOUS \xCATES",58],["COUPABLE.",84]]),De("porte","#2b5bff","#fff",[["FERME LA PORTE.",60],["LE FROID AUSSI",46],["A DES SENTIMENTS.",46]]),De("fumer","#f5ecd9",Qn,[["INTERDIT DE FUMER",50],["(ON FAIT SEMBLANT)",46,Kt]]),B("tapis",(ie,he)=>{_e(0,0,ie,he,"#1b181a"),_e(14,14,ie-28,he-28,"#2a2527");for(let de=0;de<16e3;de++)_e(_()*ie,_()*he,1.4,3+_()*4,de%2?"#00000050":"#ffffff10");Ee("ESSUIE TES TALONS",ie/2,150,118,Ar,ie-90,"center"),Ee("ILS ONT VU PIRE QUE TOI",ie/2,232,54,Qn,ie-190,"center");for(let de=0;de<9e3;de++)_e(_()*ie,_()*he,1.2,2+_()*4,"#1b181a8c")}),B("loi",(ie,he)=>{_e(0,0,ie,he,"#f7f3ea"),Ee("R\xC8GLEMENT",ie/2,58,58,Qn,ie-40,"center"),_e(24,72,ie-48,4,Kt),["1. On entre avec du style.","2. On ne touche pas la chapka.","3. Le client a tort apr\xE8s minuit.","4. Le chat a toujours raison.","5. Les gens sages sont","    raccompagn\xE9s \xE0 la porte.","6. Il est toujours 3 h 17."].forEach((de,Ae)=>Ee(de,24,118+Ae*42,27,Kt,ie-44,"left","Arial")),Ee("LA DIRECTION (INTROUVABLE)",ie/2,446,26,Kt,ie-60,"center")}),B("perdu",(ie,he)=>{_e(0,0,ie,he,"#fdfdfb"),Ee("PERDU",ie/2,82,96,Kt,ie-60,"center"),yt(Q,"coeur",50,104,ie-100,170),Ee("Un c\u0153ur, taille unique.",ie/2,312,29,Kt,ie-50,"center","Arial"),Ee("Vu pour la derni\xE8re fois ici.",ie/2,346,25,Kt,ie-50,"center","Arial"),Ee("R\xC9COMPENSE : AUCUNE",ie/2,388,34,Qn,ie-60,"center");for(let de=0;de<8;de++){if(de===2||de===5){_e(de*ie/8,404,ie/8,76,Kt);continue}Q.save(),Q.translate(de*ie/8+ie/16+7,474),Q.rotate(-Qt),Ee("971 1200",0,0,19,Kt,64,"left","Arial"),Q.restore(),_e(de*ie/8,404,1.5,76,"#0005")}}),B("ardoise",(ie,he)=>{_e(0,0,ie,he,"#3f2413"),_e(12,12,ie-24,he-24,"#1b1d1c");for(let de=0;de<700;de++)_e(12+_()*(ie-24),12+_()*(he-24),20*_(),1.4,"#ffffff08");Ee("CE SOIR",ie/2,68,54,"#f5f0e2",ie-60,"center"),Ee("BAGARRE DE STYLE",ie/2,122,46,"#ffb3a8",ie-50,"center"),Ee("ENTR\xC9E : UN REGARD",ie/2,170,36,"#f5f0e2",ie-60,"center"),Ee("FERM\xC9 LE JOUR",ie/2,218,34,"#ffd98a",ie-60,"center")}),B("caution",(ie,he)=>{_e(0,0,ie,he,Ar),_e(0,0,ie,14,Qn),_e(0,he-14,ie,14,Qn),Ee("CAUTION",ie/2,92,60,Kt,ie-22,"center"),Ee("POUR LES",ie/2,138,32,Kt,ie-40,"center"),Ee("COPINES",ie/2,178,42,Qn,ie-30,"center"),Ee("(NON REMBOURSABLE)",ie/2,216,20,Kt,ie-26,"center")}),B("colis",(ie,he)=>{_e(0,0,ie,he,"#fbf8ef"),_e(0,0,ie,44,Kt),Ee("FRAGILE",ie/2,34,36,"#fff",ie-20,"center"),Ee("DE : 971",14,88,34,Kt,ie-28),Ee("\xC0 : 1200",14,130,34,Kt,ie-28),_e(14,142,ie-28,3,Kt),Ee("CONTENU : DU CARACT\xC8RE",14,172,22,Kt,ie-28);for(let de=0;de<ie-30;de+=5)_e(15+de,186,1+_()*3,52,Kt)}),B("rouge",(ie,he)=>_e(0,0,ie,he,Qn)),B("noir",(ie,he)=>_e(0,0,ie,he,Kt))}),w=t(1024,512,Q=>{Q.clearRect(0,0,1024,512);let _e=(B,R,te)=>{Q.save(),Q.beginPath(),Q.rect(B*256,R*128,256,128),Q.clip(),Q.translate(B*256,R*128),te(),Q.restore()};[["971",Ar],["oSe",Qn],["1200","#2f62ff"],["BK",Ar],["3H17",Ar],["BADDIES",Qn],["oSe",Ar],["BK",Qn]].forEach(([B,R],te)=>_e(te%4,Math.floor(te/4),()=>Ip(Q,B,22,22,B.length>5?44:B.length>3?58:74,R,{graine:31+te,plume:.14,coulures:4})));let Ee=Ot("couronne");[[Ar,0],[Qn,1],["#2f62ff",2],[Kt,3]].forEach(([B,R])=>_e(R,2,()=>{let te=document.createElement("canvas");te.width=256,te.height=128;let ye=te.getContext("2d");ye.drawImage(Ee,92,2,78,124),ye.globalCompositeOperation="source-in",ye.fillStyle=B,ye.fillRect(0,0,256,128),Q.drawImage(te,0,0)})),_e(0,3,()=>jn(Q,66,30,124,{h:68})),_e(1,3,()=>yt(Q,"griffes",30,10,196,104,"#0000")),_e(2,3,()=>{Q.fillStyle="#0f0c0e";for(let B of[30,90])Q.beginPath(),Q.ellipse(150,B,40,15,0,0,7),Q.fill(),Q.beginPath(),Q.ellipse(74,B,8,7,0,0,7),Q.fill()}),_e(3,3,()=>{Q.strokeStyle="#f2c230",Q.lineWidth=16;for(let[B,R]of[[70,1],[186,-1]])Q.beginPath(),Q.moveTo(B,24),Q.lineTo(B,104),Q.stroke(),Q.beginPath(),Q.moveTo(B-26,64),Q.lineTo(B+26,64),Q.stroke()})}),E=()=>({p:[],u:[],i:[]}),A=E(),C=E(),F=new Je,P=new V;function O(Q,_e,Ee,B,R,te,ye,me,De,ie,he=0,de=0,Ae=0,K=1,Se=0){R.updateWorldMatrix(!0,!1),F.compose(P.set(te,ye,me).clone(),new Wt().setFromEuler(new Gt(he,de,Ae,"YXZ")),new V(1,1,1)).premultiply(R.matrixWorld),window.auditBK&&window.auditBK(R,new $t(De,ie,.009),{visible:!0},F);let Me=Q.p.length/3,[Be,Fe,Ge,je]=_e,ct=.8;for(let Oe=0;Oe<2;Oe++)for(let Qe=0;Qe<=K;Qe++){let ut=Qe/K,ze=new V((ut-.5)*De,(.5-Oe)*ie,Se*(1-(2*ut-1)**2)).applyMatrix4(F);Q.p.push(ze.x,ze.y,ze.z),Q.u.push((Be+ct+ut*(Ge-2*ct))/Ee,1-(Fe+ct+Oe*(je-2*ct))/B)}for(let Oe=0;Oe<K;Oe++)Q.i.push(Me+Oe,Me+K+1+Oe,Me+Oe+1,Me+Oe+1,Me+K+1+Oe,Me+K+2+Oe)}let D=(Q,..._e)=>O(A,y[Q],v,v,..._e),N=(Q,..._e)=>O(C,[Q%4*256,Math.floor(Q/4)*128,256,128],1024,512,..._e),X=s(5.72,0,-4.63,-Qt),L=1.92;for(let Q=0;Q<3;Q++)D("b"+Q,X,(Q-1)*L,1.69,.082,L-.05,1.72);let z=s(5.735,0,-.7,-Qt);D("mur",z,0,1.655,.004,1.24,3.1),a(z,p,0,3.22,.012,1.27,.03,.03),a(z,p,0,.09,.012,1.27,.17,.03);for(let Q of[-1,1])a(z,p,Q*.632,1.65,.012,.022,3.12,.03);N(15,e,5.18,.0095,-.7,.42,.21,-Qt,Qt,0);let U=t(640,460,Q=>{Q.fillStyle="#1c1a1b",Q.fillRect(0,0,640,460);for(let _e=0;_e<4200;_e++)Q.fillStyle=["#ffffff10","#00000040","#8a6a4a20"][_e%3],Q.fillRect(_()*640,_()*460,1+_()*6,1+_()*2);Q.strokeStyle="#a98f73",Q.lineWidth=5,Q.strokeRect(9,9,622,442),Q.fillStyle="#eee9df",Q.textAlign="center",Q.font="700 74px BK",Q.fillText("GEN\xC8VE",320,84),Q.font="700 58px BK",Q.fillText("POLICE DEPARTMENT",320,146,560),Q.textAlign="left",Q.font="700 44px BK";for(let[_e,[Ee,B]]of[["N\xB0 :","971200"],["DATE :","26/01/2025"],["OBJET :","BEING BAD"]].entries())Q.fillRect(34,176+_e*70,572,3),Q.fillText(Ee,44,232+_e*70),Q.fillText(B,250,232+_e*70);Q.fillRect(34,386,572,3),Q.textAlign="center",Q.fillText("@oSe.art",320,434)}),H=n(16777215,.74,.02,{map:U}),ee=s(0,1.32,.055,.05,z);ee.rotation.z=.055,a(ee,p,0,0,-.008,.405,.295,.014),c(ee,new At(.4,.288),H,0,0,5e-4);for(let Q of[-1,1])l(ee,u,Q*.105,.225,-.012,.0022,.23).multiply(new Je().makeRotationZ(Q*.94));l(z,u,0,1.605,.03,.008,.05,"z");let k=s(4.02,0,-.7,Qt);for(let Q=0;Q<3;Q++){let _e=Q*2*Du/3+.5,Ee=s(0,1.02,0,_e,k),B=s(0,0,0,0,Ee);B.rotation.z=.3,l(B,d,0,-.535,0,.011,1.09),l(B,u,0,-.24,0,.014,.06)}l(k,d,0,1.17,0,.014,.34),a(k,p,0,1.355,0,.09,.03,.09);let fe=new pi(.165,.115,.085,2,.014);o(k,fe,p,0,1.43,0),a(k,x,0,1.5,-.004,.062,.032,.055),l(k,p,0,1.428,.075,.042,.09,"z"),l(k,u,0,1.428,.116,.043,.01,"z"),l(k,n(660528,.05,.3),0,1.428,.122,.035,.004,"z");let xe=new Jt([[0,0],[.045,.008],[.085,.03],[.112,.066],[.116,.07]].map(Q=>new Ne(...Q)),22),W=n(14672870,.16,.96,{side:Rt});o(k,xe,W,0,1.63,-.01,1,1,1,Qt),l(k,p,0,1.555,-.02,.012,.1),a(k,p,0,1.63,-.035,.05,.05,.05);let j=r(16774364,.9);o(k,T,j,0,1.63,.03,.02,.02,.02),g(k,m,0,.012,0,1.1,1.1,-Qt),f(e,"mugshot",5.6,1.5,-.7,.34,2.6,1.24),f(e,"mugshot",4.02,1.35,-.7,.3,.7,.3);let $=s(-5.14,0,-8.615);D("photos",$,0,1.86,.02,1.02,1.53),a($,i.blanc,0,1.86,.004,1,1.51,.02);let ae=n(5976605,.44,.05);for(let Q of[-1,1])a($,ae,Q*.523,1.86,.018,.034,1.6,.036),a($,ae,0,1.86+Q*.782,.018,1.08,.034,.036);D("loi",s(5.735,0,-1.47,-Qt),0,2.12,.012,.3,.404,0,0,-.02),D("camera",e,-5.784,2.62,-7.72,.36,.243,0,Qt,0);let re=s(0,0,-6.33);{let Q=s(.775,1.056,.335,.1,re);D("credit",Q,0,.075,.012,.21,.14,-.24,0,0),a(Q,p,0,.075,.0085,.214,.144,.004,-.24),a(Q,p,0,.004,-.012,.16,.008,.07)}D("porte",e,-4.883,1.86,-4.42,.25,.167,0,Qt,.03),D("tapis",e,0,.0125,-.66,1.72,.788,-Qt,Du,0),D("perdu",e,5.73,1.58,-1.48,.29,.387,0,-Qt,.03),D("ardoise",e,1.62,.3,-.262,.44,.305,-.16,Du,0),a(e,ae,1.62,.29,-.235,.46,.32,.012,.16,0,0),N(9,e,-5.776,3.04,-3.35,1.15,.575,0,Qt,.04),N(0,e,-5.776,3.03,-5,.92,.46,0,Qt,-.03),N(6,e,-5.776,3,-6.35,.72,.36,0,Qt,.05),N(8,e,5.776,3.06,-3.5,1.05,.525,0,-Qt,-.03),N(2,e,5.776,3.04,-5.05,.95,.475,0,-Qt,.03),N(5,e,5.776,3.02,-6.75,1.25,.625,0,-Qt,.02),N(14,e,.42,.0092,-2.3,.36,.18,-Qt,.2,0),N(14,e,.3,.0092,-2.92,.36,.18,-Qt,-.06,0),N(14,e,.44,.0092,-3.55,.36,.18,-Qt,.12,0);let ce=(Q,_e,Ee,B,R)=>{let te=s(Q,_e,Ee,B),ye=.33,me=.28;for(let De of[.012,.1,.155,.21,me-.012])for(let ie of[-1,1])a(te,R,0,De,ie*ye/2,ye,.022,.014),a(te,R,ie*ye/2,De,0,.014,.022,ye);for(let De of[-1,1])for(let ie of[-1,1])a(te,R,De*ye/2,me/2,ie*ye/2,.024,me,.024);for(let De=1;De<6;De++){let ie=-ye/2+De*ye/6;for(let he of[-1,1])a(te,R,ie,.09,he*ye/2,.011,.18,.012),a(te,R,he*ye/2,.09,ie,.012,.18,.011);a(te,R,ie,.006,0,.01,.01,ye)}return g(te,m,0,.004-_e+.006,0,.62,.62,-Qt),te},ue=n(11865874,.42,.02),Y=n(1853135,.42,.02);ce(-1.66,0,-.42,.16,Y),ce(-1.64,.284,-.43,-.1,ue);let J=new pi(.33,.055,.33,2,.024);o(s(-1.64,.592,-.43,-.1),J,n(1512730,.7,.02),0,0,0);let Te=new Lt(.135,.108,.24,22,1,!0);Te.userData.loin=new Lt(.135,.108,.24,10,1,!0);let we=s(1.6,.122,-.62,.4);o(we,Te,n(2764081,.45,.5,{side:Rt}),0,0,0),l(we,n(14275264,.5),0,.055,0,.126,.012),l(we,u,0,.118,0,.138,.008),g(we,m,0,-.114,0,.5,.5,-Qt);let be=s(.03,.1,0,0,we);be.rotation.z=-.42,l(be,ae,0,.24,0,.012,.5),a(be,x,0,-.02,0,.17,.05,.045);let Re=n(15327954,.8),Z=s(1.38,0,-.44,.55);for(let[Q,_e,Ee,B]of[[0,.034,0,0],[.075,.034,.02,.05],[.036,.096,.01,-.04]]){let R=s(Q,_e,Ee,B,Z);l(R,Re,0,0,0,.034,.62,"z"),l(R,x,0,0,.311,.024,.002,"z")}let Ce=n(10187336,.86),le=s(-4.98,0,-.36,.34);a(le,Ce,0,.17,0,.46,.34,.36),a(le,n(12163683,.4),0,.3415,0,.462,.003,.06),D("colis",le,0,.18,.182,.16,.213);let Le=s(-4.99,.34,-.38,.1);a(Le,Ce,0,.11,0,.34,.22,.28),a(Le,n(12163683,.4),0,.2215,0,.342,.003,.05),D("colis",Le,.02,.1,.142,.11,.147);let G=n(12163683,.4),We=n(15776028,.42,.05);for(let[Q,_e,Ee,B,R,te]of[[-1.85,-4.09,.188,.1,.35,.02],[-1.85,-3.63,.186,.122,.42,-.03],[-1.85,-3.1,.188,.094,.36,.04],[1.8,-4.06,.24,.104,.38,-.03],[1.79,-3.58,.23,.128,.4,.04],[1.8,-3.08,.24,.098,.38,-.02]]){let ye=s(Q,1.2,_e,te);a(ye,Ce,0,B/2,0,Ee,B,R),a(ye,G,0,B,0,.046,.0016,R+.0016),D("colis",ye,te>0?.035:-.03,B+.0022,R*.12,.105,.139,-Qt,0,te*2)}{let Q=s(1.8,1.33,-3.5,.5);l(Q,G,0,.024,0,.052,.048),l(Q,x,0,.0245,0,.036,.0485)}{let Q=s(-1.86,1.324,-3.5,1.05);a(Q,We,0,.008,0,.024,.016,.135),a(Q,x,0,.0165,.012,.013,.004,.03),a(Q,u,0,.008,-.08,.016,.0016,.03)}let Pe=s(1.175,1.056,.135,.1,re),ke=n(13622492,.08,.1,{transparent:!0,opacity:.28,depthWrite:!1});l(Pe,ke,0,.075,0,.052,.15),l(Pe,u,0,.153,0,.054,.01),l(Pe,n(11569989,.35,.7),0,.022,0,.047,.036);{let Q=[];for(let ye=0;ye<=8;ye++)Q.push(ye);let _e=A.p.length/3,[Ee,B,R,te]=y.caution;Pe.updateWorldMatrix(!0,!1);for(let ye=0;ye<2;ye++)for(let me of Q){let De=(me/8-.5)*1.7,ie=new V(Math.sin(De)*.0528,.118-ye*.09,Math.cos(De)*.0528).applyMatrix4(Pe.matrixWorld);A.p.push(ie.x,ie.y,ie.z),A.u.push((Ee+1+me/8*(R-2))/v,1-(B+1+ye*(te-2))/v)}for(let ye=0;ye<8;ye++)A.i.push(_e+ye,_e+9+ye,_e+ye+1,_e+ye+1,_e+9+ye,_e+10+ye)}for(let[Q,_e,Ee]of[[A,n(16777215,.78,.01,{map:S,envMapIntensity:.45,emissive:16777215,emissiveMap:S,emissiveIntensity:.1}),"imprimes"],[C,n(16777215,.42,.02,{map:w,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),"tags"]]){let B=new it;B.setAttribute("position",new Ye(Q.p,3)),B.setAttribute("uv",new Ye(Q.u,2)),B.setIndex(Q.i),B.computeVertexNormals();let R=new rt(B,_e);R.name=Ee,Q===C&&(R.renderOrder=2),e.add(R)}let ge=0;return{eclair(){ge=1},maj(Q){ge>0&&(ge=Math.max(0,ge-Q*2.6),j.color.setRGB(.9+9*ge,.86+8.6*ge,.78+8*ge))}}}function Py(){let i=[],e=(t,n,r,s,o,a,l=0,c=0,f=0,u=0,h=1)=>{let d=new fi(1,22,13),p=d.attributes.position,x=d.attributes.uv,m=[];for(let g=0;g<p.count;g++)x.setXY(g,(x.getX(g)*5+u)*h,x.getY(g)*2.6*h+u),m.push(1);d.scale(s,o,a),d.rotateX(l),d.rotateY(c),d.rotateZ(f),d.translate(t,n,r),i.push(d)};return e(0,.128,.098,.122,.05,.024,-.22,0,0,3.1),e(-.118,.036,.012,.022,.112,.062,.05,0,-.13,5.7),e(.118,.036,.012,.022,.112,.062,.05,0,.13,8.3),e(-.098,.108,.052,.034,.04,.05,0,0,.2,13.3),e(.098,.108,.052,.034,.04,.05,0,0,-.2,17.7),e(0,.098,-.106,.112,.046,.022,.2,0,0,11.9),Dn(i)}function Dp({groupe:i,mesh:e,cible:t,chrome:n,std:r,lit:s,print:o,black:a,ombre:l,pl:c,rond:f,sphere:u,b:h},d,{x:p,y:x,z:m,leger:g=!1}){let M=i(p,x,m,.18,d),T=g?11:18,b=Py(),_=new Float32Array(T);for(let ee=0;ee<T;ee++)_[ee]=ee/(T-1);let y=new Wr;y.index=b.index,y.setAttribute("position",b.attributes.position),y.setAttribute("normal",b.attributes.normal),y.setAttribute("uv",b.attributes.uv),y.setAttribute("couche",new Ii(_,1)),y.instanceCount=T,y.boundingSphere=new Cn(new V(0,.09,0),.34);let v={value:0},S={value:0},w=new tn({uniforms:{temps:v,niveau:S},vertexShader:`
  attribute float couche;varying float vC;varying vec2 vU;varying vec3 vN,vV,vP;uniform float temps;
  void main(){vC=couche;vU=uv;float l=.026*couche;
   vec3 n=normalize(normal),q=position+n*l;
   // Le poil retombe sous son poids et fr\xE9mit tr\xE8s l\xE9g\xE8rement.
   q.y-=.012*couche*couche;q.x+=.0022*couche*couche*sin(temps*1.3+position.y*31.+position.x*17.);
   vN=normalize(mat3(modelMatrix)*n);vec4 w=modelMatrix*vec4(q,1.);vP=position;vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`
  varying float vC;varying vec2 vU;varying vec3 vN,vV,vP;uniform float niveau;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  // Une passe de poils \xE0 l'\xE9chelle k : positif dans le poil, n\xE9gatif \xE0 c\xF4t\xE9. Et la part de blanc du dessin.
  float passe(float k,out float blanc){
   vec2 q=vU*38.*k;q.y+=vC*1.35;vec2 c=floor(q),f=fract(q)-.5;float r=h(c),e=h(c+7.3);
   f+=vec2(e-.5,r-.5)*.55;
   // Touches blanches du dessin : par m\xE8ches, plus denses sur le front.
   vec2 m=floor(vU*vec2(9.,6.)*min(1.,k*4.));float meche=h(m+3.1)*.55+h(floor(vU*vec2(23.,15.)*min(1.,k*1.65)))*.45;
   blanc=smoothstep(.60,.80,meche+.20*smoothstep(.05,.11,vP.z))*smoothstep(.30,.88,vC);
   return min(mix(.52,.10,vC)*(.55+.7*r)-length(f),(r*.62+.40-vC)*.5);
  }
  void main(){
   // De loin, les poils se regroupent en m\xE8ches au lieu de devenir plus fins qu'un pixel et de gr\xE9siller.
   float n=floor(niveau),b0,b1,a0=passe(exp2(-n),b0),a1=passe(exp2(-n-1.),b1),t=smoothstep(0.,1.,niveau-n);
   if(vC>0.&&mix(a0,a1,t)<0.)discard;
   float blanc=mix(b0,b1,t);
   vec3 col=mix(vec3(.010,.009,.011),vec3(.80,.77,.71),blanc);
   float occ=mix(.22,1.,vC),haut=.5+.5*vN.y,cle=max(0.,dot(vN,normalize(vec3(-.25,.72,.62)))*.8+.2);
   float rase=pow(1.-max(0.,dot(vN,vV)),2.6);
   vec3 lum=vec3(.24,.25,.30)*haut+vec3(1.02,.92,.80)*cle;
   vec3 o=col*lum*occ+vec3(.050,.056,.085)*rase*occ;
   gl_FragColor=vec4(o,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),E=new rt(y,w);E.position.y=.115,E.scale.setScalar(1.16),M.add(E);let A=new V,C=new V;E.onBeforeRender=(ee,k,fe)=>{let xe=ee.getRenderTarget()?.height??ee.domElement.height,W=C.setFromMatrixPosition(fe.matrixWorld).distanceTo(A.setFromMatrixPosition(E.matrixWorld));S.value=Math.min(3,Math.max(0,Math.log2(4.2*2*W/(.003*xe*fe.projectionMatrix.elements[5])))),w.uniformsNeedUpdate=!0};let F=r(854797,.4,.06,{envMapIntensity:1.1}),P=r(3813686,.6);e(M,u,F,0,.115+.128*1.16,-.006,.112*1.16,.092*1.16,.118*1.16);for(let ee of[Math.PI/4,-Math.PI/4]){let k=e(M,new En(1,.0085,5,40,Math.PI),P,0,.26348,-.006,.1305,.10729999999999999,.13745999999999997);k.rotation.y=ee}e(M,u,F,0,.115+.222*1.16,-.006,.013,.008,.013);for(let ee of[-1,1])e(M,new Ln(new Pn([[ee*.136,.045,.02],[ee*.142,.02,.03],[ee*.132,-.004,.035]].map(k=>new V(k[0],k[1]+.012,k[2]))),12,.0022,5),F,0,.02,0);let O=r(7027230,.34,.04),D=r(1313035,.22,.2),N=r(13211982,.26,.88),X=(ee,k=30)=>new Jt(ee.map(fe=>new Ne(...fe)),k);e(M,X([[0,.012],[.075,.012],[.078,.022],[.03,.036],[.016,.06],[.015,.105],[.024,.122],[.046,.15],[.055,.2],[.047,.24],[.026,.262],[0,.268]]),O,0,0,0),e(M,X([[0,0],[.215,0],[.22,.006],[.216,.013],[0,.013]],44),D,0,0,0),e(M,new En(.2055,.0034,8,56),N,0,.0145,0,1,1,1,Math.PI/2);let L=new Ht({color:14674666,roughness:.05,metalness:.05,transparent:!0,opacity:.085,depthWrite:!1,envMapIntensity:2.6,side:Rt}),z=e(M,X([[.2,.014],[.2,.27],[.194,.318],[.176,.36],[.144,.394],[.098,.418],[.048,.43],[0,.433]],46),L,0,0,0);z.renderOrder=5,e(M,u,N,0,.449,0,.015,.017,.015),e(M,f,N,0,.434,0,.01,.006,.01);let U=o(420,150,ee=>{ee.fillStyle="#f5ecd9",ee.fillRect(0,0,420,150),ee.fillStyle="#da080a",ee.fillRect(0,0,420,12),ee.textAlign="center",ee.fillStyle="#121014",ee.font="700 62px BK",ee.fillText("NE PAS TOUCHER.",210,80,390),ee.fillStyle="#da080a",ee.font="700 48px BK",ee.fillText("ELLE MORD.",210,130,380)}),H=i(0,.03,.236,0,M);return H.rotation.x=-.42,h(H,a,0,0,-.004,.152,.058,.005),e(H,new At(.146,.052),r(16777215,.7,0,{map:U}),0,0,0),c(M,l,0,-.002,0,.62,.62,-Math.PI/2),t(M,"chapka",0,.22,0,.42,.46,.42),{maj:ee=>{v.value=ee%600}}}async function Np(i,e,{x:t,y:n,z:r,ry:s=0,taille:o=.5,leger:a=!1}){let l=window.BKchat;if(!l?.photo)return null;let{groupe:c,mesh:f,cible:u,pl:h,ombre:d,std:p,rond:x}=i,m=atob(l.maille),g=Uint8Array.from(m,R=>R.charCodeAt(0)),M=new DataView(g.buffer).getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(g.subarray(4,4+M))),b=4+M,_=(R,te)=>{let ye=new R(g.buffer.slice(b,b+te*R.BYTES_PER_ELEMENT));return b+=Math.ceil(te*R.BYTES_PER_ELEMENT/4)*4,ye},y=T.sommets,v=_(Int16Array,3*y),S=_(Int8Array,3*y),w=_(Int8Array,3*y),E=_(Uint8Array,4*y),A=_(Uint16Array,3*T.triangles),C=new Float32Array(3*y),F=new Float32Array(3*y),P=new Float32Array(3*y);for(let R=0;R<3*y;R++)C[R]=v[R]*T.echelle/32767,F[R]=S[R]/127,P[R]=w[R]/127;let O=a?8:16,D=new Float32Array(O);{let R=[0,O-1],te=new Set(R);for(let ye=O;ye>1;ye/=2)for(let me=ye/2;me<O;me+=ye){let De=Math.round(me);!te.has(De)&&De<O&&(te.add(De),R.push(De))}for(let ye=0;ye<O;ye++)te.has(ye)||R.push(ye);R.forEach((ye,me)=>D[me]=ye/(O-1))}let N=new Wr;N.setAttribute("position",new St(C,3)),N.setAttribute("normal",new St(F,3)),N.setAttribute("sens",new St(P,3)),N.setAttribute("mesure",new St(E,4,!0)),N.setIndex(new St(A,1)),N.setAttribute("couche",new Ii(D,1)),N.instanceCount=O,N.boundingSphere=new Cn(new V(0,.28,0),.75);let X=await new Di().loadAsync(l.photo);X.colorSpace=zt,X.anisotropy=8,X.wrapS=X.wrapT=ai;let L=R=>new V(...R),z=L(T.cou),U=L(T.axe).normalize(),H=T.photo,ee=R=>new Pt(...R),k={photo:{value:X},tourne:{value:new ht},cou:{value:z},axe:{value:U},temps:{value:0},ouvre:{value:0},cligne:{value:0},fremit:{value:new Ne},pr:{value:ee(H.r)},pu:{value:ee(H.u)},pv:{value:ee(H.v)},optique:{value:ee([H.dist,H.f,H.cx,H.cy])},cadre:{value:ee([H.cadre[0]/1280,(H.cadre[1]-360)/1280,1280/H.cadre[2],1280/H.cadre[3]])},oeil:{value:ee([...T.yeux[0],...T.yeux[1]])},brins:{value:a?190:250}},fe=new tn({uniforms:k,vertexShader:`
  attribute float couche;attribute vec3 sens;attribute vec4 mesure;
  uniform mat3 tourne;uniform vec3 cou,axe;uniform float temps;uniform vec2 fremit;uniform vec4 pr,pu,pv,optique,cadre;
  varying float vC,vVu,vL;varying vec3 vR,vN,vT,vV;varying vec2 vP;
  void main(){
   float w=mesure.y,l=.030*mesure.z;vC=couche;vVu=mesure.x;vL=mesure.z;
   vec3 n=normalize(normal),g=normalize(sens+n*.001),p=position;
   // Racine du brin : le poil se couche vers l'arri\xE8re \xE0 mesure qu'il monte.
   vR=p-g*l*1.25*couche;vec3 a=p+n*l*couche*(1.-.35*couche)+g*l*.55*couche*couche;
   float z=optique.x-(dot(vR,pv.xyz)+pv.w);vec2 q=vec2(dot(vR,pr.xyz)+pr.w,dot(vR,pu.xyz)+pu.w)*optique.y/z;
   vP=(vec2(.5+optique.z+q.x,optique.w-q.y)-cadre.xy)*cadre.zw;
   // Souffle du flanc, oreilles qui fr\xE9missent, t\xEAte qui suit.
   float flanc=smoothstep(.10,-.12,p.z)*smoothstep(.03,.18,p.y)*(1.-w);a+=n*flanc*.0065*sin(temps*1.5);
   float oreille=mesure.w*2.-1.;a.x+=.018*(max(oreille,0.)*fremit.x-max(-oreille,0.)*fremit.y);
   mat3 r=mat3(1.);if(w>0.){a=mix(a,cou+tourne*(a-cou),w);n=normalize(mix(n,tourne*n,w));g=mix(g,tourne*g,w);}
   vec4 m=modelMatrix*vec4(a,1.);vN=normalize(mat3(modelMatrix)*n);vT=normalize(mat3(modelMatrix)*g);vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;
  }`,fragmentShader:`
  uniform sampler2D photo;uniform vec4 oeil;uniform float ouvre,cligne,brins;
  varying float vC,vVu,vL;varying vec3 vR,vN,vT,vV;varying vec2 vP;
  float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  void main(){
   vec3 n=normalize(vN),v=normalize(vV),t=normalize(vT);
   float brin=1.;
   if(vC>0.){ // semis de poils : une cellule, un brin qui s'affine
    vec3 q=vR*brins,c=floor(q),f=fract(q)-.5;float r=h(c),e=h(c+17.1);f+=vec3(e-.5,r-.5,h(c+5.3)-.5)*.6;
    float ep=mix(.62,.16,vC);if(length(f)>ep||r*.80+.24<vC||vL<.10)discard;brin=.62+.76*r;
   }
   vec2 q=vP;
   // Paupi\xE8res : la photo est relue plus serr\xE9e autour de chaque \u0153il, il s'ouvre ou se ferme.
   for(int i=0;i<2;i++){vec2 c=i==0?oeil.xy:oeil.zw,d=(q-c)*vec2(1.,.844);float g=exp(-pow(length(d)/.042,4.));float k=(1.+.75*ouvre)*(1.-.94*cligne);q.y=mix(q.y,c.y+(q.y-c.y)/max(k,.06),g);}
   vec3 vrai=texture2D(photo,vec2(q.x,1.-q.y)).rgb;
   vec3 lampe=normalize(vec3(-.30,.80,.52)),cote=normalize(vec3(.75,.35,.55));
   float jour=.5+.5*n.y,cle=max(0.,dot(n,lampe)*.75+.25),rase=pow(1.-max(0.,dot(n,v)),2.6);
   // Pelage hors photo : m\xEAme robe, brillance \xE9tir\xE9e dans le sens du poil.
   vec3 hv=normalize(lampe+v),hc=normalize(cote+v);float a=dot(t,hv),b2=dot(t,hc),lu=pow(max(0.,1.-a*a),46.)*max(0.,dot(n,lampe)+.2)+.5*pow(max(0.,1.-b2*b2),36.)*max(0.,dot(n,cote)+.1);
   vec3 robe=vec3(.0072,.0062,.0062)*(.45+.9*jour+.9*cle)+vec3(.030,.026,.0245)*lu;
   vec3 pose=vrai*(.62+.50*jour+.42*cle)+vec3(.006,.0052,.005)*lu;
   vec3 col=mix(robe,pose,vVu)*mix(.62,1.12,vC)*brin;
   col+=vec3(.0085,.0095,.0145)*rase*(.35+.65*vC);
   // Les yeux accrochent la lumi\xE8re.
   float vert=smoothstep(.02,.09,vrai.g-vrai.b)*vVu;for(int i=0;i<2;i++){vec2 c=i==0?oeil.xy:oeil.zw;col=mix(col,vrai*vec3(.66,.76,.34)*(1.+.7*ouvre),vert*smoothstep(.055,.030,length((q-c)*vec2(1.,.844))));}
   gl_FragColor=vec4(col*1.55,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),xe=c(t,n,r,s-T.face,e);xe.scale.setScalar(o);let W=new rt(N,fe);W.name="chat",xe.add(W);let j=p(11013394,.42,.03),$=p(14725202,.3,.75,{emissive:7030546,emissiveIntensity:.35}),ae=T.collier.map(L),re=new Pn(ae,!0),ce=new Mt;ce.position.copy(z),xe.add(ce);let ue=new Ln(re,72,.0125,7,!0).translate(-z.x,-z.y,-z.z);f(ce,ue,j,0,0,0);let Y=ae.reduce((R,te)=>te.y<R.y?te:R),J=Y.clone().sub(z).setY(0).normalize(),Te=Y.clone().sub(z).addScaledVector(J,.02).add(new V(0,-.046,0)),we=new Mt;we.position.copy(Te),we.rotation.set(0,Math.atan2(J.x,J.z),0),ce.add(we),f(we,x,$,0,0,0,.03,.005,.03,Math.PI/2-.12),f(we,new En(.0085,.0022,6,16),$,0,.036,0);let be=new Mt;be.position.copy(z),xe.add(be);let Re=[];T.moustaches.forEach((R,te)=>{let ye=L(R.p).sub(z),me=L(R.n),De=te%4,ie=new V(Math.cos(T.face),0,-Math.sin(T.face)).multiplyScalar(R.c),he=ye.clone().addScaledVector(ie,.075).addScaledVector(me,.03).add(new V(0,.022-.012*De,0)),de=ye.clone().addScaledVector(ie,.165-.012*De).addScaledVector(me,.012).add(new V(0,.012-.03*De,0)),Ae=new kr(ye,he,de).getPoints(9);for(let K=0;K<9;K++)Re.push(Ae[K],Ae[K+1])}),be.add(new Br(new it().setFromPoints(Re),new pr({color:14276045,transparent:!0,opacity:.34,depthWrite:!1}))),h(xe,d,0,.004,-.02,1.05,1.35,-Math.PI/2),u(xe,"chat",0,.27,0,.66,.6,1);let Z=xe.getWorldPosition(new V),Ce=0,le=0,Le=0,G=0,We=0,Pe=0,ke=2.5,ge=4,Q=new Je,_e=new Gt(0,0,0,"YXZ"),Ee=new V;function B(){be.setRotationFromEuler(_e.set(Le,le,0)),Q.makeRotationFromEuler(_e),k.tourne.value.setFromMatrix4(Q),ce.rotation.y=le*.35}return B(),{reveiller(){Ce=1,Pe=0,ge=0,ke=1e9},maj(R,te,ye,me){{let de=ye.getWorldPosition(Ee).distanceTo(Z);N.instanceCount=Math.max(3,Math.round(O*(de<1.9?1:de<3.2?.62:de<5?.38:.25)))}if(me){k.ouvre.value+=((Ce>.45?1:0)-k.ouvre.value)*Math.min(1,R*9),Ce>0&&(Ce=Math.max(0,Ce-R*.5));return}if(k.temps.value=te%4e3,te>Pe){Pe=te+1.4+2.3*Math.abs(Math.sin(te*3.7)),ye.getWorldPosition(Ee),xe.worldToLocal(Ee);let de=Math.hypot(Ee.x,Ee.z),Ae=Ce<.5&&Math.sin(te*1.31)>.62;if(de*o<5.5&&!Ae){let K=Math.atan2(Ee.x,Ee.z)-T.face;G=Math.max(-.55,Math.min(.5,Math.atan2(Math.sin(K),Math.cos(K))*.8)),We=Math.max(-.12,Math.min(.1,-Math.atan2(Ee.y-.42,de)*.45+.05))}else G=-.2*Math.sin(te*.7),We=.06}ke>1e8&&Ce<.3&&(ke=te+1.5),te>ke+.26&&(ke=te+2.6+4.2*Math.abs(Math.sin(te*2.3)));let De=(te-ke)/.26;k.cligne.value=De>0&&De<1?Math.sin(Math.PI*De):0,ge===0&&(ge=te),te>ge+.42&&(ge=te+3.5+6*Math.abs(Math.sin(te*1.9)));let ie=te-ge;k.fremit.value.set(ie>0&&ie<.42?Math.sin(ie*46)*(1-ie/.42):0,ie>.08&&ie<.42?Math.sin(ie*39)*(1-ie/.42)*.7:0);let he=1-Math.exp(-R*2.4);le+=(G-le)*he,Le+=(We-Le)*he,k.ouvre.value+=((Ce>.3?1:0)-k.ouvre.value)*(1-Math.exp(-R*(Ce>.3?12:1.8))),Ce>0&&(Ce=Math.max(0,Ce-R*.34)),B()}}}var Nu=512,Uu=728,to=4;async function Up(i,{print:e,std:t}){let n=1209,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=e(Nu*to,Uu*2,d=>{let p="#121014",x="#da080a",m=(y,v,S,w,E)=>{d.fillStyle=E,d.fillRect(y,v,S,w)},g=(y,v,S,w,E,A,C="left")=>{d.fillStyle=E,d.textAlign=C,d.font="700 "+w+"px BK",d.fillText(y,v,S,A)},M=(y,v,S,w,E,A=.4)=>{let C=Ot("photo-"+y);if(!C)return;let F=Math.max(w/C.width,E/C.height),P=C.width*F,O=C.height*F;d.save(),d.beginPath(),d.rect(v,S,w,E),d.clip(),d.drawImage(C,v+(w-P)/2,S+(E-O)*A,P,O),d.restore()},T=(y,v,S,w,E=12)=>{m(y,v,S,w,p),m(y+E,v+E,S-2*E,w-2*E,gn);let A=Math.min((S-2*E)*.88,(w-2*E)*1.72),C=Ot("lettres"+wn);C&&d.drawImage(C,y+(S-A)/2,v+(w-A/2)/2,A,A/2)},b=(y,v,S,w,E)=>{m(v,S,w,E,p),m(v+9,S+9,w-18,E-18,"#fbfaf5");let A=(E-34)/y.length;y.forEach((C,F)=>g(C,v+w/2,S+17+A*(F+.8),A*.94,p,w-64,"center"))};[()=>{M("a0",19,22,474,682,.2),T(19,544,474,160)},()=>{M("a1",19,22,474,682,.1),b(["Une seule baddie peut mener","\xE0 une addiction s\xE9v\xE8re"],19,592,474,112)},()=>{M("a2",19,22,474,682,.15),b(["Fr\xE9quenter une baddie peut","d\xE9clencher une calvitie pr\xE9coce"],19,592,474,112)},()=>{M("a3",19,22,474,682,.5),g("DE DOS,",40,118,104,"#fff",430),g("C\u2019EST PIRE.",40,664,104,"#fff",432)},()=>oa(d,19,22,474,682),()=>{M("a5",19,22,474,540,.35),m(19,556,474,148,p),g("BEING",38,662,126,"#fff",246),g("BAD",298,662,126,x,176),g("N\xB0 971200     \u2022     GEN\xC8VE",40,692,24,"#fff",430)},()=>{m(19,22,474,682,p);let y=Ot("couronne");if(y){let v=document.createElement("canvas");v.width=248,v.height=393;let S=v.getContext("2d");S.drawImage(y,0,0,248,393),S.globalCompositeOperation="source-in",S.fillStyle=x,S.fillRect(0,0,248,393),d.drawImage(v,132,56)}g("OUVERT.",256,582,140,gn,430,"center"),g("MALHEUREUSEMENT.",256,652,58,x,424,"center")},()=>{m(19,22,474,682,"#e8b44c"),yt(d,"cassette",40,214,432,270,"#e8b44c"),g("SOUND",256,132,120,p,430,"center"),g("SYSTEM",256,206,86,p,430,"center"),g("LAVOMATIC DES P\xC2QUIS",256,560,58,p,430,"center"),g("3 H 17     971 \xD7 1200",256,622,48,x,430,"center"),g("ENTR\xC9E LIBRE, SORTIE DIFFICILE",256,672,32,p,430,"center")}].forEach((y,v)=>{d.save(),d.translate(v%to*Nu,Math.floor(v/to)*Uu),y();for(let S=0;S<5200;S++)m(20+r()*469,23+r()*678,1+r()*2.4,1+r()*1.6,S%2?"#ffffff12":"#08050316");for(let S of[249,476])m(19,S,474,2,"#0e0a0c30"),m(19,S+2,474,1.6,"#ffffff30");m(255,22,1.6,682,"#ffffff1c");for(let S=0;S<9;S++){let w=40+r()*430,E=60+r()*610,A=6+r()*20,C=d.createRadialGradient(w-A*.3,E-A*.3,1,w,E,A);C.addColorStop(0,"#ffffff26"),C.addColorStop(.7,"#ffffff08"),C.addColorStop(1,"#0000"),d.fillStyle=C,d.fillRect(w-A,E-A,2*A,2*A)}for(let[S,w,E]of[[62,34,-.37],[450,690,-.44],[456,31,.36],[47,686,.37]]){d.save(),d.translate(S,w),d.rotate(E),m(-46,-15,92,30,"#0d0b0ce8"),m(-46,-15,92,2,"#ffffff2a");for(let A=-40;A<40;A+=7)m(A,-15,1,30,"#ffffff0d");d.restore()}d.restore()})}),o=[],a=[],l=[];function c(d,p,x,m,g,M){let T=o.length/3,b=new Je().makeRotationZ(M).setPosition(p,x,m);for(let _=0;_<4;_++){let y=_%2,v=_>>1;o.push(...new V((y-.5)*g,(v-.5)*Uu/Nu*g,0).applyMatrix4(b).toArray()),a.push((d%to+.006+.988*y)/to,1-(Math.floor(d/to)+.006+.988*(1-v))/2)}l.push(T,T+1,T+2,T+2,T+1,T+3)}c(4,-4.06,1.88,.016,.74,.022),c(1,-4.98,1.8,.013,.66,-.03),c(7,-5.48,1.2,.015,.44,.05),c(0,3.98,1.84,.013,.76,-.018),c(3,5,1.8,.015,.66,.026),c(2,5.5,1.24,.018,.46,-.022),c(5,1.86,1.12,.012,.46,-.03),c(6,.6,1.6,-1.302,.4,.035);let f=new it;f.setAttribute("position",new Ye(o,3)),f.setAttribute("uv",new Ye(a,2)),f.setIndex(l),f.computeVertexNormals();let u=t(16775923,.86,0,{map:s,alphaTest:.47,emissiveMap:s,emissive:16775404,emissiveIntensity:.24}),h=new rt(f,u);h.renderOrder=1,i.add(h)}function Fp(i,{b:e,pl:t,mesh:n,tube:r,print:s,std:o,metal:a,chrome:l,acier:c,black:f,joint:u,glace:h,red:d,cible:p,normalMap:x},m){let g=s(1536,288,(S,w,E)=>{let A=S.createLinearGradient(0,0,w,0);for(let[P,O]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])A.addColorStop(P,O);S.fillStyle=A,S.fillRect(0,0,w,E),S.save(),S.translate(w/2,E/2),S.fillStyle="#fff5e3",S.font="700 225px BK",S.textAlign="center",S.scale(1084/S.measureText("BADDIES KILL").width,1),S.fillText("BADDIES KILL",0,78),S.restore();let C=34153,F=()=>(C=Math.imul(C,48271)>>>0)/4294967296;for(let P=0;P<1800;P++)S.fillStyle=P%2?"#ffffff0d":"#03030715",S.fillRect(F()*w,F()*E,4+F()**3*119,F()*1.7);for(let P=0;P<E;P+=72)S.fillStyle="#00000573",S.fillRect(0,P,w,3),S.fillStyle="#c2dae43a",S.fillRect(0,P+3,w,2)}),M=o(16777215,.48,.42,{map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:.67,envMapIntensity:.55}),T=new At(2.23,.388,1,24),b=T.attributes.position,_=T.attributes.uv,y=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let S=0;S<b.count;S++){let w=Math.floor(S*.5),[E,A]=y[w%6],C=(Math.floor(w/6)+E)/4;b.setY(S,.388*(.5-C)),b.setZ(S,A),_.setY(S,1-C)}T.computeVertexNormals(),n(i,T,M,0,2.638,.125),e(i,f,0,2.65,.011,2.31,.45,.216),e(i,a,0,2.427,.108,2.276,.053,.112),e(i,c,0,2.45,.168,2.22,.012,.018),e(i,u,0,2.395,.12,2.18,.018,.062);let v=o(2631473,.85,.07,{normalMap:x,normalScale:new Ne(.29,.29)});e(i,v,0,-.018,-.642,2.32,.044,1.311),e(i,f,0,2.654,-.67,2.35,.544,1.36),e(i,c,0,2.376,-.485,1.69,.019,.212),e(i,h,0,2.363,-.485,1.65,.013,.06),e(i,a,0,1.19,-1.288,.036,2.383,.071);for(let S of[-1,1]){e(i,a,S*1.135,1.43,.094,.076,2.81,.095),e(i,c,S*1.103,1.43,.127,.013,2.81,.026),e(i,u,S*1.09,1.205,.093,.017,2.39,.022);for(let w=0;w<6;w++)r(i,l,S*1.138,.19+w*.466,.145,.009,.009,"z");e(i,a,S*1.16,1.203,-.628,.112,2.408,1.382),e(i,f,S*1.097,.125,-.635,.021,.24,1.32),e(i,f,S*1.066,1.19,-1.284,.09,2.38,.119),e(i,c,S*1.021,1.19,-1.242,.015,2.34,.039),t(i,m,S*.52,1.208,-1.313,1.034,2.318),e(i,a,S*.531,.092,-1.277,1.043,.18,.062),e(i,c,S*.531,.177,-1.242,1.043,.013,.016),e(i,a,S*.531,2.312,-1.277,1.043,.116,.067),e(i,c,S*.531,2.249,-1.24,1.043,.014,.025);for(let w of[.855,1.455])r(i,l,S*.151,w,-1.248,.021,.141,"z");r(i,c,S*.151,1.155,-1.172,.019,.762),r(i,f,S*.151,1.155,-1.172,.02,.5);for(let w of[.895,1.415])r(i,l,S*.151,w,-1.172,.021,.013)}p(i,"door",0,1.197,-1.236,2.18,2.38,.148)}function Bp(i,e){let t=new Mt;i.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function r(u,h,d,p=!1){let x=new tn({uniforms:{temps:e},transparent:!0,blending:qo,depthWrite:!1,depthTest:!0,side:Rt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+h,fragmentShader:`uniform float temps;
`+d}),m=p?new Ao(u,x):new rt(u,x);m.renderOrder=3,m.frustumCulled=!1,m.layers.set(2),t.add(m)}let s=new Lt(2.4,.62,140,12,30,!0);r(s,`
  varying float hauteur;
  varying float face;
  void main(){
   float a=uv.y;hauteur=a;
   vec3 p=position;p.y+=70.;
   p.xz*=.77+.27*a+.09*sin(47.*a-temps*8.);
   p.x-=a*a*a*(4.3+1.17*sin(temps*.92));
   face=abs(dot(normal,normalize(vec3(-.25,0.,-1.))));
   gl_Position=auLoin(p);
  }`,`
  varying float hauteur;varying float face;
  void main(){
   float a=hauteur;
   float m=(1.-smoothstep(.53,.954,a))*(.86+.14*cos(a*89.-temps*14.));
   gl_FragColor=vec4(vec3(.66,.83,.98)*(.73+.52*face),m);
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new it,c=matchMedia("(pointer:coarse)").matches?4600:8900,f=new Float32Array(c*3);for(let u=0;u<c;u++)f.set([a(),a(),a()],u*3);return l.setAttribute("position",new St(f,3)),r(l,`
  varying float energie,retombee;
  void main(){
   float force=fract(71.74*position.z+position.x*11.);
   float hauteur=133.-pow(position.z,2.2)*47.+(force-.5)*12.+1.8*sin(temps*1.1+position.y*12.);
   float t=fract(position.x+temps*(.095+position.z*.024));
   float r=position.y*6.2831853;
   float a=4.*t*(1.-t);
   float chute=smoothstep(.303,.905,t);
   float rayon=(.38+a*1.37+chute*11.5)*(.25+force*1.25);
   vec3 p=vec3(cos(r)*rayon,hauteur*a,sin(r)*rayon);
   p.x-=3.7*a*a+chute*(10.+21.*force)+sin(temps*1.1+7.*t)*a*a*(.47+2.7*chute);
   p.y+=chute*sin(19.*t+r)*.87;
   float gain=clamp(1280./max(100.,length(vec3(101.,0.,392.)-cameraPosition)),1.,4.);
   gl_PointSize=gain*(.43+force*1.31+chute*1.11);
   retombee=chute*step(.47,force);energie=mix(.16,.063,chute)*(.64+.36*force)*(1.-smoothstep(.91,1.,t));
   gl_Position=auLoin(p);
  }`,`
  varying float energie,retombee;
  void main(){
   vec2 xy=gl_PointCoord*2.-1.;
   xy.x=(xy.x+xy.y*.22*retombee)*(1.+1.8*retombee);
   float d=max(0.,1.-dot(xy,xy));
   gl_FragColor=vec4(.62,.81,1.,energie*d*d);
  }`,!0),{actualiser(u){t.visible=!!u&&-.249*Math.sin(u.rotation.y)-.969*Math.cos(u.rotation.y)>-.31}}}function Ly(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,l,c,f){for(let u=Math.floor(a-c);u<=a+c;u++)for(let h=Math.floor(o-l);h<=o+l;h++){let d=(u-a)/c,p=(h-o)/l*(1+.19*d),x=d*d+p*p;if(x>1)continue;let m=4*((h&511)+512*(u&511)),g=Math.min(1,(1-x)*5)*f;e[m]=128+124*p*g,e[m+1]=128+120*d*g,e[m+2]=Math.min(255,(17+230*Math.max(0,-d*.98+p*.41)**3+70*Math.max(d,0)**5)*g)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let f=12+n()*84;for(let u=2;u<f;u+=1.3)r(a+Math.sin(u*.21)*.65+u*.018,l+u,1.05,1.9,.32*(1-u/f))}r(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let s=new dn(e,512,512);return s.wrapS=s.wrapT=on,s.generateMipmaps=!0,s.minFilter=Yt,s.magFilter=Ut,s.needsUpdate=!0,s}function Op(i){let e=new dn(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:Ly()},temps:{value:0}},n=Bp(i,t.temps),r=new tn({uniforms:t,depthWrite:!1,vertexShader:`
   varying vec3 monde;
   void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    monde=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   varying vec3 monde;
   uniform sampler2D fond,facades,rue,pluie;
   uniform float temps;
   // Rayon issu de l'\u0153il, intersection avec un cylindre centr\xE9 sur l'entr\xE9e.
   vec2 proj(vec3 oeil,vec3 d,float r){
    float b=dot(oeil.xz,d.xz);
    float t=sqrt(max(.0,b*b+r*r-dot(oeil.xz,oeil.xz)))-b;
    vec3 pt=oeil+d*t;
    return vec2(atan(pt.x,pt.z)*.25+.5,pt.y/r);
   }
   float bande(float d,float w){return w*w/(w*w+d*d);}
   void main(){
    vec3 p=vec3(-monde.x,monde.y,monde.z),eye=vec3(-cameraPosition.x,cameraPosition.y,cameraPosition.z);
    vec3 dir=p-eye;
    vec3 d=dir/max(.0001,length(dir.xz));
    vec2 uv=p.xy;
    vec3 g=texture2D(pluie,uv*.79).rgb;
    vec3 s=texture2D(pluie,uv*vec2(.56,.33)+vec2(.17,.13+temps*.066)).rgb;
    vec2 pente=.56*(g.rg-.502)+.51*(s.rg-.502);
    float goutte=clamp(2.6*length(pente),0.,1.);
    d.xy+=pente*vec2(.049,.071);
    d/=max(.001,length(d.xz));
    vec2 a=proj(eye,d,760.),b=proj(eye,d,17.),c=proj(eye,d,6.6);
    float sol=1.-smoothstep(-.003,.009,b.y);
    // Reflets de chauss\xE9e \xE9tir\xE9s et assombris, dans la perspective des sources.
    vec2 bitume=eye.xz+d.xz*(eye.y/max(-d.y,.035));
    vec2 flaque=texture2D(pluie,bitume*vec2(.025,.17)).rb;
    float remous=(sin(bitume.y*31.+bitume.x*2.)*.0025+(flaque.r-.502)*.13)*sol;
    float masque=exp(-max(0.,-b.y)*4.);
    // Ciel, quais et lueurs du lac, sans seconde cam\xE9ra.
    float onde=sin(a.y*745.+temps*2.7+sin(a.x*125.))*sin(a.y*213.-temps*1.3);
    float vagues=sin(a.y*1200.+temps*1.1+a.x*27.);
    float sillage=(onde*.009+.003*vagues)*smoothstep(.0,.08,-a.y);
    float pied=.5+.25*atan(-101.-eye.x,392.-eye.z);
    float decalage=a.x-pied;
    float eau=smoothstep(.0,.012,-a.y);
    vec3 loin=texture2D(fond,vec2(a.x+eau*sillage,clamp(.092+abs(a.y)*mix(.8,.24,eau),.015,.96))).rgb;
    loin+=vec3(.11,.2,.34)*bande(decalage,.016)*bande(a.y-.171,.132);
    loin+=vec3(.19,.32,.49)*bande(decalage,.029)*bande(a.y,.021);
    vec4 ville=texture2D(facades,vec2(b.x+remous,clamp(.08+abs(b.y)*mix(.8,.43,sol),.02,.985)));
    vec4 proche=texture2D(rue,vec2(c.x+remous,clamp(.25+abs(c.y)*mix(.8,.37,sol),.01,.98)));
    vec3 col=mix(loin,ville.rgb,ville.a);
    col=mix(col,proche.rgb,proche.a);
    col=mix(col,col*vec3(.39,.49,.59)*masque+vec3(.004,.008,.015),sol);
    float jet=bande(decalage+sillage,.004+abs(a.y)*.048);
    float lac=eau*(1.-smoothstep(.12,.27,-a.y))*(1.-proche.a);
    col+=lac*(vec3(.42,.63,.94)*jet*(.65+.35*onde+.29*vagues)*exp(7.*a.y)+vec3(.022,.035,.067));
    // Les fen\xEAtres du rez-de-chauss\xE9e se refl\xE8tent en touches discontinues.
    // L'\xE9chantillon suit le m\xEAme mouvement que les reflets du Jet d'eau.
    vec2 lueur=vec2(a.x+sillage*.24,.106+.0026*onde);
    vec3 quais=texture2D(fond,lueur).rgb;
    col+=quais*vec3(.83,.64,.48)*lac*exp(8.*a.y)*(.31+.19*onde+.16*vagues);
    // Quai au premier plan. La chauss\xE9e et le parapet sont d\xE9finis en m\xE8tres,
    // les joints suivent la marche du visiteur derri\xE8re la vitre.
    float quai=(1.-smoothstep(12.28,12.42,bitume.y))*step(.035,-d.y);
    float bord=abs(12.05-bitume.y);
    float pave=min(abs(fract(bitume.x*.72)-.5),abs(fract(bitume.y*1.14)-.5));
    vec3 granit=vec3(.012,.017,.024)+col*.26+vec3(.019,.024,.033)*flaque.y;
    granit*=.64+.36*smoothstep(.002,.021,pave);
    granit+=vec3(.17,.18,.19)*bande(bord,.092);
    col=mix(col,granit,quai);
    vec2 rambarde=eye.xy+d.xy*((12.14-eye.z)/max(d.z,.002));
    float poteau=abs(mod(rambarde.x+.63,2.38)-1.19);
    float fil=abs(rambarde.y-.66);
    float fer=max((1.-smoothstep(.017,.036,fil)),(1.-smoothstep(.024,.046,poteau))*step(.0,rambarde.y)*step(rambarde.y,.70));
    fer=max(fer,.72*(1.-smoothstep(.005,.017,abs(rambarde.y-.29))));
    col=mix(col,vec3(.003,.007,.012)+vec3(.052,.073,.105)*bande(rambarde.y-.677,.009),fer);
    float pic=max(max(col.r,col.g),col.b);
    col*=.83+2.55*smoothstep(.22,.82,pic);
    // Reflet diffus des dalles encastr\xE9es. On projette le rayon r\xE9fl\xE9chi
    // sur le faux plafond pour que sa parallaxe suive la position de l'\u0153il.
    vec2 plaf=p.xz+vec2(d.x,-d.z)*((3.45-p.y)/max(.06,d.y));
    vec2 decal=abs(mod(plaf+vec2(1.24,1.86),vec2(2.48,1.86))-vec2(1.24,.93));
    float dansPiece=step(.06,d.y)*(1.-smoothstep(5.2,5.75,abs(plaf.x)))*(1.-smoothstep(7.5,8.6,-plaf.y));
    float dalle=1.-smoothstep(.17,.41,max(decal.x,decal.y));
    vec3 reflet=vec3(.017,.018,.02)*dalle*dansPiece;
    float fresnel=pow(1.-clamp(normalize(d).z,.0,1.),3.);
    vec3 brume=vec3(.016,.029,.045)+vec3(.045,.067,.097)*min(1.,pic*1.6);
    col=mix(col,brume,.135+.38*fresnel+.24*goutte);
    col+=reflet+vec3(.45,.63,.77)*(g.b+s.b*.54)*(.12+min(.9,pic));
    // Halation du cadre \xE0 l'int\xE9rieur du verre, sans lumi\xE8re dynamique.
    col+=vec3(.038,.095,.16)*bande(abs(p.x)-1.21,.044);
    col+=vec3(.03,.033,.036)*bande(p.y-2.86,.047);
    gl_FragColor=vec4(min(col,vec3(3.1)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});async function s(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(f=>a?.[f]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(f=>new Di().loadAsync(a[f])))).forEach((f,u)=>{f.colorSpace=zt,t[l[u]].value=f}),e.dispose(),performance.mark("rue")}let o;return{verre:r,chargerVille:()=>o??=s(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}function Dy(){let i=[],e=[],t=[];function n(T,b=1){let _=T.attributes.position,y=[];for(let v=0;v<_.count;v++){let S=typeof b=="function"?b(_.getX(v),_.getY(v),_.getZ(v)):b;y.push(S,S,S)}T.setAttribute("color",new Ye(y,3)),i.push(T)}let r=[-1,1],s=new pi(1.626,.135,.526,3,.052),o=s.attributes.position;for(let T=0;T<o.count;T++){let b=o.getX(T),_=o.getY(T),y=o.getZ(T);_>0&&o.setY(T,_+.012*(1-(b/.813)**2)*(1-(y/.263)**2))}n(s,(T,b,_)=>(.36+.64*wt.smoothstep(_,-.19,-.068))*(.65+.35*wt.smoothstep(b,-.068,.007))),s.translate(0,.402,.048);let a=14,l=1.568/a,c=a*8,f=[[-.206,.037,0],[-.186,.066,.32],[-.142,.075,1],[0,.068,1],[.151,.058,1],[.181,.055,.92],[.198,.046,.68],[.208,.028,.41],[.211,.008,.18],[.207,-.019,0],[.197,-.037,0],[.17,-.049,0],[-.174,-.049,0],[-.199,-.027,0],[-.206,.037,0]],u=[],h=[],d=[],p=f.length;for(let T=0;T<=c;T++){let b=l*(T/8-a/2),_=Math.pow(Math.abs(b)/.784,6),y=Math.pow(Math.sin(Math.PI*(T%8)/8),.54);for(let v=0;v<p;v++){let[S,w,E]=f[v],A=T*p+v;u.push(b,S+.005*E*y,w+.045*_+.021*E*y),h.push(T/c,1-v/(p-1)),!(T===c||v===p-1)&&d.push(A,A+p,A+1,A+1,A+p,A+p+1)}}for(let T of r){let b=u.length/3,_=T<0?0:c*p;u.push(T*.784,0,.051),h.push(T<0?0:1,.5);for(let y=0;y<p-1;y++){let v=_+y;T<0?d.push(b,v,v+1):d.push(b,v+1,v)}}let x=new it;x.setIndex(d),x.setAttribute("position",new Ye(u,3)),x.setAttribute("uv",new Ye(h,2)),x.computeVertexNormals(),n(x,(T,b)=>(.52+.48*wt.smoothstep(Math.abs(Math.sin(Math.PI*T/l)),0,.55))*(.29+.71*wt.smoothstep(b,-.19,-.09))),x.rotateX(-.152),x.translate(0,.658,-.209);let m=new pi(1.64,.442,.132,3,.058),g=m.attributes.position;for(let T=0;T<g.count;T++)g.setZ(T,g.getZ(T)+.045*(g.getX(T)/.784)**6);n(m,.58),m.rotateX(-.152),m.translate(0,.654,-.251);function M(T,b,_,y=32){let v=new Pn(_.map(S=>new V(...S)));T.push(new Ln(v,y,b,8,!1))}for(let T of r){let b=.835*T;M(e,.019,[[b,.469,-.226],[b,.559,-.174],[b,.602,-.116],[b,.608,-.054],[b,.605,.155],[b,.586,.213],[b,.526,.232],[b,.379,.232],[b,.329,.2],[b,.318,.13],[b,.318,-.146],[b,.358,-.226],[b,.469,-.226]],48);let _=new pi(.068,.056,.346,2,.027);n(_,.76),_.translate(b,.613,.023);let y=.597*T;M(e,.026,[[y,.312,-.171],[y,.109,-.187],[y,.051,-.169],[y,.034,-.131],[y,.034,.142],[y,.045,.195],[y,.091,.219],[y,.312,.194]],36),M(t,.0035,[[0,.428,.311],[.35*T,.428,.311],[.72*T,.428,.311],[.761*T,.428,.311],[.781*T,.428,.307],[.798*T,.428,.296],[.809*T,.428,.279],[.813*T,.428,.259],[.813*T,.428,.19],[.813*T,.428,-.168]],60),M(t,.0034,[[0,.87,-.231],[T*.41,.87,-.23],[T*.63,.871,-.217],[T*.739,.873,-.197],[T*.77,.872,-.189],[T*.785,.864,-.168],[T*.786,.833,-.136],[T*.786,.742,-.11],[T*.786,.633,-.09],[T*.786,.454,-.064]],48)}return{sellerie:Dn(i),tubes:Dn(e),bords:Dn(t)}}async function zp(i){let{groupe:e,b:t,pl:n,serie:r,tube:s,metal:o,acier:a,black:l,ombre:c,print:f,std:u,normalMap:h,roughnessMap:d}=i,p=Math.PI/2,x=e(0,0,0,Math.PI),m=Op(i.scene);Fp(x,i,m.verre),window.construireSonde&&await m.chargerVille();let g=u(1644315,.44,.75,{normalMap:h,roughnessMap:d});t(x,g,0,3.271,.024,12.46,.695,.366),t(x,l,0,2.936,.069,12.3,.102,.24),t(x,a,0,.006,.02,2.25,.012,.162);for(let w of[-1,1]){t(x,g,w*1.24,1.452,0,.16,2.914,.254);for(let E of[3.69,5.986])t(x,o,w*E,1.407,0,.089,2.893,.22);for(let[E,A]of[[2.5,2.4],[4.808,2.27]])n(x,m.verre,w*E,2.879-2.13/2,0,A,2.13);t(x,g,w*3.604,.393,.059,4.61,.777,.134);for(let E=0;E<12;E++)t(x,a,w*3.604,.073+E*.057,.131,4.61,.006,.026)}await Up(x,i);let M=u(8531243,.43,.018,{vertexColors:!0,normalMap:h,normalScale:new Ne(.055,.055),envMapIntensity:.74}),T=u(13135184,.52,.025),b=u(3748917,.35,.49),_=u(13024688,.24,.68),y=Dy(),v=new pi(1.64,.064,.576,2,.027),S=c.clone();S.opacity=.37;for(let w of[-1,1]){let E=e(2.84*w,0,.52,0,x);r(E,y.sellerie,M,0,0,0),r(E,y.tubes,_,0,0,0),r(E,y.bords,T,0,0,0),r(E,v,b,0,.314,.014);for(let A of[-.597,.597]){n(E,c,A,.011,.014,.47,.86,-p);for(let C of[-.113,.146])t(E,l,A,.009,C,.062,.018,.072),s(E,a,A,.282,C,.038,.023)}for(let A of[-.17,.211])s(E,a,0,.306,A,.028,1.66,"x");s(E,_,0,.315,.295,.01,1.57,"x");for(let A of[-.38,0,.38])n(E,S,A,.012,.014,1.82,1.34,-p)}return m}function kp({groupe:i,b:e,pl:t,mesh:n,cible:r,serie:s,tube:o,metal:a,chrome:l,acier:c,black:f,joint:u,red:h,rouge:d,glace:p,ombre:x,sign:m,print:g,lit:M,std:T,reel:b}){let _=Math.PI/2,y=Math.PI,S=["S","M","L"].map((W,j)=>M(16777215,.94,g(256,96,$=>{$.fillStyle="#efe7d5",$.fillRect(0,0,256,96),$.fillStyle=j===1?"#151419":"#bd0c1e",$.fillRect(166,0,90,96),jn($,9,10,148,{h:76}),$.fillStyle="#fff9eb",$.font="700 75px BK",$.textAlign="center",$.fillText(W,211,74)}))),w=M(16777215,.91,g(512,256,W=>jn(W,0,0,512,{h:256}))),E=M(16777215,1,g(256,256,(W,j,$)=>{W.fillStyle="#e41224",W.beginPath();for(let ae=0;ae<36;ae++){let re=ae*y/18,ce=ae%2?109:126;W.lineTo(128+Math.cos(re)*ce,128+Math.sin(re)*ce)}W.fill(),W.save(),W.translate(128,128),W.textAlign="center",W.fillStyle="#fff4dc",W.font="700 127px BK",W.fillText("BK",0,36),W.font="700 22px BK",W.fillText("GEN\xC8VE",0,68),W.restore()}),{alphaTest:.55}),A=T(1184020,.86),C=T(14209476,.9),F=T(3880755,.95),P=new Map;function O(W,j,$,ae,re){let ce=j.tas[$],ue=$==="deb-blanc",Y=$==="tee-noir",J=ue?5+(ae===2?1:0):4+(ae===1?1:0),Te=j.matieres[$],we=Y?A:C,be=1;P.has($)||P.set($,j.encolurePliee(...ue?[.058,.042,.006]:[.085,.045,.0095]));let Re=.81;for(let Z=0;Z<J;Z++){let Ce=ce[(ae+Z)%ce.length],le=Ce.userData.h,Le=Z===J-1,G=i(re+(b()-.5)*.016,Re,.055+(b()-.5)*.014,(b()-.5)*.07,W);if(s(G,Ce,Te,0,0,0),Re+=le*.97,Le){let We=-Ce.userData.p/2+(ue?.047:.05);s(G,P.get($),we,0,le*1.03,We),s(G,D,F,0,le*1.028,We,ue?.054:.079,1,ue?.038:.04),t(G,S[ae],0,le*1.05,We-.016,.04,.015,-_)}s(G,N,S[ae],Ce.userData.l*.3,le*.52,Ce.userData.p/2+.0035,.034,.016,1)}t(W,x,re,.8125,.055,.5,.56,-_),e(W,a,re,.779,.383,.357,.066,.029),t(W,S[ae],re,.78,.401,.117,.045)}let D=new Lt(1,1,.001,28),N=new At,X=(W,j=18)=>new Jt(W.map($=>new Ne(...$)),j),L=X([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),z=new Lt(.0379,.0379,.108,16,1,!0),U=X([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);L.userData.loin=X([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),U.userData.loin=X([[.018,.233],[.018,.246],[0,.246]],9),z.userData.loin=new Lt(.0379,.0379,.108,10,1,!0);let ee=[4787480,2712715,2763052].map(W=>T(W,.12,.43,{envMapIntensity:1.55,emissive:W,emissiveIntensity:.21})),k=["BK","ICE","OZ"].map((W,j)=>{let $=g(768,352,(ae,re,ce)=>{let ue=["#b10a19","#d3eaf4","#191820"][j],Y=j===1?"#102230":"#fff4db";ae.fillStyle=ue,ae.fillRect(0,0,re,ce),ae.fillStyle=Y;for(let J of[6,336])ae.fillRect(0,J,re,7);ae.textAlign="center",ae.font="700 32px BK",ae.fillText("BADDIES KILL",384,52),ae.save(),ae.translate(384,236),ae.font="700 197px BK",ae.fillText(W,0,0,225),ae.restore(),ae.font="700 27px BK",ae.fillText("R O U G E   /   0 1",384,304);for(let J of[57,579])Qr(ae,J,59,132),jn(ae,J,209,132,{h:68});ae.fillRect(264,268,236,4)});return T(16777215,.36,.19,{map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.28})});function fe(W,j,$,ae,re){s(W,L,ee[re],j,$,ae),s(W,z,k[re],j,$+.084,ae,1,1,1,0,y+(b()-.5)*.37),s(W,U,[d,l,c][re],j,$,ae),o(W,[d,p,d][re],j,$+.201,ae,.018,.009),o(W,l,j,$+.019,ae,.0394,.0024)}function xe(W){let j=639,$=()=>(j=Math.imul(j,1664525)+1013904223>>>0)/4294967296,ae=g(512,256,(Re,Z,Ce)=>{let le=Re.createLinearGradient(0,0,0,Ce);le.addColorStop(0,"#472216"),le.addColorStop(.22,"#aa653e"),le.addColorStop(.76,"#773c23"),le.addColorStop(1,"#391e15"),Re.fillStyle=le,Re.fillRect(0,0,Z,Ce);for(let Le=0;Le<640;Le++){let G=Ce*$(),We=-Z*$()*.45;Re.beginPath(),Re.moveTo(We,G),Re.bezierCurveTo(150,G+Math.sin(G*.08)*10,330,G+Math.cos(G*.11)*17,Z,G+4*$()),Re.lineWidth=.2+$()**3*1.9,Re.strokeStyle=$()>.61?"#fff5b92b":"#250d041e",Re.stroke()}}),re=T(16777215,.42,.04,{map:ae,bumpMap:ae,bumpScale:.0012}),ce=T(13674348,.39,.61),ue=T(15325619,.42,.07),Y=g(1200,448,(Re,Z,Ce)=>{let le=(G,We,Pe,ke,ge)=>{Re.fillStyle=ge,Re.fillRect(G,We,Pe,ke)};le(0,0,Z,Ce,"#251f19");for(let G of[279,914])Re.beginPath(),Re.arc(G,133,126,0,2*y),Re.fillStyle="#090706",Re.fill();for(let G=0;G<150;G++){le(8*G,0,3,259,"#c7ab7b"),le(8*G,0,1.3,259,"#f3d9a8");for(let We=0;We<32;We++)le(8*G,8*We+4*(G%2),8,3,"#9b7955")}for(let G=0;G<64;G++)le(0,4*G,Z,1.3,"#efdaa88a");le(0,260,Z,188,"#211d19"),le(0,262,Z,5,"#c7a364"),le(0,422,Z,3,"#a5895a");let Le=Re.createLinearGradient(0,280,0,414);Le.addColorStop(0,"#30211b"),Le.addColorStop(.58,"#59422b"),Le.addColorStop(1,"#1b140c"),le(211,279,778,131,Le),le(221,336,758,2,"#d7b371"),Re.textAlign="center",Re.font="500 18px Code",Re.fillStyle="#f8c677",Re.fillText("FM",181,333),Re.fillText("AM",181,365),Re.fillText("MHz",1024,333),Re.fillText("kHz",1024,365);for(let G=0;G<=100;G++){let We=232+7.35*G;le(We,338,G%5?1:2,G%5?9:17,"#eed899"),G%10===0&&(Re.fillText(88+G/5,We,328),Re.fillText(550+10*G,We,379))}Re.font="700 18px Georgia",Re.fillStyle="#ffda99";for(let[G,We]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())Re.fillText(We,303+G*148,402);le(774,283,4,126,"#ff4322"),le(776,283,1,126,"#ffe9b9"),le(0,273,Z,22,"#ffffff0d"),le(483,77,234,86,"#ac8c55"),le(486,80,228,80,"#3b261b"),Re.font="700 70px BK",Re.fillStyle="#ffe2a2",Re.fillText("97.1",600,144)}),J=T(16777215,.59,.07,{map:Y,emissiveMap:Y,emissive:16777215,emissiveIntensity:.13});s(W,new pi(.662,.267,.195,2,.024),re,0,.018,0),e(W,ce,0,.018,.099,.612,.234,.008),e(W,f,0,.018,.104,.606,.228,.006),t(W,J,0,.018,.108,.598,.223),e(W,ce,0,-.001,.109,.6,.003,.003);for(let Re of[-1,1]){e(W,f,Re*.241,-.121,0,.081,.017,.138);let Z=.257*Re;o(W,f,Z,-.043,.11,.041,.009,"z"),o(W,ce,Z,-.043,.117,.039,.008,"z"),o(W,ue,Z,-.043,.131,.034,.023,"z"),o(W,ce,Z,-.043,.143,.025,.004,"z"),o(W,ue,Z,-.043,.146,.022,.003,"z"),e(W,u,Z+Re*.009,-.026,.148,.0025,.013,.002,0,0,-Re*.45);for(let Ce of[-.09,.124])o(W,ce,Re*.292,Ce,.109,.003,.002,"z")}e(W,f,0,-.093,.109,.269,.024,.015);for(let Re=0;Re<7;Re++)e(W,ue,(Re-3)*.036,-.092,Re===5?.117:.126,.034,.014,.038,-.16);o(W,ce,-.242,.156,-.051,.017,.016);let Te=i(-.242,.163,-.051,0,W);Te.rotation.z=-.88,o(Te,l,0,.083,0,.005,.166),o(Te,c,0,.257,0,.003,.184),o(Te,u,0,.35,0,.005,.011);let we=M(16225597,.32);o(W,we,.282,.112,.111,.005,.003,"z");let be=!1;return()=>{let Re=!!window.BKradio?.playing;Re!==be&&(be=Re,we.color.setHex(16225597).multiplyScalar(Re?1.8:.32),J.emissiveIntensity=Re?.29:.13)}}return{plier:O,bouteille:fe,poste:xe,badge:w,embleme:E}}function Gp(i,e){let t=[],n=[],r=[],s=new Map,o=new In,a=new Je,l=new V;for(let{geo:f,mat:u,list:h}of e.values()){let d=new Fr(f,u,h.length);h.forEach((T,b)=>d.setMatrixAt(b,T)),i.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(f.index?.count||f.attributes.position.count)/3,m=f.userData.loin,g={inst:d,box:p,geo:f,detail:m,mat:u,list:h};for(let T of h)s.set(T,g);let M=p.getSize(l);if(h.length>9&&M.length()>2.2&&x*h.length>1600){let T=new Map;for(let b=0;b<h.length;b++){let _=h[b],y=_.elements,v=Math.floor(y[12]/1.23)+","+Math.floor(y[14]/1.38)+","+Math.floor(y[13]/1.34);T.has(v)||T.set(v,{box:new Vt,members:[]});let S=T.get(v);S.box.union(f.boundingBox.clone().applyMatrix4(_)),S.members.push(_)}g.cells=[...T.values()],g.mask=Array(g.cells.length).fill(!0),r.push(g)}else(x*h.length>=100||h.length>=6)&&n.push(g);m&&t.push(g),(M.length()<.255||f.userData.sansReflet)&&d.layers.set(2)}function c(f,u){o.setFromProjectionMatrix(a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=u?p:d;for(let h of r){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let m=o.intersectsBox(h.cells[x].box);m!==h.mask[x]&&(p=!0,h.mask[x]=m)}if(p){let x=0;for(let m=0;m<h.cells.length;m++)if(h.mask[m]){let g=h.cells[m].members;for(let M=0;M<g.length;M++)g[M].sorti||d.setMatrixAt(x++,g[M])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(f,u)=>{if(f.type==="mur"){f.modele.visible=!u;return}for(let h of f.matrices){h.sorti=u;let d=s.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}var no=1024,io=2048;function Ny(){let i=[],e=(t,n,r,s,o,a,l,c,f,u,h)=>{let d=a?[0,s]:[s,0],p=a?[o,0]:[0,-o];i.push({x:t,y:n,z:r,u:d,v:p,px:l,py:c,nx:f,ny:u,gain:h})};for(let t of[-1,1]){let n=+(t>0);[.126,.386,.642,.895,1.132].forEach((r,s)=>e(t*1.85,r+.00145,-3.646,2.071,.818,!0,n*512,s*130,512,130,.77));for(let r=0;r<3;r++)for(let s=0;s<7;s++)e(-5.261,.3901+s*.269,-2.56-r*1.86-t*.45,.839,.553,!0,(r*2+n)*170,650+54*s,170,54,.96);if(t>0)for(let r=0;r<10;r++)e(t*3.53,1.032+r*.159,-8.042,1.961,.335,!1,n*386,1028+35*r,386,35,.91);for(let r=0;r<4;r++)e(t*(r?1.12:1.36),1.25865+r*.316,-8.02,r?1.44:1.99,.266,!1,n*512,1378+r*37,512,37,.9),e(t*1.79,.2086+r*.164,-5.982,.901,.151,!1,772,1028+(4*n+r)*41,250,41,.93)}i.push({x:0,y:3.474,z:-4.314,u:[11.58,0],v:[0,8.628],normal:[0,-1,0],px:0,py:1536,nx:620,ny:504,gain:.81}),i.push({x:0,y:1.739,z:-8.63,u:[11.58,0],v:[0,0],normal:[0,0,1],px:620,py:1536,nx:404,ny:144,gain:.88});for(let t of[-1,1])i.push({x:5.796*t,y:1.739,z:-4.31,u:[0,t*8.62],v:[0,0],normal:[-t,0,0],px:620,py:t>0?1680:1860,nx:404,ny:180,gain:.84});return i}function Uy(i){let e=new Map;return i.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial||!t.material.map||t.material.transparent)return;let n=t.geometry,r=n.attributes.position.count;if(!(!n.index||n.userData.confection||!n.attributes.normal)){if(t.isInstancedMesh){if(!n.userData.loin&&!(n.type==="BoxGeometry"&&n.parameters.width<.4))return}else if(n.type!=="BufferGeometry"||r<500)return;e.has(n)||e.set(n,{g:n,meshes:[]}),e.get(n).meshes.push(t)}}),[...e.values()]}function Fy(i,e){let t=new Map,n=no*io;for(let{g:r,meshes:s}of i){let o=r.attributes.position.count,a=r.attributes.color;a||(a=new Ps(new Uint8Array(3*o).fill(255),3,!0),r.setAttribute("color",a));let l=0;for(let f=0;f<o;f++){let u=e[n++]/255;l+=u,a.setXYZ(f,a.getX(f)*u,a.getY(f)*u,a.getZ(f)*u)}a.needsUpdate=!0;let c=r.userData.loin;c&&!c.attributes.color&&c.setAttribute("color",new Ps(new Uint8Array(3*c.attributes.position.count).fill(Math.round(255*l/o)),3,!0));for(let f of s){let u=f.material;if(!u.vertexColors){if(!t.has(u)){let h=u.clone();h.vertexColors=!0,h.onBeforeCompile=u.onBeforeCompile,h.customProgramCacheKey=()=>u.customProgramCacheKey()+"-rayon",t.set(u,h)}f.material=t.get(u)}}}}function By(i,e,t){let n=new dn(t.subarray(0,no*io),no,io,Ui);n.magFilter=Ut,n.minFilter=Yt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let r=[],s=[],o=[];for(let{x:f,y:u,z:h,u:d,v:p,px:x,py:m,nx:g,ny:M,normal:T}of e){let b=r.length/3;for(let[_,y]of[[0,0],[1,0],[1,1],[0,1]])r.push(f+(_-.5)*d[0]+(y-.5)*p[0],u+(T?.[1]===0?(y-.5)*3.478:0),h+(_-.5)*d[1]+(y-.5)*p[1]),s.push((x+2+_*(g-4))/no,(m+2+y*(M-4))/io);o.push(b,b+1,b+2,b,b+2,b+3)}let a=new it;a.setAttribute("position",new Ye(r,3)),a.setAttribute("uv",new Ye(s,2)),a.setIndex(o);let l=new tn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:n}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D atlas;void main(){gl_FragColor=vec4(.003,.003,.004,texture2D(atlas,v).r);}"}),c=new rt(a,l);c.layers.set(2),c.renderOrder=-2,i.add(c)}async function Vp(i,e){if(!window.cuireRayons&&!window.BKombresRayons)return;let t=Uy(i),n=Ny(),r=t.reduce((o,{g:a})=>o+a.attributes.position.count,no*io);window.cuireRayons&&window.cuireRayons({Matrix4:Je,Matrix3:ht,Vector3:V},i,t,n,no,io,r);let s=await e(window.BKombresRayons);s?.length===r&&(Fy(t,s),By(i,n,s))}async function Hp(i){if(!i||!window.DecompressionStream)return null;try{let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function Oy(){let i=await Hp(window.BKombres);if(!i||i.length!==1024*2432)return null;let e=new dn(i,1024,2432,Ui);return e.magFilter=Ut,e.minFilter=Yt,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}async function Wp(i,e){let[t]=await Promise.all([Oy(),Vp(i,Hp)]);if(!t)return;e.occlusion.value=t;let n=(r,s,o,a,l,c,f,u,h,d)=>{let p=new tn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new V((c+1)/2432,(f-2)/2432,u)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),x=new rt(new At(r,s),p);x.position.set(o,a,l),x.rotation.set(d,h,0,"YXZ"),x.renderOrder=2,x.layers.set(2),i.add(x)};n(5,1.25,0,1.053,-6.33,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(5.88,2.37,5.633,1.336,-4.63,2048,384,.8,-Math.PI/2,0),n(6,1.5,5.135,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function qp(){let i=105,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=512,r=new Uint8Array(t*n*4);for(let o=0;o<r.length;o+=4)r[o]=128,r[o+1]=128,r[o+2]=255,r[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,f=1+e()**4*1.29;for(let u=Math.floor(l-c*f);u<=l+c*f;u++)for(let h=Math.floor(a-c);h<=a+c;h++){let d=(h-a)/c,p=(u-l)/(c*f),x=d*d+p*p;if(x>=1)continue;let m=4*((h&t-1)+(u&n-1)*t);r[m]=128+d*101,r[m+1]=128+p*101,r[m+2]=128+Math.sqrt(1-x)*127}}let s=new dn(r,t,n,zn);return s.generateMipmaps=!0,s.minFilter=Yt,s.magFilter=Ut,s.wrapS=s.wrapT=on,s.repeat.set(1,2.4),s.anisotropy=4,s.needsUpdate=!0,s}function Xp(i){let e=new Ht({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:i,normalScale:new Ne(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function Yp(i){let e=new Vr(16773342,0,1.52,1.5);i.add(e);let t=new Wt,n=new V,r=null;return(s,o,a)=>{if(r&&s!==r&&e.intensity>.004){e.intensity=wt.damp(e.intensity,0,32,a);return}if(s&&r!==s){r=s,e.intensity=0;let c=s.o,{frigo:f}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(f?.24:0,f?.48:.35,f?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(f?12641023:16773346)}let l=s?o*(s.o.userData.frigo?.115:.39):0;e.intensity=wt.damp(e.intensity,l,s?10:14,a),!s&&e.intensity<.001&&(e.intensity=0)}}var Oc=class{constructor(e,t,n){this.rt=new vn(512,512,{type:ln,generateMipmaps:!0,minFilter:Yt,samples:0}),this.cam=new sn,this.mat4={value:new Je},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new V,this.pose=new Wt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new Vt(new V(-5.01,0,-5.76),new V(5.01,.004,.01)),this.clip=new In,this.vp=new Je,t.onBeforeCompile=r=>{r.uniforms.tOcclusion=this.occlusion,r.uniforms.tMiroir={value:this.rt.texture},r.uniforms.mMiroir=this.mat4,r.uniforms.fMiroir=this.force,r.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMiroir=mMiroir*modelMatrix*vec4(position,1.);vSol=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`uniform sampler2D tMiroir,tOcclusion;uniform float fMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
        { vec2 m=vMiroir.xy/vMiroir.w; vec3 vue=normalize(cameraPosition-vSol); float fr=.046+.42*pow(1.-max(vue.y,0.),3.2);
          float d=clamp(roughnessFactor,.115,.86);
          float occl=texture2D(tOcclusion,(vSol.xz+vec2(6.2,8.6))/vec2(12.4,20.425)).r;
          vec3 n=inverseTransformDirection(normal,viewMatrix);
          vec2 o=n.xz*(.018+d*.047)+vec2(sin(vSol.x*9.+vSol.z*4.),cos(vSol.z*8.-vSol.x*3.))*.00095;
          float L=.63+d*2.83;
          vec2 e=vec2(.00061,.0032+d*.015);
          vec3 r=textureLod(tMiroir,m+o,L).rgb*.38;
          r+=textureLod(tMiroir,m+o+e,L).rgb*.23;
          r+=textureLod(tMiroir,m+o-e,L).rgb*.23;
          r+=textureLod(tMiroir,m+o+2.42*e,L+.5).rgb*.08;
          r+=textureLod(tMiroir,m+o-2.42*e,L+.5).rgb*.08;
          outgoingLight*=1.-.84*occl;
          outgoingLight+=min(r,vec3(5.))*fr*(1.09-d*.79)*fMiroir*(1.-occl*.72); }
        #include <opaque_fragment>`)},this.mesh=new rt(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,r){if(!this.visible(e))return this.epoque=-1,!1;let s=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(r||s<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&s<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,r){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let s=this.cam;n.updateMatrixWorld(),s.copy(n,!1),s.layers.set(0);let o=new V().setFromMatrixPosition(n.matrixWorld),a=new V(0,0,-1).transformDirection(n.matrixWorld);s.position.set(o.x,-o.y,o.z),s.up.set(0,1,0),s.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),s.updateMatrixWorld(),s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrix.elements[0]*=.925,s.projectionMatrix.elements[5]*=.925;let l=new Hn(new V(0,1,0),-.004).applyMatrix4(s.matrixWorldInverse),c=new Pt(l.normal.x,l.normal.y,l.normal.z,l.constant),f=s.projectionMatrix.elements,u=new Pt((Math.sign(c.x)+f[8])/f[0],(Math.sign(c.y)+f[9])/f[5],-1,(1+f[10])/f[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),c.multiplyScalar(2/c.dot(u)),f[2]=c.x,f[6]=c.y,f[10]=c.z+1,f[14]=c.w,this.trier?.(s,!0);let h=r.map(x=>x.visible);r.forEach(x=>{x.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=ui,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,s),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,r.forEach((x,m)=>{x.visible=h[m]})}};var Ou=.38,mi=.46,Jp=.12,ki=1/90,Fu=.105,Kp=[[12,20],[8,12],[8,12],[8,12]],Zp=2,Bu=3,{clamp:xa,smoothstep:$p}=wt;function jp(i=!1,e=!1){let r=Dt(456,552),s=r.getContext("2d"),o="#f0eadc",a="#e01222",l="#100f10",c=552*Jp/mi,f=d=>{s.beginPath(),s.moveTo(d,d),s.lineTo(456-d,d),s.lineTo(456-d,552-c-d*.6),s.lineTo(456/2,552-d*1.1),s.lineTo(d,552-c-d*.6),s.closePath()};s.fillStyle=e?l:o,s.fillRect(0,0,456,552),s.strokeStyle=e?o:l,s.lineWidth=15,f(20),s.stroke();let u=Dt(322,512),h=u.getContext("2d");return h.drawImage(Ot("couronne"),0,0,322,512),h.globalCompositeOperation="source-in",h.fillStyle=a,h.fillRect(0,0,322,512),s.drawImage(u,456/2-85,40,170,270),s.fillStyle=e?o:l,s.textAlign="center",s.textBaseline="alphabetic",i?(s.font='700 86px "BK"',s.fillText("BADDIES",456/2,375,366),s.font='700 92px "BK"',s.fillText("KILL",456/2,461),jt(r)):(s.font='700 64px "BK"',s.fillText("COLLECTION",456/2,374,364),s.fillStyle=a,s.font='700 104px "BK"',s.fillText("01",456/2,468),jt(r))}function zu(i,e){let t=i+1,n=t*(e+1),r=new Float32Array(n*3),s=new Float32Array(n*2),o=[],a=[];for(let x=0;x<=e;x++)for(let m=0;m<=i;m++){let g=x*t+m,M=m/i,T=x/e,b=mi-Jp*Math.abs(2*M-1);r[g*3]=(M-.5)*Ou,r[g*3+1]=-T*b,r[g*3+2]=.012*T*Math.sin(M*9+T*2),s[g*2]=M,s[g*2+1]=1-T*b/mi,m<i&&x<e&&o.push(g,g+t,g+1,g+1,g+t,g+t+1)}for(let x=0;x<=e;x++)for(let m=0;m<=i;m++){let g=x*t+m;x&&(a.push([g-t,g,1]),m&&a.push([g-t-1,g,.55]),m<i&&a.push([g-t+1,g,.55])),m&&x&&a.push([g-1,g,1]),x>1&&a.push([g-2*t,g,.07]),m>1&&x&&a.push([g-2,g,.1])}let l=new Uint16Array(a.length),c=new Uint16Array(a.length),f=new Float32Array(a.length),u=new Float32Array(a.length);a.forEach(([x,m,g],M)=>{l[M]=x*3,c[M]=m*3,u[M]=g,f[M]=Math.hypot(r[x*3]-r[m*3],r[x*3+1]-r[m*3+1],r[x*3+2]-r[m*3+2])});let h=new it,d=new St(r.slice(),3),p=new St(new Float32Array(n*3),3);return d.setUsage(xc),p.setUsage(xc),h.setAttribute("position",d),h.setAttribute("normal",p),h.setAttribute("uv",new St(s,2)),h.setIndex(o),h.boundingSphere=new Cn(new V(0,-mi/2,0),mi),{nx:i,ny:e,l:t,n,repos:r,geo:h,pos:d,nor:p,A:l,B:c,D:f,R:u,index:Uint16Array.from(o),avant:r.slice()}}function ga({index:i,pos:e,nor:t,n}){let r=e.array,s=t.array;s.fill(0);for(let o=0;o<i.length;o+=3){let a=i[o]*3,l=i[o+1]*3,c=i[o+2]*3,f=r[l]-r[a],u=r[l+1]-r[a+1],h=r[l+2]-r[a+2],d=r[c]-r[a],p=r[c+1]-r[a+1],x=r[c+2]-r[a+2],m=u*x-h*p,g=h*d-f*x,M=f*p-u*d;s[a]+=m,s[a+1]+=g,s[a+2]+=M,s[l]+=m,s[l+1]+=g,s[l+2]+=M,s[c]+=m,s[c+1]+=g,s[c+2]+=M}for(let o=0;o<n*3;o+=3){let a=1/(Math.hypot(s[o],s[o+1],s[o+2])||1);s[o]*=a,s[o+1]*=a,s[o+2]*=a}e.needsUpdate=t.needsUpdate=!0}function Qp(i,e,t){let n=zu(8,10);ga(n);let r=[!1,!0].map((m,g)=>{let M=new Ht({map:jp(!0,m),side:Rt,roughness:.89,emissive:16777215,emissiveIntensity:.13});M.emissiveMap=M.map,M.onBeforeCompile=b=>{for(let[_,y]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])b.fragmentShader=b.fragmentShader.replace("#include <"+_+">",vt[_].replaceAll(y,"vec2(gl_FrontFacing?"+y+".x:1.-"+y+".x,"+y+".y)"))},M.customProgramCacheKey=()=>"bk-fanion-1";let T=new Fr(n.geo,M,g?4:2);return T.layers.set(2),i.add(T),T}),s=new hn,o=new Float32Array(7),a=new Float32Array(7),l=.558,c=new In,f=new Je,u=new Vt(new V(-1.88,e.y-mi,e.z-.36),new V(1.88,e.y+.05,e.z+.36)),h=-1,d=!1,p=0;t.angles=()=>Array.from(o),t.poussee=(m,g,M,T)=>{let b=Math.round(m/l)+3;if(b<0||b>6||Math.abs(m-(b-3)*l)>.154||g>0||g<-(b===3?mi:.31)){h=-1;return}(h!==b||T)&&(a[b]=xa(a[b]-Math.sign(M)*(T?6.6:4.7),-7,7),b!==3&&t.rafale?.(),h=b)},t.satellites=(m,g,M)=>{for(let T=-3;T<=3;T++)if(T){s.position.set(T*l,e.y-.132,e.z);let b=s.position.distanceTo(M.position);if(s.position.project(M),Math.abs(s.position.z)>1)continue;let _=innerHeight*.5*M.projectionMatrix.elements[5]/b;if(Math.abs((s.position.x+1)*innerWidth*.5-m)<.13*_&&Math.abs((1-s.position.y)*innerHeight*.5-g)<.15*_)return b}return 0};let x=(m,g,M=0,T)=>{if(g&&d)return;if(T&&!g&&!c.setFromProjectionMatrix(f.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)).intersectsBox(u)){o.fill(0),a.fill(0),h=-1;return}if(g)o.fill(0),a.fill(0),d=!0;else for(d=!1,p=Math.min(.09,p+M);p>=1/90;){for(let y=0;y<7;y++){let v=(y?o[y-1]-o[y]:0)+(y<6?o[y+1]-o[y]:0);a[y]+=(53*v-(41+3*(y%3))*Math.sin(o[y])-4.15*a[y]+1.66*Math.sin(m*1.37+y*.67))/90}for(let y=0;y<7;y++)o[y]=xa(o[y]+a[y]/90,-.99,.99);p-=1/90}let b=0,_=0;for(let y=-3;y<=3;y++)if(y){let v=Math.abs(y)%2;s.position.set(y*l,e.y+.012,e.z),s.scale.setScalar(.68),s.rotation.set(o[y+3],0,0),s.updateMatrix(),r[v].setMatrixAt(v?_++:b++,s.matrix)}for(let y of r)y.instanceMatrix.needsUpdate=!0};return x(0,!0),x}function em(i,{x:e,y:t,z:n},r){let s=new Ht({map:jp(),roughness:.84,metalness:0,side:Rt,emissive:16777215,emissiveIntensity:.13});s.emissiveMap=s.map,s.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <lights_fragment_end>",vt.lights_fragment_end+`
   {vec3 d=reflectedLight.directDiffuse;float e=dot(d,vec3(.3333))/max(.02,dot(diffuseColor.rgb,vec3(.3333)));
    if(e>.34)reflectedLight.directDiffuse=d*(.34+(e-.34)/(1.+(e-.34)*4.4))/e;reflectedLight.directSpecular*=.06;}`);for(let[z,U]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])L.fragmentShader=L.fragmentShader.replace("#include <"+z+">",vt[z].replaceAll(U,"vec2(gl_FrontFacing?"+U+".x:1.-"+U+".x,"+U+".y)"))},s.customProgramCacheKey=()=>"bk-fanion-2";let o=r?1:0,a=zu(...Kp[o]),l=new rt(a.geo,s);l.position.set(e,t,n),l.layers.set(2),i.add(l),l.updateMatrixWorld(),ga(a);let c=new V(e,t-mi/2,n),f=new Cn(c,mi*.8),u=new In,h=new Je,d=new V,p=new V,x=new V,m=!1,g=new V,M=new V,T=new V,b=!1,_=0,y=0,v=0,S=1.15,w=!0,E=0,A=0,C=0;function F(L){o=L;let[z,U]=Kp[L];if(a.nx!==z||a.ny!==U){let H=a,ee=zu(z,U),k=H.pos.array,fe=ee.pos.array;for(let xe=0;xe<=U;xe++)for(let W=0;W<=z;W++){let j=W/z*H.nx,$=xe/U*H.ny,ae=Math.min(H.nx-1,j|0),re=Math.min(H.ny-1,$|0),ce=j-ae,ue=$-re,Y=(re*H.l+ae)*3,J=(xe*ee.l+W)*3;for(let Te=0;Te<3;Te++)fe[J+Te]=(k[Y+Te]*(1-ce)+k[Y+3+Te]*ce)*(1-ue)+(k[Y+H.l*3+Te]*(1-ce)+k[Y+H.l*3+3+Te]*ce)*ue}ee.avant.set(fe),a=ee,l.geometry=ee.geo,H.geo.dispose(),ga(a)}E=A=C=0}function P(){v+=ki,S*=.988;let L=a.pos.array,z=a.avant,U=a.nor.array,H=a.n*3,ee=6.2*ki*ki,k=.34+.26*Math.sin(v*.83)+.2*Math.sin(v*2.17+1.3),fe=x.x+.3*Math.sin(v*.61)+S*1.1*Math.sin(v*7),xe=x.z-k-S*3.4,W=9*ki;for(let ue=a.l*3;ue<H;ue+=3){let Y=L[ue]-z[ue],J=L[ue+1]-z[ue+1],Te=L[ue+2]-z[ue+2],we=.35*Math.sin(L[ue]*17+v*3.1)*Math.sin(L[ue+1]*11-v*2.3),be=xa((U[ue]*(fe*ki-Y)-U[ue+1]*J+U[ue+2]*((xe+we)*ki-Te))*W,-.004,.004);Y=Y*.994+U[ue]*be,J=J*.994+U[ue+1]*be-ee,Te=Te*.994+U[ue+2]*be,z[ue]=L[ue],z[ue+1]=L[ue+1],z[ue+2]=L[ue+2],L[ue]+=Y,L[ue+1]+=J,L[ue+2]+=Te}if(b&&(_=Math.min(Fu,_+Fu*ki/.1)),_){T.copy(g).sub(M).multiplyScalar(.3).clampLength(0,.035),M.add(T);for(let ue=a.l*3;ue<H;ue+=3){let Y=L[ue]-M.x,J=L[ue+1]-M.y,Te=L[ue+2]-M.z,we=Math.hypot(Y,J,Te)||1e-6;if(we>=_)continue;let be=(_-we)/we,Re=Y*be,Z=J*be,Ce=Te*be;L[ue]+=Re,L[ue+1]+=Z,L[ue+2]+=Ce,z[ue]+=Re*.4-T.x*.5,z[ue+1]+=Z*.4-T.y*.5,z[ue+2]+=Ce*.4}b||(_=0)}let{A:j,B:$,D:ae,R:re}=a,ce=a.l*3;for(let ue=0;ue<5;ue++)for(let Y=0;Y<j.length;Y++){let J=j[Y],Te=$[Y],we=L[Te]-L[J],be=L[Te+1]-L[J+1],Re=L[Te+2]-L[J+2],Z=Math.sqrt(we*we+be*be+Re*Re)||1e-6,Ce=J<ce,le=(Z-ae[Y])/Z*re[Y]*(Ce?1:.5);L[Te]-=we*le,L[Te+1]-=be*le,L[Te+2]-=Re*le,Ce||(L[J]+=we*le,L[J+1]+=be*le,L[J+2]+=Re*le)}}function O(){let L=a.pos.array,z=a.repos,U=.024*(1+S);for(let H=0;H<L.length;H+=3){let ee=-z[H+1]/mi;L[H]=z[H],L[H+1]=z[H+1],L[H+2]=z[H+2]+U*ee*(Math.sin(v*1.7+ee*3+z[H]*6)-.5)}a.avant.set(L)}function D(){a.pos.array.set(a.repos),a.avant.set(a.repos),ga(a),y=0,w=!0}let N=new V;function X(L,z){let U=1e9,H=-1e9,ee=1e9,k=-1e9;for(let[fe,xe]of[[-.5,0],[.5,0],[-.5,-1],[.5,-1]]){if(N.set(e+fe*Ou,t+xe*mi,n).project(L),N.z<-1||N.z>1)return null;let W=(N.x+1)*innerWidth/2,j=(1-N.y)*innerHeight/2;U=Math.min(U,W),H=Math.max(H,W),ee=Math.min(ee,j),k=Math.max(k,j)}return{x0:U-z,x1:H+z,y0:ee-z,y1:k+z}}return{rafale(){w||(S=Math.max(S,.51))},touche(L,z,U,H=0){if(w)return 0;let ee=this.satellites?.(L,z,U);if(ee)return ee;let k=X(U,0);if(!k)return 0;let fe=H>6?xa((54-(k.x1-k.x0))/2,5,H):H;return L>=k.x0-fe&&L<=k.x1+fe&&z>=k.y0-fe&&z<=k.y1+fe?c.distanceTo(U.position):0},viser(L,z=!1){let U=L?.direction.z,H=L&&Math.abs(U)>.08?(n-L.origin.z)/U:-1;if(!(H>0)){this.poussee?.(9,0,1),b=!1;return}if(this.poussee?.(L.origin.x+H*L.direction.x-e,L.origin.y+H*L.direction.y-t,U,z),d.copy(L.origin).addScaledVector(L.direction,H-Fu*.4),d.x-=e,d.y-=t,d.z-=n,Math.abs(d.x)>Ou/2+.16||d.y>.1||d.y<-mi-.16){b=!1;return}g.copy(d),b||(M.copy(d),_=0),b=!0},frapper(L){if(this.viser(L,!0),!b||o>=Zp)return;let z=a.pos.array,U=a.avant,H=Math.sign(L.direction.z);for(let ee=a.l*3;ee<z.length;ee+=3){let k=Math.hypot(z[ee]-g.x,z[ee+1]-g.y),fe=1-$p(k,0,.2);U[ee+2]-=H*fe*.011}},avancer(L,z,U,H){if(U||o===Bu){w||D(),b=!1;return}if(m&&L>0){d.copy(z.position).sub(p).divideScalar(L),d.y=0;let xe=1-$p(Math.hypot(z.position.x-e,z.position.z-n),.5,2.1);x.lerp(d.clampLength(0,2.6).multiplyScalar(xe*.9),1-Math.exp(-L*6))}if(p.copy(z.position),m=!0,w=!1,z.updateMatrixWorld(),!u.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)).intersectsSphere(f))return;let ee=performance.now();if(y=Math.min(y+L,ki*8),o===Zp)v+=L,S*=Math.exp(-L),O(),y=0;else for(;y>=ki;)P(),y-=ki;if(!Number.isFinite(a.pos.array[a.pos.array.length-1])){F(Bu),D();return}if(ga(a),!H||(E+=performance.now()-ee,A+=L,++C<60))return;let k=E/C,fe=A/C;this.cout=k,E=A=C=0,(k>2.2||k>.9&&fe>.029)&&F(o+1)},cout:0,forcer:L=>F(xa(L,0,Bu)),etat(L){let z=a.pos.array,U=9,H=-9,ee=9,k=9,fe=-9;for(let xe=0;xe<z.length;xe+=3)U=Math.min(U,z[xe]),H=Math.max(H,z[xe]),ee=Math.min(ee,z[xe+1]),k=Math.min(k,z[xe+2]),fe=Math.max(fe,z[xe+2]);return{voisins:this.angles?.(),niveau:o,points:a.n,cout:this.cout,immobile:w,contact:b,boite:[U,H,ee,k,fe],ecran:X(L,0)}}}}function tm(i){let e=new Set,t=new Map;i.traverse(r=>{if(r.isInstancedMesh)for(let s of[r.material].flat())e.add(s)});let n=r=>{if(!e.has(r)||r.transparent&&r.side===Rt)return r;if(!t.has(r)){let s=new ci;t.set(r,Object.create(r,{id:{value:s.id},uuid:{value:s.uuid}}))}return t.get(r)};return i.traverse(r=>{!r.isMesh||r.isInstancedMesh||(r.material=Array.isArray(r.material)?r.material.map(n):n(r.material))}),t.size}var nm=i=>window.BKdata[i],zy=1.16;async function ky(i){let e=await Ys(i.modele,"mur");return e.scale.setScalar(zy),e}var im=Math.PI,rs=im/2,va=V,rm=(i,e=1)=>new lt(i).multiplyScalar(e),Yn=(i,e=.45,t=0,n={})=>new Ht({color:i,roughness:e,metalness:t,...n}),gi=(i,e=1,t=null,n={})=>new bi({color:rm(i,e),map:t,...n}),zc=(i,e,t)=>{let n=Dt(i,e);return t(n.getContext("2d"),i,e),jt(n)};function ro(i,e="#fff",t="#141617",n=1,r=5){return gi(16777215,n,zc(1024,Math.round(1024/r),(s,o,a)=>{s.fillStyle=t,s.fillRect(0,0,o,a),s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.font="700 "+Math.round(a*.91)+'px "BK"',s.fillText(i,o/2,a*.45,o*.95)}))}var si=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>setTimeout(i,0));async function sm(i,e,t){let n=412,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=new Ci,o=[],a=[],l=new Map,[c,f]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(Ue=>new Di().loadAsync(nm("garage_floor_"+Ue+"_1k.jpg")))),Promise.all(e.map(Ue=>ky(Ue))),pd()]),u=null,h=async Ue=>{let Ke=await new Di().loadAsync(nm(Ue+".webp"));return Ke.colorSpace=zt,Ke.anisotropy=6,Ke},d=new $t,p=new At,x=new Lt(1,1,1,16),m=new fi(1,12,8),g=new En(1,.057,7,30);function M(Ue,Ke,Ve,st=0,ft=s){let pt=new Mt;return pt.position.set(Ue,Ke,Ve),pt.rotation.y=st,ft.add(pt),pt}function T(Ue,Ke,Ve,st,ft,pt,Ft=1,Nt=1,oe=1,ve=0,I=0,q=0){let ne=new rt(Ke,Ve);return ne.position.set(st,ft,pt),ne.scale.set(Ft,Nt,oe),ne.rotation.set(ve,I,q),Ue.add(ne),window.auditBK?.(Ue,Ke,Ve,ne),ne}function b(Ue,Ke,Ve,st,ft,pt,Ft=1,Nt=1,oe=1,ve=0,I=0,q=0){let ne=Ke.uuid+(Array.isArray(Ve)?Ve.map(pe=>pe.uuid).join(":"):Ve.uuid);l.has(ne)||l.set(ne,{geo:Ke,mat:Ve,list:[]});let se=new Je().compose(new va(st,ft,pt),new Wt().setFromEuler(new Gt(ve,I,q)),new va(Ft,Nt,oe));return Ue.updateWorldMatrix(!0,!1),l.get(ne).list.push(se.premultiply(Ue.matrixWorld)),window.auditBK?.(Ue,Ke,Ve,se),se}let _=(Ue,Ke,...Ve)=>b(Ue,d,Ke,...Ve),y=(Ue,Ke,Ve,st,ft,pt,Ft,Nt=0,oe=0,ve=0)=>b(Ue,p,Ke,Ve,st,ft,pt,Ft,1,Nt,oe,ve),v=(Ue,Ke,Ve,st,ft,pt,Ft,Nt="y")=>b(Ue,x,Ke,Ve,st,ft,pt,Ft,pt,Nt==="z"?rs:0,0,Nt==="x"?rs:0);function S(Ue,Ke,Ve,st){let ft=new Pn(st.map(pt=>new va(...pt)));T(Ue,new Ln(ft,Math.max(14,st.length*3),Ve,7,!1),Ke,0,0,0)}function w(Ue,Ke,Ve,st,ft,pt,Ft,Nt,oe="",ve=10){let I=T(Ue,d,H,Ve,st,ft,pt,Ft,Nt);return o.push({id:Ke,o:I,label:oe,max:ve}),I}function E(Ue,Ke,Ve,st,ft,pt){let Ft=new Vr(Ue,Ke,pt,1.8);return Ft.position.set(Ve,st,ft),s.add(Ft),Ft}let A=Yn(8620433,.27,.87),C=Yn(15592941,.16,.94),F=Yn(1315864,.54,.19),P=Yn(2566187,.3,.76),O=Yn(592140,.55),D=Yn(12369088,.34,.68),N=Yn(15000022),X=Yn(13110302,.27,.43),L=gi(16768938,3),z=gi(14491174,1.52),U=gi(15267839,1.33),H=new bi({visible:!1}),ee=Yn(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:Rt}),k=Xp(qp()),fe=yd(),xe=gi(0,1,fe,{transparent:!0,depthWrite:!1,opacity:.94});function W(Ue,Ke,Ve,st,ft){y(Ue,xe,Ke,.008,Ve,st,ft,-rs)}s.background=rm(461590),s.fog=new bo(2631731,.015);let[j,$,ae]=c;j.colorSpace=zt,c.forEach(Ue=>{Ue.wrapS=Ue.wrapT=on,Ue.repeat.set(2.5,2),Ue.anisotropy=8});let re=new Oc(new At(12.4,8.65).rotateX(-rs).translate(0,0,-4.32),Yn(13748670,.82,.025,{map:dp(j,r),normalMap:$,roughnessMap:ae,normalScale:new Ne(.096,.096),envMapIntensity:.32}),2);s.add(re.mesh);let ce={scene:s,groupe:M,b:_,pl:y,mesh:T,cible:w,serie:b,tube:v,metal:P,chrome:C,acier:A,black:O,joint:F,red:z,rouge:X,glace:U,ombre:xe,sign:ro,print:zc,lit:gi,std:Yn,map:j,normalMap:$,roughnessMap:ae,reel:r,solOmbre:W,rond:x,sphere:m,alum:D,blanc:N,verre:ee,arrondi:g};await si(),pp(ce),await si(),Tp(ce),await si(),hp(ce),await si(),xp(ce);let ue=t.canettes.map((Ue,Ke)=>gi(16777215,.85,zc(256,72,(Ve,st,ft)=>{Ve.fillStyle="#ffedde",Ve.fillRect(0,0,st,ft),Ve.fillStyle="#181917";for(let pt=7;pt<99;pt+=4)Ve.fillRect(pt,7,1+r()*3,44);Ve.font="bold 20px sans-serif",Ve.fillText("BK  0"+(Ke+1),10,69),Ve.fillStyle="#cd0b16",Ve.font='700 50px "BK"',Ve.fillText("330 ML",113,54,139)}))),Y=da(16),J=e.find(Ue=>Ue.type==="debardeur"),Te=da(9);Y.corps.userData.loin=Te.corps,Y.metal.userData.loin=Te.metal,m.userData.loin=new fi(1,7,5),x.userData.loin=new Lt(1,1,1,8);let we=Nd(J),be=-im*.94,Re=k.normalMap.clone();Re.repeat.set(1,1),Re.needsUpdate=!0,we.normalMap=Re,we.normalScale=new Ne(.37,.37);let Z=await Vd({serie:b,produits:e,espace:t,models:f});if(ce.sachets?.length){let Ue=la(24,28),Ke=await Mu();Ue.userData.loin=la(12,14);for(let Ve of ce.sachets){let st=new Mt;st.applyMatrix4(Ve),Z.ajouter("chips0",[b(st,Ue,Ke,0,ca*.502,0,ca,ca,ca)],Ke)}}let Ce=(Ue,Ke,Ve,st,ft,pt,Ft)=>{let Nt=-rs+pt+(r()-.5)*.31;Z.ajouter("can"+Ft,[b(Ue,Y.corps,we,Ke,Ve,st,ft,ft,ft,0,Nt),b(Ue,Y.metal,D,Ke,Ve,st,ft,ft,ft)],we)};await si();let le=kp(ce),Le=Yn(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39});await si();let G=Ep(ce),We=ro("500 ml","#181a20","#e6e5dc",.95,3.55),Pe=["EAUX  &  JUS","BADDIES KILL","TH\xC9S  &  SODAS"].map(Ue=>ro(Ue,"#ebe9dd","#19252a",.91,7)),ke=Yn(592654,.62),ge=gi(2314495,2.3);for(let Ue=0;Ue<3;Ue++){let Ke=M(-5.705,0,-2.56-Ue*1.86,rs);_(Ke,P,0,1.31,0,1.85,2.62,.24),_(Ke,Le,0,1.32,.132,1.76,2.12,.035),_(Ke,F,0,.16,.39,1.852,.32,.78),_(Ke,A,0,2.455,.39,1.852,.3,.78),_(Ke,F,0,2.45,.774,1.81,.27,.033),y(Ke,Pe[Ue],0,2.454,.796,1.15,.161),Ue!==1&&_(Ke,ge,Ue===0?-.92:.92,1.323,.81,.012,2.53,.014);for(let Ve of[.06,2.586])_(Ke,ge,0,Ve,.81,1.85,.012,.014);for(let Ve=0;Ve<11;Ve++)_(Ke,ke,0,.052+Ve*.021,.794,1.74,.013,.028);for(let Ve of[-.899,0,.899]){_(Ke,P,Ve,1.32,.47,.057,2.02,.715),_(Ke,A,Ve,1.32,.828,.021,1.99,.018);for(let st of[-1,1])Math.abs(Ve+st*.045)<.9&&_(Ke,U,Ve+st*.045,1.32,.682,.016,1.994,.014)}for(let Ve of[-1,1]){let st=.45*Ve;y(Ke,k,st,1.326,.81,.834,1.965);for(let ft of[.35,2.29])_(Ke,P,st,ft,.81,.87,.042,.056);v(Ke,C,Ve*.11,1.38,.898,.016,.65);for(let ft of[1.06,1.7])v(Ke,A,Ve*.11,ft,.85,.017,.106,"z");for(let ft=0;ft<7;ft++){let pt=.38+ft*.269;_(Ke,A,st,pt,.444,.84,.019,.555),_(Ke,F,st,pt+.012,.727,.838,.031,.018);let Ft=Ue===1?ft<2||ft>4:ft!==3&&ft!==(Ve>0==(Ue===0)?4:2);for(let Nt=0;Nt<3;Nt++)y(Ke,Ft?We:ue[Ue],st+(Nt-1)*.285,pt+.015,.738,.103,.029);for(let Nt=0;Nt<8;Nt++)for(let oe=0;oe<1;oe++){if(r()<.03)continue;let ve=st+(Nt-3.5)*.099,I=.63-oe*.104-r()*.012;if(Ft){let ne=[[0,3,5,6,7,0,6],[3,0,5,7,2,6,0],[4,2,1,1,4,2,1]][Ue][(ft+(Ve>0?2:0)+(Nt>=5?1:0))%7];G(Ke,ve,pt+.01,I,ne);continue}Ce(Ke,ve,pt+.01,I,1.16,ft%3===1?be:0,Ue)}}}W(Ke,0,.76,4.4,1.3),w(Ke,"can"+Ue,0,1.29,.831,1.84,Ue===1?.8:.63,.09,Ue===1?J.court:"",8).userData.frigo=!0}await si();let Q=M(5.72,0,-4.63,-rs);_(Q,P,0,1.35,0,5.92,2.7,.1);for(let Ue=0;Ue<27;Ue++)_(Q,A,0,.05+.1*Ue,.06,5.89,.01,.024);let _e=5.76/e.length;for(let Ue=0;Ue<=e.length;Ue++){let Ke=(Ue-e.length/2)*_e;for(let Ve of[.18,.75])v(Q,A,Ke,1.31,Ve,.031,2.62);for(let Ve of[.12,.78,2.07,2.55])v(Q,A,Ke,Ve,.465,.023,.61,"z")}for(let Ue of[.12,.78,2.53])_(Q,F,0,Ue,.465,5.88,.059,.81),_(Q,A,0,Ue,.883,5.88,.03,.044),_(Q,A,0,Ue-.034,.79,5.77,.013,.024);v(Q,C,0,2.16,.54,.022,5.84,"x");let Ee=gi(16777215,.85,gd(),{transparent:!0}),B=.81,R=await Rp(ce,{atelier:Q,produits:e,models:f,travee:_e,base:B,rail:{y:2.16,z:.54}});for(let Ue=0;Ue<e.length;Ue++){let Ke=(Ue-(e.length-1)/2)*_e,Ve=e[Ue],st=M(Ke,0,.54,0,Q);window.BKombres||y(st,xe,0,1.53,-.42,2.3,1.84);let ft=ro((Ue+1).toString().padStart(2,"0")+"    /    "+Ve.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);y(st,ft,0,2.343,.12,1.334,.211),_(st,L,0,2.215,.125,1.13,.009,.071),_(st,A,0,2.236,.116,1.156,.027,.093);for(let pt=0;pt<3;pt++){let Ft=(pt-1)*.53;_(st,F,Ft,.427,-.05,.391,.5,.525),y(st,Ee,Ft,.427,.218,.2,.11),(Ve.type!=="debardeur"||pt!==1)&&le.plier(st,R,Ve.modele,pt,Ft)}W(st,0,.31,3,1.32),w(st,Ve.id,0,1.37,.065,1.8,2.25,.44,Ve.court,8).userData.rack=!0}await si();let te=gi(16718374,2.1,xd(),{transparent:!0,depthWrite:!1}),ye=up({stock:Z,couronne:te,reel:r,groupe:M,b:_,pl:y,mesh:T,cible:w,serie:b,curve:S,tube:v,rond:x,metal:P,chrome:C,acier:A,black:O,joint:F,red:z,rouge:X,chaud:L,ombre:xe,produits:e,espace:t,sign:ro,print:zc,lit:gi,std:Yn});await si();let me=await wp(ce,h);a.push(...me.videos);let De=M(0,0,-6.33),{plaque:ie,inoxClair:he,afficherVente:de,pos:Ae}=ye.comptoir(De);ie(De,he,0,.603,.499,2.502,.406,.048,.045),ie(De,Yn(4790558,.38),0,.603,.531,2.456,.365,.021,.029);let K=ro("COLLECTION   01","#fff1d2","#47191c",.92,8);y(De,K,0,.603,.548,1.6,.2);let Se=Dt(512,284),Me=jt(Se);y(Ae,gi(16777215,1.37,Me),0,.362,.049,.578,.323,-.14);function Be(Ue,Ke){let Ve=Se.getContext("2d");Ve.fillStyle="#021914",Ve.fillRect(0,0,512,284),Ve.fillStyle="#a1fbe0",Ve.font='500 27px "Code"',Ve.fillText("BK  /  CAISSE 01",31,52),Ve.fillText("-------------------------",31,78),Ve.font='700 105px "BK"',Ve.fillText(Ue?Ke:Ke||"BIENVENUE",27,182,460),Ve.font='500 27px "Code"',Ve.fillText(Ue?Ue+" ARTICLE"+(Ue>1?"S":""):"GEN\xC8VE",31,252),Me.needsUpdate=!0,de(Ue,Ke)}Be(0,""),w(De,"cart",0,.512,.457,2.56,.988,.043),w(Ae,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let Ue=0;Ue<3;Ue++){let Ke=ha,Ve=M((Ue-1)*.106,1.054+cn.h*Ke/2,.064,(Ue-1)*.14,De);Z.paquet(Ve,Ue>1?"pack1":"pack0",0,0,0,Ke,0),w(Ve,["pack0","sticker","pack1"][Ue],0,0,.008,.102,.142,.062)}for(let Ue of[-1,1]){let Ke=M(Ue*.985,1.052,.02,-Ue*.16,De),Ve=ha,st=cn.l*Ve+.009,ft=cn.h*Ve,pt=Ue<0&&!!window.BKchat;if(!pt){_(Ke,O,0,-.004,0,.285,.012,.118);for(let oe=0;oe<3;oe++)for(let ve=0;ve<3-oe;ve++)Z.paquet(Ke,Ue<0?"pack0":"pack1",(ve-(2-oe)/2)*st,ft*(oe+.5)+.003,(r()-.5)*.01,Ve,(r()-.5)*.12)}let Ft=M(Ue*.426,1.115,.247,-Ue*.075,De);Z.etui(Ft,+(Ue>0));let Nt=w(Ft,"case"+ +(Ue>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(Ue>0?"Blanc":"Noir"),6.6);Nt.userData.etui=!0,Nt.userData.tarif="T-shirt",pt||w(Ke,Ue<0?"pack0":"pack1",0,.178,0,.265,.356,.12)}let Fe=M(-1.524,1.176,.24,.155,De),Ge=le.poste(Fe);w(Fe,"radio",0,.02,.01,.69,.31,.24);let je=Fe.getWorldPosition(new va),ct=new va,Oe=-1;E(16772571,1.52,.14,3.17,-3.54,5.94);let Qe={x:0,y:3.413,z:-5.805};v(s,A,0,3.43,Qe.z,.012,3.8,"x");for(let Ue of[-1.85,-.91,0,.91,1.85])v(s,P,Ue,3.455,Qe.z,.007,.055);await si();let ut=await _p(ce,De);{let Ue=M(-5.13,.055,-8.3,.1),Ke=1.02/cn.h;_(Ue,O,0,-.028,0,.74,.055,.34),_(Ue,X,0,.002,0,.71,.004,.31),Z.paquet(Ue,"pack0",0,.51,0,Ke,0),w(Ue,"pack0",0,.51,0,cn.l*Ke,1.02,cn.p*Ke+.03),W(Ue,0,0,1.15,.75)}let ze=await Np({...ce,pl:y},De,{x:-.965,y:1.049,z:0,ry:.16,taille:.5,leger:matchMedia("(pointer:coarse)").matches}),xt=Dp({...ce,cible:w,pl:y},s,{x:-1.85,y:1.369,z:-2.47,leger:matchMedia("(pointer:coarse)").matches}),en=Lp({...ce,focus:o,pl:y,chaud:L,image:h});await en;let xn=await zp(ce);await si();let rr=Gp(s,l);re.trier=rr;let sr=new Ni(13884922,12035744,.49);s.add(sr);for(let Ue of[-1.4,1.4])E(16724016,.022,Ue,.086,-5.698,.93);for(let Ue of[-1,1])E(16772048,2.36,Ue*1.257,2.644,-7.008,3.51),E(Ue<0?16768420:16772057,Ue<0?3.14:2.65,Ue*3.47,2.93,-6.69,4.5),E(13359344,1.62,Ue*2.45,3.18,-1.32,5.26);E(13033215,1.79,-4.13,2.75,-5.76,5.5),E(13033215,1.71,-4.07,2.65,-2.86,4.38),E(16773089,2.84,4.18,2.267,-5.976,4.98),E(16774119,2.75,4.07,2.266,-3.18,4),E(16770758,5.46,.08,2.91,-5.95,4.32),window.cuireBK&&window.cuireBK({Matrix4:Je,Vector3:V},s),await si(),await Wp(s,re),performance.mark("geometrie"),s.environment=await Hd(i,s,re),s.environmentIntensity=.33,await si();let xi=Yp(s),Kn=em(s,Qe,matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4);tm(s);let ss=Qp(s,Qe,Kn),Mn=matchMedia("(prefers-reduced-motion: reduce)"),Gi=Cp(R,s),Rr=await en,os={cible:null,cam:null};function or(Ue,Ke,Ve,st,ft,pt=1,Ft=!0){if(ye.eclairer(pt,Ke),xn.step(Ue,Ke,Ve),Gi.avancer(Ue,Ke,Ve,Mn.matches||st),Rr.maj(Ue,Ke,Ve,Mn.matches),xt.maj(Ke),ze?.maj(Ue,Ke,Ve,Mn.matches),Kn.avancer(Ue,Ve,Mn.matches||!!navigator.connection?.saveData,Ft),ss(Ke,Mn.matches||!!navigator.connection?.saveData,Ue,Ve),Ge(Ke),ut.maj(Ue,Mn.matches),window.BKradio?.playing){Ve.getWorldPosition(ct);let Nt=Math.round(20/(1+.34*Math.max(0,ct.distanceTo(je)-1.1)**1.45))/20;Nt!==Oe&&(Oe=Nt,dispatchEvent(new CustomEvent("oreille-bk",{detail:Nt})))}else Oe=-1;me.maj(Ve,Ke,st,Mn.matches||!!navigator.connection?.saveData)}return{servir:ut.servir,portant:R,scene:s,sol:re,trier:rr,stock:Z,tissus:u,focus:o,maj:or,afficheur:Be,clips:a,signal:xi,chargerVille:xn.chargerVille,souffle:Gi,fanion:Kn,compilation:os,eclair:()=>Rr.eclair?.(),reveiller:()=>ze?.reveiller()}}function om(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:i,plateau:e,stick:t,spots:n,items:r,rayons:s,selectThing:o,highlight:a,help:l,reduced:c,perdu:f,basketState:u,held:h})=>{let d=i.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new Ws({canvas:i,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=qr,p.toneMapping=Xo,p.toneMappingExposure=1.06;let x=new sn(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let m=new Map(om().produits.map(oe=>[oe.id,oe])),g=s.portants.map(oe=>{let ve=r.get(oe),I=m.get(ve?.modele||oe);if(!I)throw Error("Mod\xE8le du portant absent");return{...I,id:oe,modele:I.id,court:ve?.nom||"Indisponible",prix:ve?.prix??0,tarif:ve?ve.statut==="archive"?"Archive":ve.statut==="bientot"?"Bient\xF4t":ve.prix+" \u20AC":"Indisponible"}}),M=oe=>oe.map(ve=>{let I=g.findIndex(q=>q.id===ve);if(I<0)throw Error("Emplacement 3D sans mod\xE8le");return I}),T={comptoir:M(s.cartouches),canettes:M(s.canettes)},b=document.querySelector("#pack-pin"),_=document.querySelector("#cam-pin");_.onclick=()=>o("cam04"),performance.mark("moteur");let y=await sm(p,g,T);if(f())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let v=zd(y.scene),S=null,w=null,E=null,A={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:y.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let C=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,F=kd(p,y.scene,x,C),P=F.target,O=null,D=null,N=null,X=!0,L=0,z=52,U=62,H=C?89e4:177e4,ee=H,k=0,fe=0,xe=0,W=0,j=!0,$=.03,ae=!0;function re(){let oe=innerWidth,ve=innerHeight,I=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(ee/(oe*ve)));p.setSize(Math.round(oe*I),Math.round(ve*I),!1),F.setSize(i.width,i.height),y.sol.taille(i.width,i.height),x.aspect=oe/ve,z=we(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),U=Math.max(z,x.aspect>1.45?76:x.aspect<.59?92:65),be.home[5]=x.aspect>1.45?we((Math.atan(1.195/x.aspect)*360/Te-z)/(U-z),.49,1):1,x.fov=wt.lerp(z,U,L),be.counter[1]=-7.61+we((x.aspect<.82?2.16:2.72)/(x.aspect*Math.tan(z*Math.PI/360)),4.94,5.99);let q=we((1.62-x.aspect)*2.5,0,1);be.counter[3]=-.015-.03*q,be.counter[4]=1.88-.064*q,be.counter[5]=U<=z?0:we((61.5-z)/(U-z),0,1),be.home[1]=x.aspect<.87?-.26:-.15,be.home[2]=0,be.cafe[1]=x.aspect<.82?-6.94:-6.61,be.cafe[4]=x.aspect<.82?1.43:1.52,be.billets[1]=x.aspect<.82?-6.43:-6.75;let ne=x.aspect>=1.55,se=ne?2.62:1.04,pe=Math.max(U,Math.min(116,Math.atan((ne?1.33:.675)/x.aspect)*360/Te));be.rack[0]=se,be.cold[0]=-se,be.cold[4]=be.rack[4]=ne?1.55:2.28,be.cold[3]=be.rack[3]=ne?-.062:-.147,U===z&&pe>z&&(be.home[5]=0,U=pe),be.cold[5]=be.rack[5]=U===z?1:(pe-z)/(U-z),be.door[2]=Te+.246,be.home[3]=x.aspect<.87?-.105:-.09,O?ge():!w&&D&&be[D]&&!Re.length&&G(be[D]),x.updateProjectionMatrix(),w&&S.cadrer(),ae=!0}let ce=new AbortController,ue={signal:ce.signal};addEventListener("resize",()=>{j||re()},ue);let Y=x.position,J=x.rotation,Te=Math.PI,we=wt.clamp,be={counter:[0,-3.22,0,-.045,1.816,0],cafe:[-3.63,-6.61,0,-.076,1.52,0],billets:[4.007,-6.75,0,-.046,1.61,0],home:[0,-.15,0,-.09,1.58],cold:[-1,-4.42,Te/2,-.057,1.59],rack:[1,-4.63,-Te/2,-.059,1.514],door:[1.78,-1.96,Te+.246,.084,1.55,0]},Re=[],Z=null,Ce=null,le=0,Le=0;function G([oe,ve,I,q,ne,se=1]){L!==se&&(L=se,x.fov=wt.lerp(z,U,se),x.updateProjectionMatrix()),Y.set(oe,ne,ve),J.set(q,I,0),ae=!0}function We(oe,ve=!1){let I=ad([Y.x,Y.z],oe.slice(0,2));if(!I)return!1;let q=ld(I),ne=[Y.x,Y.z,J.y,J.x,Y.y,L],se=oe.slice();se[5]??=1,se[2]=ne[2]+Math.atan2(Math.sin(se[2]-ne[2]),Math.cos(se[2]-ne[2]));let pe=ve?Math.max(.22,q.longueur/2.65):we(.42+q.longueur*.141+Math.abs(se[2]-ne[2])*.095,.49,1.73);return Re=[{from:ne,to:se,duration:pe,age:0,guide:q}],ve&&v.placer(se[0],se[1]),!0}function Pe(){Ce=null,le=Le=0,t.firstElementChild.style.transform=""}function ke(){ze=null,xt=null,Re=[],v.effacer(),Z=null,Pe(),h.clear()}function ge(){let oe=x.aspect<.82;if(O.numero===4){let{x:ve,y:I,z:q,yaw:ne,pitch:se}=Iu;Y.set(ve,I,q),J.set(se,ne,0),x.fov=we(Math.atan(.958/x.aspect)*360/Te,69,101)}else Y.set(-3.48,3.13,-1.22),J.set(oe?-.36:-.39,oe?-.56:-.573,0),x.fov=oe?we(Math.atan(.431/x.aspect)*360/Te,70,91):54;x.updateProjectionMatrix(),ae=!0}function Q(oe,ve=4){if(oe&&O&&ve!==O.numero){O.numero=ve,ge(),y.sol.epoque=-1;return}if(oe!==!!O){if(xi.stop(),ke(),ze=xt=null,X=!1,oe)O={pose:[Y.x,Y.z,J.y,J.x,Y.y,L],anchor:D,numero:ve},D=null,e(!1),b.hidden=!0,ge();else{let I=O;O=null,D=I.anchor,G(I.pose),a(D),x.fov=wt.lerp(z,U,L),x.updateProjectionMatrix(),y.sol.epoque=-1,ae=!0}y.signal(null,0,1)}}function _e(oe){if(!(O||w)&&Object.hasOwn(be,oe)){if(xi.stop(),ke(),X=!1,ze=null,xt=null,D=oe,a(oe),c.matches){G(be[oe]);return}We(be[oe])||(D=null,a(null))}}function Ee(oe,ve){let I=Y.x,q=Y.z;Tr([I,q],[I+oe,q+ve])?(Y.x+=oe,Y.z+=ve):(Tr([I,q],[I+oe,q])&&(Y.x+=oe),Tr([Y.x,q],[Y.x,q+ve])&&(Y.z+=ve)),ae=!0}let B=(...oe)=>Number(oe.some(ve=>h.has(ve)));function R(oe){let ve=le+B("d")-B("q","a"),I=Le+B("z","w","arrowup")-B("s","arrowdown"),q=B("arrowleft")-B("arrowright"),ne=oe*2.15;if((ve||I)&&(Y.y>1.82||L>1.01)){let se=c.matches?1:1-Math.exp(-9*oe);G([Y.x,Y.z,J.y,J.x,wt.lerp(Y.y,1.58,se),wt.lerp(L,1,se)])}if(q||ve||I){D&&(D=null,a(null)),X=!1,Re=[],v.effacer(),J.y+=q*oe*1.72;let se=Math.cos(J.y),pe=Math.sin(J.y),qe=ne/Math.max(1,Math.hypot(ve,I));Ee((ve*se-I*pe)*qe,(-I*se-ve*pe)*qe);return}if(!Re.length&&!X&&!Z&&!xt&&!E&&xi.avancer(oe,ze&&Ge(ze.x,ze.y,6)?null:ze,sr),Re.length){let se=Re[0],pe=Math.min(1,(se.age+=oe)/se.duration),qe=pe*pe*(3-2*pe),Xe=se.from.map((He,Ze)=>wt.lerp(He,se.to[Ze],qe));[Xe[0],Xe[1]]=se.guide.position(qe),pe>=1?(Re.shift(),D&&be[D]?G(be[D]):G(Xe)):G(Xe)}}let te=new Wo,ye=new Ne,me=new V,De=new Hn(new V(0,1,0),0),ie=new Si,he=new V,de=new Vt(new V(-.5,-.5,-.5),new V(.5,.5,.5));for(let oe of y.focus)oe.o.updateWorldMatrix(!0,!1),oe.inv=oe.o.matrixWorld.clone().invert(),oe.centre=new V().setFromMatrixPosition(oe.o.matrixWorld);let Ae=mu.map(({x:oe,z:ve,demiX:I,demiZ:q,h:ne})=>new Vt(new V(oe-I,0,ve-q),new V(oe+I,ne,ve+q))),K=new V,Se=!1;function Me(oe,ve){te.setFromCamera(ye.set(oe/innerWidth*2-1,1-ve/innerHeight*2),x);let I=1/0,q=null;for(let ne of y.focus)if(ie.copy(te.ray).applyMatrix4(ne.inv),ie.intersectBox(de,he)){let se=he.applyMatrix4(ne.o.matrixWorld).distanceToSquared(Y);se<I&&(I=se,q=ne)}Se=!1;for(let ne of Ae)if(te.ray.intersectBox(ne,K)){let se=q?.id.startsWith("souvenir")?.17:.001;if(K.distanceTo(Y)+se<Math.sqrt(I))return Se=!0,null}return q&&(q.recul=Math.sqrt(I)),q}let Be=oe=>!!oe&&/^(pack|case)\d+$/.test(oe.id)&&y.stock.indisponible(oe.id,te.ray);function Fe(){let oe=new Map;for(let ve of y.stock.units)!ve.disponible&&!oe.has(ve.code)&&(me.copy(ve.centre).project(x),me.z>0&&me.z<1&&Math.abs(me.x)<.95&&Math.abs(me.y)<.9&&oe.set(ve.code,[Math.round((me.x+1)*innerWidth/2),Math.round((1-me.y)*innerHeight/2)]));return[...oe.values()]}function Ge(oe,ve,I=0){let q=y.fanion.touche(oe,ve,x);if(!(q||I&&y.fanion.touche(oe,ve,x,I)))return!1;let se=Me(oe,ve);return!se||!!q&&q<se.recul}let je=[0,.07,-.07,.14,-.14,.22,-.22,.3,-.3,.38,-.38];function ct(){if(j||Re.length||w||E||O)return null;x.updateMatrixWorld();for(let oe of[0,-.06,.06,-.12,.12])for(let ve of je){let I=innerWidth*(.5+oe),q=innerHeight*(.5+ve),ne=Me(I,q);if(ne&&ne.id!=="door"&&!Be(ne)&&ne.recul<2.5)return{f:ne,x:I,y:q}}return null}function Oe(oe,ve,I){if(oe.id==="cafe"){Y.z>-6.03||Math.abs(Y.x+3.63)>.72?_e("cafe"):y.servir();return}if(oe.id==="billets"){_e("billets");return}o(oe.id,{x:ve,y:I,edition:oe.o.userData.edition})}function Qe(oe,ve){return te.setFromCamera(ye.set(oe/innerWidth*2-1,1-ve/innerHeight*2),x),te.ray}for(let oe of y.focus)if(oe.label&&!oe.id.startsWith("film")){let ve=document.createElement("button");if(ve.dataset.id=oe.id,ve.hidden=!0,ve.textContent=oe.id==="door"?"\u2197":"+",oe.o.userData.tarif){ve.className="tarif",ve.dataset.p=oe.id,ve.textContent=oe.o.userData.tarif;let q=document.createElement("i");q.textContent="+",ve.append(q)}(oe.o.userData.rack||oe.o.userData.frigo)&&(ve.className="article-3d",ve.setAttribute("title",oe.label));let I=document.createElement("span");I.textContent=oe.label,ve.append(I),ve.setAttribute("aria-label",oe.label+(oe.o.userData.piece?", voir le paquet":"")),oe.o.userData.etui&&(ve.title=oe.label),ve.onclick=()=>{let q=ve.getBoundingClientRect();o(oe.id,{x:q.x+q.width/2,y:q.y+q.height/2})},n.append(ve),oe.el=ve}function ut(){b.hidden=!!O||D!=="counter"||!!Re.length,x.updateMatrixWorld();let oe=[];_.hidden=b.hidden||x.aspect>=.82,_.hidden||(me.set(2.285,1.777,-6.437).project(x),_.style.top=Math.round((1-me.y)*innerHeight/2)+"px"),b.hidden||(me.set(0,.955,-5.76).project(x),b.style.top=Math.round((1-me.y)*innerHeight/2+(x.aspect<.82?11:0))+"px"),n.dataset.vue=D||"";for(let ve of y.focus)if(ve.el){let I=ve.el;if(ve.shown=!1,Re.length||ve.o.userData.etui&&D!=="counter"||D==="home"||D==="cafe"||D==="billets"||D==="cold"&&!ve.o.userData.frigo||D==="counter"&&(ve.o.userData.rack||ve.o.userData.frigo)||D==="rack"&&!ve.o.userData.rack||(me.copy(ve.centre),me.distanceTo(Y)>ve.max)||ve.id==="cart"&&(x.aspect<.82||ve.centre.x<1.7))continue;if(ve.o.userData.piece){if(D!=="counter"&&me.distanceTo(Y)>8)continue;me.y=2.5}else ve.o.userData.rack?me.y-=.29:ve.id.startsWith("film")?me.y+=.49:ve.id==="cart"&&me.set(1.079,.605,-5.858);me.project(x);let q=(me.x+1)*innerWidth/2,ne=(1-me.y)*innerHeight/2,se=ve.o.userData.piece?innerWidth<670?33:45:22;if(me.z>1||me.z<0||q<se||q>innerWidth-se||ne<(innerHeight<480?52:81)||ne>innerHeight-90||ve.o.userData.piece&&D!=="counter"&&(oe.some(pe=>Math.abs(pe.x-q)<74&&Math.abs(pe.y-ne)<40)||Math.cos(J.y)<.4)||!ve.o.userData.piece&&(oe.some(pe=>Math.abs(pe.x-q)<(pe.tag?65:44)&&Math.abs(pe.y-ne)<39)||Me(q,ne)?.id!==ve.id))continue;I.style.transform="translate3d("+Math.round(q)+"px,"+Math.round(ne)+"px,0) translate(-50%,-50%)",ve.shown=!0,oe.push({x:q,y:ne,tag:ve.o.userData.piece})}for(let ve of y.focus)ve.el&&ve.el.hidden===ve.shown&&(ve.el.hidden=!ve.shown)}let ze=null,xt=null,en=!1,xn=null,rr=y.focus.filter(oe=>{let ve=oe.o.userData;return ve.piece||ve.rack||ve.frigo});function sr(oe,ve){D&&(D=null,a(null)),X=!1,v.effacer(),Re=[],J.y+=oe,J.x=we(J.x+ve,-1.09,1.07),ae=!0}let xi=Gd(c);for(let oe of y.focus)if(oe.el){let ve=()=>{xt=oe,ze=null},I=()=>{xt===oe&&(xt=null)};oe.el.onpointerenter=ve,oe.el.onpointerleave=I,oe.el.onfocus=ve,oe.el.onblur=I}let Kn=null;function ss(oe){x.updateMatrixWorld();let ve=Y.z<-4.31&&Math.abs(Y.x)<2.33&&Math.cos(J.y)>.69&&J.x>-.845&&J.x<.42&&!Re.length,I=ve&&e.selection(),q=I&&rr.find(Xe=>Xe.o.userData.piece&&Xe.id===I)||xt||!Z&&ze&&Me(ze.x,ze.y);if(q?.o?.userData.rack&&ze&&!Z){let Xe=Kn?.id===q.id?ze.x-Kn.x:0,He=Kn?.id===q.id?ze.y-Kn.y:0;Kn?.id!==q.id?(y.souffle.pousser(q.id,0,-.16,.5),dispatchEvent(new CustomEvent("son-bk",{detail:{nom:"cintre",volume:.4,vitesse:.95+.1*Math.random(),mini:420}}))):(Xe||He)&&y.souffle.pousser(q.id,we(-Xe*.0042,-.35,.35),we(-He*.0015,-.2,.2),we(-Xe*.017,-1.3,1.3)),Kn={id:q.id,x:ze.x,y:ze.y}}else Kn=null;let ne=null,se=0,pe=100;if(!Re.length&&!X)for(let Xe of rr){me.copy(Xe.centre);let He=me.distanceTo(Y);if(me.project(x),me.z<0||me.z>1||Math.abs(me.x)>1.05||Math.abs(me.y)>1.08)continue;let Ze=q===Xe,et=Xe.o.userData.piece?3.7:Xe.o.userData.frigo?2.36:2.08;if(!Ze&&(He>et||Math.abs(me.x)>.72||Math.abs(me.y)>.77))continue;let mt=Ze?-1:Math.hypot(me.x,me.y*.62)+He*.102-(Xe===xn?.035:0);mt>=pe||!Ze&&Me((1+me.x)*innerWidth/2,(1-me.y)*innerHeight/2)!==Xe||(pe=mt,ne=Xe,se=Ze?1:wt.smoothstep(et-He,0,.92))}xn!==ne&&(xn?.el?.classList.remove("lit"),ne?.el?.classList.add("lit"),xn=ne),y.signal(xn,se,oe);let qe=ve;(qe||en!==qe)&&e(qe,xn?.o.userData.piece?xn.id:null),en=qe}i.onpointerdown=oe=>{oe.button!==0&&oe.button!==2||Z||(ze=xt=null,i.setPointerCapture(oe.pointerId),Z={id:oe.pointerId,x:oe.clientX,y:oe.clientY,d:0,button:oe.button},oe.button===0&&!w&&!E&&!O&&Ge(oe.clientX,oe.clientY,oe.pointerType==="mouse"?0:16)&&(Z.tissu=!0,y.fanion.frapper(Qe(oe.clientX,oe.clientY))))},i.oncontextmenu=oe=>oe.preventDefault(),i.onpointerleave=()=>{ze=null},i.onpointermove=oe=>{let ve=oe.clientX,I=oe.clientY;if(!Z){ze=oe.pointerType==="mouse"&&!j&&!Re.length&&!w&&!E?{x:ve,y:I}:null;let se=Me(ve,I);i.style.cursor=se&&!Be(se)?"pointer":"grab";return}if(oe.pointerId!==Z.id)return;if(Z.tissu){Z.x=ve,Z.y=I;return}let q=ve-Z.x,ne=I-Z.y;Z.x=ve,Z.y=I,Z.d+=Math.abs(q)+Math.abs(ne),!(Z.d<5)&&sr(...xi.glisser(oe,q,ne,x.fov))},i.onpointerup=oe=>{if(!Z||Z.id!==oe.pointerId)return;if(Z.tissu){Z=null;return}let ve=Z.d<5&&Z.button===0;if(Z=null,!ve)return;let I=Me(oe.clientX,oe.clientY);if(Be(I))return;if(I){Oe(I,oe.clientX,oe.clientY);return}if(Se)return;let q=te.ray.intersectPlane(De,new V);if(q&&q.distanceTo(Y)<12){let[ne,se]=od(q.x,q.z);if(Math.hypot(ne-Y.x,se-Y.z)<.06)return;D=null,X=!1,a(null);let pe=[ne,se,J.y,J.x,1.58,1];c.matches?G(pe):We(pe,!0)}},i.onpointercancel=()=>Z=null;function Mn(oe){if(oe.pointerId!==Ce)return;let ve=t.getBoundingClientRect(),I=oe.clientX-ve.left-ve.width/2,q=oe.clientY-ve.top-ve.height/2,ne=ve.width*.33,se=Math.max(ne,Math.hypot(I,q));le=I/se,Le=-q/se,t.firstElementChild.style.transform="translate("+le*ne+"px,"+-Le*ne+"px)"}t.onpointerdown=oe=>{Ce=oe.pointerId,t.setPointerCapture(Ce),Mn(oe)},t.onpointermove=Mn,t.onlostpointercapture=Pe,addEventListener("blur",ke,ue);function Gi(oe,ve){return oe.startsWith("mur:")?y.stock.portant(oe.slice(4)):(x.updateMatrixWorld(),ye.set(ve?.x!=null?ve.x/innerWidth*2-1:0,ve?.y!=null?1-ve.y/innerHeight*2:0),te.setFromCamera(ye,x),y.stock.chercher(oe,te.ray,x,ye,ve?.edition)||(oe.startsWith("chips")?y.stock.units.find(I=>I.code===oe):null))}function Rr(oe,ve,I){if(w||E||O)return!1;xi.stop(),ke(),ze=xt=null,X=!1,e(!1),l("");let q=oe.startsWith("mur:")?"rack":oe.startsWith("can")?"cold":"counter";ve?.x==null&&!oe.startsWith("chips")&&(D!==q||!Gi(oe,ve))&&_e(q);let ne=E={code:oe,point:ve,animation:I,debut:performance.now()},se=oe.startsWith("mur:")?y.stock.portant(oe.slice(4)):y.stock.units.find(pe=>pe.code===oe);return se&&(S??=ma(y,x),ne.charge=!0,S.haute(se).finally(()=>{ne.charge=!1})),!0}function os(){let{code:oe,point:ve,animation:I}=E;E=null;let q=performance.now(),ne=Gi(oe,ve);if(!ne){I.absent();return}S??=ma(y,x),S.installer(ne),w={u:ne,animation:I,debut:q},A.uid=ne.uid,A.angle=0,A.depart=ne.centre.toArray(),A.style=ne.style,y.trier.retrait(ne,!0),y.sol.epoque=-1,ae=!0,y.clips.forEach(se=>se.pause()),I.pret(ne.uid,ne.style)}function or(){E=null,w?(w.u.type==="mur"&&y.souffle.pousser(w.u.produit.id,.42,.55,1.9),y.trier.retrait(w.u,!1),S.ranger(),w=null,A.uid=null,y.sol.epoque=-1,ae=!0):Re.length&&(ke(),D=null,a(null),ae=!0),h.clear(),fe=0}let Ue=0,Ke=()=>{Ue=performance.now()};for(let oe of["pointermove","pointerdown","keydown","focusin"])addEventListener(oe,Ke,{passive:!0,...ue});function Ve(oe){if(j)return;(!fe||ae||X||Z||Ce||h.size||Re.length||w||E||O)&&(Ue=oe);let ve=oe-Ue>2100,I=A.repos&&!ve;A.repos=ve;let q=ve?c.matches?5:C?15:24:60;if(fe&&!I&&oe-fe<1e3/q-.65){W=requestAnimationFrame(Ve);return}let ne=fe&&!I?we((oe-fe)/1e3,0,ve?.22:.11):1/60;xe+=ne,fe=oe,k++,N===null&&k>1&&(N=oe);let se=X&&!c.matches?we((oe-(N??oe))/790,0,1):1;if(X&&se<1){let Xe=(1-se)**3;Y.z=be[D][1]+.23*Xe,Y.y=be[D][4]-.046*Xe,ae=!0}else X&&(X=!1,D&&G(be[D]));if(F.reveal.value=se,p.info.reset(),!O&&!w){if(R(ne),!ve&&k%90===0&&!Re.length&&!Z&&!Ce&&!h.size){let Xe=Math.min(H,Math.max(46e4,innerWidth*innerHeight*.61)),He=$>.029?Math.max(Xe,ee*.85):$<.019?Math.min(H,ee*1.14):ee;He!==ee&&(ee=He,re())}E&&!Re.length&&(!E.charge||performance.now()-E.debut>450)&&os(),!w&&!E&&ss(ne),v.avancer(ne,!!Re.length)}if(w){let Xe=w.animation.update(ne);if(w&&Xe){let He=ae;He&&(y.sol.actualiser(x,xe,!0,!0),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),ae=!1),(He||Xe.change||S.neuf)&&(S.neuf=!1,A.imagesPrise++,A.angle=Xe.angle,S.rendre(Xe),F.render(S,He),st(),w.debut!==null&&(A.premiereImage={cpuMs:Math.round((performance.now()-w.debut)*10)/10,appels:A.appels,programmes:A.programmes},w.debut=null)),W=requestAnimationFrame(Ve);return}}let pe=Z?.tissu?Z:!Z&&!xt&&ze;y.fanion.viser(pe&&!O?Qe(pe.x,pe.y):null),y.maj(ne,c.matches?0:xe,x,!!O||navigator.connection?.saveData||se<.7,!1,.45+.55*se,!ve),k===1&&performance.mark("avantSol");let qe=y.sol.actualiser(x,xe,ae,c.matches);qe&&y.sol.rendre(p,y.scene,x,[]),(qe||ae)&&y.trier(x,!1),k===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=k===1,A.imagesMonde++,F.render(),st(),ae&&(O||ut(),ae=!1),ve||($=.9*$+.1*ne),W=requestAnimationFrame(Ve)}function st(){let{render:oe,memory:ve}=p.info;A.programmes=p.info.programs?.length,A.appels=oe.calls,A.triangles=oe.triangles,A.textures=ve.textures,A.geometries=ve.geometries}function ft(oe){if(oe===j)return;if(j=oe,j){xi.stop(),ze=xt=null,cancelAnimationFrame(W),E?(Z=null,Pe(),h.clear()):(Re.length&&(D=null,a(null)),ke()),y.clips.forEach(q=>q.pause());return}fe=0;let[ve,I]=u();y.afficheur(ve,ve?I:""),re(),Ve(performance.now())}function pt(oe,ve=0){re();let I=be[oe].slice();I[2]+=ve,G(I),D=oe,a(oe),X=(oe==="counter"||oe==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let oe=be.counter;G(oe),x.updateMatrixWorld(),y.scene.updateMatrixWorld(),S=ma(y,x),S.installer(y.stock.units.find(ne=>ne.code==="case0"&&ne.disponible)),S.preparer(),p.setRenderTarget(P);try{await Promise.all([p.compileAsync(y.scene,x),p.compileAsync(S.scene,S.camera)])}finally{S.ranger(),p.setRenderTarget(null)}let ve=new Set,I=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(ne=>setTimeout(ne,0)),q=performance.now();y.scene.traverse(ne=>{for(let se of[ne.material].flat())if(se){for(let pe of Object.values(se))pe?.isTexture&&pe.image&&ve.add(pe);for(let pe of Object.values(se.uniforms||{}))pe?.value?.isTexture&&pe.value.image&&ve.add(pe.value)}});for(let ne of ve){if(f())break;p.initTexture(ne),performance.now()-q>9&&(await I(),q=performance.now())}f()||(y.scene.updateMatrixWorld(),await I(),y.sol.rendre(p,y.scene,x,[]),p.setRenderTarget(null),await I())}window.cuireCameras&&window.cuireCameras((oe,ve,I,q,ne,se,pe=1.12)=>(Y.set(oe,ve,I),x.lookAt(q,pe,ne),x.fov=se,x.updateProjectionMatrix(),x.updateMatrixWorld(),y.maj(0,0,x,!0,!1),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),F.render(),i));async function Ft(){let oe=async()=>{do await new Promise(ve=>setTimeout(ve,60));while((w||E||j||Z||Re.length)&&!f())};S??=ma(y,x);for(let ve of["pack0","case0","can1","case1","chips0"]){if(await oe(),f())return;let I=y.stock.units.find(pe=>pe.code===ve&&pe.disponible);if(!I)continue;if(await S.haute(I),await oe(),f())return;S.installer(I),S.preparer();let q=S.textures(),ne=p.getRenderTarget();p.setRenderTarget(P);let se=p.compileAsync(S.scene,S.camera);p.setRenderTarget(ne),S.ranger(),await se;for(let pe of q){if(await oe(),f())return;p.initTexture(pe)}}performance.mark("articles")}if(performance.mark("shaders"),f())throw Error("Contexte perdu pendant la compilation");function Nt(){ft(!0),ce.abort(),cancelAnimationFrame(W);for(let oe of["onpointerdown","onpointermove","onpointerup","onpointercancel","onpointerleave","oncontextmenu"])i[oe]=null;for(let oe of[y.scene,S?.scene])oe?.traverse(ve=>{ve.geometry?.dispose();for(let I of[ve.material].flat())I?.dispose?.()});S?.scene.clear(),y.scene.clear();try{p.dispose()}catch{}}return{start:pt,go:_e,suspend:ft,prechauffer:Ft,liberer:Nt,devant:()=>{let oe=ct();return oe&&{id:oe.f.id,x:oe.x,y:oe.y}},toucher(){let oe=ct();return oe&&Oe(oe.f,oe.x,oe.y),!!oe},camera04:Q,regard:xi,prendre:Rr,reposer:or,mesures:()=>({...A,aVenir:Fe(),tissus:y.souffle.nombre,fanion:y.fanion.etat(x)}),capturer(oe){if(!O||j)return;let ve=x.aspect;function I(){x.updateMatrixWorld(),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),F.render()}try{x.aspect=9/16,ge(),I(),oe(i)}finally{x.aspect=ve,ge(),I(),y.sol.epoque=-1}},chargerVille:y.chargerVille,fanion:oe=>y.fanion.forcer(oe),eclair:y.eclair,reveiller:y.reveiller,pousser:y.souffle.pousser,balancement:y.souffle.etat,pose:()=>[Y.x,Y.z,J.y,J.x,Y.y,L],finish(){X&&(X=!1,D&&G(be[D]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
