(()=>{var w0=0,Mf=1,A0=2;var Hr=1,R0=2,Fs=3,vr=0,Zn=1,Pt=2,Qi=0,Bs=1,Vo=2,Sf=3,bf=4,C0=5;var Wr=100,I0=101,P0=102,L0=103,D0=104,N0=200,U0=201,F0=202,B0=203,Tf=204,Ef=205,O0=206,z0=207,k0=208,G0=209,V0=210,H0=211,W0=212,q0=213,X0=214,Ya=0,Za=1,Ka=2,_s=3,$a=4,Ja=5,ja=6,Qa=7,wf=0,Y0=1,Z0=2,gi=0,Af=1,Rf=2,Cf=3,Ho=4,If=5,Pf=6,Lf=7;var Df=300,qr=301,Os=302,Rl=303,Cl=304,ln=1e3,di=1001,el=1002,En=1003,K0=1004;var Wo=1005;var Ot=1006,Il=1007;var Jt=1008;var ei=1009,Nf=1010,Uf=1011,zs=1012,Pl=1013,Ai=1014,xi=1015,un=1016,Ll=1017,Dl=1018,Xr=1020,Ff=35902,Bf=35899,Of=1021,zf=1022,Gn=1023,Ji=1026,er=1027,Oi=1028,Nl=1029,yr=1030,Ul=1031;var Fl=1033,qo=33776,Xo=33777,Yo=33778,Zo=33779,Bl=35840,Ol=35841,zl=35842,kl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,ql=37489,Ko=37490,Xl=37491,Yl=37808,Zl=37809,Kl=37810,$l=37811,Jl=37812,jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,rc=37819,sc=37820,oc=37821,ac=36492,lc=36494,cc=36495,fc=36283,uc=36284,$o=36285,hc=36286;var ho=2300,tl=2301,Wa=2302,lf=2303,cf=2400,ff=2401,uf=2402;var $0=3200,kf=3201;var dc=0,J0=1,ci="",Bt="srgb",po="srgb-linear",mo="linear",Vt="srgb";var qa=7680;var j0=519,Q0=512,eh=513,th=514,Gf=515,nh=516,ih=517,Vf=518,Hf=519,Wf=35044;var qf="300 es",pi=2e3,Ms=2001;function Qp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=Ss("canvas");return i.style.display="block",i}var Bu={},bs=null;function go(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function sh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=sh(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=sh(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dr(...i){let e=i.join(" ");e in Bu||(Bu[e]=!0,ft(...i))}function oh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ah={[Ya]:Ya,[Ka]:ja,[$a]:$a,[_s]:Ja,[Za]:Za,[ja]:Ka,[Qa]:Qa,[Ja]:_s},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,lo=Math.PI/180,Ts=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Xf(i,e){return(i%e+e)%e}function tm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function nm(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function im(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(Xf(i,e*2)-e)}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function am(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lm(i,e){return i+Math.random()*(e-i)}function cm(i){return i*(.5-Math.random())}function fm(i){i!==void 0&&(Ou=i);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function um(i){return i*lo}function hm(i){return i*Ts}function dm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*f,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*f,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kf(i,e){if(e.constructor===Float32Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lt={DEG2RAD:lo,RAD2DEG:Ts,generateUUID:tr,clamp:Mt,euclideanModulo:Xf,mapLinear:tm,inverseLerp:nm,lerp:co,damp:im,pingpong:rm,smoothstep:sm,smootherstep:om,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:fm,degToRad:um,radToDeg:hm,isPowerOfTwo:dm,ceilPowerOfTwo:pm,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:mm,normalize:Kf,denormalize:Zf},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],h=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==p){let m=l*h+c*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+h*a,c=c*g+d*a,f=f*g+p*a,u=u*g+x*a}else{l=l*g+h*a,c=c*g+d*a,f=f*g+p*a,u=u*g+x*a;let _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+f*u+l*d-c*h,e[t+1]=l*p+f*h+c*u-a*d,e[t+2]=c*p+f*d+a*h-l*u,e[t+3]=f*p-a*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(r/2),u=a(s/2),h=l(n/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-r*a,this._w=o*f-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=r+l*u+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new G,zu=new zt,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=r[0],m=r[3],g=r[6],_=r[1],b=r[4],M=r[7],T=r[2],v=r[5],y=r[8];return s[0]=o*x+a*_+l*T,s[3]=o*m+a*b+l*v,s[6]=o*g+a*M+l*y,s[1]=c*x+f*_+u*T,s[4]=c*m+f*b+u*v,s[7]=c*g+f*M+u*y,s[2]=h*x+d*_+p*T,s[5]=h*m+d*b+p*v,s[8]=h*g+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*s*f+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,p=t*u+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(r*c-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=h*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new mt,ku=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(r.r=ys(r.r),r.g=ys(r.g),r.b=ys(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var At=gm();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=Ss("canvas")),rs.width=e.width,rs.height=e.height;let r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xm=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zc(r[o].image)):s.push(zc(r[o]))}else s=zc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var vm=0,kc=new G,sn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,r=di,s=Ot,o=Jt,a=Gn,l=ei,c=i.DEFAULT_ANISOTROPY,f=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=tr(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Df;sn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,T=(g+1)/2,v=(f+h)/4,y=(u+x)/4,S=(p+m)/4;return b>M&&b>T?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=v/n,s=y/n):M>T?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=v/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=y/s,r=S/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new sn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m)}set(e,t,n,r,s,o,a,l,c,f,u,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,d=l*u,p=c*f,x=c*u;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,d=l*u,p=c*f,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,d=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=x-h*u,t[8]=p*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+x,t[5]=o*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*f,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,_m)}lookAt(e,t,n){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),sr.crossVectors(n,si),sr.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),sr.crossVectors(n,si)),sr.normalize(),xa.crossVectors(si,sr),r[0]=sr.x,r[4]=xa.x,r[8]=si.x,r[1]=sr.y,r[5]=xa.y,r[9]=si.y,r[2]=sr.z,r[6]=xa.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],b=n[7],M=n[11],T=n[15],v=r[0],y=r[4],S=r[8],A=r[12],E=r[1],w=r[5],C=r[9],N=r[13],P=r[2],F=r[6],I=r[10],D=r[14],V=r[3],O=r[7],k=r[11],B=r[15];return s[0]=o*v+a*E+l*P+c*V,s[4]=o*y+a*w+l*F+c*O,s[8]=o*S+a*C+l*I+c*k,s[12]=o*A+a*N+l*D+c*B,s[1]=f*v+u*E+h*P+d*V,s[5]=f*y+u*w+h*F+d*O,s[9]=f*S+u*C+h*I+d*k,s[13]=f*A+u*N+h*D+d*B,s[2]=p*v+x*E+m*P+g*V,s[6]=p*y+x*w+m*F+g*O,s[10]=p*S+x*C+m*I+g*k,s[14]=p*A+x*N+m*D+g*B,s[3]=_*v+b*E+M*P+T*V,s[7]=_*y+b*w+M*F+T*O,s[11]=_*S+b*C+M*I+T*k,s[15]=_*A+b*N+M*D+T*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*h,b=a*d-c*u,M=a*h-l*u,T=o*d-c*f,v=o*h-l*f,y=o*u-a*f;return t*(x*_-m*b+g*M)-n*(p*_-m*T+g*v)+r*(p*b-x*T+g*y)-s*(p*M-x*v+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(s*f-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-n*o,b=t*l-r*o,M=t*c-s*o,T=n*l-r*a,v=n*c-s*a,y=r*c-s*l,S=f*x-u*p,A=f*m-h*p,E=f*g-d*p,w=u*m-h*x,C=u*g-d*x,N=h*g-d*m,P=_*N-b*C+M*w+T*E-v*A+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(a*N-l*C+c*w)*F,e[1]=(r*C-n*N-s*w)*F,e[2]=(x*y-m*v+g*T)*F,e[3]=(h*v-u*y-d*T)*F,e[4]=(l*E-o*N-c*A)*F,e[5]=(t*N-r*E+s*A)*F,e[6]=(m*M-p*y-g*b)*F,e[7]=(f*y-h*M+d*b)*F,e[8]=(o*C-a*E+c*S)*F,e[9]=(n*E-t*C-s*S)*F,e[10]=(p*v-x*M+g*_)*F,e[11]=(u*M-f*v-d*_)*F,e[12]=(a*A-o*w-l*S)*F,e[13]=(t*w-n*A+r*S)*F,e[14]=(x*b-p*T-m*_)*F,e[15]=(f*T-u*b+h*_)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+n,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,p=s*u,x=o*f,m=o*u,g=a*u,_=l*c,b=l*f,M=l*u,T=n.x,v=n.y,y=n.z;return r[0]=(1-(x+g))*T,r[1]=(d+M)*T,r[2]=(p-b)*T,r[3]=0,r[4]=(d-M)*v,r[5]=(1-(h+g))*v,r[6]=(m+_)*v,r[7]=0,r[8]=(p+b)*y,r[9]=(m-_)*y,r[10]=(1-(h+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ss.set(r[0],r[1],r[2]).length(),a=ss.set(r[4],r[5],r[6]).length(),l=ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Si.copy(this);let c=1/o,f=1/a,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=pi,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===pi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ms)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=pi,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===pi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ms)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new G,Si=new tt,ym=new G(0,0,0),_m=new G(1,1,1),sr=new G,xa=new G,si=new G,Vu=new tt,Hu=new zt,Ht=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mm=0,Wu=new G,os=new zt,Wi=new tt,va=new G,eo=new G,Sm=new G,bm=new zt,qu=new G(1,0,0),Xu=new G(0,1,0),Yu=new G(0,0,1),Zu={type:"added"},Tm={type:"removed"},as={type:"childadded",child:null},Gc={type:"childremoved",child:null},wn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ht,n=new zt,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new mt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(eo,va,this.up):Wi.lookAt(va,eo,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Wi),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),as.child=e,this.dispatchEvent(as),as.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new G(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=Xf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Vc(o,s,e+1/3),this.g=Vc(o,s,e),this.b=Vc(o,s,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return At.workingToColorSpace(zn.copy(this),e),Math.round(Mt(zn.r*255,0,255))*65536+Math.round(Mt(zn.g*255,0,255))*256+Math.round(Mt(zn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(zn.copy(this),t);let n=zn.r,r=zn.g,s=zn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Bt){At.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,r=zn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(ya);let n=co(or.h,ya.h,t),r=co(or.s,ya.s,t),s=co(or.l,ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ht;ht.NAMES=lh;var vo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new G,qi=new G,Hc=new G,Xi=new G,ls=new G,cs=new G,Ku=new G,Wc=new G,qc=new G,Xc=new G,Yc=new Nt,Zc=new Nt,Kc=new Nt,fr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){bi.subVectors(r,t),qi.subVectors(n,t),Hc.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(qi),l=bi.dot(Hc),c=qi.dot(qi),f=qi.dot(Hc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,p=(o*f-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Yc.setScalar(0),Zc.setScalar(0),Kc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yc,s.x),o.addScaledVector(Zc,s.y),o.addScaledVector(Kc,s.z),o}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),qi.subVectors(e,t),bi.cross(qi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),bi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ls.subVectors(r,n),cs.subVectors(s,n),Wc.subVectors(e,n);let l=ls.dot(Wc),c=cs.dot(Wc);if(l<=0&&c<=0)return t.copy(n);qc.subVectors(e,r);let f=ls.dot(qc),u=cs.dot(qc);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(ls,o);Xc.subVectors(e,s);let d=ls.dot(Xc),p=cs.dot(Xc);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(cs,a);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Ku.subVectors(s,r),a=(u-f)/(u-f+(d-p)),t.copy(r).addScaledVector(Ku,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yt=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Ma.subVectors(this.max,to),fs.subVectors(e.a,to),us.subVectors(e.b,to),hs.subVectors(e.c,to),ar.subVectors(us,fs),lr.subVectors(hs,us),Cr.subVectors(fs,hs);let t=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Cr.z,Cr.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Cr.z,0,-Cr.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Cr.y,Cr.x,0];return!$c(t,fs,us,hs,Ma)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,fs,us,hs,Ma))?!1:(Sa.crossVectors(ar,lr),t=[Sa.x,Sa.y,Sa.z],$c(t,fs,us,hs,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new G,new G,new G,new G,new G,new G,new G,new G],Ti=new G,_a=new Yt,fs=new G,us=new G,hs=new G,ar=new G,lr=new G,Cr=new G,to=new G,Ma=new G,Sa=new G,Ir=new G;function $c(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ir.fromArray(i,s);let a=r.x*Math.abs(Ir.x)+r.y*Math.abs(Ir.y)+r.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),f=n.dot(Ir);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Ki=wm();function wm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Am(i){Math.abs(i)>65504&&ft("DataUtils.toHalfFloat(): Value out of range."),i=Mt(i,-65504,65504),Ki.floatView[0]=i;let e=Ki.uint32View[0],t=e>>23&511;return Ki.baseTable[t]+((e&8388607)>>Ki.shiftTable[t])}function Rm(i){let e=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[e]+(i&1023)]+Ki.exponentTable[e],Ki.floatView[0]}var yo=class{static toHalfFloat(e){return Am(e)}static fromHalfFloat(e){return Rm(e)}},gn=new G,ba=new Ne,Cm=0,Rt=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kf(e,this.array)}};var Rs=class extends Rt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var _o=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Im=new Yt,no=new G,Jc=new G,Jn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Im.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Jc)),this.expandByPoint(no.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pm=0,hi=new tt,jc=new wn,ds=new G,oi=new Yt,io=new Yt,Tn=new G,rt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?Mo:_o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(oi.min,io.min),oi.expandByPoint(Tn),Tn.addVectors(oi.max,io.max),oi.expandByPoint(Tn)):(oi.expandByPoint(io.min),oi.expandByPoint(io.max))}oi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Tn.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(e,c),Tn.add(ds)),r=Math.max(r,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new G,l[A]=new G;let f=new G,u=new G,h=new G,d=new Ne,p=new Ne,x=new Ne,m=new G,g=new G;function _(A,E,w){c[A]=c[E]=c[w]=1,f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,w),u.sub(f),h.sub(f),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),a[A].add(m),a[E].add(m),a[w].add(m),l[A].add(g),l[E].add(g),l[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,E=b.length;A<E;++A){let w=b[A],C=w.start,N=w.count;for(let P=C,F=C+N;P<F;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new G,T=new G,v=new G,y=new G;function S(A){v.fromBufferAttribute(r,A),y.copy(v);let E=a[A];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),T.crossVectors(y,E);let C=T.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,E=n.count;A<E;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,f=new G,u=new G;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new Rt(h,f,u)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=tr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new G,Is=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kf(e,this.data.array)}},Qc=new G,Lm=new G,Dm=new mt,Xn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Qc.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Qc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dm.getNormalMatrix(e),r=this.coplanarPoint(Qc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nm=0,mi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Bs,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=Ef,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new G,ef=new G,Ta=new G,Ea=new G,Ei=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ef.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(ef);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Ea.dot(this.direction),l=-Ea.dot(Ta),c=Ea.lengthSq(),f=Math.abs(1-o*o),u,h,d,p;if(f>0)if(u=o*l-a,h=o*a-l,p=s*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ef).addScaledVector(Ta,h),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,b=n.z-o.z,M=Math.abs(l),T=Math.abs(c),v=Math.abs(f),y,S,A,E,w,C,N,P,F,I,D,V;if(M>=T&&M>=v?(A=l,C=u,F=p,V=g,l>=0?(y=c,S=f,E=h,w=d,N=x,P=m,I=_,D=b):(y=f,S=c,E=d,w=h,N=m,P=x,I=b,D=_)):T>=v?(A=c,C=h,F=x,V=_,c>=0?(y=f,S=l,E=d,w=u,N=m,P=p,I=b,D=g):(y=l,S=f,E=u,w=d,N=p,P=m,I=g,D=b)):(A=f,C=d,F=m,V=b,f>=0?(y=l,S=c,E=u,w=h,N=p,P=x,I=g,D=_):(y=c,S=l,E=h,w=u,N=x,P=p,I=_,D=g)),A===0)return null;let O=y/A,k=S/A,B=1/A,K=E-O*C,te=w-k*C,Y=N-O*F,se=P-k*F,ye=I-O*V,q=D-k*V,H=ye*se-q*Y,W=K*q-te*ye,j=Y*te-se*K;if(r){if(H<0||W<0||j<0)return null}else if((H<0||W<0||j<0)&&(H>0||W>0||j>0))return null;let re=H+W+j;if(re===0)return null;let fe=B*(H*C+W*F+j*V);return(re>0?fe<0:fe>0)?null:this.at(fe/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ju=new tt,Pr=new Ei,wa=new Jn,ju=new G,Aa=new G,Ra=new G,Ca=new G,tf=new G,Ia=new G,Qu=new G,Pa=new G,lt=class extends wn{constructor(e=new rt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(tf.fromBufferAttribute(u,e),o?Ia.addScaledVector(tf,f):Ia.addScaledVector(tf.sub(t),f))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(wa.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(wa,ju)===null||Pr.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ju.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=b;M<T;M+=3){let v=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);r=La(this,g,e,n,c,f,u,v,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=La(this,o,e,n,c,f,u,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=b;M<T;M+=3){let v=M,y=M+1,S=M+2;r=La(this,g,e,n,c,f,u,v,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,b=m+1,M=m+2;r=La(this,o,e,n,c,f,u,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Um(i,e,t,n,r,s,o,a){let l;if(e.side===Zn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===vr,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Aa),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Ca);let f=Um(i,e,t,n,Aa,Ra,Ca,Qu);if(f){let u=new G;fr.getBarycoord(Qu,Aa,Ra,Ca,u),r&&(f.uv=fr.getInterpolatedAttribute(r,a,l,c,u,new Ne)),s&&(f.uv1=fr.getInterpolatedAttribute(s,a,l,c,u,new Ne)),o&&(f.normal=fr.getInterpolatedAttribute(o,a,l,c,u,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new G,materialIndex:0};fr.getNormal(Aa,Ra,Ca,h.normal),f.face=h,f.barycoord=u}return f}var xn=class extends sn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=En,f=En,u,h){super(null,o,a,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends Rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new tt,e0=new tt,Da=[],t0=new Yt,Fm=new tt,ro=new lt,so=new Jn,So=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),t0.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(t0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),so.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ps),e0.multiplyMatrices(n,ps),ro.matrixWorld=e0,ro.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=s,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(r*this.count),r,this.count,Oi,xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lr=new Jn,Bm=new Ne(.5,.5),Na=new G,jn=class{constructor(e=new Xn,t=new Xn,n=new Xn,r=new Xn,s=new Xn,o=new Xn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],b=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,d-f,g-p,T-_).normalize(),r[1].setComponents(c+o,d+f,g+p,T+_).normalize(),r[2].setComponents(c+a,d+u,g+x,T+b).normalize(),r[3].setComponents(c-a,d-u,g-x,T-b).normalize(),n)r[4].setComponents(l,h,m,M).normalize(),r[5].setComponents(c-l,d-h,g-m,T-M).normalize();else if(r[4].setComponents(c-l,d-h,g-m,T-M).normalize(),t===pi)r[5].setComponents(c+l,d+h,g+m,T+M).normalize();else if(t===Ms)r[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Bm.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n0=new tt,sl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];n0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new jn),n[r].setFromProjectionMatrix(n0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new jn),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ur=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new G,al=new G,i0=new tt,oo=new Ei,Ua=new Jn,nf=new G,r0=new G,ll=class extends wn{constructor(e=new rt,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ol.fromBufferAttribute(t,r-1),al.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ol.distanceTo(al);e.setAttribute("lineDistance",new We(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;i0.copy(r).invert(),oo.copy(e.ray).applyMatrix4(i0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=f.getX(x),_=f.getX(x+1),b=Fa(this,e,oo,l,g,_,x);b&&t.push(b)}if(this.isLineLoop){let x=f.getX(p-1),m=f.getX(d),g=Fa(this,e,oo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Fa(this,e,oo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Fa(this,e,oo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Fa(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ol.fromBufferAttribute(a,r),al.fromBufferAttribute(a,s),t.distanceSqToSegment(ol,al,nf,r0)>n)return;nf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nf);if(!(c<e.near||c>e.far))return{distance:c,point:r0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var s0=new G,o0=new G,Nr=class extends ll{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)s0.fromBufferAttribute(t,r),o0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+s0.distanceTo(o0);e.setAttribute("lineDistance",new We(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cl=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a0=new tt,hf=new Ei,Ba=new Jn,Oa=new G,bo=class extends wn{constructor(e=new rt,t=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;a0.copy(r).invert(),hf.copy(e.ray).applyMatrix4(a0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);Oa.fromBufferAttribute(u,m),l0(Oa,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Oa.fromBufferAttribute(u,p),l0(Oa,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function l0(i,e,t,n,r,s,o){let a=hf.distanceSqToPoint(i);if(a<t){let l=new G;hf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends sn{constructor(e,t,n,r,s=Ot,o=Ot,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let f=this;function u(){f.needsUpdate=!0,f._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ur=class extends sn{constructor(e=[],t=qr,n,r,s,o,a,l,c,f){super(e,t,n,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends sn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends sn{constructor(e,t,n=Ai,r,s,o,a=En,l=En,c,f=Ji,u=1){if(f!==Ji&&f!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends ji{constructor(e,t=Ai,n=qr,r,s,o=En,a=En,l,c=Ji){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zt=class i extends rt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(u,2));function p(x,m,g,_,b,M,T,v,y,S,A){let E=M/y,w=T/S,C=M/2,N=T/2,P=v/2,F=y+1,I=S+1,D=0,V=0,O=new G;for(let k=0;k<I;k++){let B=k*w-N;for(let K=0;K<F;K++){let te=K*E-C;O[x]=te*_,O[m]=B*b,O[g]=P,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=v>0?1:-1,f.push(O.x,O.y,O.z),u.push(K/y),u.push(1-k/S),D+=1}}for(let k=0;k<S;k++)for(let B=0;B<y;B++){let K=h+B+F*k,te=h+B+F*(k+1),Y=h+(B+1)+F*(k+1),se=h+(B+1)+F*k;l.push(K,te,se),l.push(te,Y,se),V+=6}a.addGroup(d,V,A),d+=V,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Br=class i extends rt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new G,f=new Ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ut=class i extends rt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],h=[],d=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function _(){let M=new G,T=new G,v=0,y=(t-e)/n;for(let S=0;S<=s;S++){let A=[],E=S/s,w=E*(t-e)+e;for(let C=0;C<=r;C++){let N=C/r,P=N*l+a,F=Math.sin(P),I=Math.cos(P);T.x=w*F,T.y=-E*n+m,T.z=w*I,u.push(T.x,T.y,T.z),M.set(F,y,I).normalize(),h.push(M.x,M.y,M.z),d.push(N,1-E),A.push(p++)}x.push(A)}for(let S=0;S<r;S++)for(let A=0;A<s;A++){let E=x[A][S],w=x[A+1][S],C=x[A+1][S+1],N=x[A][S+1];(e>0||A!==0)&&(f.push(E,w,N),v+=3),(t>0||A!==s-1)&&(f.push(w,C,N),v+=3)}c.addGroup(g,v,0),g+=v}function b(M){let T=p,v=new Ne,y=new G,S=0,A=M===!0?e:t,E=M===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,m*E,0),h.push(0,E,0),d.push(.5,.5),p++;let w=p;for(let C=0;C<=r;C++){let P=C/r*l+a,F=Math.cos(P),I=Math.sin(P);y.x=A*I,y.y=m*E,y.z=A*F,u.push(y.x,y.y,y.z),h.push(0,E,0),v.x=F*.5+.5,v.y=I*.5*E+.5,d.push(v.x,v.y),p++}for(let C=0;C<r;C++){let N=T+C,P=w+C;M===!0?f.push(P,P+1,N):f.push(P+1,P,N),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ao=class i extends Ut{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let f=n[r],h=n[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],s=[],o=[],a=new G,l=new tt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Mt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends ai{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Ps{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $f(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,u){let h=(o-s)/c-(a-s)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+u)+(l-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var c0=new G,f0=new G,rf=new $f,sf=new $f,of=new $f,In=class extends ai{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:(f0.subVectors(r[0],r[1]).add(r[0]),c=f0);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(c0.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=c0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),rf.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,p,x,m),sf.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,p,x,m),of.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),sf.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),of.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(rf.calc(l),sf.calc(l),of.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Om(i,e){let t=1-i;return t*t*e}function zm(i,e){return 2*(1-i)*i*e}function km(i,e){return i*i*e}function fo(i,e,t,n){return Om(i,e)+zm(i,t)+km(i,n)}function Gm(i,e){let t=1-i;return t*t*t*e}function Vm(i,e){let t=1-i;return 3*t*t*i*e}function Hm(i,e){return 3*(1-i)*i*i*e}function Wm(i,e){return i*i*i*e}function uo(i,e,t,n,r){return Gm(i,e)+Vm(i,t)+Hm(i,n)+Wm(i,r)}var Ro=class extends ai{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,r.x,s.x,o.x,a.x),uo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends ai{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,r.x,s.x,o.x,a.x),uo(e,r.y,s.y,o.y,a.y),uo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends ai{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends ai{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends ai{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,r.x,s.x,o.x),fo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends ai{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,r.x,s.x,o.x),fo(e,r.y,s.y,o.y),fo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(u0(a,l.x,c.x,f.x,u.x),u0(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:In,CubicBezierCurve:Ro,CubicBezierCurve3:ul,EllipseCurve:Ps,LineCurve:Co,LineCurve3:hl,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Or,SplineCurve:Po}),pl=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new dl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ni=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Io(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ro(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r),new Ne(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Ps(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qn=class extends Ni{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ni().fromJSON(r))}return this}};function qm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ch(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=$m(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let h=t;h<r;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Lo(s,o,t,a,l,c,0),o}function ch(i,e,t,n,r){let s;if(r===a1(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=h0(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=h0(o/n|0,i[o],i[o+1],s);return s&&Ls(s,s.next)&&(No(s),s=s.next),s}function zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||rn(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&t1(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Ym(i,n,r,s):Xm(i)){e.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Zm(zr(i),e),Lo(i,e,t,n,r,s,2)):o===2&&Km(i,e,t,n,r,s):Lo(zr(i),e,t,n,r,s,1);break}}}function Xm(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&ao(r,a,s,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ym(i,e,t,n){let r=i.prev,s=i,o=i.next;if(rn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,f=r.y,u=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(f,u,h),x=Math.max(a,l,c),m=Math.max(f,u,h),g=df(d,p,e,t,n),_=df(x,m,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&ao(a,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ao(a,f,l,u,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&ao(a,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ao(a,f,l,u,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ls(n,r)&&uh(n,t,t.next,r)&&Do(n,r)&&Do(r,n)&&(e.push(n.i,t.i,r.i),No(t),No(t.next),t=i=r),t=t.next}while(t!==i);return zr(t)}function Km(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r1(o,a)){let l=hh(o,a);o=zr(o,o.next),l=zr(l,l.next),Lo(o,e,t,n,r,s,0),Lo(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function $m(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=ch(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(i1(c))}r.sort(Jm);for(let s=0;s<r.length;s++)t=jm(r[s],t);return t}function Jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function jm(i,e){let t=Qm(i,e);if(!t)return e;let n=hh(t,i);return zr(n,n.next),zr(t,t.next)}function Qm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fh(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Do(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&e1(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function e1(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function t1(i,e,t,n){let r=i;do r.z===0&&(r.z=df(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,n1(r)}function n1(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function df(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fh(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ao(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&fh(i,e,t,n,r,s,o,a)}function r1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s1(i,e)&&(Do(i,e)&&Do(e,i)&&o1(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||Ls(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function uh(i,e,t,n){let r=ka(rn(i,e,t)),s=ka(rn(i,e,n)),o=ka(rn(t,n,i)),a=ka(rn(t,n,e));return!!(r!==s&&o!==a||r===0&&za(i,t,e)||s===0&&za(i,n,e)||o===0&&za(t,i,n)||a===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function s1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function o1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hh(i,e){let t=pf(i.i,i.x,i.y),n=pf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function h0(i,e,t,n){let r=pf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a1(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var mf=class{static triangulate(e,t,n=2){return qm(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];d0(e),p0(n,e);let o=e.length;t.forEach(d0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,p0(n,t[l]);let a=mf.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function d0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function p0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ui=class i extends rt{constructor(e=new Qn([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:l1,b,M=!1,T,v,y,S;if(g){b=g.getSpacedPoints(f),M=!0,h=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(f,Q),v=new G,y=new G,S=new G}h||(m=0,d=0,p=0,x=0);let A=a.extractPoints(c),E=A.shape,w=A.holes;if(!Ii.isClockWise(E)){E=E.reverse();for(let Q=0,ie=w.length;Q<ie;Q++){let Ie=w[Q];Ii.isClockWise(Ie)&&(w[Q]=Ie.reverse())}}function N(Q){let Ie=10000000000000001e-36,Ae=Q[0];for(let Me=1;Me<=Q.length;Me++){let be=Me%Q.length,$=Q[be],Ce=$.x-Ae.x,Ue=$.y-Ae.y,de=Ce*Ce+Ue*Ue,z=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(Ae.x),Math.abs(Ae.y)),ke=Ie*z*z;if(de<=ke){Q.splice(be,1),Me--;continue}Ae=$}}N(E),w.forEach(N);let P=w.length,F=E;for(let Q=0;Q<P;Q++){let ie=w[Q];E=E.concat(ie)}function I(Q,ie,Ie){return ie||gt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ie,Ie)}let D=E.length;function V(Q,ie,Ie){let Ae,Me,be,$=Q.x-ie.x,Ce=Q.y-ie.y,Ue=Ie.x-Q.x,de=Ie.y-Q.y,z=$*$+Ce*Ce,ke=$*de-Ce*Ue;if(Math.abs(ke)>Number.EPSILON){let Pe=Math.sqrt(z),Be=Math.sqrt(Ue*Ue+de*de),he=ie.x-Ce/Pe,ee=ie.y+$/Pe,_e=Ie.x-de/Be,Re=Ie.y+Ue/Be,U=((_e-he)*de-(Re-ee)*Ue)/($*de-Ce*Ue);Ae=he+$*U-Q.x,Me=ee+Ce*U-Q.y;let R=Ae*Ae+Me*Me;if(R<=2)return new Ne(Ae,Me);be=Math.sqrt(R/2)}else{let Pe=!1;$>Number.EPSILON?Ue>Number.EPSILON&&(Pe=!0):$<-Number.EPSILON?Ue<-Number.EPSILON&&(Pe=!0):Math.sign(Ce)===Math.sign(de)&&(Pe=!0),Pe?(Ae=-Ce,Me=$,be=Math.sqrt(z)):(Ae=$,Me=Ce,be=Math.sqrt(z/2))}return new Ne(Ae/be,Me/be)}let O=[];for(let Q=0,ie=F.length,Ie=ie-1,Ae=Q+1;Q<ie;Q++,Ie++,Ae++)Ie===ie&&(Ie=0),Ae===ie&&(Ae=0),O[Q]=V(F[Q],F[Ie],F[Ae]);let k=[],B,K=O.concat();for(let Q=0,ie=P;Q<ie;Q++){let Ie=w[Q];B=[];for(let Ae=0,Me=Ie.length,be=Me-1,$=Ae+1;Ae<Me;Ae++,be++,$++)be===Me&&(be=0),$===Me&&($=0),B[Ae]=V(Ie[Ae],Ie[be],Ie[$]);k.push(B),K=K.concat(B)}let te;if(m===0)te=Ii.triangulateShape(F,w);else{let Q=[],ie=[];for(let Ie=0;Ie<m;Ie++){let Ae=Ie/m,Me=d*Math.cos(Ae*Math.PI/2),be=p*Math.sin(Ae*Math.PI/2)+x;for(let $=0,Ce=F.length;$<Ce;$++){let Ue=I(F[$],O[$],be);W(Ue.x,Ue.y,-Me),Ae===0&&Q.push(Ue)}for(let $=0,Ce=P;$<Ce;$++){let Ue=w[$];B=k[$];let de=[];for(let z=0,ke=Ue.length;z<ke;z++){let Pe=I(Ue[z],B[z],be);W(Pe.x,Pe.y,-Me),Ae===0&&de.push(Pe)}Ae===0&&ie.push(de)}}te=Ii.triangulateShape(Q,ie)}let Y=te.length,se=p+x;for(let Q=0;Q<D;Q++){let ie=h?I(E[Q],K[Q],se):E[Q];M?(y.copy(T.normals[0]).multiplyScalar(ie.x),v.copy(T.binormals[0]).multiplyScalar(ie.y),S.copy(b[0]).add(y).add(v),W(S.x,S.y,S.z)):W(ie.x,ie.y,0)}for(let Q=1;Q<=f;Q++)for(let ie=0;ie<D;ie++){let Ie=h?I(E[ie],K[ie],se):E[ie];M?(y.copy(T.normals[Q]).multiplyScalar(Ie.x),v.copy(T.binormals[Q]).multiplyScalar(Ie.y),S.copy(b[Q]).add(y).add(v),W(S.x,S.y,S.z)):W(Ie.x,Ie.y,u/f*Q)}for(let Q=m-1;Q>=0;Q--){let ie=Q/m,Ie=d*Math.cos(ie*Math.PI/2),Ae=p*Math.sin(ie*Math.PI/2)+x;for(let Me=0,be=F.length;Me<be;Me++){let $=I(F[Me],O[Me],Ae);W($.x,$.y,u+Ie)}for(let Me=0,be=w.length;Me<be;Me++){let $=w[Me];B=k[Me];for(let Ce=0,Ue=$.length;Ce<Ue;Ce++){let de=I($[Ce],B[Ce],Ae);M?W(de.x,de.y+b[f-1].y,b[f-1].x+Ie):W(de.x,de.y,u+Ie)}}}ye(),q();function ye(){let Q=r.length/3;if(h){let ie=0,Ie=D*ie;for(let Ae=0;Ae<Y;Ae++){let Me=te[Ae];j(Me[2]+Ie,Me[1]+Ie,Me[0]+Ie)}ie=f+m*2,Ie=D*ie;for(let Ae=0;Ae<Y;Ae++){let Me=te[Ae];j(Me[0]+Ie,Me[1]+Ie,Me[2]+Ie)}}else{for(let ie=0;ie<Y;ie++){let Ie=te[ie];j(Ie[2],Ie[1],Ie[0])}for(let ie=0;ie<Y;ie++){let Ie=te[ie];j(Ie[0]+D*f,Ie[1]+D*f,Ie[2]+D*f)}}n.addGroup(Q,r.length/3-Q,0)}function q(){let Q=r.length/3,ie=0;H(F,ie),ie+=F.length;for(let Ie=0,Ae=w.length;Ie<Ae;Ie++){let Me=w[Ie];H(Me,ie),ie+=Me.length}n.addGroup(Q,r.length/3-Q,1)}function H(Q,ie){let Ie=Q.length;for(;--Ie>=0;){let Ae=Ie,Me=Ie-1;Me<0&&(Me=Q.length-1);for(let be=0,$=f+m*2;be<$;be++){let Ce=D*be,Ue=D*(be+1),de=ie+Ae+Ce,z=ie+Me+Ce,ke=ie+Me+Ue,Pe=ie+Ae+Ue;re(de,z,ke,Pe)}}}function W(Q,ie,Ie){l.push(Q),l.push(ie),l.push(Ie)}function j(Q,ie,Ie){fe(Q),fe(ie),fe(Ie);let Ae=r.length/3,Me=_.generateTopUV(n,r,Ae-3,Ae-2,Ae-1);Ee(Me[0]),Ee(Me[1]),Ee(Me[2])}function re(Q,ie,Ie,Ae){fe(Q),fe(ie),fe(Ae),fe(ie),fe(Ie),fe(Ae);let Me=r.length/3,be=_.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);Ee(be[0]),Ee(be[1]),Ee(be[3]),Ee(be[1]),Ee(be[2]),Ee(be[3])}function fe(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Ee(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new dl[r.type]().fromJSON(r)),new i(n,e.options)}},l1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],f=e[r*3+1];return[new Ne(s,o),new Ne(a,l),new Ne(c,f)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-u),new Ne(h,1-p),new Ne(x,1-g)]:[new Ne(a,1-l),new Ne(f,1-u),new Ne(d,1-p),new Ne(m,1-g)]}};function c1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kt=class i extends rt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Mt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],f=1/t,u=new G,h=new Ne,d=new G,p=new G,x=new G,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let b=n+_*f*r,M=Math.sin(b),T=Math.cos(b);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*M,u.y=e[v].y,u.z=e[v].x*T,o.push(u.x,u.y,u.z),h.x=_/t,h.y=v/(e.length-1),a.push(h.x,h.y);let y=l[3*v+0]*M,S=l[3*v+1],A=l[3*v+0]*T;c.push(y,S,A)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let M=b+_*e.length,T=M,v=M+e.length,y=M+e.length+1,S=M+1;s.push(T,v,S),s.push(y,S,v)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ct=class i extends rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,f=l+1,u=e/a,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let _=g*h-o;for(let b=0;b<c;b++){let M=b*u-s;p.push(M,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let b=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),v=_+1+c*g;d.push(b,M,v),d.push(M,T,v)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hr=class i extends rt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],f=[],u=e,h=(t-e)/r,d=new G,p=new Ne;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let g=s+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,f.push(p.x,p.y)}u+=h}for(let x=0;x<r;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,b=_,M=_+n+1,T=_+n+2,v=_+1;a.push(b,M,v),a.push(M,T,v)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Uo=class i extends rt{constructor(e=new Qn([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function c(f){let u=r.length/3,h=f.extractPoints(t),d=h.shape,p=h.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ii.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Ii.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],b=_[0]+u,M=_[1]+u,T=_[2]+u;n.push(b,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return f1(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function f1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Yn=class i extends rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new G,h=new G,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,M=o+b*a,T=e*Math.cos(M),v=Math.sqrt(e*e-T*T),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let A=S/t,E=r+A*s;u.x=-v*Math.cos(E),u.y=T,u.z=v*Math.sin(E),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(A+y,1-b),_.push(c++)}f.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let b=f[g][_+1],M=f[g][_],T=f[g+1][_],v=f[g+1][_+1];(g!==0||o>0)&&d.push(b,M,v),(g!==n-1||l<Math.PI)&&d.push(M,T,v)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class i extends rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],f=[],u=[],h=new G,d=new G,p=new G;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=r;g++){let _=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),f.push(p.x,p.y,p.z),u.push(g/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,b=(r+1)*(x-1)+m,M=(r+1)*x+m;l.push(g,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pn=class i extends rt{constructor(e=new Or(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Ne,f=new G,u=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function x(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),_(),g()}function m(b){f=e.getPointAt(b/t,f);let M=o.normals[b],T=o.binormals[b];for(let v=0;v<=r;v++){let y=v/r*Math.PI*2,S=Math.sin(y),A=-Math.cos(y);l.x=A*M.x+S*T.x,l.y=A*M.y+S*T.y,l.z=A*M.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=r;M++){let T=(r+1)*(b-1)+(M-1),v=(r+1)*b+(M-1),y=(r+1)*b+M,S=(r+1)*(b-1)+M;p.push(T,v,S),p.push(v,y,S)}}function _(){for(let b=0;b<=t;b++)for(let M=0;M<=r;M++)c.x=b/t,c.y=M/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fo=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new G,s=new G;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){let u=l[c],h=u.start,d=u.count;for(let p=h,x=h+d;p<x;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),_=a.getX(p+(m+1)%3);r.fromBufferAttribute(o,g),s.fromBufferAttribute(o,_),m0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let f=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,f),s.fromBufferAttribute(o,u),m0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function m0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function Yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(g0(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(g0(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Yr(i[t]);for(let r in n)e[r]=n[r]}return e}function g0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var dh={clone:Yr,merge:Vn},h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=u1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new G().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ds=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:s=e,a=2*t-n;break;case uf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:o=e,l=2*n-t;break;case uf:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let T=0;T!==a;++T)s[T]=g*o[f+T]+_*o[c+T]+b*o[l+T]+M*o[u+T];return s}},vl=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},yl=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends dr{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*h+p*2,_=u[g],b=u[g+1],M=e*h+p*2,T=f[M],v=f[M+1],y=m1(n,t,_,T,r);s[p]=ph(y,x,b,v,m)}return s}};function ph(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function p1(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function m1(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=ph(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=p1(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var li=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ga(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case lf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return lf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ga(this.settings)&&(x0(this.settings.inTangents,e),x0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ga(this.settings)&&(v0(this.settings.inTangents,e),v0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&em(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ga(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function x0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function v0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=tl;var pr=class extends li{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=ho;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};Ml.prototype.ValueTypeName="color";var Sl=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName="number";var bl=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let f=c+a;c!==f;c+=4)zt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Oo=class extends li{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends li{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ho;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName="vector";var Xa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(y0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!y0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function y0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var El=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mh=new El,Ns=class{constructor(e){this.manager=e!==void 0?e:mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,wl=class extends Ns{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Xa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=gs.get(o);u===void 0&&(u=[],gs.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Ss("img");function l(){f(),t&&t(this);let u=gs.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}gs.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),Xa.remove(`image:${e}`);let h=gs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}gs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xa.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fi=class extends Ns{constructor(e){super(e)}load(e,t,n,r){let s=new sn,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Us=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bi=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},af=new tt,_0=new G,M0=new G,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),M0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(M0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new G,Ha=new zt,Ci=new G,ko=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Va,Ha,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new G,S0=new Ne,b0=new Ne,an=class extends ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,S0,b0),t.subVectors(b0,S0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gf=class extends zo{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Us{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gr=class extends ko{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends zo{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xs=-90,vs=1,xr=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an(xs,vs,e,t);r.layers=this.layers,this.add(r);let s=new an(xs,vs,e,t);s.layers=this.layers,this.add(s);let o=new an(xs,vs,e,t);o.layers=this.layers,this.add(o);let a=new an(xs,vs,e,t);a.layers=this.layers,this.add(a);let l=new an(xs,vs,e,t);l.layers=this.layers,this.add(l);let c=new an(xs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Al=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jf="\\[\\]\\.:\\/",g1=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",x1="[^"+jf.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",Qf),y1=/(WCOD+)?/.source.replace("WCOD",x1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),M1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),S1=new RegExp("^"+v1+y1+_1+M1+"$"),b1=["material","materials","bones","map"],vf=class{constructor(e,t,n){let r=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g1,"")}static parseTrackName(e){let t=S1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);b1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=vf;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var T0=new tt,Go=class{constructor(e,t,n=0,r=1/0){this.ray=new Ei(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return T0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(e,t=!0,n=[]){return yf(e,this,n,t),n.sort(E0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)yf(e[r],this,n,t);return n.sort(E0),n}};function E0(i,e){return i.distance-e.distance}function yf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)yf(s[o],e,t,!0)}}var _f=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function eu(i,e,t,n){let r=T1(n);switch(t){case Of:return i*e;case Oi:return i*e/r.components*r.byteLength;case Nl:return i*e/r.components*r.byteLength;case yr:return i*e*2/r.components*r.byteLength;case Ul:return i*e*2/r.components*r.byteLength;case zf:return i*e*3/r.components*r.byteLength;case Gn:return i*e*4/r.components*r.byteLength;case Fl:return i*e*4/r.components*r.byteLength;case qo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Vl:case Wl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Ko:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(i){switch(i){case ei:case Nf:return{byteLength:1,components:1};case zs:case Uf:case un:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Ai:case Pl:case xi:return{byteLength:4,components:1};case Ff:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bh(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function C1(i){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var I1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,e2=`vec3 transformedNormal = objectNormal;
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
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s2="gl_FragColor = linearToOutputTexel( gl_FragColor );",o2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g2=`#ifdef USE_GRADIENTMAP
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
}`,x2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M2=`#ifdef USE_ENVMAP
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
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w2=`PhysicalMaterial material;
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
#endif`,A2=`uniform sampler2D dfgLUT;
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
}`,R2=`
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
#endif`,C2=`#if defined( RE_IndirectDiffuse )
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z2=`#if defined( USE_POINTS_UV )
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
#endif`,k2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H2=`#if defined( USE_MORPHCOLORS )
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
#endif`,W2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`#ifdef USE_MORPHTARGETS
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
#endif`,X2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j2=`#ifdef USE_NORMALMAP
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
#endif`,Q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:I1,alphahash_pars_fragment:P1,alphamap_fragment:L1,alphamap_pars_fragment:D1,alphatest_fragment:N1,alphatest_pars_fragment:U1,aomap_fragment:F1,aomap_pars_fragment:B1,batching_pars_vertex:O1,batching_vertex:z1,begin_vertex:k1,beginnormal_vertex:G1,bsdfs:V1,iridescence_fragment:H1,bumpmap_pars_fragment:W1,clipping_planes_fragment:q1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:Z1,color_fragment:K1,color_pars_fragment:$1,color_pars_vertex:J1,color_vertex:j1,common:Q1,defaultnormal_vertex:e2,displacementmap_pars_vertex:t2,displacementmap_vertex:n2,emissivemap_fragment:i2,emissivemap_pars_fragment:r2,colorspace_fragment:s2,colorspace_pars_fragment:o2,envmap_fragment:a2,envmap_common_pars_fragment:l2,envmap_pars_fragment:c2,envmap_pars_vertex:f2,envmap_physical_pars_fragment:M2,envmap_vertex:u2,fog_vertex:h2,fog_pars_vertex:d2,fog_fragment:p2,fog_pars_fragment:m2,gradientmap_pars_fragment:g2,lightmap_pars_fragment:x2,lights_lambert_fragment:v2,lights_lambert_pars_fragment:y2,lights_pars_begin:_2,lights_toon_fragment:S2,lights_toon_pars_fragment:b2,lights_phong_fragment:T2,lights_phong_pars_fragment:E2,lights_physical_fragment:w2,lights_physical_pars_fragment:A2,lights_fragment_begin:R2,lights_fragment_maps:C2,lights_fragment_end:I2,lightprobes_pars_fragment:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:D2,logdepthbuf_pars_vertex:N2,logdepthbuf_vertex:U2,map_fragment:F2,map_pars_fragment:B2,map_particle_fragment:O2,map_particle_pars_fragment:z2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:G2,morphinstance_vertex:V2,morphcolor_vertex:H2,morphnormal_vertex:W2,morphtarget_pars_vertex:q2,morphtarget_vertex:X2,normal_fragment_begin:Y2,normal_fragment_maps:Z2,normal_pars_fragment:K2,normal_pars_vertex:$2,normal_vertex:J2,normalmap_pars_fragment:j2,clearcoat_normal_fragment_begin:Q2,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:rg,premultiplied_alpha_fragment:sg,project_vertex:og,dithering_fragment:ag,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:hg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:vg,specularmap_fragment:yg,specularmap_pars_fragment:_g,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:bg,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Bg,distance_frag:Og,equirect_vert:zg,equirect_frag:kg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:Kg,meshnormal_frag:$g,meshphong_vert:Jg,meshphong_frag:jg,meshphysical_vert:Qg,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:rx,shadow_vert:sx,shadow_frag:ox,sprite_vert:ax,sprite_frag:lx},je={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ki={basic:{uniforms:Vn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Vn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Vn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Vn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Vn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new ht(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Vn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Vn([je.points,je.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Vn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Vn([je.common,je.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Vn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Vn([je.sprite,je.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Vn([je.common,je.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Vn([je.lights,je.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};ki.physical={uniforms:Vn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var mc={r:0,b:0,g:0},cx=new tt,Oh=new mt;Oh.set(-1,0,0,0,1,0,0,0,1);function fx(i,e,t,n,r,s){let o=new ht(0),a=r===!0?0:1,l,c,f=null,u=0,h=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let M=_.backgroundBlurriness>0;b=e.get(b,M)}return b}function p(_){let b=!1,M=d(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,b){let M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new lt(new Zt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Yr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oh),c.material.toneMapped=At.getTransfer(M.colorSpace)!==Vt,(f!==M||u!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new Ct(2,2),new en({name:"BackgroundMaterial",uniforms:Yr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=At.getTransfer(M.colorSpace)!==Vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(mc,Jf(i)),t.buffers.color.setClear(mc.r,mc.g,mc.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(w,C,N,P,F){let I=!1,D=u(w,P,N,C);s!==D&&(s=D,c(s.object)),I=d(w,P,N,F),I&&p(w,P,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(w,C,N,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function u(w,C,N,P){let F=P.wireframe===!0,I=n[C.id];I===void 0&&(I={},n[C.id]=I);let D=w.isInstancedMesh===!0?w.id:0,V=I[D];V===void 0&&(V={},I[D]=V);let O=V[N.id];O===void 0&&(O={},V[N.id]=O);let k=O[F];return k===void 0&&(k=h(l()),O[F]=k),k}function h(w){let C=[],N=[],P=[];for(let F=0;F<t;F++)C[F]=0,N[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,C,N,P){let F=s.attributes,I=C.attributes,D=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let B=F[O],K=I[O];if(K===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),B===void 0||B.attribute!==K||K&&B.data!==K.data)return!0;D++}return s.attributesNum!==D||s.index!==P}function p(w,C,N,P){let F={},I=C.attributes,D=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let B=I[O];B===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let K={};K.attribute=B,B&&B.data&&(K.data=B.data),F[O]=K,D++}s.attributes=F,s.attributesNum=D,s.index=P}function x(){let w=s.newAttributes;for(let C=0,N=w.length;C<N;C++)w[C]=0}function m(w){g(w,0)}function g(w,C){let N=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;N[w]=1,P[w]===0&&(i.enableVertexAttribArray(w),P[w]=1),F[w]!==C&&(i.vertexAttribDivisor(w,C),F[w]=C)}function _(){let w=s.newAttributes,C=s.enabledAttributes;for(let N=0,P=C.length;N<P;N++)C[N]!==w[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function b(w,C,N,P,F,I,D){D===!0?i.vertexAttribIPointer(w,C,N,F,I):i.vertexAttribPointer(w,C,N,P,F,I)}function M(w,C,N,P){x();let F=P.attributes,I=N.getAttributes(),D=C.defaultAttributeValues;for(let V in I){let O=I[V];if(O.location>=0){let k=F[V];if(k===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){let B=k.normalized,K=k.itemSize,te=e.get(k);if(te===void 0)continue;let Y=te.buffer,se=te.type,ye=te.bytesPerElement,q=se===i.INT||se===i.UNSIGNED_INT||k.gpuType===Pl;if(k.isInterleavedBufferAttribute){let H=k.data,W=H.isInterleavedBuffer===!0?H.stride:H.itemSize,j=k.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)g(O.location+re,H.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let re=0;re<O.locationSize;re++)m(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let re=0;re<O.locationSize;re++)b(O.location+re,K/O.locationSize,se,B,W*ye,(j+K/O.locationSize*re)*ye,q)}else{if(k.isInstancedBufferAttribute){for(let H=0;H<O.locationSize;H++)g(O.location+H,k.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let H=0;H<O.locationSize;H++)m(O.location+H);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let H=0;H<O.locationSize;H++)b(O.location+H,K/O.locationSize,se,B,K*ye,K/O.locationSize*H*ye,q)}}else if(D!==void 0){let B=D[V];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(O.location,B);break;case 3:i.vertexAttrib3fv(O.location,B);break;case 4:i.vertexAttrib4fv(O.location,B);break;default:i.vertexAttrib1fv(O.location,B)}}}}_()}function T(){A();for(let w in n){let C=n[w];for(let N in C){let P=C[N];for(let F in P){let I=P[F];for(let D in I)f(I[D].object),delete I[D];delete P[F]}}delete n[w]}}function v(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let N in C){let P=C[N];for(let F in P){let I=P[F];for(let D in I)f(I[D].object),delete I[D];delete P[F]}}delete n[w.id]}function y(w){for(let C in n){let N=n[C];for(let P in N){let F=N[P];if(F[w.id]===void 0)continue;let I=F[w.id];for(let D in I)f(I[D].object),delete I[D];delete F[w.id]}}}function S(w){for(let C in n){let N=n[C],P=w.isInstancedMesh===!0?w.id:0,F=N[P];if(F!==void 0){for(let I in F){let D=F[I];for(let V in D)f(D[V].object),delete D[V];delete F[I]}delete N[P],Object.keys(N).length===0&&delete n[C]}}}function A(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function hx(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function dx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Gn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ei&&y!==xi&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:v}}function px(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Xn,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!r||p===null||p.length===0||s&&!m)s?f(null):c();else{let _=s?0:n,b=_*4,M=g.clippingState||null;l.value=M,M=f(p,h,b,d);for(let T=0;T!==b;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Zr=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ur(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zt(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Qi});s.uniforms.tEquirect.value=t;let o=new lt(r,s),a=t.minFilter;return t.minFilter===Jt&&(t.minFilter=Ot),new xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},gh=256,mx=3,gx=20,zh=256,kh=16,xx=3,vx=new G,yx=new ht,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new lt(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=vx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yx));let m=new xr(n,r,f);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gh,Yf(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===Os?this._setSize(e.image.length===0?gh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-mx;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qr||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=Mx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/kh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-xx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(zh*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function xh(i,e,t){return new Zr(i,{minFilter:Jt,generateMipmaps:e,type:un,colorSpace:po,depthBuffer:t})}function Qo(i,e,t){return new en({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Zn,blending:Qi,depthTest:!1,depthWrite:!1})}function _x(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zh}u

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
	`)}function Mx(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function Sx(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gx}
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
	`)}function vh(){return Qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yh(){return Qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Rl||d===Cl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Zr(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Rl||d===Cl,x=d===qr||d===Os;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,d){return d===Rl?h.mapping=qr:d===Cl&&(h.mapping=Os),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Tx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Dr("WebGLRenderer: "+n+" extension not supported."),r}}}function Ex(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Mo:_o,M=new b(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,A=0;S<_;S+=3){let E=y[S+0],w=y[S+1],C=y[S+2];T[A++]=E,T[A++]=w,T[A++]=w,T[A++]=C,T[A++]=C,T[A++]=E}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let A=y+0,E=y+1,w=y+2;T[S++]=A,T[S++]=E,T[S++]=E,T[S++]=w,T[S++]=w,T[S++]=A}}M.version=g;let v=s.get(p);v&&e.remove(v),s.set(p,M)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function wx(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){i.drawElements(n,h,s,u*o),t.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,u*o,d),t.update(h,n,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Rx(i,e,t){let n=new WeakMap,r=new Nt;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let A=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*T*4*u),y=new xo(v,M,T,u);y.type=xi,y.needsUpdate=!0;let S=b*4;for(let E=0;E<u;E++){let w=m[E],C=g[E],N=_[E],P=M*T*4*E;for(let F=0;F<w.count;F++){let I=F*S;d===!0&&(r.fromBufferAttribute(w,F),v[P+I+0]=r.x,v[P+I+1]=r.y,v[P+I+2]=r.z,v[P+I+3]=0),p===!0&&(r.fromBufferAttribute(C,F),v[P+I+4]=r.x,v[P+I+5]=r.y,v[P+I+6]=r.z,v[P+I+7]=0),x===!0&&(r.fromBufferAttribute(N,F),v[P+I+8]=r.x,v[P+I+9]=r.y,v[P+I+10]=r.z,v[P+I+11]=N.itemSize===4?r.w:1)}}h={count:u,texture:y,size:new Ne(M,T)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Cx(i,e,t,n,r){let s=new WeakMap;function o(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Ix={[Af]:"LINEAR_TONE_MAPPING",[Rf]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,r,s){let o=new yn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new rt;f.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new lt(f,u),d=new Gr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,b=[],M=!1;this.setSize=function(T,v){o.setSize(T,v),a!==null&&a.setSize(T,v),l!==null&&l.setSize(T,v);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(T,v)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,y=o.height;b.length>0&&a===null&&(a=new yn(v,y,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new yn(v,y,{type:un,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&b.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ji(v,y),s===!0&&(c.format=er,c.type=Xr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<b.length;A++){let E=b[A];E.setSize&&E.setSize(v,y),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,v){if(m||T.toneMapping===gi&&b.length===0)return!1;if(_=v,v!==null){let y=v.width,S=v.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(T,v){T.toneMapping=g,m=!0;let y=o,S=a;for(let A=0;A<b.length;A++){let E=b[A];E.enabled!==!1&&(E.render(T,S,y,v),E.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},At.getTransfer(p)===Vt&&(u.defines.SRGB_TRANSFER="");let A=Ix[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(_),T.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Gh=new sn,Vh=new ji(1,1),Hh=new Eo(1),Wh=new xo,qh=new rl,Xh=new Ur,_h=[],Mh=[],Sh=new Float32Array(16),bh=new Float32Array(9),Th=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=_h[r];if(s===void 0&&(s=new Float32Array(r),_h[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),Mn(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),Mn(t,n)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Mn(t,n)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=Hf,i.needsUpdate=!0),i}function Yx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=vc(Vh):s=Gh,t.setTexture2D(e||s,r)}function Zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qh,r)}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=vc(Hh):s=Xh,t.setTextureCube(e||s,r)}function $x(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wh,r)}function Jx(i){switch(i){case 5126:return Lx;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Bx;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Wx;case 36295:return qx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return $x}}function jx(i,e){i.uniform1fv(this.addr,e)}function Qx(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rv(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sv(i,e){i.uniform1iv(this.addr,e)}function ov(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function fv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function hv(i,e){i.uniform4uiv(this.addr,e)}function dv(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=vc(Vh):o=Gh;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function pv(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||qh,s[o])}function mv(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vc(Hh):o=Xh;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function gv(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wh,s[o])}function xv(i){switch(i){case 5126:return jx;case 35664:return Qx;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return rv;case 5124:case 35670:return sv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return fv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Eh(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,r=n.length;for(tu.lastIndex=0;;){let s=tu.exec(n),o=tu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Eh(t,c===void 0?new iu(a,i,e):new ru(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new su(a),Eh(t,u)),t=u}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function wh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yv=37297,_v=0;function Mv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ah=new mt;function Sv(i){At._getMatrix(Ah,At.workingColorSpace,i);let e=`mat3( ${Ah.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mv(i.getShaderSource(e),a)}else return s}function bv(i,e){let t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tv={[Af]:"Linear",[Rf]:"Reinhard",[Cf]:"Cineon",[Ho]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[If]:"Custom"};function Ev(i,e){let t=Tv[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new G;function wv(){At.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Rv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function Ch(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ih(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(Iv,Pv)}function Pv(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ou(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(i){return i.replace(Lv,Dv)}function Dv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Nv={[Hr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[Os]:"ENVMAP_MODE_REFRACTION"};function Bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[wf]:"ENVMAP_BLENDING_MULTIPLY",[Y0]:"ENVMAP_BLENDING_MIX",[Z0]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Uv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Bv(t),u=zv(t),h=Av(t),d=Rv(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(x=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?bt.tonemapping_pars_fragment:"",t.toneMapping!==gi?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=ou(o),o=Ch(o,t),o=Ih(o,t),a=ou(a),a=Ch(a,t),a=Ih(a,t),o=Ph(o),a=Ph(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,b=g+m+a,M=wh(r,r.VERTEX_SHADER,_),T=wh(r,r.FRAGMENT_SHADER,b);r.attachShader(p,M),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function v(E){if(i.debug.checkShaderErrors){let w=r.getProgramInfoLog(p)||"",C=r.getShaderInfoLog(M)||"",N=r.getShaderInfoLog(T)||"",P=w.trim(),F=C.trim(),I=N.trim(),D=!0,V=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,M,T);else{let O=Rh(r,M,"vertex"),k=Rh(r,T,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+O+`
`+k)}else P!==""?ft("WebGLProgram: Program Info Log:",P):(F===""||I==="")&&(V=!1);V&&(E.diagnostics={runnable:D,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:I,prefix:m}})}r.deleteShader(M),r.deleteShader(T),y=new ks(r,p),S=Cv(r,p)}let y;this.getUniforms=function(){return y===void 0&&v(this),y};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(p,yv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var Gv=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=Gv++,this.code=e,this.usedTimes=0}};function Vv(i){return i===yr||i===Ko||i===$o}function Hv(i,e,t,n,r,s){let o=new ws,a=new au,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,A,E,w,C){let N=E.fog,P=w.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||F,I),V=h[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&ft("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=k!==void 0?k.length:0,K=0;P.morphAttributes.position!==void 0&&(K=1),P.morphAttributes.normal!==void 0&&(K=2),P.morphAttributes.color!==void 0&&(K=3);let te,Y,se,ye;if(V){let Ze=ki[V];te=Ze.vertexShader,Y=Ze.fragmentShader}else{te=y.vertexShader,Y=y.fragmentShader;let Ze=a.getVertexShaderStage(y),St=a.getFragmentShaderStage(y);a.update(y,Ze,St),se=Ze.id,ye=St.id}let q=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),W=w.isInstancedMesh===!0,j=w.isBatchedMesh===!0,re=!!y.map,fe=!!y.matcap,Ee=!!D,Q=Ee&&D.isPMREMTexture===!0,ie=!!y.aoMap,Ie=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,Me=!!y.normalMap,be=!!y.displacementMap,$=!!y.emissiveMap,Ce=!!y.metalnessMap,Ue=!!y.roughnessMap,de=y.anisotropy>0,z=y.clearcoat>0,ke=y.diffuseRoughness>0,Pe=y.dispersion>0,Be=y.retroreflectivity>0,he=y.iridescence>0,ee=y.sheen>0,_e=y.transmission>0,Re=de&&!!y.anisotropyMap,U=z&&!!y.clearcoatMap,R=z&&!!y.clearcoatNormalMap,J=z&&!!y.clearcoatRoughnessMap,ge=ke&&!!y.diffuseRoughnessMap,ce=he&&!!y.iridescenceMap,Le=he&&!!y.iridescenceThicknessMap,ne=ee&&!!y.sheenColorMap,ae=ee&&!!y.sheenRoughnessMap,le=!!y.specularMap,we=!!y.specularColorMap,X=!!y.specularIntensityMap,Se=_e&&!!y.transmissionMap,ve=_e&&!!y.thicknessMap,ze=!!y.gradientMap,Fe=!!y.alphaMap,Ve=y.alphaTest>0,et=!!y.alphaHash,dt=!!y.extensions,Oe=gi;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let $e=Q?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,st={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:Y,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:j,batchingColor:j&&w._colorsTexture!==null,instancing:W,instancingColor:W&&w.instanceColor!==null,instancingMorph:W&&w.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:fe,envMap:Ee,envMapMode:Ee&&D.mapping,envMapPMREM:Q,envMapMaxLod:Q?$e.length-1:null,envMapSize:Q?$e[0].width:null,aoMap:ie,lightMap:Ie,bumpMap:Ae,normalMap:Me,displacementMap:be,emissiveMap:$,normalMapObjectSpace:Me&&y.normalMapType===J0,normalMapTangentSpace:Me&&y.normalMapType===dc,packedNormalMap:Me&&y.normalMapType===dc&&Vv(y.normalMap.format),metalnessMap:Ce,roughnessMap:Ue,anisotropy:de,anisotropyMap:Re,clearcoat:z,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:ke,diffuseRoughnessMap:ge,dispersion:Pe,retroreflection:Be,iridescence:he,iridescenceMap:ce,iridescenceThicknessMap:Le,sheen:ee,sheenColorMap:ne,sheenRoughnessMap:ae,specularMap:le,specularColorMap:we,specularIntensityMap:X,transmission:_e,transmissionMap:Se,thicknessMap:ve,gradientMap:ze,opaque:y.transparent===!1&&y.blending===Bs&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ve,alphaHash:et,combine:y.combine,mapUv:re&&d(y.map.channel),aoMapUv:ie&&d(y.aoMap.channel),lightMapUv:Ie&&d(y.lightMap.channel),bumpMapUv:Ae&&d(y.bumpMap.channel),normalMapUv:Me&&d(y.normalMap.channel),displacementMapUv:be&&d(y.displacementMap.channel),emissiveMapUv:$&&d(y.emissiveMap.channel),metalnessMapUv:Ce&&d(y.metalnessMap.channel),roughnessMapUv:Ue&&d(y.roughnessMap.channel),anisotropyMapUv:Re&&d(y.anisotropyMap.channel),clearcoatMapUv:U&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(y.sheenRoughnessMap.channel),specularMapUv:le&&d(y.specularMap.channel),specularColorMapUv:we&&d(y.specularColorMap.channel),specularIntensityMapUv:X&&d(y.specularIntensityMap.channel),transmissionMapUv:Se&&d(y.transmissionMap.channel),thicknessMapUv:ve&&d(y.thicknessMap.channel),alphaMapUv:Fe&&d(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Me||de),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(re||Fe),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(Ze=>Ze.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===Vt,decodeVideoTextureEmissive:$&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===Vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pt,flipSided:y.side===Zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=h[y.type],A;if(S){let E=ki[S];A=dh.clone(E.uniforms)}else A=y.uniforms;return A}function b(y,S){let A=f.get(S);return A!==void 0?++A.usedTimes:(A=new kv(i,S,y,r),c.push(A),f.set(S,A)),A}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:v}}function Wv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,m,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=a(h,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?r.push(b):t.push(b)}function c(h,d,p,x,m,g){let _=a(h,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function f(h,d){t.length>1&&t.sort(h||qv),n.length>1&&n.sort(d||Dh),r.length>1&&r.sort(d||Dh)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function Xv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Nh,i.set(n,[o])):r>=s.length?(o=new Nh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ht};break;case"SpotLight":t={position:new G,direction:new G,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kv=0;function $v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jv(i){let e=new Yv,t=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,s=new tt,o=new tt;function a(c){let f=0,u=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,b=0,M=0,T=0,v=0,y=0,S=0,A=0,E=0;c.sort($v);for(let C=0,N=c.length;C<N;C++){let P=c[C],F=P.color,I=P.intensity,D=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yr?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=F.r*I,u+=F.g*I,h+=F.b*I;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],I);E++}else if(P.isSunLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,B=t.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=B,n.sunShadowMap[p]=V;let K=k.getViewportCount();for(let te=0;te<K;te++)n.sunShadowMatrix[x+te]=k.getMatrix(te),n.sunShadowCascade[x+te]=k._cascadeData[te];x+=K,p++}n.sun[d]=O,d++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,B=t.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=O,m++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(F).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[_]=O;let k=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,k.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=k.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=V,y++}_++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(F).multiplyScalar(I),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=O,b++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let k=P.shadow,B=t.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=O,g++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(I),O.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[M]=O,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==v||w.numSpotShadows!==y||w.numSpotMaps!==S||w.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=v,w.numSpotShadows=y,w.numSpotMaps=S,w.numLightProbes=E,n.version=Kv++)}function l(c,f){let u=0,h=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Uh(i){let e=new Jv(i),t=[],n=[],r=[];function s(u){f.camera=u,t.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Uh(i),e.set(r,[a])):s>=o.length?(a=new Uh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e3=`uniform sampler2D shadow_pass;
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
}`,t3=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],n3=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Fh=new tt,Jo=new G,nu=new G;function i3(i,e,t){let n=new jn,r=new Ne,s=new Ne,o=new Nt,a=new Ds,l=new gl,c={},f=t.maxTextureSize,u={[vr]:Zn,[Zn]:vr,[Pt]:Pt},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Qv,fragmentShader:e3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new rt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(v,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===R0&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=v.length;P<F;P++){let I=v[P],D=I.shadow;if(D===void 0){ft("WebGLShadowMap:",I,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let V=D.getFrameExtents();r.multiply(V),s.copy(D.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/V.x),r.x=s.x*V.x,D.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/V.y),r.y=s.y*V.y,D.mapSize.y=s.y));let O=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||N===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Fs){if(I.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new yn(r.x,r.y,{format:yr,type:un,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),D.map.texture.name=I.name+".shadowMap",D.map.depthTexture=new ji(r.x,r.y,xi),D.map.depthTexture.name=I.name+".shadowMapDepth",D.map.depthTexture.format=Ji,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=En,D.map.depthTexture.magFilter=En}else I.isPointLight?(D.map=new Zr(r.x),D.map.depthTexture=new Eo(r.x,Ai)):(D.map=new yn(r.x,r.y),D.map.depthTexture=new ji(r.x,r.y,Ai)),D.map.depthTexture.name=I.name+".shadowMap",D.map.depthTexture.format=Ji,this.type===Hr?(D.map.depthTexture.compareFunction=O?Vf:Gf,D.map.depthTexture.minFilter=Ot,D.map.depthTexture.magFilter=Ot):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=En,D.map.depthTexture.magFilter=En);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);let k=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();I.isPointLight!==!0&&D.updateMatrices(I,S);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let K=0;K<k;K++){let te=D.getCamera(K);if(I.isPointLight){let Y=D.camera,se=D.matrix,ye=I.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),Jo.setFromMatrixPosition(I.matrixWorld),Y.position.copy(Jo),nu.copy(Y.position),nu.add(t3[K]),Y.up.copy(n3[K]),Y.lookAt(nu),Y.updateMatrixWorld(),se.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Fh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Fh,Y.coordinateSystem,Y.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,K),i.clear();else{K===0&&(i.setRenderTarget(D.map),i.clear());let Y=D.getViewport(K);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),C.viewport(o)}n=D.getFrustum(K),M(y,S,te,I,B,this.type)}D.isPointLightShadow!==!0&&this.type===Fs&&_(D,S),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,w)};function _(v,y){let S=e.update(x);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new yn(r.x,r.y,{format:yr,type:un}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(y,null,S,h,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(y,null,S,d,x,null)}function b(v,y,S,A){let E=null,w=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(w!==void 0)E=w;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=E.uuid,N=y.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let F=P[N];F===void 0&&(F=E.clone(),P[N]=F,y.addEventListener("dispose",T)),E=F}if(E.visible=y.visible,E.wireframe=y.wireframe,A===Fs?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=S}return E}function M(v,y,S,A,E,w){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===Fs)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let P=e.update(v),F=v.material;if(Array.isArray(F)){let I=P.groups;for(let D=0,V=I.length;D<V;D++){let O=I[D],k=F[O.materialIndex];if(k&&k.visible){let B=b(v,k,A,w);v.onBeforeShadow(i,v,y,S,P,B,O),i.renderBufferDirect(S,null,P,B,v,O),v.onAfterShadow(i,v,y,S,P,B,O)}}}else if(F.visible){let I=b(v,F,A,w);v.onBeforeShadow(i,v,y,S,P,I,null),i.renderBufferDirect(S,null,P,I,v,null),v.onAfterShadow(i,v,y,S,P,I,null)}}let N=v.children;for(let P=0,F=N.length;P<F;P++)M(N[P],y,S,A,E,w)}function T(v){v.target.removeEventListener("dispose",T);for(let S in c){let A=c[S],E=v.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function r3(i,e){function t(){let X=!1,Se=new Nt,ve=null,ze=new Nt(0,0,0,0);return{setMask:function(Fe){ve!==Fe&&!X&&(i.colorMask(Fe,Fe,Fe,Fe),ve=Fe)},setLocked:function(Fe){X=Fe},setClear:function(Fe,Ve,et,dt,Oe){Oe===!0&&(Fe*=dt,Ve*=dt,et*=dt),Se.set(Fe,Ve,et,dt),ze.equals(Se)===!1&&(i.clearColor(Fe,Ve,et,dt),ze.copy(Se))},reset:function(){X=!1,ve=null,ze.set(-1,0,0,0)}}}function n(){let X=!1,Se=!1,ve=null,ze=null,Fe=null;return{setReversed:function(Ve){if(Se!==Ve){let et=e.get("EXT_clip_control");Ve?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Se=Ve;let dt=Fe;Fe=null,this.setClear(dt)}},getReversed:function(){return Se},setTest:function(Ve){Ve?H(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ve){ve!==Ve&&!X&&(i.depthMask(Ve),ve=Ve)},setFunc:function(Ve){if(Se&&(Ve=ah[Ve]),ze!==Ve){switch(Ve){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=Ve}},setLocked:function(Ve){X=Ve},setClear:function(Ve){Fe!==Ve&&(Fe=Ve,Se&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){X=!1,ve=null,ze=null,Fe=null,Se=!1}}}function r(){let X=!1,Se=null,ve=null,ze=null,Fe=null,Ve=null,et=null,dt=null,Oe=null;return{setTest:function($e){X||($e?H(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function($e){Se!==$e&&!X&&(i.stencilMask($e),Se=$e)},setFunc:function($e,st,Ze){(ve!==$e||ze!==st||Fe!==Ze)&&(i.stencilFunc($e,st,Ze),ve=$e,ze=st,Fe=Ze)},setOp:function($e,st,Ze){(Ve!==$e||et!==st||dt!==Ze)&&(i.stencilOp($e,st,Ze),Ve=$e,et=st,dt=Ze)},setLocked:function($e){X=$e},setClear:function($e){Oe!==$e&&(i.clearStencil($e),Oe=$e)},reset:function(){X=!1,Se=null,ve=null,ze=null,Fe=null,Ve=null,et=null,dt=null,Oe=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,T=null,v=null,y=null,S=new ht(0,0,0),A=0,E=!1,w=null,C=null,N=null,P=null,F=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=V>=2);let k=null,B={},K=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Y=new Nt().fromArray(K),se=new Nt().fromArray(te);function ye(X,Se,ve,ze){let Fe=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(X,Ve),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ve;et++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Se+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ve}let q={};q[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(_s),Ae(!1),Me(Mf),H(i.CULL_FACE),ie(Qi);function H(X){f[X]!==!0&&(i.enable(X),f[X]=!0)}function W(X){f[X]!==!1&&(i.disable(X),f[X]=!1)}function j(X,Se){return h[X]!==Se?(i.bindFramebuffer(X,Se),h[X]=Se,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function re(X,Se){let ve=p,ze=!1;if(X){ve=d.get(Se),ve===void 0&&(ve=[],d.set(Se,ve));let Fe=X.textures;if(ve.length!==Fe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,et=Fe.length;Ve<et;Ve++)ve[Ve]=i.COLOR_ATTACHMENT0+Ve;ve.length=Fe.length,ze=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,ze=!0);ze&&i.drawBuffers(ve)}function fe(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let Ee={[Wr]:i.FUNC_ADD,[I0]:i.FUNC_SUBTRACT,[P0]:i.FUNC_REVERSE_SUBTRACT};Ee[L0]=i.MIN,Ee[D0]=i.MAX;let Q={[N0]:i.ZERO,[U0]:i.ONE,[F0]:i.SRC_COLOR,[Tf]:i.SRC_ALPHA,[V0]:i.SRC_ALPHA_SATURATE,[k0]:i.DST_COLOR,[O0]:i.DST_ALPHA,[B0]:i.ONE_MINUS_SRC_COLOR,[Ef]:i.ONE_MINUS_SRC_ALPHA,[G0]:i.ONE_MINUS_DST_COLOR,[z0]:i.ONE_MINUS_DST_ALPHA,[H0]:i.CONSTANT_COLOR,[W0]:i.ONE_MINUS_CONSTANT_COLOR,[q0]:i.CONSTANT_ALPHA,[X0]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(X,Se,ve,ze,Fe,Ve,et,dt,Oe,$e){if(X===Qi){m===!0&&(W(i.BLEND),m=!1);return}if(m===!1&&(H(i.BLEND),m=!0),X!==C0){if(X!==g||$e!==E){if((_!==Wr||T!==Wr)&&(i.blendEquation(i.FUNC_ADD),_=Wr,T=Wr),$e)switch(X){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",X);break}else switch(X){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sf:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",X);break}b=null,M=null,v=null,y=null,S.set(0,0,0),A=0,g=X,E=$e}return}Fe=Fe||Se,Ve=Ve||ve,et=et||ze,(Se!==_||Fe!==T)&&(i.blendEquationSeparate(Ee[Se],Ee[Fe]),_=Se,T=Fe),(ve!==b||ze!==M||Ve!==v||et!==y)&&(i.blendFuncSeparate(Q[ve],Q[ze],Q[Ve],Q[et]),b=ve,M=ze,v=Ve,y=et),(dt.equals(S)===!1||Oe!==A)&&(i.blendColor(dt.r,dt.g,dt.b,Oe),S.copy(dt),A=Oe),g=X,E=!1}function Ie(X,Se){X.side===Pt?W(i.CULL_FACE):H(i.CULL_FACE);let ve=X.side===Zn;Se&&(ve=!ve),Ae(ve),X.blending===Bs&&X.transparent===!1?ie(Qi):ie(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let ze=X.stencilWrite;a.setTest(ze),ze&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),$(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function Me(X){X!==w0?(H(i.CULL_FACE),X!==C&&(X===Mf?i.cullFace(i.BACK):X===A0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),C=X}function be(X){X!==N&&(D&&i.lineWidth(X),N=X)}function $(X,Se,ve){X?(H(i.POLYGON_OFFSET_FILL),(P!==Se||F!==ve)&&(P=Se,F=ve,o.getReversed()&&(Se=-Se,ve=-ve),i.polygonOffset(Se,ve))):W(i.POLYGON_OFFSET_FILL)}function Ce(X){X?H(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Ue(X){X===void 0&&(X=i.TEXTURE0+I-1),k!==X&&(i.activeTexture(X),k=X)}function de(X,Se,ve){ve===void 0&&(k===null?ve=i.TEXTURE0+I-1:ve=k);let ze=B[ve];ze===void 0&&(ze={type:void 0,texture:void 0},B[ve]=ze),(ze.type!==X||ze.texture!==Se)&&(k!==ve&&(i.activeTexture(ve),k=ve),i.bindTexture(X,Se||q[X]),ze.type=X,ze.texture=Se)}function z(){let X=B[k];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function Be(){try{i.texSubImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function he(){try{i.texSubImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function Re(){try{i.texStorage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function U(){try{i.texStorage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function R(){try{i.texImage2D(...arguments)}catch(X){gt("WebGLState:",X)}}function J(){try{i.texImage3D(...arguments)}catch(X){gt("WebGLState:",X)}}function ge(X){return u[X]!==void 0?u[X]:i.getParameter(X)}function ce(X,Se){u[X]!==Se&&(i.pixelStorei(X,Se),u[X]=Se)}function Le(X){Y.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Y.copy(X))}function ne(X){se.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function ae(X,Se){let ve=c.get(Se);ve===void 0&&(ve=new WeakMap,c.set(Se,ve));let ze=ve.get(X);ze===void 0&&(ze=i.getUniformBlockIndex(Se,X.name),i.uniformBlockBinding(Se,ze,ze),ve.set(X,ze))}function le(X,Se,ve){let Fe=c.get(Se).get(X);l[Fe]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,ve),l[Fe]=ve)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},k=null,B={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,T=null,v=null,y=null,S=new ht(0,0,0),A=0,E=!1,w=null,C=null,N=null,P=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:W,bindFramebuffer:j,drawBuffers:re,useProgram:fe,setBlending:ie,setMaterial:Ie,setFlipSided:Ae,setCullFace:Me,setLineWidth:be,setPolygonOffset:$,setScissorTest:Ce,activeTexture:Ue,bindTexture:de,unbindTexture:z,compressedTexImage2D:ke,compressedTexImage3D:Pe,texImage2D:R,texImage3D:J,pixelStorei:ce,getParameter:ge,updateUBOMapping:ae,uniformBlockBinding:le,texStorage2D:Re,texStorage3D:U,texSubImage2D:Be,texSubImage3D:he,compressedTexSubImage2D:ee,compressedTexSubImage3D:_e,scissor:Le,viewport:ne,reset:we}}function s3(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,R){return m?new OffscreenCanvas(U,R):Ss("canvas")}function _(U,R,J){let ge=1,ce=Re(U);if((ce.width>J||ce.height>J)&&(ge=J/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Le=Math.floor(ge*ce.width),ne=Math.floor(ge*ce.height);h===void 0&&(h=g(Le,ne));let ae=R?g(Le,ne):h;return ae.width=Le,ae.height=ne,ae.getContext("2d").drawImage(U,0,0,Le,ne),ft("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Le+"x"+ne+")."),ae}else return"data"in U&&ft("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),U;return U}function b(U){return U.generateMipmaps}function M(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(U,R,J,ge,ce,Le=!1){if(U!==null){if(i[U]!==void 0)return i[U];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ne;ge&&(ne=e.get("EXT_texture_norm16"),ne||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=R;if(R===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8),J===i.UNSIGNED_SHORT&&ne&&(ae=ne.R16_EXT),J===i.SHORT&&ne&&(ae=ne.R16_SNORM_EXT)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),R===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8),J===i.UNSIGNED_SHORT&&ne&&(ae=ne.RG16_EXT),J===i.SHORT&&ne&&(ae=ne.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),R===i.RGB&&(J===i.UNSIGNED_SHORT&&ne&&(ae=ne.RGB16_EXT),J===i.SHORT&&ne&&(ae=ne.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),R===i.RGBA){let le=Le?mo:At.getTransfer(ce);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=le===Vt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&ne&&(ae=ne.RGBA16_EXT),J===i.SHORT&&ne&&(ae=ne.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(U,R){let J;return U?R===null||R===Ai||R===Xr?J=i.DEPTH24_STENCIL8:R===xi?J=i.DEPTH32F_STENCIL8:R===zs&&(J=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ai||R===Xr?J=i.DEPTH_COMPONENT24:R===xi?J=i.DEPTH_COMPONENT32F:R===zs&&(J=i.DEPTH_COMPONENT16),J}function S(U,R){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==En&&U.minFilter!==Ot?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function A(U){let R=new WeakRef(U);n.get(U).__ref=R,p.add(R),x.register(U,R,R)}function E(U){let R=n.get(U).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function w(U){N(U.target)}function C(U){P(U.target)}function N(U){U.removeEventListener("dispose",w),E(U),I(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&u.delete(U)}function P(U){U.removeEventListener("dispose",C),E(U),V(U)}function F(){for(let U of p){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):N(R))}p.clear(),u.clear()}function I(U){let R=n.get(U);if(R.__webglInit===void 0)return;let J=U.source,ge=d.get(J);if(ge){let ce=ge[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&D(U),Object.keys(ge).length===0&&d.delete(J)}n.remove(U)}function D(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let J=U.source,ge=d.get(J);delete ge[R.__cacheKey],o.memory.textures--}function V(U){let R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&N(J),U.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(R.__webglFramebuffer[ce]))for(let Le=0;Le<R.__webglFramebuffer[ce].length;Le++)i.deleteFramebuffer(R.__webglFramebuffer[ce][Le]);else i.deleteFramebuffer(R.__webglFramebuffer[ce]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ce])}else{if(Array.isArray(R.__webglFramebuffer))for(let ce=0;ce<R.__webglFramebuffer.length;ce++)i.deleteFramebuffer(R.__webglFramebuffer[ce]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ce=0;ce<R.__webglColorRenderbuffer.length;ce++)R.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ce]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ge=U.textures;for(let ce=0,Le=ge.length;ce<Le;ce++){let ne=n.get(ge[ce]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(ge[ce])}n.remove(U)}let O=0;function k(){O=0}function B(){return O}function K(U){O=U}function te(){let U=O;return U>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,U}function Y(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function se(U,R){let J=n.get(U);if(U.isVideoTexture&&ee(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let ge=U.image;if(ge===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(J,U,R);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function ye(U,R){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Ie(J,U,R);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function q(U,R){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Ie(J,U,R);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function H(U,R){let J=n.get(U);if(U.version>0&&J.__version!==U.version){Ae(J,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}let W={[ln]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},j={[En]:i.NEAREST,[K0]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Jt]:i.LINEAR_MIPMAP_LINEAR},re={[Q0]:i.NEVER,[Hf]:i.ALWAYS,[eh]:i.LESS,[Gf]:i.LEQUAL,[th]:i.EQUAL,[Vf]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function fe(U,R){if(R.type===xi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ot||R.magFilter===Il||R.magFilter===Wo||R.magFilter===Jt||R.minFilter===Ot||R.minFilter===Il||R.minFilter===Wo||R.minFilter===Jt)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,W[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,W[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,W[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,j[R.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,j[R.minFilter]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===En||R.minFilter!==Wo&&R.minFilter!==Jt||R.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ee(U,R){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",w),A(R));let ge=R.source,ce=d.get(ge);ce===void 0&&(ce={},d.set(ge,ce));let Le=Y(R);if(Le!==U.__cacheKey){ce[Le]===void 0&&(ce[Le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ce[Le].usedTimes++;let ne=ce[U.__cacheKey];ne!==void 0&&(ce[U.__cacheKey].usedTimes--,ne.usedTimes===0&&D(R)),U.__cacheKey=Le,U.__webglTexture=ce[Le].texture}return J}function Q(U,R,J){return Math.floor(Math.floor(U/J)/R)}function ie(U,R,J,ge){let Le=U.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,J,ge,R.data);else{Le.sort((X,Se)=>X.start-Se.start);let ne=0;for(let X=1;X<Le.length;X++){let Se=Le[ne],ve=Le[X],ze=Se.start+Se.count,Fe=Q(ve.start,R.width,4),Ve=Q(Se.start,R.width,4);ve.start<=ze+1&&Fe===Ve&&Q(ve.start+ve.count-1,R.width,4)===Fe?Se.count=Math.max(Se.count,ve.start+ve.count-Se.start):(++ne,Le[ne]=ve)}Le.length=ne+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let X=0,Se=Le.length;X<Se;X++){let ve=Le[X],ze=Math.floor(ve.start/4),Fe=Math.ceil(ve.count/4),Ve=ze%R.width,et=Math.floor(ze/R.width),dt=Fe,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,et),t.texSubImage2D(i.TEXTURE_2D,0,Ve,et,dt,Oe,J,ge,R.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Ie(U,R,J){let ge=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ge=i.TEXTURE_3D);let ce=Ee(U,R),Le=R.source;t.bindTexture(ge,U.__webglTexture,i.TEXTURE0+J);let ne=n.get(Le);if(Le.version!==ne.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Oe=At.getPrimaries(At.workingColorSpace),$e=R.colorSpace===ci?null:At.getPrimaries(R.colorSpace),st=R.colorSpace===ci||Oe===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let le=_(R.image,!1,r.maxTextureSize);le=_e(R,le);let we=s.convert(R.format,R.colorSpace),X=s.convert(R.type),Se=v(R.internalFormat,we,X,R.normalized,R.colorSpace,R.isVideoTexture);fe(ge,R);let ve,ze=R.mipmaps,Fe=R.isVideoTexture!==!0,Ve=ne.__version===void 0||ce===!0,et=Le.dataReady,dt=S(R,le);if(R.isDepthTexture)Se=y(R.format===er,R.type),Ve&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Se,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Se,le.width,le.height,0,we,X,null));else if(R.isDataTexture)if(ze.length>0){Fe&&Ve&&t.texStorage2D(i.TEXTURE_2D,dt,Se,ze[0].width,ze[0].height);for(let Oe=0,$e=ze.length;Oe<$e;Oe++)ve=ze[Oe],Fe?et&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ve.width,ve.height,we,X,ve.data):t.texImage2D(i.TEXTURE_2D,Oe,Se,ve.width,ve.height,0,we,X,ve.data);R.generateMipmaps=!1}else Fe?(Ve&&t.texStorage2D(i.TEXTURE_2D,dt,Se,le.width,le.height),et&&ie(R,le,we,X)):t.texImage2D(i.TEXTURE_2D,0,Se,le.width,le.height,0,we,X,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Fe&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Se,ze[0].width,ze[0].height,le.depth);for(let Oe=0,$e=ze.length;Oe<$e;Oe++)if(ve=ze[Oe],R.format!==Gn)if(we!==null)if(Fe){if(et)if(R.layerUpdates.size>0){let st=eu(ve.width,ve.height,R.format,R.type);for(let Ze of R.layerUpdates){let St=ve.data.subarray(Ze*st/ve.data.BYTES_PER_ELEMENT,(Ze+1)*st/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,Ze,ve.width,ve.height,1,we,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ve.width,ve.height,le.depth,we,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,Se,ve.width,ve.height,le.depth,0,ve.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?et&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ve.width,ve.height,le.depth,we,X,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,Se,ve.width,ve.height,le.depth,0,we,X,ve.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Fe&&Ve&&t.texStorage2D(i.TEXTURE_2D,dt,Se,ze[0].width,ze[0].height);for(let Oe=0,$e=ze.length;Oe<$e;Oe++)ve=ze[Oe],R.format!==Gn?we!==null?Fe?et&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,ve.width,ve.height,we,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,Se,ve.width,ve.height,0,ve.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?et&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ve.width,ve.height,we,X,ve.data):t.texImage2D(i.TEXTURE_2D,Oe,Se,ve.width,ve.height,0,we,X,ve.data)}else if(R.isDataArrayTexture)if(Fe){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Se,le.width,le.height,le.depth),et)if(R.layerUpdates.size>0){let Oe=eu(le.width,le.height,R.format,R.type);for(let $e of R.layerUpdates){let st=le.data.subarray($e*Oe/le.data.BYTES_PER_ELEMENT,($e+1)*Oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,le.width,le.height,1,we,X,st)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,we,X,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,le.width,le.height,le.depth,0,we,X,le.data);else if(R.isData3DTexture)Fe?(Ve&&t.texStorage3D(i.TEXTURE_3D,dt,Se,le.width,le.height,le.depth),et&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,we,X,le.data)):t.texImage3D(i.TEXTURE_3D,0,Se,le.width,le.height,le.depth,0,we,X,le.data);else if(R.isFramebufferTexture){if(Ve)if(Fe)t.texStorage2D(i.TEXTURE_2D,dt,Se,le.width,le.height);else{let Oe=le.width,$e=le.height;for(let st=0;st<dt;st++)t.texImage2D(i.TEXTURE_2D,st,Se,Oe,$e,0,we,X,null),Oe>>=1,$e>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let Oe=i.canvas;if(Oe.hasAttribute("layoutsubtree")||Oe.setAttribute("layoutsubtree","true"),le.parentNode!==Oe){Oe.appendChild(le),u.add(R),Oe.onpaint=$e=>{let st=$e.changedElements;for(let Ze of u)st.includes(Ze.image)&&(Ze.needsUpdate=!0)},Oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let st=i.RGBA,Ze=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Ze,St,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Fe&&Ve){let Oe=Re(ze[0]);t.texStorage2D(i.TEXTURE_2D,dt,Se,Oe.width,Oe.height)}for(let Oe=0,$e=ze.length;Oe<$e;Oe++)ve=ze[Oe],Fe?et&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,we,X,ve):t.texImage2D(i.TEXTURE_2D,Oe,Se,we,X,ve);R.generateMipmaps=!1}else if(Fe){if(Ve){let Oe=Re(le);t.texStorage2D(i.TEXTURE_2D,dt,Se,Oe.width,Oe.height)}et&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,X,le)}else t.texImage2D(i.TEXTURE_2D,0,Se,we,X,le);b(R)&&R.mipmapsAutoUpdate===!0&&M(ge),ne.__version=Le.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ae(U,R,J){if(R.image.length!==6)return;let ge=Ee(U,R),ce=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let Le=n.get(ce);if(ce.version!==Le.__version||ge===!0){t.activeTexture(i.TEXTURE0+J);let ne=At.getPrimaries(At.workingColorSpace),ae=R.colorSpace===ci?null:At.getPrimaries(R.colorSpace),le=R.colorSpace===ci||ne===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let we=R.isCompressedTexture||R.image[0].isCompressedTexture,X=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let Ze=0;Ze<6;Ze++)!we&&!X?Se[Ze]=_(R.image[Ze],!0,r.maxCubemapSize):Se[Ze]=X?R.image[Ze].image:R.image[Ze],Se[Ze]=_e(R,Se[Ze]);let ve=Se[0],ze=s.convert(R.format,R.colorSpace),Fe=s.convert(R.type),Ve=v(R.internalFormat,ze,Fe,R.normalized,R.colorSpace),et=R.isVideoTexture!==!0,dt=Le.__version===void 0||ge===!0,Oe=ce.dataReady,$e=S(R,ve);fe(i.TEXTURE_CUBE_MAP,R);let st;if(R.isDepthTexture){if(Ve=y(R.format===er,R.type),dt)if(et)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ve,ve.width,ve.height);else for(let Ze=0;Ze<6;Ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ve,ve.width,ve.height,0,ze,Fe,null)}else if(we){et&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ve,ve.width,ve.height);for(let Ze=0;Ze<6;Ze++){st=Se[Ze].mipmaps;for(let St=0;St<st.length;St++){let tn=st[St];R.format!==Gn?ze!==null?et?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,0,0,tn.width,tn.height,ze,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,Ve,tn.width,tn.height,0,tn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,0,0,tn.width,tn.height,ze,Fe,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,Ve,tn.width,tn.height,0,ze,Fe,tn.data)}}}else{if(st=R.mipmaps,et&&dt){st.length>0&&$e++;let Ze=Re(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ve,Ze.width,Ze.height)}for(let Ze=0;Ze<6;Ze++)if(X){et?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Se[Ze].width,Se[Ze].height,ze,Fe,Se[Ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ve,Se[Ze].width,Se[Ze].height,0,ze,Fe,Se[Ze].data);for(let St=0;St<st.length;St++){let ri=st[St].image[Ze].image;et?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,0,0,ri.width,ri.height,ze,Fe,ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,Ve,ri.width,ri.height,0,ze,Fe,ri.data)}}else{et?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,ze,Fe,Se[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ve,ze,Fe,Se[Ze]);for(let St=0;St<st.length;St++){let tn=st[St];et?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,0,0,ze,Fe,tn.image[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,Ve,ze,Fe,tn.image[Ze])}}}b(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Le.__version=ce.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Me(U,R,J,ge,ce,Le){let ne=s.convert(J.format,J.colorSpace),ae=s.convert(J.type),le=v(J.internalFormat,ne,ae,J.normalized,J.colorSpace),we=n.get(R),X=n.get(J);if(X.__renderTarget=R,!we.__hasExternalTextures){let Se=Math.max(1,R.width>>Le),ve=Math.max(1,R.height>>Le);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Le,le,Se,ve,R.depth,0,ne,ae,null):t.texImage2D(ce,Le,le,Se,ve,0,ne,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),he(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ce,X.__webglTexture,0,Be(R)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ce,X.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(U,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let ge=R.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,Le=y(R.stencilBuffer,ce),ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(R),Le,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(R),Le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,U)}else{let ge=R.textures;for(let ce=0;ce<ge.length;ce++){let Le=ge[ce],ne=s.convert(Le.format,Le.colorSpace),ae=s.convert(Le.type),le=v(Le.internalFormat,ne,ae,Le.normalized,Le.colorSpace);he(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(R),le,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(R),le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(U,R,J){let ge=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(R.depthTexture);ce.__renderTarget=R;let Le=ge?R.depthTexture.image[0]:R.depthTexture.image;(!ce.__webglTexture||Le.width!==R.width||Le.height!==R.height)&&(Le.width=R.width,Le.height=R.height,R.depthTexture.needsUpdate=!0),ge?H(R.depthTexture,0):se(R.depthTexture,0);let ne=ce.__webglTexture,ae=Be(R),le=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,we=R.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ji)he(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,le,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,le,ne,0);else if(R.depthTexture.format===er)he(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,le,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,we,le,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(U){let R=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ge=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ge){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=ge}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let ge=0;ge<6;ge++)$(R.__webglFramebuffer[ge],U,ge);else U.texture.mipmaps.length>0?$(R.__webglFramebuffer[0],U,0):$(R.__webglFramebuffer,U,0);else if(J){R.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ge]),R.__webglDepthbuffer[ge]===void 0)R.__webglDepthbuffer[ge]=i.createRenderbuffer(),be(R.__webglDepthbuffer[ge],U,!1);else{let ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Le)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),be(R.__webglDepthbuffer,U,!1);else{let ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(U,R,J){let ge=n.get(U);R!==void 0&&Me(ge.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ce(U)}function de(U){let R=U.texture,J=n.get(U),ge=n.get(R);U.addEventListener("dispose",C),A(U);let ce=U.textures,Le=U.isWebGLCubeRenderTarget===!0,ne=ce.length>1;if(ne||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=R.version,o.memory.textures++),Le){J.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0){J.__webglFramebuffer[ae]=[];for(let le=0;le<R.mipmaps.length;le++)J.__webglFramebuffer[ae][le]=i.createFramebuffer()}else J.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let ae=0;ae<R.mipmaps.length;ae++)J.__webglFramebuffer[ae]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ne)for(let ae=0,le=ce.length;ae<le;ae++){let we=n.get(ce[ae]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&he(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ae=0;ae<ce.length;ae++){let le=ce[ae];J.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ae]);let we=s.convert(le.format,le.colorSpace),X=s.convert(le.type),Se=v(le.internalFormat,we,X,le.normalized,le.colorSpace,U.isXRRenderTarget===!0),ve=Be(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Se,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,J.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),be(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),fe(i.TEXTURE_CUBE_MAP,R);for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Me(J.__webglFramebuffer[ae][le],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else Me(J.__webglFramebuffer[ae],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let ae=0,le=ce.length;ae<le;ae++){let we=ce[ae],X=n.get(we),Se=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Se=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,X.__webglTexture),fe(Se,we),Me(J.__webglFramebuffer,U,we,i.COLOR_ATTACHMENT0+ae,Se,0),b(we)&&M(Se)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),fe(ae,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Me(J.__webglFramebuffer[le],U,R,i.COLOR_ATTACHMENT0,ae,le);else Me(J.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,ae,0);b(R)?M(ae):R.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ce(U)}function z(U){let R=U.textures;for(let J=0,ge=R.length;J<ge;J++){let ce=R[J];if(b(ce)&&ce.mipmapsAutoUpdate===!0){let Le=T(U),ne=n.get(ce).__webglTexture;t.bindTexture(Le,ne),M(Le),t.unbindTexture()}}}let ke=[];function Pe(U){if(U.samples>0){if(he(U)===!1){let R=U.textures,J=U.width,ge=U.height,ce=i.COLOR_BUFFER_BIT,Le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(U),ae=R.length>1;if(ae)for(let we=0;we<R.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let we=0;we<R.length;we++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[we]);let X=n.get(R[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,J,ge,0,0,J,ge,ce,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+we),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ke.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<R.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ne.__webglColorRenderbuffer[we]);let X=n.get(R[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Be(U){return Math.min(r.maxSamples,U.samples)}function he(U){let R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ee(U){let R=o.render.frame;f.get(U)!==R&&(f.set(U,R),U.update())}function _e(U,R){let J=U.colorSpace,ge=U.format,ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==po&&J!==ci&&(At.getTransfer(J)===Vt?(ge!==Gn||ce!==ei)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",J)),R}function Re(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=K,this.setTexture2D=se,this.setTexture2DArray=ye,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=de,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=he,this.dispose=F}function o3(i,e){function t(n,r=ci){let s,o=At.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nf)return i.BYTE;if(n===Uf)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Of)return i.ALPHA;if(n===zf)return i.RGB;if(n===Gn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Oi)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===yr)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===qo||n===Xo||n===Yo||n===Zo)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===Ol||n===zl||n===kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Ko||n===Xl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gl||n===Vl)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return s.COMPRESSED_R11_EAC;if(n===ql)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return s.COMPRESSED_RG11_EAC;if(n===Xl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Kl||n===$l||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===oc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ac)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===uc||n===$o||n===hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l3=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:a3,fragmentShader:l3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Pi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new cu,g={},_=t.getContextAttributes(),b=null,M=null,T=[],v=[],y=new Ne,S=null,A=null,E=new an;E.viewport=new Nt;let w=new an;w.viewport=new Nt;let C=[E,w],N=new Al,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=T[Y];return se===void 0&&(se=new As,T[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=T[Y];return se===void 0&&(se=new As,T[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=T[Y];return se===void 0&&(se=new As,T[Y]=se),se.getHandSpace()};function I(Y){let se=v.indexOf(Y.inputSource);if(se===-1)return;let ye=T[se];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",V);for(let Y=0;Y<T.length;Y++){let se=v[Y];se!==null&&(v[Y]=null,T[Y].disconnect(se))}P=null,F=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(b),d=null,h=null,u=null,r=null,M=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,q=null,H=null;_.depth&&(H=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?er:Ji,q=_.stencil?Xr:Ai);let W={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(W),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new yn(h.textureWidth,h.textureHeight,{format:Gn,type:ei,depthTexture:new ji(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let se=0;se<Y.removed.length;se++){let ye=Y.removed[se],q=v.indexOf(ye);q>=0&&(v[q]=null,T[q].disconnect(ye))}for(let se=0;se<Y.added.length;se++){let ye=Y.added[se],q=v.indexOf(ye);if(q===-1){for(let W=0;W<T.length;W++)if(W>=v.length){v.push(ye),q=W;break}else if(v[W]===null){v[W]=ye,q=W;break}if(q===-1)break}let H=T[q];H&&H.connect(ye)}}function O(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let se=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),N.near=w.near=E.near=se,N.far=w.far=E.far=ye,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=Y.layers.mask|6,E.layers.mask=N.layers.mask&-5,w.layers.mask=N.layers.mask&-3;let q=Y.parent,H=N.cameras;O(N,q);for(let W=0;W<H.length;W++)O(H[W],q);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),k(Y,N,q)};function k(Y,se,ye){ye===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let B=null;function K(Y,se){if(f=se.getViewerPose(c||o),p=se,f!==null){let ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let q=!1;ye.length!==N.cameras.length&&(N.cameras.length=0,q=!0);for(let re=0;re<ye.length;re++){let fe=ye[re],Ee=null;if(d!==null)Ee=d.getViewport(fe);else{let ie=u.getViewSubImage(h,fe);Ee=ie.viewport,re===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let Q=C[re];Q===void 0&&(Q=new an,Q.layers.enable(re),Q.viewport=new Nt,C[re]=Q),Q.matrix.fromArray(fe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(fe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),re===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),q===!0&&N.cameras.push(Q)}let H=r.enabledFeatures;if(H&&H.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let re=u.getDepthInformation(ye[0]);re&&re.isValid&&re.texture&&m.init(re,r.renderState)}if(H&&H.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let re=0;re<ye.length;re++){let fe=ye[re].camera;if(fe){let Ee=g[fe];Ee||(Ee=new wo,g[fe]=Ee);let Q=u.getCameraImage(fe);Ee.sourceTexture=Q}}}}for(let ye=0;ye<T.length;ye++){let q=v[ye],H=T[ye];q!==null&&H!==void 0&&H.update(q,se,c||o)}B&&B(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let te=new Bh;te.setAnimationLoop(K),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},c3=new tt,Yh=new mt;Yh.set(-1,0,0,0,1,0,0,0,1);function f3(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(c3.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function u3(i,e,t,n){let r={},s={};function o(_,b){let M=b.program;n.uniformBlockBinding(_,M,r[_.id])}function a(_,b){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(_,T);let v=e.render.frame;s[_.id]!==v&&(c(_),s[_.id]=v)}function l(_){let b=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=r[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,y=M.length;v<y;v++){let S=M[v];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)f(S[A],v,A,T);else f(S,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,M,T){if(h(_,b,M,T)===!0){let v=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let A=0;A<y.length;A++){let E=y[A],w=x(E,!0);u(E,_.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function u(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function h(_,b,M,T){let v=_.value,y=b+"_"+M;if(Array.isArray(v)){T[y]===void 0&&(T[y]=[]);let S=T[y],A=!1;for(let E=0;E<v.length;E++)d(v[E],S,E)===!0&&(A=!0);return A}return d(v,T,y)}function d(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let T=b[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let b=_.uniforms,M=0,T=16;for(let y=0,S=b.length;y<S;y++){let A=Array.isArray(b[y])?b[y]:[b[y]];for(let E=0,w=A.length;E<w;E++){let C=A[E],N=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(b[y])||Array.isArray(C.value),F=M;for(let D=0,V=N.length;D<V;D++){let O=N[D],k=x(O,P),B=M%T,K=B%k.boundary,te=B+K;M+=K,te!==0&&T-te<k.storage&&(M+=T-te),D===0&&(F=M),M+=k.storage}let I=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new I((M-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let v=M%T;return v>0&&(M+=T-v),_.__size=M,_.__cache={},this}function x(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}var h3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function d3(){return zi===null&&(zi=new xn(h3,16,16,yr,un),zi.name="DFG_LUT",zi.minFilter=Ot,zi.magFilter=Ot,zi.wrapS=di,zi.wrapT=di,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Gs=class{constructor(e={}){let{canvas:t=rh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Fl,Ul,Nl]),g=new Set([ei,Ai,zs,Xr,Ll,Dl]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,v=null,y=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,w=!1,C=null,N=null,P=null,F=null;this._outputColorSpace=Bt;let I=0,D=0,V=null,O=-1,k=null,B=new Nt,K=new Nt,te=null,Y=new ht(0),se=0,ye=t.width,q=t.height,H=1,W=null,j=null,re=new Nt(0,0,ye,q),fe=new Nt(0,0,ye,q),Ee=!1,Q=new jn,ie=new sl,Ie=!1,Ae=!1,Me=new tt,be=new G,$=new Nt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function de(){return V===null?H:1}let z=n;function ke(L,Z){return t.getContext(L,Z)}let Pe,Be,he,ee,_e,Re,U,R,J,ge,ce,Le,ne,ae,le,we,X,Se,ve,ze,Fe,Ve,et;try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),z===null){let Z="webgl2";if(z=ke(Z,L),z===null)throw ke(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(L){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),gt("WebGLRenderer: "+L.message),L}function dt(){Pe=new Tx(z),Pe.init(),Fe=new o3(z,Pe),Be=new dx(z,Pe,e,Fe),he=new r3(z,Pe),Be.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),N=z.createFramebuffer(),P=z.createFramebuffer(),F=z.createFramebuffer(),ee=new Ax(z),_e=new Wv,Re=new s3(z,Pe,he,_e,Be,Fe,ee),U=new bx(E),R=new C1(z),Ve=new ux(z,R),J=new Ex(z,R,ee,Ve),ge=new Cx(z,J,R,Ve,ee),Se=new Rx(z,Be,Re),le=new px(_e),ce=new Hv(E,U,Pe,Be,Ve,le),Le=new f3(E,_e),ne=new Xv,ae=new jv(Pe),X=new fx(E,U,he,ge,p,l),we=new i3(E,ge,Be),et=new u3(z,ee,Be,he),ve=new hx(z,Pe,ee),ze=new wx(z,Pe,ee),ee.programs=ce.programs,E.capabilities=Be,E.extensions=Pe,E.properties=_e,E.renderLists=ne,E.shadowMap=we,E.state=he,E.info=ee}x!==ei&&(A=new Px(x,t.width,t.height,a,r,s));let Oe=new fu(E,z);this.xr=Oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let L=Pe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Pe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(ye,q,!1))},this.getSize=function(L){return L.set(ye,q)},this.setSize=function(L,Z,ue=!0){if(Oe.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=L,q=Z,t.width=Math.floor(L*H),t.height=Math.floor(Z*H),ue===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(ye*H,q*H).floor()},this.setDrawingBufferSize=function(L,Z,ue){ye=L,q=Z,H=ue,t.width=Math.floor(L*ue),t.height=Math.floor(Z*ue),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(x===ei){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(re)},this.setViewport=function(L,Z,ue,me){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,Z,ue,me),he.viewport(B.copy(re).multiplyScalar(de()).round())},this.getScissor=function(L){return L.copy(fe)},this.setScissor=function(L,Z,ue,me){L.isVector4?fe.set(L.x,L.y,L.z,L.w):fe.set(L,Z,ue,me),he.scissor(K.copy(fe).multiplyScalar(de()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(L){he.setScissorTest(Ee=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ue=!0){let me=0;if(L){let pe=!1;if(V!==null){let Ye=V.texture.format;pe=m.has(Ye)}if(pe){let Ye=V.texture.type,Qe=g.has(Ye),Ke=X.getClearColor(),Je=X.getClearAlpha(),ot=Ke.r,vt=Ke.g,Et=Ke.b;Qe?(_[0]=ot,_[1]=vt,_[2]=Et,_[3]=Je,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=ot,b[1]=vt,b[2]=Et,b[3]=Je,z.clearBufferiv(z.COLOR,0,b))}else me|=z.COLOR_BUFFER_BIT}Z&&(me|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(me|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&z.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),X.dispose(),ne.dispose(),ae.dispose(),Re.dispose(),_e.dispose(),U.dispose(),ge.dispose(),J.dispose(),Ve.dispose(),et.dispose(),ce.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Er),Oe.removeEventListener("sessionend",wr),De.stop()};function $e(L){L.preventDefault(),go("WebGLRenderer: Context Lost."),w=!0}function st(){go("WebGLRenderer: Context Restored."),w=!1;let L=ee.autoReset,Z=we.enabled,ue=we.autoUpdate,me=we.needsUpdate,pe=we.type;dt(),ee.autoReset=L,we.enabled=Z,we.autoUpdate=ue,we.needsUpdate=me,we.type=pe}function Ze(L){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function St(L){let Z=L.target;Z.removeEventListener("dispose",St),tn(Z)}function tn(L){ri(L),_e.remove(L)}function ri(L){let Z=_e.get(L).programs;Z!==void 0&&(Z.forEach(function(ue){ce.releaseProgram(ue)}),L.isShaderMaterial&&ce.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ue,me,pe,Ye){Z===null&&(Z=Ce);let Qe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Ke=oe(L,Z,ue,me,pe);he.setMaterial(me,Qe);let Je=ue.index,ot=1;if(me.wireframe===!0){if(Je=J.getWireframeAttribute(ue),Je===void 0)return;ot=2}let vt=ue.drawRange,Et=ue.attributes.position,nt=vt.start*ot,wt=(vt.start+vt.count)*ot;Ye!==null&&(nt=Math.max(nt,Ye.start*ot),wt=Math.min(wt,(Ye.start+Ye.count)*ot)),Je!==null?(nt=Math.max(nt,0),wt=Math.min(wt,Je.count)):Et!=null&&(nt=Math.max(nt,0),wt=Math.min(wt,Et.count));let mn=wt-nt;if(mn<0||mn===1/0)return;Ve.setup(pe,me,Ke,ue,Je);let $t,Xt=ve;if(Je!==null&&($t=R.get(Je),Xt=ze,Xt.setIndex($t)),pe.isMesh)me.wireframe===!0?(he.setLineWidth(me.wireframeLinewidth*de()),Xt.setMode(z.LINES)):Xt.setMode(z.TRIANGLES);else if(pe.isLine){let Fn=me.linewidth;Fn===void 0&&(Fn=1),he.setLineWidth(Fn*de()),pe.isLineSegments?Xt.setMode(z.LINES):pe.isLineLoop?Xt.setMode(z.LINE_LOOP):Xt.setMode(z.LINE_STRIP)}else pe.isPoints?Xt.setMode(z.POINTS):pe.isSprite&&Xt.setMode(z.TRIANGLES);if(pe.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Xt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Fn=pe._multiDrawStarts,it=pe._multiDrawCounts,Wn=pe._multiDrawCount,Gt=Je?R.get(Je).bytesPerElement:1,Ar=_e.get(me).currentProgram.getUniforms();for(let Bn=0;Bn<Wn;Bn++)Ar.setValue(z,"_gl_DrawID",Bn),Xt.render(Fn[Bn]/Gt,it[Bn])}else if(pe.isInstancedMesh)Xt.renderInstances(nt,mn,pe.count);else if(ue.isInstancedBufferGeometry){let Fn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,it=Math.min(ue.instanceCount,Fn);Xt.renderInstances(nt,mn,it)}else Xt.render(nt,mn)};function Un(L,Z,ue,me){C!==null&&L.isNodeMaterial&&C.setObject(me,L),Ie===!0&&le.setState(L,ue,!1),L.transparent===!0&&L.side===Pt&&L.forceSinglePass===!1?(L.side=Zn,L.needsUpdate=!0,Tt(L,Z,me),L.side=vr,L.needsUpdate=!0,Tt(L,Z,me),L.side=Pt):Tt(L,Z,me)}this.compile=function(L,Z,ue=null){ue===null&&(ue=L),C!==null&&C.renderStart(L,Z,ue),v=ae.get(ue),v.init(Z),S.push(v),ue.traverseVisible(function(pe){pe.isLight&&pe.layers.test(Z.layers)&&(v.pushLight(pe),pe.castShadow&&v.pushShadow(pe))}),L!==ue&&L.traverseVisible(function(pe){pe.isLight&&pe.layers.test(Z.layers)&&(v.pushLight(pe),pe.castShadow&&v.pushShadow(pe))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Ae=this.localClippingEnabled,Ie=le.init(this.clippingPlanes,Ae),Ie===!0&&le.setGlobalState(this.clippingPlanes,Z),C!==null&&we.render(v.state.shadowsArray,ue,Z);let me=new Set;return L.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ye=pe.material;if(Ye)if(Array.isArray(Ye))for(let Qe=0;Qe<Ye.length;Qe++){let Ke=Ye[Qe];Un(Ke,ue,Z,pe),me.add(Ke)}else Un(Ye,ue,Z,pe),me.add(Ye)}),v=S.pop(),C!==null&&C.renderEnd(),me},this.compileAsync=function(L,Z,ue=null){let me=this.compile(L,Z,ue);return new Promise(pe=>{function Ye(){if(me.forEach(function(Qe){let Je=_e.get(Qe).currentProgram;(Je===void 0||Je.isReady())&&me.delete(Qe)}),me.size===0){pe(L);return}setTimeout(Ye,10)}Pe.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let $n=null;function is(L){$n&&$n(L)}function Er(){De.stop()}function wr(){De.start()}let De=new Bh;De.setAnimationLoop(is),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(L){$n=L,Oe.setAnimationLoop(L),L===null?De.stop():De.start()},Oe.addEventListener("sessionstart",Er),Oe.addEventListener("sessionend",wr),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C!==null&&C.renderStart(L,Z);let ue=Oe.enabled===!0&&Oe.isPresenting===!0,me=A!==null&&(V===null||ue)&&A.begin(E,V);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(Z),Z=Oe.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,Z,V),v=ae.get(L,S.length),v.init(Z),v.state.textureUnits=Re.getTextureUnits(),S.push(v),Me.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?ie.setFromArrayCamera(Z):Q.setFromProjectionMatrix(Me,pi,Z.reversedDepth),Ae=this.localClippingEnabled,Ie=le.init(this.clippingPlanes,Ae),T=ne.get(L,y.length),T.init(),y.push(T),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let Qe=E.xr.getDepthSensingMesh();Qe!==null&&qe(Qe,Z,-1/0,E.sortObjects)}qe(L,Z,0,E.sortObjects),T.finish(),C!==null&&C.updateLights(v.state.lightsArray),E.sortObjects===!0&&T.sort(W,j),Ue=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ue&&X.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&le.beginShadows();let pe=v.state.shadowsArray;if(we.render(pe,L,Z),Ie===!0&&le.endShadows(),(me&&A.hasRenderPass())===!1){let Qe=T.opaque,Ke=T.transmissive;if(v.setupLights(),Z.isArrayCamera){let Je=Z.cameras;if(Ke.length>0)for(let ot=0,vt=Je.length;ot<vt;ot++){let Et=Je[ot];at(Qe,Ke,L,Et)}Ue&&X.render(L);for(let ot=0,vt=Je.length;ot<vt;ot++){let Et=Je[ot];He(T,L,Et,Et.viewport)}}else Ke.length>0&&at(Qe,Ke,L,Z),Ue&&X.render(L),He(T,L,Z)}V!==null&&D===0&&(Re.updateMultisampleRenderTarget(V),Re.updateRenderTargetMipmap(V)),me&&A.end(E),L.isScene===!0&&L.onAfterRender(E,L,Z),Ve.resetDefaultState(),O=-1,k=null,S.pop(),S.length>0?(v=S[S.length-1],Re.setTextureUnits(v.state.textureUnits),Ie===!0&&le.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,C!==null&&C.renderEnd()};function qe(L,Z,ue,me){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){let Qe=Z.isArrayCamera?ie:Q;if(!L.frustumCulled||L.intersectsFrustum(Qe)){me&&$.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Me);let Ke=ge.update(L),Je=L.material;Je.visible&&T.push(L,Ke,Je,ue,$.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){let Qe=Z.isArrayCamera?ie:Q;if(!L.frustumCulled||L.intersectsFrustum(Qe)){let Ke=ge.update(L),Je=L.material;if(me&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),$.copy(L.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),$.copy(Ke.boundingSphere.center)),$.applyMatrix4(L.matrixWorld).applyMatrix4(Me)),Array.isArray(Je)){let ot=Ke.groups;for(let vt=0,Et=ot.length;vt<Et;vt++){let nt=ot[vt],wt=Je[nt.materialIndex];wt&&wt.visible&&T.push(L,Ke,wt,ue,$.z,nt,Z)}}else Je.visible&&T.push(L,Ke,Je,ue,$.z,null,Z)}}}let Ye=L.children;for(let Qe=0,Ke=Ye.length;Qe<Ke;Qe++)qe(Ye[Qe],Z,ue,me)}function He(L,Z,ue,me){let{opaque:pe,transmissive:Ye,transparent:Qe}=L;v.setupLightsView(ue),Ie===!0&&le.setGlobalState(E.clippingPlanes,ue),me&&he.viewport(B.copy(me)),pe.length>0&&ut(pe,Z,ue),Ye.length>0&&ut(Ye,Z,ue),Qe.length>0&&ut(Qe,Z,ue),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function at(L,Z,ue,me){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[me.id]===void 0){let nt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[me.id]=new yn(1,1,{generateMipmaps:!0,type:nt?un:ei,minFilter:Jt,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ye=v.state.transmissionRenderTarget[me.id],Qe=me.viewport||B;Ye.setSize(Qe.z*E.transmissionResolutionScale,Qe.w*E.transmissionResolutionScale);let Ke=E.getRenderTarget(),Je=E.getActiveCubeFace(),ot=E.getActiveMipmapLevel();E.setRenderTarget(Ye),E.getClearColor(Y),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),Ue&&X.render(ue);let vt=E.toneMapping;E.toneMapping=gi;let Et=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),v.setupLightsView(me),Ie===!0&&le.setGlobalState(E.clippingPlanes,me),ut(L,ue,me),Re.updateMultisampleRenderTarget(Ye),Re.updateRenderTargetMipmap(Ye),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let wt=0,mn=Z.length;wt<mn;wt++){let $t=Z[wt],{object:Xt,geometry:Fn,material:it,group:Wn}=$t;if(it.side===Pt&&Xt.layers.test(me.layers)){let Gt=it.side;it.side=Zn,it.needsUpdate=!0,pt(Xt,ue,me,Fn,it,Wn),it.side=Gt,it.needsUpdate=!0,nt=!0}}nt===!0&&(Re.updateMultisampleRenderTarget(Ye),Re.updateRenderTargetMipmap(Ye))}E.setRenderTarget(Ke,Je,ot),E.setClearColor(Y,se),Et!==void 0&&(me.viewport=Et),E.toneMapping=vt}function ut(L,Z,ue){let me=Z.isScene===!0?Z.overrideMaterial:null;for(let pe=0,Ye=L.length;pe<Ye;pe++){let Qe=L[pe],{object:Ke,geometry:Je,group:ot}=Qe,vt=Qe.material;vt.allowOverride===!0&&me!==null&&(vt=me),Ke.layers.test(ue.layers)&&pt(Ke,Z,ue,Je,vt,ot)}}function pt(L,Z,ue,me,pe,Ye){C!==null&&pe.isNodeMaterial&&C.setObject(L,pe),L.onBeforeRender(E,Z,ue,me,pe,Ye),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),pe.onBeforeRender(E,Z,ue,me,L,Ye),pe.transparent===!0&&pe.side===Pt&&pe.forceSinglePass===!1?(pe.side=Zn,pe.needsUpdate=!0,E.renderBufferDirect(ue,Z,me,pe,L,Ye),pe.side=vr,pe.needsUpdate=!0,E.renderBufferDirect(ue,Z,me,pe,L,Ye),pe.side=Pt):E.renderBufferDirect(ue,Z,me,pe,L,Ye),L.onAfterRender(E,Z,ue,me,pe,Ye)}function Ft(L){let Z=0;for(let ue of L)ue.texture!==null&&Z++;return Z}function Tt(L,Z,ue){Z.isScene!==!0&&(Z=Ce);let me=_e.get(L),pe=v.state.lights,Ye=v.state.shadowsArray,Qe=pe.state.version,Ke=ce.getParameters(L,pe.state,Ye,Z,ue,v.state.lightProbeGridArray),Je=ce.getProgramCacheKey(Ke),ot=me.programs;me.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,me.fog=Z.fog;let vt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;me.envMap=U.get(L.envMap||me.environment,vt),me.envMapRotation=me.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,ot===void 0&&(L.addEventListener("dispose",St),ot=new Map,me.programs=ot,me.programVariants=new Map);let Et=ot.get(Je);if(Et!==void 0){if(me.currentProgram===Et&&me.lightsStateVersion===Qe)return Hn(L,Ke),Et}else Ke.uniforms=ce.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,ue,Ke),L.onBeforeCompile(Ke,E),Et=ce.acquireProgram(Ke,Je),ot.set(Je,Et),me.uniforms=Ke.uniforms;let nt=me.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(nt.clippingPlanes=le.uniform),Hn(L,Ke),me.needsLights=Ge(L),me.lightsStateVersion=Qe,me.needsLights&&(nt.ambientLightColor.value=pe.state.ambient,nt.lightProbe.value=pe.state.probe,nt.sunLights.value=pe.state.sun,nt.sunLightShadows.value=pe.state.sunShadow,nt.directionalLights.value=pe.state.directional,nt.directionalLightShadows.value=pe.state.directionalShadow,nt.spotLights.value=pe.state.spot,nt.spotLightShadows.value=pe.state.spotShadow,nt.rectAreaLights.value=pe.state.rectArea,nt.ltc_1.value=pe.state.rectAreaLTC1,nt.ltc_2.value=pe.state.rectAreaLTC2,nt.pointLights.value=pe.state.point,nt.pointLightShadows.value=pe.state.pointShadow,nt.hemisphereLights.value=pe.state.hemi,nt.sunShadowMatrix.value=pe.state.sunShadowMatrix,nt.sunShadowCascade.value=pe.state.sunShadowCascade,nt.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,nt.spotLightMatrix.value=pe.state.spotLightMatrix,nt.spotLightMap.value=pe.state.spotLightMap,nt.pointShadowMatrix.value=pe.state.pointShadowMatrix),me.numLightProbeGrids=Ft(v.state.lightProbeGridArray),me.currentProgram=Et,me.uniformsList=null,Et}function fn(L,Z,ue,me,pe){let Ye=_e.get(L),Qe=Ye.currentProgram.id+","+me+","+pe,Ke=Ye.programVariants.get(Qe);return Ke===void 0?(Ke=Tt(L,Z,ue),Ye.programVariants.set(Qe,Ke)):(Ye.currentProgram=Ke,Ye.uniformsList=null,Ye.outputColorSpace=me,Ye.toneMapping=pe),Ke}function pn(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=ks.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Hn(L,Z){let ue=_e.get(L);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function oe(L,Z,ue,me,pe){Z.isScene!==!0&&(Z=Ce),Re.resetTextureUnits();let Ye=Z.fog,Qe=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?Z.environment:null,Ke=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:At.workingColorSpace,Je=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,ot=U.get(me.envMap||Qe,Je),vt=me.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Et=!!ue.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),nt=!!ue.morphAttributes.position,wt=!!ue.morphAttributes.normal,mn=!!ue.morphAttributes.color,$t=gi;me.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($t=E.toneMapping);let Xt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Fn=Xt!==void 0?Xt.length:0,it=_e.get(me),Wn=v.state.lights;if(Ie===!0&&(Ae===!0||L!==k)){let nn=L===k&&me.id===O;le.setState(me,L,nn)}let Gt=!1,Ar=!1;me.version===it.__version?it.needsLights&&it.lightsStateVersion!==Wn.state.version||pe.isBatchedMesh&&it.batching===!1||!pe.isBatchedMesh&&it.batching===!0||pe.isBatchedMesh&&it.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&it.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&it.instancing===!1||!pe.isInstancedMesh&&it.instancing===!0||pe.isSkinnedMesh&&it.skinning===!1||!pe.isSkinnedMesh&&it.skinning===!0||pe.isInstancedMesh&&it.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&it.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&it.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&it.instancingMorph===!1&&pe.morphTexture!==null||it.envMap!==ot||me.fog===!0&&it.fog!==Ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==le.numPlanes||it.numIntersection!==le.numIntersection)||it.vertexAlphas!==vt||it.vertexTangents!==Et||it.morphTargets!==nt||it.morphNormals!==wt||it.morphColors!==mn||it.morphTargetsCount!==Fn||it.numLightProbeGrids!==Ft(v.state.lightProbeGridArray)?Gt=!0:(it.outputColorSpace!==Ke||it.toneMapping!==$t)&&(Ar=!0):(Gt=!0,it.__version=me.version);let Bn=it.currentProgram;(Gt===!0||Ar===!0)&&(Bn=Ar===!0?fn(me,Z,pe,Ke,$t):Tt(me,Z,pe),C&&me.isNodeMaterial&&C.onUpdateProgram(me,Bn,it));let ga=!1,rr=!1,Rr=!1,Dt=Bn.getUniforms(),Cn=it.uniforms;if(he.useProgram(Bn.program)&&(ga=!0,rr=!0,Rr=!0),me.id!==O&&(O=me.id,rr=!0),ga||k!==L){he.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(z,"projectionMatrix",L.projectionMatrix),Dt.setValue(z,"viewMatrix",L.matrixWorldInverse);let bn=Dt.map.cameraPosition;bn!==void 0&&bn.setValue(z,be.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&Dt.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Dt.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,rr=!0,Rr=!0)}if(it.needsLights&&(Wn.state.sunShadowMap.length>0&&Dt.setValue(z,"sunShadowMap",Wn.state.sunShadowMap,Re),Wn.state.directionalShadowMap.length>0&&Dt.setValue(z,"directionalShadowMap",Wn.state.directionalShadowMap,Re),Wn.state.spotShadowMap.length>0&&Dt.setValue(z,"spotShadowMap",Wn.state.spotShadowMap,Re),Wn.state.pointShadowMap.length>0&&Dt.setValue(z,"pointShadowMap",Wn.state.pointShadowMap,Re)),pe.isSkinnedMesh){Dt.setOptional(z,pe,"bindMatrix"),Dt.setOptional(z,pe,"bindMatrixInverse");let nn=pe.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Dt.setValue(z,"boneTexture",nn.boneTexture,Re))}pe.isBatchedMesh&&(Dt.setOptional(z,pe,"batchingTexture"),Dt.setValue(z,"batchingTexture",pe._matricesTexture,Re),Dt.setOptional(z,pe,"batchingIdTexture"),Dt.setValue(z,"batchingIdTexture",pe._indirectTexture,Re),Dt.setOptional(z,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Dt.setValue(z,"batchingColorTexture",pe._colorsTexture,Re));let Mi=ue.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Se.update(pe,ue,Bn),(rr||it.receiveShadow!==pe.receiveShadow)&&(it.receiveShadow=pe.receiveShadow,Dt.setValue(z,"receiveShadow",pe.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&Z.environment!==null&&(Cn.envMapIntensity.value=Z.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=d3()),rr){if(Dt.setValue(z,"toneMappingExposure",E.toneMappingExposure),it.needsLights&&xe(Cn,Rr),Ye&&me.fog===!0&&Le.refreshFogUniforms(Cn,Ye),Le.refreshMaterialUniforms(Cn,me,H,q,v.state.transmissionRenderTarget[L.id]),it.needsLights&&it.numLightProbeGrids>0){let nn=M,bn=0;for(let Hi of v.state.lightProbeGridArray)Hi.texture!==null&&(nn.textures[bn]=Hi.texture,nn.min[bn]=Hi.boundingBox.min,nn.max[bn]=Hi.boundingBox.max,nn.resolution[bn]=Hi.resolution,bn++);for(let Hi in nn)nn[Hi].length=bn;Cn.probesSH.value=nn.textures,Cn.probesMin.value=nn.min,Cn.probesMax.value=nn.max,Cn.probesResolution.value=nn.resolution}ks.upload(z,pn(it),Cn,Re)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(ks.upload(z,pn(it),Cn,Re),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Dt.setValue(z,"center",pe.center),Dt.setValue(z,"modelViewMatrix",pe.modelViewMatrix),Dt.setValue(z,"normalMatrix",pe.normalMatrix),Dt.setValue(z,"modelMatrix",pe.matrixWorld),me.uniformsGroups!==void 0){let nn=me.uniformsGroups;for(let bn=0,Hi=nn.length;bn<Hi;bn++){let Fu=nn[bn];et.update(Fu,Bn),et.bind(Fu,Bn)}}return Bn}function xe(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Ge(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(L,Z,ue){let me=_e.get(L);me.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),_e.get(L.texture).__webglTexture=Z,_e.get(L.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:ue,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ue=_e.get(L);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ue=0){V=L,I=Z,D=ue;let me=null,pe=!1,Ye=!1;if(L){let Ke=_e.get(L);if(Ke.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(z.FRAMEBUFFER,Ke.__webglFramebuffer),B.copy(L.viewport),K.copy(L.scissor),te=L.scissorTest,he.viewport(B),he.scissor(K),he.setScissorTest(te),O=-1;return}else if(Ke.__webglFramebuffer===void 0)Re.setupRenderTarget(L);else if(Ke.__hasExternalTextures)Re.rebindTextures(L,_e.get(L.texture).__webglTexture,_e.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let vt=L.depthTexture;if(Ke.__boundDepthTexture!==vt){if(vt!==null&&_e.has(vt)&&(L.width!==vt.image.width||L.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(L)}}let Je=L.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ye=!0);let ot=_e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ot[Z])?me=ot[Z][ue]:me=ot[Z],pe=!0):L.samples>0&&Re.useMultisampledRTT(L)===!1?me=_e.get(L).__webglMultisampledFramebuffer:Array.isArray(ot)?me=ot[ue]:me=ot,B.copy(L.viewport),K.copy(L.scissor),te=L.scissorTest}else B.copy(re).multiplyScalar(H).floor(),K.copy(fe).multiplyScalar(H).floor(),te=Ee;if(ue!==0&&(me=N),he.bindFramebuffer(z.FRAMEBUFFER,me)&&he.drawBuffers(L,me),he.viewport(B),he.scissor(K),he.setScissorTest(te),pe){let Ke=_e.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ke.__webglTexture,ue)}else if(Ye){let Ke=Z;for(let Je=0;Je<L.textures.length;Je++){let ot=_e.get(L.textures[Je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Je,ot.__webglTexture,ue,Ke)}}else if(L!==null&&ue!==0){let Ke=_e.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ke.__webglTexture,ue)}O=-1};function Xe(L){let Z=_e.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=Be.textureFormatReadable(L.format),Z.__typeReadable=Be.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,ue,me,pe,Ye,Qe,Ke=0){if(!(L&&L.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je){he.bindFramebuffer(z.FRAMEBUFFER,Je);try{let ot=L.textures[Ke],vt=ot.format,Et=ot.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ke);let nt=Xe(ot);if(nt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-me&&ue>=0&&ue<=L.height-pe&&z.readPixels(Z,ue,me,pe,Fe.convert(vt),Fe.convert(Et),Ye)}finally{let ot=V!==null?_e.get(V).__webglFramebuffer:null;he.bindFramebuffer(z.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ue,me,pe,Ye,Qe,Ke=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je)if(Z>=0&&Z<=L.width-me&&ue>=0&&ue<=L.height-pe){he.bindFramebuffer(z.FRAMEBUFFER,Je);let ot=L.textures[Ke],vt=ot.format,Et=ot.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ke);let nt=Xe(ot);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,Ye.byteLength,z.STREAM_READ),z.readPixels(Z,ue,me,pe,Fe.convert(vt),Fe.convert(Et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let mn=V!==null?_e.get(V).__webglFramebuffer:null;he.bindFramebuffer(z.FRAMEBUFFER,mn);let $t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await oh(z,$t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync($t),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ue=0){let me=Math.pow(2,-ue),pe=Math.floor(L.image.width*me),Ye=Math.floor(L.image.height*me),Qe=Z!==null?Z.x:0,Ke=Z!==null?Z.y:0;Re.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,ue,0,0,Qe,Ke,pe,Ye),he.unbindTexture()},this.copyTextureToTexture=function(L,Z,ue=null,me=null,pe=0,Ye=0){let Qe,Ke,Je,ot,vt,Et,nt,wt,mn,$t=L.isCompressedTexture?L.mipmaps[Ye]:L.image;if(ue!==null)Qe=ue.max.x-ue.min.x,Ke=ue.max.y-ue.min.y,Je=ue.isBox3?ue.max.z-ue.min.z:1,ot=ue.min.x,vt=ue.min.y,Et=ue.isBox3?ue.min.z:0;else{let Dt=Math.pow(2,-pe);Qe=Math.floor($t.width*Dt),Ke=Math.floor($t.height*Dt),L.isDataArrayTexture?Je=$t.depth:L.isData3DTexture?Je=Math.floor($t.depth*Dt):Je=1,ot=0,vt=0,Et=0}me!==null?(nt=me.x,wt=me.y,mn=me.z):(nt=0,wt=0,mn=0);let Xt=Fe.convert(Z.format),Fn=Fe.convert(Z.type),it;Z.isData3DTexture?(Re.setTexture3D(Z,0),it=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Re.setTexture2DArray(Z,0),it=z.TEXTURE_2D_ARRAY):(Re.setTexture2D(Z,0),it=z.TEXTURE_2D),he.activeTexture(z.TEXTURE0),he.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),he.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),he.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let Wn=he.getParameter(z.UNPACK_ROW_LENGTH),Gt=he.getParameter(z.UNPACK_IMAGE_HEIGHT),Ar=he.getParameter(z.UNPACK_SKIP_PIXELS),Bn=he.getParameter(z.UNPACK_SKIP_ROWS),ga=he.getParameter(z.UNPACK_SKIP_IMAGES);he.pixelStorei(z.UNPACK_ROW_LENGTH,$t.width),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$t.height),he.pixelStorei(z.UNPACK_SKIP_PIXELS,ot),he.pixelStorei(z.UNPACK_SKIP_ROWS,vt),he.pixelStorei(z.UNPACK_SKIP_IMAGES,Et);let rr=L.isDataArrayTexture||L.isData3DTexture,Rr=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let Dt=_e.get(L),Cn=_e.get(Z),Mi=_e.get(Dt.__renderTarget),nn=_e.get(Cn.__renderTarget);he.bindFramebuffer(z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let bn=0;bn<Je;bn++)rr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,pe,Et+bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(Z).__webglTexture,Ye,mn+bn)),z.blitFramebuffer(ot,vt,ot+Qe,vt+Ke,nt,wt,nt+Qe,wt+Ke,z.DEPTH_BUFFER_BIT,z.NEAREST);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(pe!==0||L.isRenderTargetTexture||_e.has(L)){let Dt=_e.get(L),Cn=_e.get(Z);he.bindFramebuffer(z.READ_FRAMEBUFFER,P),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Mi=0;Mi<Je;Mi++)rr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,pe,Et+Mi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,pe),Rr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Cn.__webglTexture,Ye,mn+Mi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Cn.__webglTexture,Ye),pe!==0?z.blitFramebuffer(ot,vt,ot+Qe,vt+Ke,nt,wt,nt+Qe,wt+Ke,z.COLOR_BUFFER_BIT,z.NEAREST):Rr?z.copyTexSubImage3D(it,Ye,nt,wt,mn+Mi,ot,vt,Qe,Ke):z.copyTexSubImage2D(it,Ye,nt,wt,ot,vt,Qe,Ke);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rr?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(it,Ye,nt,wt,mn,Qe,Ke,Je,Xt,Fn,$t.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(it,Ye,nt,wt,mn,Qe,Ke,Je,Xt,$t.data):z.texSubImage3D(it,Ye,nt,wt,mn,Qe,Ke,Je,Xt,Fn,$t):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ye,nt,wt,Qe,Ke,Xt,Fn,$t.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ye,nt,wt,$t.width,$t.height,Xt,$t.data):z.texSubImage2D(z.TEXTURE_2D,Ye,nt,wt,Qe,Ke,Xt,Fn,$t);he.pixelStorei(z.UNPACK_ROW_LENGTH,Wn),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt),he.pixelStorei(z.UNPACK_SKIP_PIXELS,Ar),he.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),he.pixelStorei(z.UNPACK_SKIP_IMAGES,ga),Ye===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(it),he.unbindTexture()},this.initRenderTarget=function(L){_e.get(L).__webglFramebuffer===void 0&&Re.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Re.setTextureCube(L,0):L.isData3DTexture?Re.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Re.setTexture2DArray(L,0):Re.setTexture2D(L,0),he.unbindTexture()},this.resetState=function(){I=0,D=0,V=null,he.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var p3={"tee-blanc":"vec3(.798,.783,.754)","deb-blanc":"vec3(.798,.783,.754)","tee-noir":"vec3(.0152,.0152,.0176)","tee-noir-avant":"vec3(.0152,.0152,.0176)"},Zh={"tee-blanc":{dos:[0,-.19,.272,.4528],face:[0,-.218,.13,.0726]},"tee-noir":{dos:[0,-.19,.272,.4528]},"tee-noir-avant":{face:[0,-.218,.13,.0726]},"deb-blanc":{face:[0,-.187,.125,.0641]}},m3={"tee-blanc":{l:1568,h:1737,dos:[16,16,1024,1705],face:[1072,16,480,268]},"tee-noir":{l:1056,h:1737,dos:[16,16,1024,1705]},"tee-noir-avant":{l:512,h:300,face:[16,16,480,268]},"deb-blanc":{l:672,h:360,face:[16,16,640,328]}},g3=i=>Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),e=>e.charCodeAt(0)),x3=new WeakMap,uu=new Map;function _c(i){if(uu.has(i))return uu.get(i);let e=g3(i),t=new DataView(e.buffer,e.byteOffset),n=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),s=4+n,o=(g,_)=>{let b=new g(e.buffer.slice(e.byteOffset+s,e.byteOffset+s+_*g.BYTES_PER_ELEMENT));return s+=Math.ceil(_*g.BYTES_PER_ELEMENT/4)*4,b},a=r.sommets,l=o(Int16Array,3*a),c=o(Int8Array,3*a),f=o(Uint16Array,2*a),u=o(Uint8Array,4*a),h=o(Uint16Array,3*r.triangles),d=new Float32Array(3*a),p=r.echelle/32767;for(let g=0;g<d.length;g++)d[g]=l[g]*p;let x=new Int8Array(4*a);for(let g=0;g<a;g++)x[4*g]=c[3*g],x[4*g+1]=c[3*g+1],x[4*g+2]=c[3*g+2];let m=new rt;return m.setAttribute("position",new Rt(d,3)),m.setAttribute("normal",new Is(new Cs(x,4),3,0,!0)),m.setAttribute("uv",new Rt(f,2,!0)),m.setAttribute("color",new Rt(u,4,!0)),m.setIndex(new Rt(h,1)),m.userData.confection=!0,m.userData.tete=r,r.modele==="deb"&&v3(m),m.computeBoundingBox(),m.computeBoundingSphere(),uu.set(i,m),x3.set(m,r),m}function v3(i){let[e,t,,n]=Zh["deb-blanc"].face,r=t-n/2,s=i.attributes.position,o=i.attributes.uv,a=i.attributes.color,l=new Float32Array(2*s.count),c=0,f=0,u=0;for(let h=0;h<s.count;h++){if(a.getZ(h)<.5)continue;let d=(o.getX(h)-.5-e)**2+(o.getY(h)-.8-r)**2;if(d>9e-4)continue;let p=1/(d+2e-5);c+=p*s.getX(h),f+=p*s.getY(h),u+=p}for(let h=0;h<s.count;h++)l[2*h]=s.getX(h)-c/u,l[2*h+1]=s.getY(h)-f/u;i.setAttribute("plan",new Rt(l,2))}function Mc(i,e={}){let t=document.createElement("canvas");t.width=i.width,t.height=i.height,t.getContext("2d",{willReadFrequently:!1}).drawImage(i,0,0);let r=new Fr(t),s=[t],o=t;for(;o.width>1||o.height>1;){let a=document.createElement("canvas");a.width=Math.max(1,o.width>>1),a.height=Math.max(1,o.height>>1);let l=a.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(o,0,0,a.width,a.height),s.push(a),o=a}return r.mipmaps=s,r.generateMipmaps=!1,r.minFilter=Jt,r.magFilter=Ot,r.colorSpace=e.srgb===!1?ci:Bt,r.anisotropy=e.aniso||8,r.needsUpdate=!0,r}var y3,Kh={value:null};function _3(){return y3??=(async()=>{let i=new Image;i.src=window.BKvetements.coton,await i.decode();let e=512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,e,e);let r=n.getImageData(0,0,e,e).data,s=new Uint8Array(4*e*e),o=(l,c)=>r[4*((c+e)%e*e+(l+e)%e)];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let f=4*((e-1-l)*e+c);s[f]=Math.max(0,Math.min(255,128+(o(c+1,l)-o(c-1,l))*1.15)),s[f+1]=Math.max(0,Math.min(255,128+(o(c,l-1)-o(c,l+1))*1.15)),s[f+2]=o(c,l),s[f+3]=255}let a=new xn(s,e,e);a.wrapS=a.wrapT=ln,a.generateMipmaps=!0,a.minFilter=Jt,a.magFilter=Ot,a.anisotropy=8,a.needsUpdate=!0,Kh.value=a})()}function ea(i,e){let t=i==="deb-blanc",n=i.startsWith("tee-noir"),r=Zh[i],s=m3[i],o=new Bo({map:e,roughness:1,metalness:0,diffuseRoughness:1,specularIntensity:n?.16:.06,envMapIntensity:n?1.05:.74,side:Pt,vertexColors:!0});o.userData.vetement=i,o.name=i;let a=(l,c)=>{if(!r[l])return"";let[f,u,h,d]=r[l],[p,x,m,g]=s[l];return t?`{vec2 q=vec2(vPlan.x/${h.toFixed(5)}+.5,.5-vPlan.y/${d.toFixed(5)}),k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)}),dx=dFdx(q)*k,dy=dFdy(q)*k,b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`:`{vec2 q=vec2(${c?"-":""}(plat.x-${f.toFixed(4)})/${h.toFixed(5)}+.5,(${u.toFixed(4)}-plat.y)/${d.toFixed(5)});
    vec2 k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)});
    vec2 dx=vec2(${c?"-":""}ex.x/${h.toFixed(5)},-ex.y/${d.toFixed(5)})*k,dy=vec2(${c?"-":""}ey.x/${h.toFixed(5)},-ey.y/${d.toFixed(5)})*k;
    vec2 b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`};return o.customProgramCacheKey=()=>"coton16-"+i,o.onBeforeCompile=l=>{t&&(l.vertexShader=`attribute vec2 plan;varying vec2 vPlan;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPlan=plan;`),l.fragmentShader=`varying vec2 vPlan;
`+l.fragmentShader),l.uniforms.trame=Kh,l.fragmentShader=`uniform sampler2D trame;
`+l.fragmentShader.replace("#include <map_fragment>",`
   vec2 plat=vMapUv-vec2(.5,.8),ex=dFdx(vMapUv),ey=dFdy(vMapUv);
   bool envers=!gl_FrontFacing,devant=vColor.b>.5;
   float col=vColor.a*.051,ourlet=vColor.g*.051,maille=max(length(ex),length(ey));
   vec3 teinte=${p3[i]};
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
   #include <opaque_fragment>`)},o}var yc=new Map;async function Hs(i){if(yc.has(i))return yc.get(i);let e=(async()=>{let t=new Image;return t.src=window.BKvetements.imprimes[i],await Promise.all([t.decode(),_3()]),ea(i,Mc(t))})();return yc.set(i,e),e.catch(()=>yc.delete(i)),e}var Sc=i=>i==="deb-blanc"?"deb":"tee";async function Ws(i,e="mur"){let t=Sc(i),n=e!=="mur";n&&!window.BKvetementsHD&&await window.script("visite/vetements-hd");let r=n?window.BKvetementsHD[t==="deb"?"deb":"tee-"+e]:window.BKvetements[t];if(!r)throw Error("Forme absente : "+i+" "+e);let s=new lt(_c(r),await Hs(i)),o=new _t;return s.name=i+" "+e,o.add(s),o}function M3(i,e){let t=new Li,n=new _r(e);t.background=new ht(.35,.38,.43);for(let[r,s,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let f=new lt(new Ct(a,l),new wi({color:new ht(c,c,c)}));f.position.set(r,s,o),f.lookAt(0,0,0),t.add(f)}i.add(new Bi(16776442,14080226,1.03));for(let[r,s,o,a]of[[3,5,4,2],[-3,1,2,.64],[-2,3,-2,1.85]]){let l=new gr(16776699,a);l.position.set(r,s,o),i.add(l)}try{let r=n.fromScene(t,.04);return i.environment=r.texture,i.environmentIntensity=.46,r}finally{n.dispose();for(let r of t.children)r.geometry.dispose(),r.material.dispose()}}window.viewer=async function(i,e,t,n,r=!1){let s=(await Ws(e,"porte")).children[0],o=s.material.map.clone();o.needsUpdate=!0;let a=ea(e,o),l=s.geometry.clone(),c=new _t;c.add(new lt(l,a));let f=()=>{l.dispose(),o.dispose(),a.dispose()};if(n.aborted){f();return}let u,h,d;function p(){d?.disconnect(),f(),h?.dispose(),u?.dispose()}try{let S=function(){n.aborted||v===i.clientWidth&&y===i.clientHeight||(v=Math.max(2,i.clientWidth),y=Math.max(2,i.clientHeight),u.setPixelRatio(r?2:Math.min(2,Math.max(1.5,devicePixelRatio))),u.setSize(v,y,!1),g.aspect=v/y,r||(g.position.z=Math.max(M.y,M.x/g.aspect)*2.34+.055),g.updateProjectionMatrix(),u.render(m,g))},x=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!x||x.isContextLost())throw Error("WebGL 2 indisponible");u=new Gs({canvas:i,context:x,alpha:!0,antialias:!0});let m=new Li,g=new an(r?22.62:29,1,.02,30),_=new _t;m.add(_),_.add(c);let b=new Yt().setFromObject(c,!0),M=b.getSize(new G);if(c.position.sub(b.getCenter(new G)),r)h=M3(m,u),g.position.z=2.5,_.position.set(0,.019,.079),_.scale.setScalar(.8*.968/Math.max(M.y,M.x));else{m.add(new Bi(16775927,12634073,1.67));for(let[A,E,w,C]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let N=new gr(16777215,C);N.position.set(A,E,w),m.add(N)}}let T=(A,E=0)=>{n.aborted||(_.rotation.set(E-(r?.031:0),A,0,"YXZ"),u.render(m,g))};_.rotation.set(r?-.031:0,t,0,"YXZ");let v=0,y=0;return d=new ResizeObserver(S),d.observe(i),S(),n.addEventListener("abort",p,{once:!0}),T}catch(x){throw p(),x}};var hu=[-1.85,1.85].map(i=>({x:i,z:-3.48,demiX:.43,demiZ:1.22,h:1.38})),na=hu.map(({x:i,z:e,demiX:t,demiZ:n})=>[i-t-.28,i+t+.28,e-n-.28,e+n+.28]),Gi=-1.24,Qh=4.46,$r=.81,ta=-7.19,ed=.69,ti=1e-8,S3=[-2.79,2.79,ta-1,-5.44];na.push(S3);var $h=(i,e,t)=>Math.max(e,Math.min(i,t));function td([i,e,t,n],r,s){return r>i+ti&&r<e-ti&&s>t+ti&&s<n-ti}function Jh(i,e){return e>=ta-ti&&e<=ed+ti&&Math.abs(i)<=(e>Gi+ti?$r:Qh)+ti&&!na.some(t=>td(t,i,e))}function nd(i,e){e=$h(e,ta,ed),e>Gi&&Math.abs(i)>$r&&Math.abs(i)-$r>e-Gi&&(e=Gi);let t=e>Gi?$r:Qh;i=$h(i,-t,t);for(let n of na)if(td(n,i,e)){let[r,s,o,a]=n,l=Math.min(i-r,s-i,o<ta?1/0:e-o,a-e);l===i-r?i=r:l===s-i?i=s:l===e-o?e=o:e=a}return[i,e]}function Mr([i,e],[t,n]){if(!Jh(i,e)||!Jh(t,n)||e<=Gi!=n<=Gi&&Math.abs(i+(t-i)*(Gi-e)/(n-e))>$r+ti)return!1;for(let[r,s,o,a]of na){if(Math.max(i,t)<=r+ti||Math.min(i,t)>=s-ti||Math.max(e,n)<=o+ti||Math.min(e,n)>=a-ti)continue;if(t===i||e===n)return!1;let l=(r-i)/(t-i),c=(s-i)/(t-i),f=(o-e)/(n-e),u=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(f,u))>Math.max(0,Math.min(l,c),Math.min(f,u))+ti)return!1}return!0}var Kr=[[-$r,Gi],[$r,Gi],...na.flatMap(([i,e,t,n])=>t<ta?[[i,n],[e,n]]:[[i,t],[i,n],[e,t],[e,n]])],bc=([i,e],[t,n])=>Math.hypot(i-t,e-n),jh=Kr.map(i=>Kr.map(e=>Mr(i,e)?bc(i,e):1/0));function id(i,e){if(Mr(i,e))return[i,e];let t=Kr.length,n=Kr.map(c=>Mr(i,c)?bc(i,c):1/0),r=Array(t).fill(-1),s=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let f=-1;for(let h=0;h<t;h++)!s[h]&&n[h]<o&&(f===-1||n[h]<n[f])&&(f=h);if(f<0)break;s[f]=!0;let u=n[f]+bc(Kr[f],e);u<o&&Mr(Kr[f],e)&&(o=u,a=f);for(let h=0;h<t;h++)n[f]+jh[f][h]<n[h]&&(n[h]=n[f]+jh[f][h],r[h]=f)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=r[c])l.unshift(Kr[c]);return l.unshift(i),l}function rd(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e.at(-1)+bc(i[n-1],i[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return i.at(-1);let r=t*n,s=1;for(;s<e.length-1&&e[s]<r;)s++;let o=(r-e[s-1])/(e[s]-e[s-1]||1);return i[s-1].map((a,l)=>a+(i[s][l]-a)*o)}}}var{smoothstep:on,lerp:hn}=Lt;function mu(i,e=!1){let t={value:new Nt(0,0,0,0)};i.traverse(s=>{if(!s.isMesh)return;s.frustumCulled=!1;let o=s.material,a=s.material=o.clone(),l=o.onBeforeCompile,c=a.userData.vetement==="deb-blanc"?".268":".225";if(a.customProgramCacheKey=()=>"pli-16-"+a.userData.vetement,a.onBeforeCompile=(f,u)=>{f.uniforms.bkProfondeur||l(f,u),f.uniforms.mouvement=t;let h=`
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
transformed=drape;`),f.uniforms.patron=r},e){let f=new Ds({depthPacking:kf});f.customProgramCacheKey=()=>"pli-profondeur-16-"+a.userData.vetement,f.onBeforeCompile=(u,h)=>{u.uniforms.bkProfondeur={value:1},a.onBeforeCompile(u,h)},s.customDepthMaterial=f}});let n=new Yt().setFromObject(i,!0).getSize(new G),r={value:new G(n.x,n.y,1)};return{taille:n,preparer(s,o,a){r.value.z=o?-1:1;let l=on(s,.53,.802),c=l*l*(3-2*l),f=Math.acos(2*c-1)/Math.PI;t.value.set(f,1-on(s,.515,.89),1-on(s,.614,.905),1-on(s,a?.446:.47,a?.641:.665))}}}var pu=new G,Tc=new zt,Ec=new zt,wc=new Ht,b3=(i,e,t,n,r)=>r.position.set(i*(1-t*n),e*(1-t*n),t),Ac=new G,Rc=new G;function cd({objet:i,type:e,t,angle:n,tilt:r,profondeur:s}){let o=e==="can",a=e==="case",l=i.root,c=on(t,.013,.285),f=on(t,.057,.327),u=on(t,.321,.652);i.animer(c*(1-on(t,.728,.902)));let h=a?2.3:o?4.7:2.12,d=a?2.05:o?4.13:1.88,p=a?.93:o?1.38:1.02,x=a?-.372:o?-.321:-.292,g=hn(hn(0,a?-.385:o?-.055:0,f),a?.006:o?.31:0,on(t,.38,.769)),b=hn(hn(-.006,a?-.039:o?-.283:-.183,f),x,u)-Math.sin(Math.PI*u)*(a?.064:o?.086:.07),M=hn(0,-.139,u);b3(g,b,M,s,l),l.scale.setScalar(hn(hn(d,h,f),p,u)*(1-M*s));let T=hn(a?.315:o?.169:.117,a?1.098:o?.453:.246,c);l.rotation.set(hn(T,a?.271:o?.106:.119,u)+r*(1-c),hn(hn(-.43,a?-.084:o?-.29:-.16,c),-.265,u)+n*(1-c),hn(hn(a?.053:o?.018:.019,a?.04:o?.101:.067,f),a?.024:o?-.047:-.069,u)),i.ancrage.getWorldPosition(pu),l.parent&&l.parent.worldToLocal(pu)}var fd=(i,e,t,n,r)=>e.set(t,n,r).multiplyScalar(i.scale.x).applyQuaternion(i.quaternion).add(pu);function ud({objet:i,stickers:e,rangs:t=[-1,0,1],t:n,angle:r=0,tilt:s=0,profondeur:o=.4}){cd({objet:i,type:"pack",t:n,angle:r,tilt:s,profondeur:o});let a=i.root,l=1;for(let c=0;c<3;c++){let f=e[c],u=t[c],h=Math.abs(u),d=n-.02*h,p=[-.008,.008,0][c];if(f.visible=n>.2,!f.visible)continue;let x=on(d,.241,.46),m=on(d,.4,.67),g=on(d,.53,.87),_=Math.sin(Math.PI*on(d,.7,.98));fd(a,Ac,0,hn(-.12,.052,x),p);let b=hn(.12,.085,g)-.052*h*g+p*(.6+.4*(1-g)),M=1-b*o;Rc.set(u*.272*g*M,(.118-.028*h*g+.012*_)*M,b),f.position.copy(Ac).lerp(Rc,m),f.scale.setScalar(hn(.255*a.scale.x,(.7-.075*h*g)*M,m)/l),Tc.copy(a.quaternion),Ec.setFromEuler(wc.set(-.03+s*g,r*g+u*-.16*g,-u*.115*g+.02*_*(c-1),"YXZ")),f.quaternion.copy(Tc).slerp(Ec,m)}}var sd=new G,od=new G,ad=new zt,ld=new zt,du=new zt,T3=new zt().setFromEuler(new Ht(0,Math.PI/2,0));function E3({root:i,cadeau:e,tiroir:t},n,r){let s=on(n,.36,.56),o=on(n,.47,.84),a=Math.sin(Math.PI*on(n,.7,.97)),l=i.scale.x,c=.135,f=1-c*r;sd.set(.158,-.01+.15*s,0).add(t.position).multiplyScalar(l).applyQuaternion(i.quaternion).add(i.position),od.set(.318*f,(-.232+.01*a)*f,c),ad.copy(i.quaternion).multiply(T3),ld.setFromEuler(wc.set(.05,-.4,-.075+.03*a,"YXZ")),du.copy(i.quaternion).invert(),e.position.copy(sd).lerp(od,o).sub(i.position).applyQuaternion(du).divideScalar(l),e.quaternion.copy(du).multiply(ad.slerp(ld,o)),e.scale.setScalar(hn(.27,.66*f/l,o))}function hd({objet:i,type:e,piece:t,pli:n,dos:r,t:s,angle:o=0,tilt:a=0,profondeur:l=.4}){let c=e==="can",f=e==="case",u=i.root;cd({objet:i,type:e,t:s,angle:o,tilt:a,profondeur:l});let h=on(s,c?.218:.241,.448),d=on(s,.38,.609),p=on(s,.487,.872),x=n.taille,m=x.x,g=x.y,_=Math.min(f?.647:c?.686:.637,.76*g/m),b=f?.112:c?.097:.125,M=f?.3:c?.266:.288;fd(u,Ac,0,hn(c?-.061:f?.002:-.027,c?.072:f?.088:.132,h),0);let y=Math.sin(Math.PI*on(s,.398,.83)),S=Math.sin(Math.PI*on(s,.761,.956)),A=hn(.177,.079,p),E=1-A*l,w=(c?-.035:f?0:-.029)+y*(f?.018:c?-.012:-.029),C=on(s,.672,1),N=Math.sin(C*Math.PI*2)*(1-C),P=b+y*.014-S*.009+N*.009;Rc.set(w*E,P*E,A);let F=hn(f?.708:c?.707:.704,_,p),I=M*u.scale.x;t.visible=!0,t.scale.setScalar(hn(I,F*E,d)/g),t.position.copy(Ac).lerp(Rc,d);let D=on(s,.351,.598);Tc.setFromEuler(wc.set(0,r?Math.PI:0,f?-Math.PI/2:0,"ZYX")).premultiply(u.quaternion),Ec.setFromEuler(wc.set(-.031+(f?-.095:.065)*(1-p)+a*p,(r?Math.PI:0)+o*p+(f?.24:-.233)*(1-p)+(f?-.117:.12)*S,(f?-.11:.106)*(1-p)+(f?.021:-.021)*S+N*.019,"YXZ")),t.quaternion.copy(Tc).slerp(Ec,D),n.preparer(s,r,c),i.cadeau&&E3(i,s,l)}var w3=new Proxy({},{get:(i,e)=>window.BKdata[e+".webp"]}),dd="#d0121a",An="#100f10",vn="#f0ebe0",Ln={},gu=new Map;async function pd(){if(Ln.portrait)return;let i=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","couronne"].map(async e=>{Ln[e]=await i(w3[e])}));for(let[e,t]of Object.entries(window.BKemballages||{}))Ln[e]=await i(t);await Promise.all(Object.entries(window.BKproduits||{}).map(async([e,t])=>{Ln["abi-"+e]=await i(t.src)})),window.BKcarte&&(Ln["carte-bk"]=await i(window.BKcarte.src));for(let e of["noir","blanc"]){let t=window.BKvetements?.imprimes?.["tee-"+e];t&&(Ln["dos-"+e]=await i(t))}await Promise.all(Object.entries(window.BKphotos||{}).map(async([e,t])=>{Ln["photo-"+e]=await i(t)}));for(let e of[An,vn]){let t=Wt(1200,600),n=t.getContext("2d");n.drawImage(Ln.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),Ln["lettres"+e]=t}}var kt=i=>Ln[i];function Wt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function cn(i,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let r=new Fr(i);return r.colorSpace=e?Bt:ci,r.anisotropy=n,t&&(r.wrapS=r.wrapT=ln,r.repeat.set(...t)),r}function A3(i){return()=>((i=i*16807%2147483647)-1)/2147483646}function fi(i,e,t,n,{inverse:r=!1,h:s=n/1.9}={}){let o=r?vn:An,a=r?An:vn,l=n*.056;i.fillStyle=o,i.fillRect(e,t,n,s),i.fillStyle=a,i.fillRect(e+l,t+l,n-2*l,s-2*l);let c=Math.min((n-2*l)*.88,(s-2*l)*1.76),f=c/2;i.drawImage(Ln["lettres"+o],e+(n-c)/2,t+(s-f)/2,c,f)}function ia(i,e,t,n){i.drawImage(Ln.portrait,e,t,n,n*1.162)}function md(i,e,t,n,{inverse:r=!1}={}){let s=Ln[r?"dos-noir":"dos-blanc"];s?i.drawImage(s,16,16,1024,1705,e,t,n,n*1.665):ra(i,e,t,n,n*1.665)}function ra(i,e,t,n,r){let s=n/899,o=Math.min(1600-r/s,262),a=u=>t+(u-o)*s,l=t+r-a(1083),c=Math.min(.056*n,(l-.463*n)/2),f=.762*n;i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle="#d00f06",i.fillRect(e,t,n,r),i.drawImage(Ln.portrait,e,a(39),n,1044*s),i.fillStyle=An,i.fillRect(e,a(1083),n,l+1),i.fillStyle="#fdf9f0",i.fillRect(e+.073*n,a(1083)+c,.867*n,.463*n),i.drawImage(Ln["lettres"+An],e+.52*n-f/2,a(1083)+c+.2255*n-f/4,f,f/2),i.restore()}function gd(){let i=Wt(1024,595),e=i.getContext("2d");return fi(e,0,0,1024,{h:595}),cn(i)}var R3=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function C3(i,e,t,n,r){i.save(),i.translate(e,t),i.fillStyle=vn,i.fillRect(0,0,n,r),i.fillStyle=An,i.textBaseline="alphabetic",i.font=`italic 700 ${n*.17}px "BK"`,i.fillText("COMPOSITION",n*.06,r*.13),i.fillText("BADDIE",n*.06,r*.245),i.font=`700 ${n*.07}px "BK"`,i.fillText("\xAE",n*.47,r*.18),Cc(i,n*.56,r*.165,n*.3,r*.08,An),i.fillRect(n*.06,r*.28,n*.88,r*.008),i.font=`600 ${n*.096}px "BK"`,R3.forEach(([s,o],a)=>{let l=r*(.36+a*.085);i.textAlign="left",i.fillText(s,n*.06,l),i.textAlign="right",i.fillText(o+" %",n*.94,l),i.textAlign="left";let c=n*.09+i.measureText(s).width,f=n*.78;for(let u=c;u<f;u+=n*.025)i.fillRect(u,l-2,n*.01,2)}),i.fillRect(n*.06,r*.8,n*.88,r*.14),i.fillStyle=vn,i.font=`italic 700 ${n*.115}px "BK"`,i.fillText("100 % BADDIE",n*.1,r*.9),Cc(i,n*.74,r*.83,n*.16,r*.08,vn),i.restore()}function Cc(i,e,t,n,r,s,o=4){i.fillStyle=s;let a=n/o;for(let l=0;l<o;l++)i.beginPath(),i.moveTo(e+l*a+r*.5,t),i.lineTo(e+l*a+r*.5+a*.55,t),i.lineTo(e+l*a+a*.55,t+r),i.lineTo(e+l*a,t+r),i.fill()}function I3(i,e,t,n,r){i.fillStyle=vn,i.fillRect(e,t,n,r),i.fillStyle=An;let s=A3(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+s()*n*.022;i.fillRect(o,t+r*.1,a,r*.8),o+=a+1.5+s()*n*.02}}var P3={rouge:dd,noir:"#171516",denim:"#5f7f9c",creme:vn};function xd(){let i=Wt(322,512);return i.getContext("2d").drawImage(Ln.couronne,0,0,322,512),cn(i)}function vd(i){return D3("can"+L3(i),()=>{let n=Wt(1792,1024),r=n.getContext("2d"),s=P3[i.fond]||i.fond||dd,o=622;r.fillStyle=s,r.fillRect(0,0,1792,1024),r.fillStyle=An,r.fillRect(0,o,1792,1024-o),r.textBaseline="alphabetic";let a=448;if(i.image){let c=i._img,f=Math.min(600/c.width,560/c.height);r.drawImage(c,a-c.width*f/2,o-c.height*f,c.width*f,c.height*f)}else r.save(),r.beginPath(),r.rect(0,0,1792,o),r.clip(),ia(r,a-282,o-655,564),r.restore();r.fillStyle=vn,r.fillRect(a-262,o+26,524,266),r.drawImage(Ln["lettres"+An],a-240,o+39,480,240),r.fillStyle=An,r.font='600 26px "BK"',r.fillText("\xAE",a+230,o+64),C3(r,1100,84,374,500),r.save(),r.translate(1287,o+24),r.scale(1.12,1.12),r.translate(-1287,-o-24);let l=1115;r.strokeStyle=vn,r.lineWidth=3,r.strokeRect(l-14,o+20,372,214),r.fillStyle=vn,r.fillRect(l-8,o+72,360,156),r.font='italic 700 34px "BK"',r.fillText("EFFETS SECONDAIRES*",l+32,o+58),Cc(r,l+290,o+32,56,26,vn,3),r.beginPath(),r.moveTo(l+18,o+28),r.lineTo(l+2,o+50),r.lineTo(l+11,o+50),r.lineTo(l+6,o+64),r.lineTo(l+22,o+43),r.lineTo(l+13,o+43),r.fill(),r.fillStyle=An,r.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,f)=>{r.fillRect(l,o+84+f*25,9,9),r.fillText(c,l+16,o+94+f*25)}),r.fillRect(l+234,o+80,2,94),r.textAlign="center",r.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,f)=>r.fillText(c,l+294,o+136+f*18)),r.strokeStyle=An,r.lineWidth=3,r.beginPath(),r.moveTo(l+294,o+82),r.lineTo(l+316,o+116),r.lineTo(l+272,o+116),r.closePath(),r.stroke(),r.fillText("!",l+294,o+112),r.textAlign="left",r.fillRect(l,o+182,344,2),r.font='600 16px "BK"',r.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),r.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),r.fillStyle=vn,r.font='600 42px "BK"',r.fillText("330 ml \u212E",l-8,o+306),I3(r,l+180,o+248,176,92),r.restore();for(let c of[0,896]){let f=c+(c?72:1674);r.save(),r.translate(f,0),r.fillStyle=vn,r.fillRect(-58,142,116,556),r.translate(0,698),r.rotate(-Math.PI/2),r.fillStyle=An,r.textBaseline="middle",r.font='600 106px "BK"',r.fillText("BADDIES KILL",20,4,478),r.font='600 34px "BK"',r.fillText("\xAE",508,-34),r.restore(),r.save(),r.translate(f,714),Cc(r,-76,0,112,100,vn,3),r.restore()}return cn(n)})}var L3=i=>i.id+"|"+i.fond+"|"+i.nom+"|"+(i.court||"")+"|"+(i.image?i.image.length:0);function D3(i,e){return gu.has(i)||gu.set(i,e()),gu.get(i)}function yd(){let i=Wt(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),cn(i)}var xu=["violet","rouge","bleu"];async function _d(){if(!window.stickerBK)throw Error("Stickers indisponibles");let i=await Promise.all(xu.map(_=>window.stickerBK(_))),e=i[0].width/i[0].height,t=1,n=.032,r=new Qn,s=e/2,o=t/2;r.moveTo(-s+n,-o),r.lineTo(s-n,-o),r.quadraticCurveTo(s,-o,s,-o+n),r.lineTo(s,o-n),r.quadraticCurveTo(s,o,s-n,o),r.lineTo(-s+n,o),r.quadraticCurveTo(-s,o,-s,o-n),r.lineTo(-s,-o+n),r.quadraticCurveTo(-s,-o,-s+n,-o);let a=new Uo(r,8),{position:l,uv:c}=a.attributes;for(let _=0;_<l.count;_++)c.setXY(_,l.getX(_)/e+.5,l.getY(_)/t+.5);let f=a.clone().rotateY(Math.PI);a.translate(0,0,.0012),f.translate(0,0,-.0012);let u=840,h=Math.round(u/e),d=[["SUR LE FRIGO","DE TON EX."],["L\xC0 O\xD9 C\u2019EST","INTERDIT."],["DANS LE DOS","DE TON CHEF."]],p=["#8a2a94","#d40a12","#0a5fa6"],x=xu.map((_,b)=>{let M=Wt(u,h),T=M.getContext("2d"),v=(A,E,w,C,N,P,F="left",I="BK")=>{T.fillStyle=N,T.textAlign=F,T.font="700 "+C+'px "'+I+'"',T.fillText(A,E,w,P)};T.fillStyle="#f4f0e6",T.fillRect(0,0,u,h),T.save(),T.rotate(-.42),T.globalAlpha=.13;for(let A=-4;A<26;A++)for(let E=-3;E<6;E++)v("BADDIES KILL  971200",E*330+A%2*165,A*62,34,"#17131a");T.restore(),T.fillStyle="#121014",T.fillRect(46,h*.055,u-92,h*.4),T.fillStyle="#f4f0e6",T.fillRect(64,h*.055+18,u-128,h*.4-36);let y=h*.055;v("\xC0 COLLER",u/2,y+h*.128,h*.098,"#121014",u-170,"center"),v(d[b][0],u/2,y+h*.236,h*.098,"#121014",u-170,"center"),v(d[b][1],u/2,y+h*.344,h*.098,p[b],u-170,"center"),T.strokeStyle="#a9a294",T.lineWidth=3,T.beginPath(),T.moveTo(0,h*.535),T.bezierCurveTo(u*.3,h*.505,u*.62,h*.565,u,h*.53),T.stroke(),T.strokeStyle="#ffffff",T.lineWidth=2,T.beginPath(),T.moveTo(0,h*.535+4),T.bezierCurveTo(u*.3,h*.505+4,u*.62,h*.565+4,u,h*.53+4),T.stroke(),v("MODE D\u2019EMPLOI",60,h*.628,h*.043,p[b],u*.7),["1.  Choisis le mauvais endroit.","2.  Colle.","3.  Nie tout."].forEach((A,E)=>v(A,60,h*.682+E*h*.047,h*.036,"#121014",u-240,"left","Arial"));let S=kt("couronne");if(S){let A=Wt(150,238),E=A.getContext("2d");E.drawImage(S,0,0,150,238),E.globalCompositeOperation="source-in",E.fillStyle=p[b],E.fillRect(0,0,150,238),T.drawImage(A,u-196,h*.605,h*.105,h*.105*238/150)}T.fillStyle="#121014",T.fillRect(60,h*.835,u-120,3);for(let A=60,E=b*7+3;A<330;){E=(E*37+11)%101;let w=2+E%6;T.fillRect(A,h*.858,w,h*.072),A+=w+2+E%5}return v("N\xB0 971200",u-60,h*.892,h*.04,"#121014",300,"right"),v("GEN\xC8VE  \xB7  NON REMBOURSABLE",u-60,h*.928,h*.024,"#121014",360,"right"),new qt({map:cn(M),roughness:.62,envMapIntensity:.6})}),m=new _t,g=i.map((_,b)=>{let M=cn(_),T=new _t;return T.name="Sticker "+xu[b],T.add(new lt(a,new qt({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:.16,roughness:.33})),new lt(f,x[b])),m.add(T),T});return{groupe:m,liste:g}}var Md={id:"chips",pose:"face"},aa=.24;function oa(i=46,e=48){let t=window.BKchips,n=t.larg.length,r=(u,h)=>{let d=h*(n-1),p=Math.min(n-2,Math.floor(d)),x=d-p;return u[p]*(1-x)+u[p+1]*x},s=[],o=[],a=[],l=[];for(let u=0;u<=i;u++){let h=u/i;l.push(.5-.5*Math.cos(Math.PI*h)*(1-.24*Math.sin(Math.PI*h)**2))}let c=(u,h)=>Math.sin(u*12.7+h*7.1)*Math.sin(u*5.3-h*11.9+1.3);for(let u=0;u<=i;u++){let h=l[u],d=(.5-h)*t.h/923,p=r(t.larg,h),x=r(t.ep,h),m=Math.min(1,Math.max(0,(Math.min(h,1-h)-.052)/.05));for(let g=0;g<e;g++){let _=2*Math.PI*g/e,b=Math.cos(_),M=Math.sin(_),v=p*Math.sign(b)*Math.abs(b)**.8,y=x*Math.sign(M)*Math.abs(M)**.86;o.push(v,d,Math.sign(M)*(Math.abs(M)<.02?0:1));let S=1-Math.min(1,Math.min(h,1-h)/.34),A=Math.sin(v*58+Math.sign(d)*3)*.0075+Math.sin(v*31-d*22)*.006;y+=Math.sign(M)*Math.abs(M)**.5*m*(S**1.5*A+.0045*c(v*2.2,d*1.6)),y+=(1-m)*.006*Math.sin(v*21+(h<.5?0:2)),s.push(v,d,y)}}for(let u=0;u<i;u++)for(let h=0;h<e;h++){let d=u*e+h,p=u*e+(h+1)%e;a.push(d,p,d+e,p,p+e,d+e)}let f=new rt;return f.setAttribute("position",new We(s,3)),f.setAttribute("plat",new We(o,3)),f.setIndex(a),f.computeVertexNormals(),f.computeBoundingBox(),f.computeBoundingSphere(),f}var sa,Jr,Sd={value:0},bd={value:0};async function vu(i=!1){let e=window.BKchips;sa||(sa=new Image,sa.src=e.atlas,await sa.decode()),Jr||(Jr=new sn(sa),Jr.colorSpace=Bt,Jr.anisotropy=8,Jr.needsUpdate=!0);let t=new qt({map:Jr,...i?{}:{emissive:16777215,emissiveMap:Jr,emissiveIntensity:.17},roughness:.3,metalness:.1,envMapIntensity:i?.95:.7}),n=r=>{let[s,o,a]=e.zones[r];return"vec3("+[(s+a)/e.l,923/e.l,r==="dos"?299/304:1].map(l=>l.toFixed(6)).join(",")+")"};return t.customProgramCacheKey=()=>"sachet-"+i,t.onBeforeCompile=r=>{r.uniforms.irreel=Sd,r.uniforms.temps=bd,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
    if(irreel>.001){float b=fract(sin(dot(floor(vPo.xy*vec2(74.,58.)),vec2(12.9898,78.233)))*43758.5453),s=irreel*1.25-.25*(vPo.y+.5);if(b<s)discard;diffuseColor.rgb+=vec3(1.1,.05,.02)*smoothstep(.10,.0,b-s);}`:""}}`)},t}async function Td(){let i=new _t,e=oa(92,88),t=new lt(e,await vu(!0)),n=new Nr(new Fo(oa(30,30)),new ur({color:16722456,transparent:!0,opacity:0,depthWrite:!1}));n.scale.setScalar(.997),n.visible=!1,t.frustumCulled=!1,i.add(t,n);let r=new Yt().setFromObject(t).getSize(new G);return{m:i,pli:{taille:r,preparer(){}},concept(s,o){Sd.value=s,bd.value=o,n.visible=s>.01,n.material.opacity=Math.min(1,s*1.6)*.9,t.visible=s<.995}}}function Dn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new rt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<i.length;++f){let u=i[f],h=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=i[h].attributes.position.count}l.setIndex(u)}for(let f in s){let u=Ed(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){let d=[];for(let x=0;x<o[f].length;++x)d.push(o[f][x][h]);let p=Ed(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Ed(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new Rt(o,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<t;p++){let x=f.getComponent(h,p);a.setComponent(h+u,p,x)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var dn={l:.2,h:.317,p:.072},Kn={l:.364,h:.1175,p:.0728},fa=.364,ca={devant:.735,dos:.655},wd={rouge:"#da080a",bleu:"#0a74c4",violet:"#a236ac"},qs=2048,la={face:[0,0,2048,662],dessus:[0,672,2048,410],bout:[0,1094,410,662],uniEtui:[8,1772,392,96],paquet:[424,1094,592,938],droite:[1030,1094,213,938],gauche:[1256,1094,213,938],fond:[1484,1094,556,200],uni:[1484,1310,556,200],interieur:[1484,1526,556,240],collerette:[1484,1782,556,240]},Ic=(i,e,t)=>{let[n,r,s,o]=la[i];return[(n+1.5+e*(s-3))/qs,1-(r+1.5+(1-t)*(o-3))/qs]};function Ad(i,e,t,n,r){let s=[],o=[],a=[],l=i/2,c=e/2,f=t/2,u=[[[1,0,0],[0,0,-1],[0,1,0],t,e],[[-1,0,0],[0,0,1],[0,1,0],t,e],[[0,1,0],[1,0,0],[0,0,-1],i,t],[[0,-1,0],[1,0,0],[0,0,1],i,t],[[0,0,1],[1,0,0],[0,1,0],i,e],[[0,0,-1],[-1,0,0],[0,1,0],i,e]],h=[];u.forEach(([p,x,m,g,_],b)=>{let M=s.length/3,T=p[0]?l:p[1]?c:f,v=[-1,-1,1,1],y=[0,1,1,0];for(let S=0;S<4;S++)for(let A=0;A<4;A++){let E=v[A],w=v[S],C=1-y[A],N=1-y[S],P=E*(g/2-(C?n*.293:n)),F=w*(_/2-(N?n*.293:n)),I=T-(C||N?n*.293:0);for(let O=0;O<3;O++)s.push(p[O]*I+x[O]*P+m[O]*F);let D=[0,1,2].map(O=>p[O]+x[O]*E*(C?1:0)+m[O]*w*(N?1:0)),V=Math.hypot(...D);h.push(D[0]/V,D[1]/V,D[2]/V),o.push(...Ic(r[b],P/g+.5,F/_+.5))}for(let S=0;S<3;S++)for(let A=0;A<3;A++){let E=M+S*4+A;a.push(E,E+1,E+5,E,E+5,E+4)}});let d=new rt;return d.setAttribute("position",new We(s,3)),d.setAttribute("normal",new We(h,3)),d.setAttribute("uv",new We(o,2)),d.setIndex(a),d.userData.emballage=!0,d}var Rd=()=>Ad(Kn.l,Kn.h,Kn.p,.0022,["bout","bout","dessus","uniEtui","face","face"]),Cd=()=>Ad(dn.l,dn.h,dn.p,.0035,["droite","gauche","uni","fond","paquet","paquet"]);function Id(){let{l:i,h:e,p:t}=Kn,n=(s,o,a,l,c,f,u,h=1)=>{let d=new Ct(c,f),p=new tt().makeBasis(new G(...o),new G(...a),new G(...s));p.setPosition(...l);let x=d.attributes.uv;for(let m=0;m<4;m++)x.setXY(m,...Ic(u,x.getX(m),x.getY(m)));return d.applyMatrix4(p)},r={gauche:n([-1,0,0],[0,0,1],[0,1,0],[-i/2,0,0],t,e,"bout"),dessus:n([0,1,0],[1,0,0],[0,0,-1],[0,e/2,0],i,t,"dessus"),dessous:n([0,-1,0],[1,0,0],[0,0,1],[0,-e/2,0],i,t,"uniEtui"),avant:n([0,0,1],[1,0,0],[0,1,0],[0,0,t/2],i,e,"face"),dos:n([0,0,-1],[-1,0,0],[0,1,0],[0,0,-t/2],i,e,"face"),droite:n([1,0,0],[0,0,-1],[0,1,0],[i/2,0,0],t,e,"bout")};return{fourreau:Dn([r.gauche,r.dessus,r.dessous,r.avant,r.dos]),bout:r.droite}}function Pd(){let{l:i,h:e,p:t}=dn,n=i/2,r=e/2,s=t/2,o=e*(ca.devant-.5),a=e*(ca.dos-.5),l=()=>{let P=[],F=[],I=[];return{poly(D,V,O){let k=P.length/3;D.forEach((B,K)=>{P.push(...B),F.push(...Ic(V,...O[K]))});for(let B=1;B<D.length-1;B++)I.push(k,k+B,k+B+1)},fin(){let D=new rt;return D.setAttribute("position",new We(P,3)),D.setAttribute("uv",new We(F,2)),D.setIndex(I),D.computeVertexNormals(),D}}},c=P=>P/e+.5,f=P=>P/t+.5;function u(P){let F=l(),I=P?-r:o,D=P?o:r,V=P?-r:a,O=P?a:r;F.poly([[-n,I,s],[n,I,s],[n,D,s],[-n,D,s]],"paquet",[[0,c(I)],[1,c(I)],[1,c(D)],[0,c(D)]]),F.poly([[n,V,-s],[-n,V,-s],[-n,O,-s],[n,O,-s]],"paquet",[[0,c(V)],[1,c(V)],[1,c(O)],[0,c(O)]]),F.poly([[n,I,s],[n,V,-s],[n,O,-s],[n,D,s]],"droite",[[0,c(I)],[1,c(V)],[1,c(O)],[0,c(D)]]),F.poly([[-n,V,-s],[-n,I,s],[-n,D,s],[-n,O,-s]],"gauche",[[0,c(V)],[1,c(I)],[1,c(D)],[0,c(O)]]),P?F.poly([[-n,-r,-s],[n,-r,-s],[n,-r,s],[-n,-r,s]],"fond",[[0,1],[1,1],[1,0],[0,0]].map(([fe,Ee])=>[fe,1-Ee])):F.poly([[-n,r,s],[n,r,s],[n,r,-s],[-n,r,-s]],"uni",[[0,0],[1,0],[1,1],[0,1]]);let k=.0022,B=n-k,K=s-k,te=[[0,0],[1,0],[1,1],[0,1]],Y=P?-r+k:0,se=P?-r+k:o,ye=P?o:r-k,q=P?-r+k:a,H=P?a:r-k;F.poly([[B,se,K],[-B,se,K],[-B,ye,K],[B,ye,K]],"interieur",te),F.poly([[-B,q,-K],[B,q,-K],[B,H,-K],[-B,H,-K]],"interieur",te),F.poly([[B,q,-K],[B,se,K],[B,ye,K],[B,H,-K]],"interieur",te),F.poly([[-B,se,K],[-B,q,-K],[-B,H,-K],[-B,ye,K]],"interieur",te),P||F.poly([[-B,r-k,-K],[B,r-k,-K],[B,r-k,K],[-B,r-k,K]],"interieur",te);let W=(fe,Ee,Q,ie)=>F.poly(P?[fe,Ee,Q,ie]:[ie,Q,Ee,fe],"interieur",te),j=P?D:I,re=P?O:V;return W([-n,j,s],[n,j,s],[B,j,K],[-B,j,K]),W([n,j,s],[n,re,-s],[B,re,-K],[B,j,K]),W([n,re,-s],[-n,re,-s],[-B,re,-K],[B,re,-K]),W([-n,re,-s],[-n,j,s],[-B,j,K],[-B,re,-K]),F.fin()}let h=u(!0),d=u(!1).translate(0,-a,s),p=l(),x=.0048,m=n-x,g=s-x,_=r-.017,b=o+e*.028,M=i*.135,T=e*.022,v=o-e*.12,y=[[0,0],[1,0],[1,1],[0,1]],S=[[-m,v],[m,v],[m,_-T],[m-T,_],[m-M+T*.6,_],[m-M,_-T],[m-M,b+T],[m-M-T,b],[-m+M+T,b],[-m+M,b+T],[-m+M,_-T],[-m+M-T*.6,_],[-m+T,_],[-m,_-T]],A=new Qn(S.map(P=>new Ne(...P))),E=new Ui(A,{depth:.0016,bevelEnabled:!1});E.clearGroups();let w=E.attributes.uv;for(let P=0;P<w.count;P++)w.setXY(P,...Ic("collerette",.5,.5));E.translate(0,0,g-.0016);let C=P=>P.index?P.toNonIndexed():P,N=Dn([C(E)]);for(let P of[-1,1])for(let F of[1,-1]){let I=m-(F<0?.0016:0),D=[[P*I,v,g],[P*I,v,-g],[P*I,_-.012,-g],[P*I,_-T,g]];p.poly(P*F>0?D:D.slice().reverse(),"collerette",y)}return{corps:h,couvercle:d,collerette:Dn([N,C(p.fin())]),charniere:[0,a,-s],lignes:{yf:o,yb:a,creux:b}}}var N3={bleu:[0,.655],violet:[.022,.735]},U3={bleu:"#0075c9",violet:"#af37af"},F3=(i,e)=>e&&U3[i]||wd[i];function Ld(i,e){let t=i==="rouge"&&!matchMedia("(pointer:coarse)").matches?1:.5,n=Wt(qs*t,qs*t),r=n.getContext("2d");r.scale(t,t),r.imageSmoothingQuality="high";let s=F3(i,e),o="#0d0b0c",a=(x,m,g,_,b)=>{r.fillStyle=b,r.fillRect(x,m,g,_)};a(0,0,qs,qs,s);let l=(x,m)=>{let[g,_,b,M]=la[x];r.save(),r.translate(g,_),r.beginPath(),r.rect(0,0,b,M),r.clip(),a(0,0,b,M,s),m?.(b,M),r.restore()};function c(x,m,g,_,b,M=.3){if(r.save(),r.beginPath(),r.rect(x,m,g,_),r.clip(),i==="rouge"||!e){let T=kt("portrait"),v=g*T.height/T.width;r.drawImage(T,x,m+b-v*.23,g,v)}else{let[T,v]=N3[i],y=(v-T)*e.height,S=g*y/e.width;r.drawImage(e,0,T*e.height,e.width,y,x,m+Math.min(0,(_-S)*M),g,S)}r.restore()}function f(x,m,g,_,b){a(x,m,g,_,o),a(x+b,m+b,g-2*b,_-2*b,vn);let M=Math.min((g-2*b)*.88,(_-2*b)*.86*2);r.drawImage(kt("lettres"+An),x+(g-M)/2,m+(_-M/2)/2,M,M/2)}let u=kt("cartouche"),h=kt("cartouche-bout"),d=.4455;l("face",(x,m)=>{u?r.drawImage(u,0,0,x,m):(c(0,0,x*d,m,20),f(x*d,0,x*(1-d),m,26)),i!=="rouge"&&e&&(a(0,0,x*d,m,s),c(0,0,x*d,m,0,.22))}),l("bout",(x,m)=>{h?r.drawImage(h,0,0,x,m):(c(0,0,x,m*.63,16),f(0,m*.63,x,m*.37,12)),i!=="rouge"&&e&&(a(0,0,x,m*.63,s),c(0,0,x,m*.63,0,.3))}),l("dessus",(x,m)=>{let g=x*.272,_=m*.76;if(u?(a((x-g)/2,(m-_)/2,g,_,o),r.drawImage(u,u.width*.4635,u.height*.045,u.width*.522,u.height*.91,(x-g)/2+9,(m-_)/2+9,g-18,_-18)):f((x-g)/2,(m-_)/2,g,_,9),i==="rouge"){let b=kt("portrait"),M=x*.375,T=M*b.height/b.width;r.save(),r.beginPath(),r.rect(0,m-36,x*d,36),r.clip(),r.drawImage(b,x*.055,m-36-T*.188,M,T),r.restore()}}),l("uniEtui"),l("uni"),l("paquet",(x,m)=>{i!=="rouge"&&e?r.drawImage(e,0,e.height*.045,e.width,e.height*.955,0,0,x,m):ra(r,0,0,x,m);let g=m*(1-ca.devant);a(0,g-1.4,x,2.2,"#0009"),a(0,g+.8,x,1.4,"#ffffff3d")});for(let[x,m]of[["droite",["Une seule baddie","peut mener \xE0 une","addiction s\xE9v\xE8re"]],["gauche",["Fr\xE9quenter une baddie","peut d\xE9clencher une","calvitie pr\xE9coce"]]])l(x,(g,_)=>{let b=_*.7;a(0,b,g,_-b,o),a(8,b+13,g-16,_-b-26,"#f8f6f0"),r.save(),r.translate(g/2,b+(_-b)/2),r.rotate(-Math.PI/2),r.fillStyle=o,r.textAlign="center",r.textBaseline="middle",r.font="700 45px BK",m.forEach((v,y)=>r.fillText(v,0,(y-1)*51,_-b-50)),r.restore(),r.strokeStyle="#0008",r.lineWidth=2,r.beginPath();let M=_*(1-ca.devant),T=_*(1-ca.dos);x==="droite"?(r.moveTo(0,M),r.lineTo(g,T)):(r.moveTo(0,T),r.lineTo(g,M)),r.stroke()});l("fond",(x,m)=>{a(0,0,x,m,o),r.fillStyle="#fff",r.textAlign="center",r.font="700 47px BK",r.fillText("World Kultur\u2122",x*.32,74),r.font="700 34px BK",r.fillText("x",x*.32,112),r.font="700 45px BK",r.fillText("oSe",x*.32,158);let g=kt("couronne");if(g){let _=Wt(g.width,g.height),b=_.getContext("2d");b.drawImage(g,0,0),b.globalCompositeOperation="source-in",b.fillStyle=wd.rouge,b.fillRect(0,0,_.width,_.height);let M=m*.7;r.drawImage(_,x*.72,m*.15,M*g.width/g.height,M)}});{let[x,m,g,_]=la.interieur;a(x,m,g,_,"#ece6da")}{let[x,m,g,_]=la.collerette;a(x,m,g,_,i==="rouge"?"#c40a0d":s)}r.globalAlpha=.24;for(let x of["paquet","droite","gauche","uni","fond"]){let[m,g,_,b]=la[x];r.strokeStyle="#fff",r.lineWidth=2.2,r.strokeRect(m+2,g+2,_-4,b-4)}r.globalAlpha=1;let p=Mc(n,{aniso:8});return new qt({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.16,roughness:.42,metalness:0,envMapIntensity:.7})}function Dd(){let t=Wt(1024,256),n=t.getContext("2d");n.fillStyle="#f3c91a",n.fillRect(0,0,1024,256),n.fillStyle="#100e0f",n.save(),n.beginPath(),n.rect(0,0,1024,256),n.clip();for(let s of[0,222])for(let o=-60;o<1084;o+=64)n.beginPath(),n.moveTo(o,s+34),n.lineTo(o+32,s+34),n.lineTo(o+66,s),n.lineTo(o+34,s),n.fill();n.restore(),n.font="700 176px BK",n.textAlign="center",n.textBaseline="middle";for(let s of[1024*.25,1024*.75])n.fillText("SOON",s,256/2+6,430);let r=Mc(t,{aniso:8});return r.wrapS=ln,new qt({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.2,roughness:.5,side:Pt})}var Ri={r:.036,h:.15};function ua(i=16){let{r:e,h:t}=Ri,n=f=>f*t,r=new Kt([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([f,u])=>new Ne(f,n(u))),i),s=r.attributes.uv,o=r.attributes.position;for(let f=0;f<s.count;f++)s.setXY(f,s.getX(f),Lt.clamp((o.getY(f)/t-.045)/.9,0,1));let a=f=>new Kt(f.map(([u,h])=>new Ne(u,n(h))),i),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:r,metal:Dn([l,c])}}var Nd=i=>{let e=vd(i);return new qt({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var Xs=Math.PI/2,nr=Lt.smoothstep;function Vi(i,e=0,t=0,n=0){let r=new _t;return r.position.set(e,t,n),i.add(r),r}function vi(i,e,t,n=0,r=0,s=0){let o=new lt(e,t);return o.position.set(n,r,s),i.add(o),o}var es=(i,e=.65,t=0,n={})=>new qt({color:i,roughness:e,metalness:t,...n}),Pc;function B3(){if(Pc)return Pc;let i=345,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let s=0;s<n.length;s++)n[s]=238+17*e();for(let s=0;s<16384;s++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let r=new xn(n,t,t,Oi);return r.generateMipmaps=!0,r.minFilter=Jt,r.magFilter=Ot,r.wrapS=r.wrapT=ln,r.needsUpdate=!0,Pc=es(16777215,.82,.018,{vertexColors:!0,bumpMap:r,bumpScale:.0026,side:Pt}),Pc}function _u(i){let e=[];function t(s,o,a=0){let l=new ht(o),c=s.attributes.position,f=s.attributes.uv,u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-f.getY(h));u[3*h]=d*l.r,u[3*h+1]=d*l.g,u[3*h+2]=d*l.b}s.setAttribute("color",new Rt(u,3)),e.push(s)}function n(s,o,a,l,c,f,u,h=0,d=0,p=0,x=0){let m=new Zt(l,c,f);m.rotateX(d),m.rotateY(p),m.rotateZ(x),m.translate(s,o,a),t(m,u,h)}function r(){vi(i,Dn(e),B3())}return{ajouterPli:t,panneau:n,terminer:r}}var jr;function Mu(i){jr??=Pd();let e=new _t,{l:t,h:n,p:r}=dn,[s,o,a]=jr.charniere;vi(e,jr.corps,i.mat),vi(e,jr.collerette,i.mat);let l=Vi(e,s,o,a);vi(l,jr.couvercle,i.mat);let c=_u(e);c.panneau(0,o,a+4e-4,t-.006,.0024,.0012,15986146,.1),c.terminer();let f=vi(e,new Ct(t-.012,r-.012).rotateX(-Xs),es(1774098,.95),0,jr.lignes.yf-n*.3,0);f.name="fond";let u=Vi(e,0,jr.lignes.creux-.012,0);return{root:e,largeur:t,hauteur:n,ancrage:u,animer(h){l.rotation.x=-1.93*nr(h,0,.88)+.07*nr(h,.87,1)}}}var yu;function Ud(i){yu??=Id();let e=new _t,{l:t,h:n,p:r}=Kn,s=r/2,o=n/2,a=Vi(e),l=Vi(e);vi(a,yu.fourreau,i.mat),vi(l,yu.bout,i.mat);let c=_u(a),f=_u(l),u=13286823,h=15327697;for(let _ of[-1,1]){c.panneau(0,0,_*(s-.0013),t-9e-4,n-.001,.0018,u,.56),c.panneau(0,_*(o-.0013),0,t-9e-4,.0018,r-.0044,u,.6),f.panneau(0,-.006,_*(s-.0052),.354,.096,.0034,h,.21),f.panneau(0,.0424,_*(s-.006),.353,.0022,.0046,16183260);for(let b of[-.169,.169])f.panneau(b,-.007,_*(s-.0073),.012,.09,.0011,13813685,.32)}f.panneau(0,-o+.0045,0,.357,.0045,r-.01,13682871),f.panneau(-.174,-.006,0,.004,.096,r-.012,12827042,.36),f.panneau(.179,0,0,.005,n-.006,r-.006,15195594,.22);let d=r-.016,p=new Ct(.349,d+.05,70,22),x=p.attributes.position;for(let _=0;_<x.count;_++){let b=x.getX(_),M=-x.getY(_),T=Math.abs(M),v=d/2,y=Math.sign(M)*Math.min(T,v),S=Math.max(0,T-v),A=.0016*Math.sin(171*b+63*M)+.0011*Math.sin(365*b-165*M)+9e-4*Math.sin(97*b+240*M);x.setXYZ(_,b,-o+.0085+S*1.5+A*(S>0?.5:1)+.004*Math.max(0,Math.abs(b)-.155)*30,y*(1-.05*S*20)+(S>0?-Math.sign(M)*(.0014+Math.abs(A)):0))}p.computeVertexNormals(),vi(l,p,es(1512730,.62,.02,{side:Pt,envMapIntensity:.8})),c.terminer(),f.terminer();let m=Vi(l,-.022,-.004,0),g=Mu(i).root;return g.name="cadeau",e.add(g),{root:e,largeur:t,hauteur:n,ancrage:m,cadeau:g,tiroir:l,animer(_){let b=nr(_,0,1);a.position.x=-.182*b,l.position.x=.166*b}}}function O3(i,e,t){let n=new Ui(i,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-Xs),n}function ha(i,e=80){return new Kt(i.map(([t,n])=>new Ne(.001*t,.001*n)),e)}function Sr(i,e,t){return new kn(i*.001,e*.001,7,80).rotateX(-Xs).translate(0,t*.001,0)}function br(i,e,...t){let n=Dn(t);n.clearGroups(),vi(i,n,e)}function z3(){let i=new Qn;i.moveTo(-.0038,6e-4),i.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),i.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),i.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),i.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),i.closePath();let e=new Ni;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new Ni;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),i.holes.push(e,t),O3(i,74e-5,39e-5)}function Qr(i,e,t,n,r,s=24){return new Ut(.001*i,.001*i,.001*e,s).rotateZ(Xs).translate(.001*t,.001*n,.001*r)}function Fd(i){let e=new _t,t=ua(80),n=-Ri.h/2,r=Ri.h*.955+n,s=es(12172997,.37,.67),o=es(15000806,.23,.69),a=es(4737361,.37,.62);vi(e,t.corps,i.mat,0,n,0).rotation.y=-Xs;let l=ha([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=ha([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),f=ha([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),u=f.attributes.position,h=[];for(let T=0;T<u.count;T++){let v=.032+.37*nr(u.getY(T),.029,.07);h.push(.85*v,.93*v,v)}f.setAttribute("color",new We(h,3)),vi(e,f,es(10921901,.53,.42,{vertexColors:!0})),br(e,s,c,l),br(e,o,Sr(29.72,.14,71.98),Sr(27.91,.09,73.46)),br(e,a,Sr(29.64,.15,70.26),Sr(25.97,.265,69.87));let d=Vi(e);d.rotation.y=-.94,br(d,o,Qr(.89,9,0,73.78,-27.58),Qr(1.13,2,-3.45,73.78,-27.58),Qr(1.13,2,3.45,73.78,-27.58));let p=Vi(d,0,.07378,-.02758),x=Vi(p,0,-.00285,.02758),m=new Zt(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);br(p,s,m,Qr(1.08,4.76,0,0,0));let g=ha([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);br(x,s,g),br(x,o,Sr(25.41,.2,-.01),Sr(20.64,.09,.13),Sr(15.82,.14,-.59),Sr(13.13,.14,-.59),ha([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),Qr(.97,7.53,0,1.59,15.9));let _=Vi(x,0,.00159,.0159);vi(_,z3(),o);let b=new kn(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-Xs).translate(0,77e-5,-.0169);br(_,s,b,Qr(1.08,1.72,-2.61,0,0),Qr(1.08,1.72,2.61,0,0));let M=Vi(e,0,r,0);return{root:e,largeur:Ri.r*2,hauteur:Ri.h,ancrage:M,animer(T){_.rotation.x=1.025*nr(T,0,.264)-.936*nr(T,.31,.89),p.rotation.x=-.088*nr(T,.115,.22)-2.483*nr(T,.205,.917)+.062*nr(T,.905,1)}}}var{smoothstep:Bd,lerp:Ys}=Lt,k3={pack:Mu,case:Ud,can:Fd};function da(i,e){let t=new Li,n=new an(42,1,.012,70);t.environment=i.scene.environment,t.environmentIntensity=.49,t.add(new Bi(16775927,13751520,.74));for(let[S,A,E,w]of[[3,3.1,5.2,1.72],[-3,1,2,.6],[-2,3,-2,1.75]]){let C=new gr(16776699,w);C.position.set(S,A,E),t.add(C)}let r=new _t;t.add(r);let s=new Map,o=new Map,a=new Map,l,c,f,u,h=null,d=null,p=S=>S.type==="mur"||S.type==="chips",x=new _t,m=new G,g=new zt,_=new G,b=new zt,M=new Ht,T=S=>{let A=S.produit.modele||S.produit.id;return A==="stickers"||A==="chips"?A:A+(S.type==="mur"?"/cintre":"/porte")};async function v(S){let[A,E]=S.split("/"),w=await Ws(A,E);o.set(S,{m:w,pli:mu(w)})}let y={scene:t,camera:n,voile:0,neuf:!1,foyer:new G(.35,.5,1.7),haute(S){let A=T(S);return a.has(A)||a.set(A,(A==="stickers"?_d().then(E=>{h=E}):A==="chips"?Td().then(E=>{d=E,o.set(A,E)}):v(A)).then(()=>{y.neuf=!0}).catch(()=>a.delete(A))),a.get(A)},installer(S){l=S;let A=S.type+"/"+S.style+"/"+S.code;if(c=null,r.position.set(0,0,0),r.scale.setScalar(1),r.quaternion.identity(),p(S)||(s.has(A)||s.set(A,k3[S.type](S,i)),c=s.get(A),r.add(c.root)),S.type==="pack"){u=null,f=h?.groupe||x,f.visible=!0,r.add(f),y.cadrer();return}if(S.type==="chips"){({m:f,pli:u}=d||{m:x,pli:{taille:new G(1,1,1),preparer(){}}}),d?.concept(0,0),r.add(f),y.cadrer();return}let E=T(S);if(!o.has(E)&&!o.has(S.modele)){let w=S.modele.clone();w.position.set(0,0,0),w.rotation.set(0,0,0),w.scale.setScalar(1),w.traverse(C=>{C.isMesh&&(C.material=i.portant.matieres[S.produit.modele])}),o.set(S.modele,{m:w,pli:mu(w)})}({m:f,pli:u}=o.get(E)||o.get(S.modele)),r.add(f),y.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let S=new tt().multiplyMatrices(e.matrixWorldInverse,l.matrice);l.type==="can"&&S.multiply(new tt().makeRotationY(Math.PI*.5)),S.decompose(m,g,_)},rendre({vol:S,geste:A,angle:E,tilt:w,zone:C,sansBoite:N=0,rangs:P,lecture:F=0,concept:I=0,secousse:D=0,modele:V=null,pose:O=null}){let k=2*Math.tan(e.fov*Math.PI/360),B=(C.x+C.width*.5)/innerWidth-.5,K=.5-(C.y+C.height*.5)/innerHeight,te=Bd(S,0,1),Y=(O||l.produit.pose)==="dos",se=Ys(k,.43,te),ye=se*n.aspect,q=se*C.height/innerHeight,H=ye*C.width/innerWidth;n.fov=Math.atan(se*.5)*360/Math.PI,n.updateProjectionMatrix();let W=Math.max(.01,-m.z)*k/se;if(y.voile=te*.995,y.foyer.set(B+.5,K+.5,n.aspect),p(l)){l.type==="chips"&&d&&f!==d.m&&(r.remove(f),{m:f,pli:u}=d,r.add(f)),l.type==="chips"&&d?.concept(I,performance.now()/1e3);let re=Math.min(q*(C.width<C.height?.71:.758)/u.taille.y,H*.839/u.taille.x);if(f.visible=!0,u.preparer(1,Y,!1),f.position.set(Ys(m.x/W,B*ye,te),Ys(m.y/W,K*se+.035*q,te)+.042*se*Math.sin(te*Math.PI),-1),f.scale.setScalar(Ys(_.x/W,re,te)*(1+F*.72)*(1-D*.025)),F){let fe=re*1.72*F;f.position.x+=.118*fe,f.position.y-=.165*fe}b.setFromEuler(M.set(-.04+w,(Y?Math.PI:0)+E,D*.07*Math.sin(performance.now()*.045),"YXZ")),f.quaternion.copy(g).slerp(b,te);return}if(l.type==="pack"&&h&&f!==h.groupe&&(r.remove(f),f=h.groupe,f.visible=!0,r.add(f)),A<.2&&l.type!=="pack"){let re=T(l);o.has(re)&&f!==o.get(re).m&&(r.remove(f),{m:f,pli:u}=o.get(re),r.add(f))}if(l.type==="case"&&V&&A>=.2){let re=V+"/porte";a.has(re)||a.set(re,v(re).then(()=>{y.neuf=!0}).catch(()=>a.delete(re))),o.has(re)&&f!==o.get(re).m&&(r.remove(f),{m:f,pli:u}=o.get(re),r.add(f))}let j=Math.min(H*.972,q*.915);if(r.position.set(B*ye,K*se+.022*q,-1),r.scale.setScalar(j),r.quaternion.identity(),c.root.visible=N<1,l.type!=="pack"?hd({objet:c,type:l.type,piece:f,pli:u,dos:Y,t:A,angle:E,tilt:w,profondeur:j}):h&&ud({objet:c,stickers:h.liste,rangs:P,t:A,angle:E,tilt:w,profondeur:j}),N>0){let re=Bd(N,0,1);c.root.scale.multiplyScalar(Math.max(.001,1-re)),c.root.position.y-=re*.068,f.position.x*=1-re,f.position.y=Ys(f.position.y,.021,re),f.scale.lerp(_.clone().setScalar(.782*(1-f.position.z*j)/Math.max(u.taille.x,u.taille.y)),re)}if(te<1){let re=c.root,fe=_.x/W/re.scale.x;b.copy(re.quaternion).invert().premultiply(g);let Ee=m.clone().divideScalar(W);Ee.z=-1,Ee.sub(re.position.clone().multiplyScalar(fe).applyQuaternion(b)),r.quaternion.slerp(b,1-te),r.position.lerp(Ee,1-te),r.position.y+=Math.sin(Math.PI*te)*.047*se,r.scale.setScalar(Ys(fe,j,te))}},preparer(){f.visible=!0;for(let S of h?.liste||[])S.visible=!0},textures(){let S=new Set;return r.traverse(A=>{for(let E of Object.values(A.material||{}))E?.isTexture&&S.add(E)}),S},ranger(){l&&(c&&r.remove(c.root),r.remove(f),l=null,y.voile=0)}};return y}function Od(i){let e=new _t;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new lt(new hr(o-a,o,48),new wi({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),r=t(.094,.012,16773598),s=0;return e.visible=!1,i.add(e),{placer(o,a){s=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}s+=o;let l=s*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,r.material.opacity=.88}}}var G3=new Gr(-1,1,1,-1,0,1),Su=class extends rt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},V3=new Su,Lc=class{constructor(e){this._mesh=new lt(V3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function zd(i,e,t,n){let r=new yn(1,1,{type:un,samples:n?0:2}),s=()=>new yn(1,1,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=s(),a=s(),l=s(),c=s(),f=new Lc(null),u={value:new Ne},h={value:1},d=(v,y)=>new en({uniforms:v,fragmentShader:y,depthTest:!1,depthWrite:!1,blending:Qi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:r.texture}},`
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
  }`),g=null,_=0,b=d({src:{value:null},intensite:{value:0},foyer:{value:new G(.35,.5,1.7)}},`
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
  }`);function M(v,y){f.material=v,i.setRenderTarget(y),f.render(i)}function T(v,y,S,A){x.uniforms.src.value=v.texture,x.uniforms.stepUV.value.set(S/v.width,A/v.height),M(x,y)}return{target:r,reveal:h,setSize(v,y){r.setSize(v,y),u.value.set(1/v,1/y);for(let[S,A]of[[o,2],[a,4],[l,8],[c,8]])S.setSize(Math.ceil(v/A),Math.ceil(y/A))},render(v=null,y=!1){if(v){if(_&&(clearTimeout(_),_=0),!g||y){g||(g=new yn(1,1,{type:un}));let E=Math.min(1,1280/r.width,1080/r.height);g.setSize(Math.round(r.width*E),Math.round(r.height*E)),i.setRenderTarget(g),i.render(e,t),b.uniforms.src.value=g.texture}b.uniforms.intensite.value=v.voile,v.foyer&&b.uniforms.foyer.value.copy(v.foyer),M(b,r);let A=i.autoClear;i.autoClear=!1,i.clearDepth(),i.render(v.scene,v.camera),i.autoClear=A}else g&&!_&&(_=setTimeout(()=>{g.dispose(),g=null,b.uniforms.src.value=null,_=0},5500)),i.setRenderTarget(r),i.render(e,t);let S=i.autoClear;i.autoClear=!1,M(p,o),T(o,a,1.17,1.05),T(a,l,1.65,1.25),T(l,c,1.75,1.35),M(m,null),i.autoClear=S}}}function kd(i){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,r={x:1,y:1,gain:1,bords:!i.matches},s=0,o=0;try{let f=JSON.parse(localStorage.getItem(t));if(f){for(let u of["x","y"])f[u]===-1&&(r[u]=-1);f.gain>=.5&&f.gain<=1.8&&(r.gain=Number(f.gain)),typeof f.bords=="boolean"&&(r.bords=f.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(r))}catch{}},l=(f,u)=>{let h=Math.max(0,Math.min(1,(Math.abs(f)-u)/(1-u)));return Math.sign(f)*h*h*(3-2*h)},c=()=>{s=o=0,n=0};return{stop:c,parametres:()=>({...r}),modifier(f){c(),Object.assign(r,f),a()},glisser(f,u,h,d){let p=f.pointerType==="touch",x=r.gain*(f.buttons===2?-1:1),m=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*u*m*(p?r.x:1),x*h*m*(p?r.y:1)]},avancer(f,u,h){if(!u||!r.bords){c();return}let d=-l(2*u.x/innerWidth-1,.705)*1.76,p=-l(2*u.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-f*13);s+=(d-s)*x,o+=(p-o)*x,h(s*f*r.gain,o*f*r.gain)}}}var H3={pack:[dn.l,dn.h,dn.p],can:[Ri.r*2,Ri.h,Ri.r*2],case:[Kn.l,Kn.h,Kn.p],chips:[.66,1.01,.18]},W3=new G,ts=new G,Dc=new Ei,Nc=new G,q3={id:"stickers",pose:"face"};async function Gd({serie:i,produits:e,espace:t,models:n}){let r=b=>!window.editionsDisponibles||window.editionsDisponibles.includes(b),s=[],o=new Map,a=Cd(),l={},c={},f=await Promise.all(Object.entries(window.BKportraits||{}).map(async([b,M])=>{let T=new Image;return T.src=M,await T.decode(),[b,T]}));for(let[b,M]of f){let T=new sn(M);T.colorSpace=Bt,T.needsUpdate=!0,T.anisotropy=4,l[b]=T}for(let b of["rouge","bleu","violet"])c[b]=Ld(b,l[b]?.image);let u=c.rouge,h=Rd();function d(b,M,T,v="rouge"){let y=b.replace(/[0-9]+$/,""),S=Number(b.slice(y.length)),A=(y==="can"?t.canettes:t.comptoir)[S],E=M[0].clone();y==="can"&&E.multiply(new tt().makeTranslation(0,Ri.h/2,0));let w=H3[y],C=y==="pack",N=y==="chips",P={uid:b+"-"+s.length,code:b,type:y,style:v,mat:T,matrices:M,matrice:E,produit:C?q3:N?Md:e[A],modele:C||N?null:n[A],disponible:r(v),inv:E.clone().invert(),centre:new G().setFromMatrixPosition(E),box:new Yt().setFromCenterAndSize(W3,new G(...w))};return s.push(P),o.has(b)||o.set(b,[]),o.get(b).push(P),P}function p(b,M,T,v,y,S,A,E="rouge"){let w=c[E]||u;return d(M,[i(b,a,w,T,v,y,S,S,S,0,A)],w,E)}function x(b,M,T="rouge"){let v=c[T]||u;return d("case"+M,[i(b,h,v,0,0,0)],v,T)}function m(b,M,T,v,y){let S=null,A=1/0,E=null,w=1/0;for(let C of o.get(b)||[]){if(!C.disponible||y&&C.style!==y)continue;ts.copy(C.centre).project(T);let N=((ts.x-v.x)*T.aspect)**2+(ts.y-v.y)**2;if(ts.z>=-1&&ts.z<=1&&N<A&&Math.abs(ts.x)<=1&&Math.abs(ts.y)<=1&&(S=C,A=N),Dc.copy(M).applyMatrix4(C.inv),Dc.intersectBox(C.box,Nc)){let P=Nc.applyMatrix4(C.matrice).distanceToSquared(M.origin);P<w&&(w=P,E=C)}}return E||S}function g(b,M){let T=1/0,v=null;for(let y of o.get(b)||[]){if(Dc.copy(M).applyMatrix4(y.inv),!Dc.intersectBox(y.box,Nc))continue;let S=Nc.applyMatrix4(y.matrice).distanceToSquared(M.origin);S<T&&(T=S,v=y)}return!!v&&!v.disponible}function _(b){let M=e.findIndex(y=>y.id===b);if(M<0)return null;let T=n[M];T.updateWorldMatrix(!0,!1);let v=T.matrixWorld.clone();return{uid:"mur-"+b,type:"mur",style:"gen\xE8ve",modele:T,matrice:v,produit:e[M],centre:new G().setFromMatrixPosition(v)}}return{units:s,portraits:l,paquet:p,etui:x,ajouter:d,chercher:m,indisponible:g,pack:u,simple:a,portant:_}}async function X3(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i.src):Uint8Array.from(atob(i.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),r=Uint16Array.from({length:256},(l,c)=>yo.toHalfFloat((c/255)**2*6)),s=0;function o(l){let c=[];for(let f=0;f<6;f++){let u=new Uint16Array(l*l*4);for(let h=0;h<u.length;h+=4)u[h]=r[n[s++]],u[h+1]=r[n[s++]],u[h+2]=r[n[s++]],u[h+3]=15360;c.push(new xn(u,l,l,Gn,un))}return c}let a=new Ur(o(i.w));a.type=un,a.format=Gn,a.minFilter=Jt,a.magFilter=Ot,a.generateMipmaps=!1;for(let l=1;l<i.count;l++)a.mipmaps.push({image:o(i.w>>l)});if(s!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function Vd(i,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await X3(window.BKenv)}catch(a){console.warn(a.message)}let n=new Zr(128,{type:un}),r=new xr(.08,26,n);t.mesh.visible=!1,r.position.set(0,1.52,-4.28),r.update(i,e),t.mesh.visible=!0;let s=new _r(i),o=s.fromCubemap(n.texture);if(s.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=i.getContext(),f="",u=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),m=new Uint8Array(p*p*3);i.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let g=0,_=0;g<x.length;g+=4,_+=3)for(let b=0;b<3;b++)m[_+b]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[g+b])/6)));for(let g=0;g<m.length;g+=16384)f+=String.fromCharCode(...m.subarray(g,g+16384));u+=m.length}i.setRenderTarget(null),window.sondePrete={w:a,count:l,size:u,src:btoa(f)}}return o.texture}var Te={nuit:"#121014",creme:"#f5ecd9",rouge:"#da080a",bleu:"#2b5bff",or:"#e8b44c",gris:"#76707c",violet:"#7a2fb0"};function yt(i,e,t,n,r,s,o){i.save(),i.translate(t,n),i.scale(r/256,s/160),i.beginPath(),i.rect(0,0,256,160),i.clip(),i.lineCap=i.lineJoin="round",i.textAlign="center",i.textBaseline="middle",(Eu[e]||Eu.griffes)(Y3(i),o),i.restore()}var Tu=7,bu=()=>(Tu=Math.imul(Tu,1664525)+1013904223>>>0)/4294967296;function Y3(i){return{c:i,f(t){i.fillStyle=t,i.fillRect(0,0,256,160)},r(t,n,r,s,o){i.fillStyle=o,i.fillRect(t,n,r,s)},rr(t,n,r,s,o,a){i.fillStyle=a,i.beginPath(),i.roundRect(t,n,r,s,o),i.fill()},e(t,n,r,s,o,a=0){i.fillStyle=o,i.beginPath(),i.ellipse(t,n,r,s,a,0,7),i.fill()},p(t,n){i.fillStyle=t,i.fill(new Path2D(n))},l(t,n,r){i.strokeStyle=t,i.lineWidth=n,i.stroke(new Path2D(r))},t(t,n,r,s,o,a,l="BK"){i.font="700 "+s+"px "+l,i.fillStyle=o,i.fillText(t,n,r,a)},m(t,n,r,s,o,a){let l=kt(t);if(!l)return;if(!a){i.drawImage(l,n,r,s,o);return}let c=Wt(Math.round(s*2),Math.round(o*2)),f=c.getContext("2d");f.drawImage(l,0,0,c.width,c.height),f.globalCompositeOperation="source-in",f.fillStyle=a,f.fillRect(0,0,c.width,c.height),i.drawImage(c,n,r,s,o)}}}var Eu={griffes(i,e=Te.rouge){i.f(e);for(let t=0;t<4;t++){let n=78+t*42,r=[0,-8,-6,6][t];i.p(Te.nuit,`M${n+22} ${6+r} C${n+14} ${40+r} ${n+2} 84 ${n-34} ${152+r} C${n-22} 118 ${n-14} 92 ${n-9} 72 L${n-17} 76 L${n-3} 54 C${n+4} 36 ${n+10} 20 ${n+22} ${6+r}Z`),i.l(Te.creme,1.6,`M${n+15} ${22+r}Q${n+6} 60 ${n-14} 108`)}},chapka(i,e=Te.rouge){i.f(e),i.m("portrait",58,-20,140,163)},dame(i){i.f(Te.creme),i.rr(62,-34,132,228,12,Te.nuit),i.rr(66,-30,124,220,9,Te.creme),i.m("portrait",76,14,104,121);for(let[e,t,n]of[[80,14,1],[176,146,-1]])i.c.save(),i.c.translate(e,t),i.c.scale(n,n),i.t("D",0,-1,23,Te.nuit,30),i.p(Te.nuit,"M0 13C-10 22 -9 31 -2 28L-4 35H4L2 28C9 31 10 22 0 13Z"),i.c.restore();i.l(Te.rouge,2,"M66 80H76M180 80H190")},tours(i){let e=i.c.createLinearGradient(0,0,0,160);e.addColorStop(0,"#0c1030"),e.addColorStop(1,"#3c2a6b"),i.f(e),i.e(198,36,19,19,Te.creme),i.e(206,31,17,17,"#141636");for(let[t,n,r,s]of[[-6,54,46,1],[54,42,22,2],[102,62,60,3],[170,46,34,4],[220,46,70,5]]){i.r(t,r,n,160,Te.nuit);for(let o=r+9;o<152;o+=12)for(let a=t+6;a<t+n-8;a+=10){let l=(a*7+o*13+s*31)%9;l<3&&i.r(a,o,6,7,l?Te.or:"#ffeeb8")}}i.l("#000",2,"M-4 24Q120 60 260 14");for(let t of[40,96,150])i.l(Te.nuit,4,`M${t} ${36+t%7}q8 9 -1 12`)},bus(i){i.f("#10131f");for(let e=0;e<24;e++)i.r(e*47%256,e*29%150,1.5,14,"#ffffff1c");i.p("#fff3c23a","M60 112L-20 170H110ZM196 112L276 170H146Z"),i.rr(48,18,160,120,15,Te.rouge),i.rr(54,50,148,54,7,"#0b0d14"),i.r(127,50,2,54,Te.rouge),i.rr(66,25,124,20,4,"#050505"),i.t("971  >  1200",128,36,17,Te.or,114,"Code"),i.p("#7fa3ff33","M60 54L104 54L78 100H60ZM138 54H160L136 100H132Z"),i.r(48,112,160,9,Te.creme);for(let e of[70,186])i.e(e,122,12,12,"#fff8dd"),i.e(e,122,7,7,"#fff");i.r(110,124,36,9,"#111"),i.rr(60,136,20,12,3,"#050505"),i.rr(176,136,20,12,3,"#050505")},voiture(i){i.f("#0a0a10"),i.p("#1b1a22","M26 128V88L52 66L76 34H180L204 66L230 88V128Z"),i.p("#0f1420","M82 40H174L192 66H64Z"),i.p("#3a4668","M84 42H120L96 65H68Z"),i.r(32,80,192,17,"#520004"),i.r(36,83,184,8,"#ff2a1c"),i.r(40,85,176,3,"#ffd0b8"),i.rr(98,102,60,15,2,Te.creme),i.t("GE 971200",128,110,12,Te.nuit,54,"Code"),i.r(30,126,196,8,"#050507"),i.p("#ff2a1c4d","M36 138H220L236 160H20Z");for(let e=0;e<26;e++)i.r(24+e*41%208,139+e*7%20,12+e%5*7,1.4,"#ff8a7066");for(let e of[60,196])i.e(e,132,17,7,"#000")},des(i,e=Te.nuit){i.f(e);let t=(n,r,s,o,a)=>{i.c.save(),i.c.translate(n,r),i.c.rotate(s),i.rr(-34,-34,72,72,13,"#0006"),i.rr(-36,-36,72,72,13,Te.creme),i.rr(-36,24,72,12,8,"#d5c8ae");for(let[l,c]of{1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[o])i.e(l*20,c*20-2,7.5,7.5,a);i.c.restore()};t(88,92,-.25,6,Te.nuit),t(172,72,.34,1,Te.rouge),i.l(Te.or,4,"M22 26l14 14M20 60h18M56 14l6 18")},cassette(i,e=Te.rouge){i.f(e),i.c.save(),i.c.translate(128,82),i.c.rotate(-.07),i.rr(-92,-58,188,122,10,"#0006"),i.rr(-94,-60,188,120,10,Te.nuit),i.rr(-82,-49,164,66,5,Te.creme),i.r(-82,-49,164,18,Te.rouge),i.t("BK TAPE    971 / 1200",0,-39,14,Te.creme,150),i.rr(-56,-24,112,34,17,Te.nuit);for(let t of[-35,35]){i.e(t,-7,14,14,Te.creme);for(let n=0;n<6;n++)i.e(t+9*Math.cos(n*1.047),-7+9*Math.sin(n*1.047),2.6,2.6,Te.nuit);i.e(t,-7,5,5,Te.nuit)}i.r(-18,-15,36,15,"#3b2c28"),i.p("#29262c","M-54 60L-46 28H46L54 60Z");for(let t of[-28,0,28])i.e(t,47,4,4,Te.creme);i.c.restore()},bombe(i,e=Te.bleu){i.f(e);let t=i.c.createRadialGradient(196,40,4,196,40,86);t.addColorStop(0,Te.creme),t.addColorStop(1,"#fff0"),i.f(t);for(let n=0;n<70;n++){let r=n*2.4,s=8+n*1.05;i.e(196+s*Math.cos(r),40+s*Math.sin(r)*.8,1+n%3,1+n%3,"#ffffffb5")}i.rr(62,56,64,112,8,Te.nuit),i.p("#c9ccd2","M64 58Q66 40 84 38H104Q122 40 124 58Z"),i.rr(84,18,20,22,4,Te.rouge),i.r(102,24,7,6,Te.creme),i.r(62,78,64,54,Te.rouge),i.t("BK",94,106,46,Te.creme,56),i.r(68,56,5,104,"#ffffff30")},levres(i,e="#e98aa6"){i.f(e),i.p(Te.nuit,"M34 78Q74 26 110 44Q128 54 146 44Q182 26 222 78Q178 138 128 138Q78 138 34 78Z"),i.p(Te.rouge,"M42 77Q78 34 110 51Q128 60 146 51Q178 34 214 77Q170 78 128 80Q86 78 42 77Z"),i.p("#a50008","M46 81Q90 88 128 86Q166 88 210 81Q170 130 128 130Q86 130 46 81Z"),i.p(Te.creme,"M70 77Q128 70 186 77Q128 88 70 77Z"),i.l("#ffffff9e",5,"M78 58Q92 48 106 56M92 112Q120 122 150 112"),i.c.save(),i.c.translate(150,84),i.c.rotate(.32),i.r(0,-7,84,14,Te.creme),i.r(0,-7,24,14,Te.or),i.r(84,-7,8,14,"#ff5a1f"),i.c.restore(),i.l("#ffffffb0",4,"M240 104q-14 -16 2 -30q14 -14 0 -30")},oeil(i,e=Te.creme){i.f(e),i.p(Te.nuit,"M16 84Q70 20 142 30Q206 38 244 78Q190 138 116 134Q54 128 16 84Z"),i.p("#fff","M30 84Q78 40 140 46Q196 52 230 78Q182 122 118 120Q66 114 30 84Z"),i.e(132,82,37,37,Te.bleu),i.e(132,82,37,37,"#0002"),i.e(132,82,20,20,Te.nuit),i.e(121,69,9,9,"#fff");for(let t=0;t<7;t++)i.l(Te.nuit,6,`M${48+t*28} ${50-10*Math.sin(t*.52)}l${-12+t*4} ${-24-4*Math.sin(t*.52)}`);i.l(Te.rouge,3,"M36 84q14 4 26 -2M222 80q-14 6 -24 2")},cerises(i,e="#f2b9c6"){i.f(e),i.l("#2c5a35",6,"M96 104Q104 52 150 22Q160 60 170 92"),i.p("#2f7a42","M150 22Q188 4 214 26Q184 48 150 22Z");for(let[t,n]of[[88,112],[176,104]])i.e(t,n,33,32,Te.nuit),i.e(t,n,29,28,Te.rouge),i.e(t-10,n-10,7,9,"#fff9",.5),i.e(t-9,n+2,6,7,Te.nuit),i.e(t+9,n+2,6,7,Te.nuit),i.p(Te.nuit,`M${t-3} ${n+13}h6l-3 -6Z`),i.l(Te.nuit,2.5,`M${t-9} ${n+20}h18M${t-5} ${n+16}v8M${t} ${n+16}v8M${t+5} ${n+16}v8`)},talon(i,e=Te.violet){i.f(e),i.p("#0005","M40 150H232V156H40Z"),i.p(Te.nuit,"M46 52Q70 30 94 48Q132 104 214 116Q232 122 232 140H168Q118 134 88 96Q82 116 80 148H70Q70 96 46 52Z"),i.p(Te.rouge,"M88 96Q118 134 168 140H232L230 134H172Q124 128 88 90Z"),i.p("#fff5","M62 50Q76 42 88 54Q112 86 146 102Q104 92 62 50Z"),i.p(Te.or,"M58 58l8 -5l4 8l-8 4Z")},telephone(i,e=Te.or){i.f(e),i.rr(76,8,104,148,9,Te.nuit),i.rr(90,22,76,26,3,"#8fb7a0"),i.t("ALL\xD4 ?",128,36,20,Te.nuit,66,"Code");for(let t=0;t<4;t++)for(let n=0;n<3;n++)i.rr(98+n*22,58+t*20,17,14,3,Te.creme),i.t("123456789*0#"[t*3+n],106.5+n*22,66+t*20,12,Te.nuit,12,"Code");i.p(Te.rouge,"M40 26Q56 16 66 30L62 54L56 56V108L64 112L66 134Q54 146 40 138Q30 82 40 26Z"),i.l(Te.nuit,5,"M50 138Q54 166 90 150")},chat(i,e=Te.rouge){i.f(e),i.p(Te.nuit,"M58 160Q44 96 62 66L54 10L98 44Q128 34 158 44L202 10L194 66Q212 96 198 160Z");for(let[t,n]of[[98,1],[158,-1]])i.p("#f4e04d",`M${t-20*n} 84Q${t} 60 ${t+22*n} 92Q${t} 106 ${t-20*n} 84Z`),i.e(t,86,4,14,Te.nuit);i.p("#e78b9b","M120 112H136L128 121Z"),i.l(Te.creme,2,"M128 121v9M128 130q-12 9 -20 2M128 130q12 9 20 2M92 118L44 108M92 126L42 132M164 118L212 108M164 126L214 132")},briquet(i,e=Te.nuit){i.f(e);let t=i.c.createRadialGradient(128,46,3,128,46,82);t.addColorStop(0,"#ffb43f8c"),t.addColorStop(1,"#ff7a0000"),i.f(t),i.p("#ff7a1c","M128 2Q164 40 144 70Q128 84 112 70Q92 42 128 2Z"),i.p("#ffe27a","M128 26Q148 50 138 68Q128 76 118 68Q108 52 128 26Z"),i.rr(98,82,60,90,6,Te.rouge),i.r(98,82,60,17,"#c9ccd2"),i.e(112,84,9,9,"#54555c"),i.r(130,72,20,12,Te.nuit),i.t("BK",128,128,40,Te.creme,50),i.r(103,100,5,60,"#fff5")},bandana(i,e=Te.rouge){i.f(e),i.c.strokeStyle=Te.creme;for(let[t,n,r]of[[52,50,.5],[204,50,2.6],[52,122,-.6],[204,122,3.7]]){i.c.save(),i.c.translate(t,n),i.c.rotate(r),i.l(Te.creme,4,"M-26 0C-26 -22 4 -26 22 -8C34 6 26 16 14 12C2 8 4 -4 -2 -6C-10 -8 -10 6 0 14C-16 18 -26 12 -26 0Z"),i.e(-8,2,4,4,Te.creme);for(let s=0;s<7;s++)i.e(-30+s*9,-27+Math.abs(s-3)*3,2.2,2.2,Te.creme);i.c.restore()}i.e(128,82,28,28,Te.creme),i.e(128,82,22,22,Te.nuit);for(let t=0;t<8;t++)i.e(128+15*Math.cos(t*.785),82+15*Math.sin(t*.785),4,4,Te.creme);i.e(128,82,6,6,e);for(let t=0;t<20;t++)for(let n of[6,154])i.e(6+t*13,n,2.6,2.6,Te.creme)},leopard(i,e="#e0a350"){i.f(e),Tu=91;for(let t=0;t<6;t++)for(let n=0;n<9;n++){let r=n*31+t%2*15+bu()*8-6,s=t*30+bu()*8,o=bu()*3;i.c.save(),i.c.translate(r,s),i.c.rotate(o),i.e(0,0,8,6,"#a8672a");for(let a=0;a<3;a++)i.c.rotate(2.1),i.p(Te.nuit,"M6 -9Q15 -3 11 7Q6 11 4 7Q9 0 3 -6Z");i.c.restore()}},damier(i){for(let e=0;e<5;e++)for(let t=0;t<8;t++)i.r(t*32,e*32,32,32,(t+e)%2?Te.nuit:Te.creme)},coeur(i,e=Te.nuit){i.f(e),i.p(Te.rouge,"M128 146C54 100 40 66 58 38C76 14 110 20 128 50C146 20 180 14 198 38C216 66 202 100 128 146Z"),i.p(e,"M128 46L142 70L118 86L138 108L124 150L128 114L104 92L128 74Z"),i.l("#ff8a7a",6,"M72 50Q78 36 92 38")},huit(i,e=Te.bleu){i.f(e),i.e(132,88,66,66,"#0004"),i.e(128,82,66,66,Te.nuit),i.e(114,66,31,31,Te.creme),i.t("8",114,68,50,Te.nuit,40),i.e(158,112,9,6,"#fff3",.8)},couronne(i,e=Te.nuit){i.f(e),i.m("couronne",86,8,90,143,Te.rouge)},plaque(i){i.f("#b9b5c4");for(let e=0;e<7;e++)i.r(0,10+e*24,256,e%2?2:4,Te.nuit);i.rr(56,34,144,96,6,Te.nuit),i.l("#c9a368",2.5,"M62 40H194V124H62Z"),i.t("GEN\xC8VE",128,52,17,Te.creme,120,"Barlow"),i.t("POLICE DEPARTMENT",128,68,14,Te.creme,124),i.t("N\xB0  971200",128,88,15,Te.creme,110,"Code"),i.t("OBJET : BEING BAD",128,108,14,Te.creme,118,"Code")},neon(i){i.f("#0b0b14");let e=(t,n)=>{for(let[r,s]of[[18,"22"],[10,"55"],[5,"ff"]])i.l(n+s,r,t);i.l("#fff",1.6,t)};e("M52 40V112H84Q104 108 102 92Q100 78 82 76H52M82 76Q98 72 96 57Q94 40 78 40H52","#ff2d3c"),e("M128 40V112M128 78L168 40M128 76L170 112","#ff2d3c"),e("M52 132H172M196 40V112","#2b5bff")},sucette(i,e="#f4a6bd"){i.f(e),i.r(122,86,10,80,Te.creme),i.e(127,62,50,50,Te.nuit),i.e(127,62,46,46,Te.rouge),i.l(Te.creme,9,"M127 62q6 -16 18 -6q14 16 -8 30q-32 10 -40 -20q-2 -40 38 -44q42 4 42 42"),i.l("#fff8",4,"M92 40q8 -14 22 -18")},flaque(i){let e=i.c.createLinearGradient(0,0,0,160);e.addColorStop(0,"#141729"),e.addColorStop(1,"#05060a"),i.f(e);for(let t=0;t<40;t++)i.r(t*53%256,t*31%100,1.4,16,"#a9c2ff30");for(let[t,n]of[[60,Te.rouge],[128,Te.bleu],[200,Te.or]]){i.rr(t-16,30,32,34,3,n);for(let r=0;r<12;r++)i.r(t-20+r*7%12-r%3*4,92+r*5,30-r*5%14,3,n+"99")}i.r(0,84,256,3,"#2b2f45")}},d4=Object.keys(Eu);var Zs=5,Hd=3,ct=400,Z3=[{t:"BEING BAD",a:"LES BADDIES",s:"FACE A",f:"#e9e2d2",photo:"a5"},{t:"PLEIN PHARE",a:"RAP DE PARKING",s:"PIED AU PLANCHER",f:"#0a0a10",m:"voiture",e:Te.creme},{t:"140 M\xC8TRES",a:"LE JET",s:"ENREGISTR\xC9 SOUS LA DOUCHE",jet:!0},{t:"NEUF VIES",a:"DJ CARTOUCHE",s:"UNE SEULE PLATINE",f:Te.or,m:"chat",mf:Te.or,e:Te.nuit},{t:"GWO KA 971",a:"\xC9LECTRIQUE",s:"POINTE-\xC0-PITRE  >  P\xC2QUIS",f:Te.nuit,m:"couronne",mf:Te.nuit,e:Te.creme},{t:"\xC0 CROQUER",a:"ZOUK DE MINUIT",s:"SANS NOYAU",f:"#f2b9c6",m:"cerises",mf:"#f2b9c6",e:Te.nuit},{t:"ALL\xD4 ?",a:"SLOWS DU R\xC9PONDEUR",s:"APR\xC8S LE BIP",f:Te.creme,m:"telephone",mf:Te.creme,e:Te.rouge},{t:"BADDIES KILL",a:"LE SINGLE",s:"45 TOURS DE P\xC2T\xC9 DE MAISONS",officiel:!0},{t:"BOULE NOIRE",a:"DUB DE L\u2019AUBE",s:"DERNI\xC8RE POCHE",f:Te.bleu,m:"huit",mf:Te.bleu,e:Te.creme},{t:"FAUVE",a:"FUNK DU 3e SOUS-SOL",s:"NE PAS NOURRIR",f:"#e0a350",m:"leopard",plein:!0,e:Te.creme},{t:"BISOUS FROIDS",a:"COLD WAVE",s:"BONS BAISERS DU FRIGO",f:"#e98aa6",m:"levres",mf:"#e98aa6",e:Te.nuit},{t:"3 H 17",a:"TECHNO DES P\xC2QUIS",s:"L\u2019HEURE EST BONNE",f:"#0c1030",m:"tours",e:"#ffd94a"},{t:"TALON D\u2019OR",a:"DISCO \xC0 AIGUILLE",s:"33 TOURS, 12 CENTIM\xC8TRES",f:Te.violet,m:"talon",mf:Te.violet,e:Te.or},{t:"DERNIER FEU",a:"BLUES DU COMPTOIR",s:"POUR LA ROUTE",f:Te.nuit,m:"briquet",mf:Te.nuit,e:"#ff8a3c"},{t:"PIP\xC9S",a:"SWING TRUQU\xC9",s:"ON REJOUE ?",f:"#1c6b4f",m:"des",mf:"#1c6b4f",e:Te.creme}];function Wd(i,{b:e,pl:t,mesh:n,serie:r,std:s,print:o,blanc:a,ombre:l}){let c=733,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=o(Zs*ct,Hd*ct,B=>Z3.forEach((K,te)=>{B.save(),B.translate(te%Zs*ct,Math.floor(te/Zs)*ct),B.beginPath(),B.rect(0,0,ct,ct),B.clip();let Y=(q,H,W,j,re)=>{B.fillStyle=re,B.fillRect(q,H,W,j)},se=(q,H,W,j,re,fe,Ee="left")=>{B.textAlign=Ee,B.textBaseline="alphabetic",B.fillStyle=re,B.font="700 "+j+"px BK",B.fillText(q,H,W,fe)},ye=(q,H,W,j,re,fe,Ee="left")=>{B.font="700 100px BK";let Q=Math.min(re,100*j/B.measureText(q).width);return se(q,H,W,Q,fe,j,Ee),Q};if(Y(0,0,ct,ct,K.f||Te.nuit),K.photo){let q=kt("photo-"+K.photo);if(q){let H=Math.max(ct/q.width,ct/q.height);B.save(),B.filter="grayscale(1) contrast(1.25)",B.drawImage(q,(ct-q.width*H)/2,(ct-q.height*H)*.25,q.width*H,q.height*H),B.restore()}B.globalCompositeOperation="multiply",Y(0,0,ct,ct,"#ff3a34"),B.globalCompositeOperation="source-over",ye(K.t,20,86,360,92,Te.creme),se(K.a,20,ct-30,30,Te.creme,250),se(K.s,ct-20,ct-30,30,Te.creme,100,"right")}else if(K.officiel)Y(0,0,ct,ct,"#d00f06"),ia(B,58,-66,284),Y(0,264,ct,136,Te.nuit),fi(B,16,276,214,{h:110}),se(K.a,246,318,40,Te.creme,138),se(K.s,246,350,19,"#ff5a4a",138),se("BK 001",246,378,19,Te.creme,138);else if(K.jet){let q=B.createLinearGradient(0,0,0,ct);q.addColorStop(0,"#040816"),q.addColorStop(.62,"#12296a"),q.addColorStop(1,"#050a1a"),Y(0,0,ct,ct,q);for(let H=0;H<46;H++)Y(f()*ct,250+f()*14,3,3,H%3?"#ffd98a":"#fff4d0");Y(0,266,ct,2,"#ffffff40");for(let H=0;H<900;H++){let W=f(),j=W*214,re=206-W*W*W*34-f()*f()*70*W*W,fe=1+f()*2.6;B.fillStyle="rgba(226,240,255,"+(.1+.5*(1-W)*f()).toFixed(2)+")",B.beginPath(),B.arc(re+(f()-.5)*(5+26*W),266-j,fe,0,7),B.fill()}B.fillStyle="#f4f9ff",B.beginPath(),B.moveTo(203,266),B.quadraticCurveTo(204,120,190,56),B.quadraticCurveTo(212,120,211,266),B.fill();for(let H=0;H<40;H++)Y(120+f()*170,270+f()*60,8+f()*26,1.5,"#dcebff"+(H%2?"40":"22"));ye(K.t,20,ct-54,360,76,"#ffffff"),se(K.a,20,40,30,"#9fd0ff",200),se(K.s,20,ct-26,21,"#9fd0ff",360)}else if(K.plein)yt(B,K.m,-120,0,640,ct,K.mf),Y(0,132,ct,136,Te.nuit),ye(K.t,ct/2,240,360,122,K.e,"center"),se(K.a,ct/2,ct-20,34,Te.nuit,360,"center"),se(K.s,ct/2,44,30,Te.nuit,360,"center");else{let q=te%3;q===0?(yt(B,K.m,-72,108,544,340,K.mf),Y(0,0,ct,112,K.f),ye(K.t,20,88,360,92,K.e),se(K.a,20,ct-26,32,K.e,240),se(K.s,ct-18,ct-26,18,K.e,120,"right")):q===1?(yt(B,K.m,-88,-6,576,360,K.mf),Y(0,300,ct,100,K.e),ye(K.t,18,370,250,80,K.f),se(K.a,ct-16,334,26,K.f,122,"right"),se(K.s,ct-16,364,17,K.f,122,"right")):(B.save(),B.beginPath(),B.arc(ct/2,184,150,0,7),B.clip(),yt(B,K.m,-72,14,544,340,K.mf),B.restore(),B.strokeStyle=K.e,B.lineWidth=7,B.beginPath(),B.arc(ct/2,184,150,0,7),B.stroke(),ye(K.t,ct/2,378,364,60,K.e,"center"),se(K.a,16,32,24,K.e,150),se(K.s,ct-16,32,18,K.e,150,"right"))}B.strokeStyle="#ffffff12",B.lineWidth=5,B.beginPath(),B.arc(ct/2,ct/2,ct*.455,0,7),B.stroke(),B.strokeStyle="#00000018",B.lineWidth=3,B.beginPath(),B.arc(ct/2,ct/2,ct*.468,0,7),B.stroke();for(let q=0;q<700;q++)Y(f()*ct,f()*ct,1+f()*1.6,1+f()*1.6,q%2?"#ffffff12":"#00000014");for(let[q,H]of[[0,0],[ct,0],[0,ct],[ct,ct]]){let W=B.createRadialGradient(q,H,0,q,H,26);W.addColorStop(0,"#fff6e24d"),W.addColorStop(1,"#fff6e200"),Y(q-26,H-26,52,52,W)}B.restore()})),h=s(16777215,.42,.02,{map:u,emissiveMap:u,emissive:16777215,emissiveIntensity:.16,envMapIntensity:.55}),d=s(13616820,.8),p=s(723725,.24,.12,{envMapIntensity:1.5}),x=s(5976605,.42,.05),m=s(1708307,.85),g=s(2496281,.8),_=s(11732491,.5),b=[],M=[],T=[],v=[],y=.292,S=.0046,A=-.2,E=new tt,w=new Ht,C=new G,N=new zt,P=new G(1,1,1),F=new Ut(.139,.139,.0022,44).rotateX(Math.PI/2);F.userData.loin=new Ut(.139,.139,.0022,20).rotateX(Math.PI/2);let I=(B,K,te,Y,se,ye)=>{let q=b.length/3;N.setFromEuler(w.set(se,0,ye)),E.compose(C.set(K,te,Y),N,P);let H=new G(0,0,1).applyQuaternion(N);for(let[W,j]of[[0,0],[1,0],[1,1],[0,1]])C.set((W-.5)*y,(j-.5)*y,S/2+4e-4).applyMatrix4(E),b.push(C.x,C.y,C.z),T.push(H.x,H.y,H.z),M.push((B%Zs+.004+.992*W)/Zs,1-(Math.floor(B/Zs)+.004+.992*(1-j))/Hd);v.push(q,q+1,q+2,q,q+2,q+3)};function D(B,K,te){e(i,x,B,K-.011,.52,.948,.022,.25),e(i,x,B,K+.003,.64,.948,.01,.012),e(i,_,B,K-.011,.6465,.948,.006,.003),te.forEach((Y,se)=>{let ye=B+(se-1)*.314+(f()-.5)*.008,q=(f()-.5)*.018,H=.592,W=(Ee,Q=0)=>[ye+Q,K+.002+y/2*Math.cos(A),H-y/2*Math.sin(-A)-Ee];for(let Ee=1;Ee<4;Ee++){let[Q,ie,Ie]=W(.011*Ee,(f()-.5)*.012);e(i,Ee%2?d:p,Q,ie-.001*Ee,Ie,y,y,S,A,0,(f()-.5)*.016)}if(Y%3===1){let[Ee,Q,ie]=W(.0062,.034);r(i,F,p,Ee,Q,ie,1,1,1,A,0,0)}let[j,re,fe]=W(0);e(i,d,j,re,fe,y,y,S,A,0,q),I(Y,j,re,fe,A,q)})}e(i,m,-.492,1.815,.342,.95,1.6,.014),e(i,m,.492,2.42,.342,.95,.4,.014);for(let B=0;B<11;B++)e(i,g,-.492+(B-5)*.088,1.815,.351,.01,1.6,.006);for(let B=0;B<11;B++)e(i,g,.492+(B-5)*.088,2.42,.351,.01,.4,.006);for(let B=0;B<4;B++)D(-.492,1.052+B*.348,[0,1,2].map(K=>9-3*B+K));D(.492,2.246,[12,13,14]);let V=o(1024,128,(B,K,te)=>{B.fillStyle=Te.nuit,B.fillRect(0,0,K,te),B.fillStyle=Te.rouge,B.fillRect(0,0,190,te),B.textAlign="center",B.textBaseline="middle",B.fillStyle=Te.creme,B.font="700 104px BK",B.fillText("97.1",95,70,170),B.font="700 88px BK",B.fillText("LES DISQUES DE MINUIT",606,70,800)});e(i,x,-.492,2.516,.628,.95,.132,.03),t(i,s(16777215,.5,0,{map:V,emissiveMap:V,emissive:16777215,emissiveIntensity:.42}),-.492,2.516,.6445,.92,.112),e(i,a,-.492,2.44,.616,.9,.006,.03);let O=new rt;O.setAttribute("position",new We(b,3)),O.setAttribute("normal",new We(T,3)),O.setAttribute("uv",new We(M,2)),O.setIndex(v);let k=new lt(O,h);k.name="disques",i.add(k)}var Yd=1536,Zd=1600,K3=[["RIVELAC","#095772","#e9d8a1"],["RIVELAC","#c4a06a","#222d39"],["VESPRAL","#952436","#f8db94"],["VESPRAL","#162239","#e7c476"],["ASTONNE","#095b43","#d2ecbf"],["ASTONNE","#423227","#d5aa5e"],["PR\xC9VAN","#d33323","#ffdc78"],["PR\xC9VAN","#1c5798","#c1effd"],["CAVAGNE","#2a2a2a","#ffdc72"],["CAVAGNE","#d98e2a","#281911"],["NORD 46","#5b90af","#f6f9ff"],["NORD 46","#236064","#d7ecdb"],["BELRIVE","#b9322e","#fff4ce"],["BELRIVE","#815a90","#fcddaf"],["ORMEL","#4d3e2d","#cfa571"],["ORMEL","#102638","#d1dce8"]],qd=[["FRAISE","#c81630","#ff7389","GRIFFES","griffes"],["CITRON","#d9a80d","#fff3a0","LARMES","oeil"],["COLA","#4b1f73","#c09ef0","PESTES","chat"],["CASSIS","#17131a","#e98aa6","BISOUS","levres"],["CERISE","#a3123c","#ff9fb4","OSSELETS","cerises"],["BONBON","#1d46d0","#ffd94a","SUCETTE","sucette"]],$3=[["MENTHE FORTE","#121014","#da080a"],["HALEINE FROIDE","#1d46d0","#9fd0ff"],["GLACIALE","#0d5c63","#9ff3ee"],["FRUITS ROUGES","#8d0408","#ffa8ba"],["CITRON VERT","#2f6b2a","#d7f976"],["NUIT POLAIRE","#392569","#b1c2ff"]],Kd=i=>[192*(i%8),192*(i>>3),128,192],$d=i=>[192*(i%8)+128,192*(i>>3),64,192],J3=i=>[192*(i%8),384+32*(i>>3),192,32],Au=i=>[192*i,448,192,256],Jd=i=>[256*i,704,256,128],Ks=i=>[512*i,832,512,192],jd=i=>[1152+i%3*128,448+128*(i>=3),128,128],Xd=[["cervin","4478 M","D\u2019EGO","#1d46d0"],["edelweiss","FLEUR BLEUE","JAMAIS","#121014"],["vache","LA MEUH","NE R\xC9POND PLUS","#da080a"],["croix","SUISSE","MAIS PAS NEUTRE","#da080a"],["bus","NOCTAMBUS","971 / 1200","#27357e"],["chapka","CHAPKA","PAR TOUS LES TEMPS","#8d0408"],["griffes","GEN\xC8VE","\xC7A GRIFFE","#121014"],["tours","1200","LA NUIT","#6a2599"]],j3=i=>[192*i,1280,192,128],Q3=i=>[192*i,1408,192,192],ey=[["BK TAPE 01","#da080a"],["PLEIN PHARE","#121014"],["3 H 17","#1d46d0"],["LAVOMATIC","#e8b44c"],["C\u0152URS BRIS\xC9S","#6a2599"],["MINUIT ET DEMI","#17324a"],["971 / 1200","#f5ecd9"],["SANS REFRAIN","#8d0408"]],Qd=i=>[128*i,1024,128,128],ty=i=>[256*i,1152,256,128],ny=i=>[1024+256*i,1024,256,128];function iy(i){let e="#fff9e9",t="#171a1f";function n([u,h,d,p],x,m){i.save(),i.translate(u,h),i.beginPath(),i.rect(0,0,d,p),i.clip(),i.fillStyle=x,i.fillRect(0,0,d,p),i.textAlign="center",m?.(),i.restore()}function r(u,h,d,p,x,m,g="BK"){i.font="700 "+x+"px "+g,i.fillStyle=p,i.fillText(u,h,d,m)}function s(u,h,d,p,x){i.fillStyle=x,i.fillRect(u,h,d,p)}function o(u,h,d,p){i.fillStyle=p,i.beginPath(),i.arc(u,h,d,0,Math.PI*2),i.fill()}function a(u,...h){i.fillStyle=u,i.beginPath();for(let d=0;d<h.length;d+=2)i.lineTo(h[d],h[d+1]);i.fill()}function l(u,h){let d=i.createLinearGradient(0,0,u,0);for(let[p,x]of[[0,"#0007"],[.065,"#fff3"],[.12,"#fff0"],[.8,"#fff0"],[.97,"#0003"],[1,"#0007"]])d.addColorStop(p,x);s(0,0,u,h,d)}K3.forEach(([u,h,d],p)=>{n(Kd(p),h,()=>{let x=p>>1;if(x===0||x===5)a(e,0,13,26,34,41,20,78,61,97,32,128,64,128,125,0,125),a(h,0,40,25,48,41,31,78,72,97,43,128,74,128,125,0,125),r(u,64,98,e,34,112);else if(x===1||x===4){s(0,13,128,3,d),s(0,110,128,3,d);for(let m=0;m<40;m++)i.save(),i.translate(64,53),i.rotate(m*Math.PI/20),s(-1,-30,2,16,d),i.restore();o(64,53,21,d),o(64,53,18,h),r(u[0],64,62,d,25,26,"Georgia"),r(u,64,101,d,26,111,"Georgia")}else if(x===2||x===7)s(10,9,108,102,d),s(12,11,104,98,h),s(15,14,98,92,d),s(16,15,96,90,h),r(u[0],64,70,d,66,74,"Georgia"),s(25,75,78,1,d),r(u,64,96,e,18,89,"Georgia");else{s(0,0,128,120,e),s(0,0,128,19,h);for(let m=0;m<4;m++)a(h,12+26*m,60,28+26*m,25,41+26*m,25,25+26*m,60);r(u,64,91,h,31,113),s(0,102,128,18,h)}r(p%2?"S\xC9RIE   II":"S\xC9RIE   I",64,122,e,9,96,"Code"),s(0,31,128,2,"#0005"),s(0,33,128,1,"#fff6"),s(0,126,128,66,t),s(6,132,116,55,e),r("FUMER",64,155,t,23,99,"Arial"),r("TUE",64,179,t,25,97,"Arial"),l(128,192)}),n($d(p),h,()=>{s(0,31,64,2,"#0004"),s(0,121,64,71,e);for(let x=7;x<58;x+=3)s(x,129,1+x%2,43,t);r("20",32,106,d,28,40),l(64,192)}),n(J3(p),e,()=>{s(0,0,10,32,h),r(u,56,23,t,20,84);for(let x=104;x<141;x+=3)s(x,7,1+x%2,16,t);r(String(21+p),165,24,t,23,35,"Code")})}),qd.forEach(([u,h,d,p,x],m)=>{n(jd(m),[d,"#dc3563","#fdec55","#704997","#ff6329","#7fcc22"][m]),n(Au(m),h,()=>{for(let _=0;_<9;_++){let b=21+70*(_%3)+11*(_%2),M=153+43*(_/3|0)+5*(_%2);o(b-4,M+2,29,"#34184166"),o(b,M,27,d),o(b,M,20,"#ffffff3d"),o(b,M,8,h),o(b-12,M-11,4,"#fffa")}for(let _ of[8,239])for(let b=0;b<4;b++)s(0,_+b*3,192,1,"#0005");let g=m===1||m===2||m===5;s(0,19,192,138,g?e:"#121014"),yt(i,x,0,81,192,74),r(p,96,62,g?h:e,46,166),r("ACIDUL\xC9, COMME ELLE",96,78,g?t:d,16,160),s(26,165,140,41,e),r(u,96,194,"#311339",31,131),l(192,256)})}),$3.forEach(([u,h,d],p)=>{n(Jd(p),h,()=>{p===2||p===3||p===5?(yt(i,["oeil","cerises","tours"][p===5?2:p-2],7,7,92,114),r(p===2?"P\xC2QUIS":p===3?"MORSURE":"3 H 17",176,68,e,53,134),s(100,79,160,29,d),r(u,176,101,"#091830",19,136,"Arial")):(a(d,0,119,256,65,256,128,0,128),a("#ffffff3c",0,12,175,0,0,38),r(p===4?"ZESTE":"GIVR\xC9",108,78,e,80,170),s(48,88,203,26,d),r(u,152,109,"#101d36",19,179,"Arial"),o(218,41,26,d),r("10",218,49,"#192a38",27,31)),l(256,128)})}),n(Ks(0),"#121014",()=>{for(let u=0;u<6;u++)o(88*u+34,8+u%2*166,35,qd[u][2]);s(0,36,512,102,"#121014"),r("\xC7A COLLE AUX DENTS",255,113,e,86,418),r("ET ALORS ?",255,150,"#ffde49",30,235)}),n(Ks(1),"#083e6d",()=>{s(0,161,512,31,"#28b2cc"),r("CHEWING-GUM",256,104,e,91,460),r("SANS SUCRES",256,143,"#79effe",31,244,"Arial")}),n(Ks(2),"#fbede1",()=>{s(0,7,512,11,"#cc2726"),s(0,174,512,11,"#cc2726"),r("UN SEUL. UN.",256,118,"#da080a",104,438),r("ON TE VOIT \xC0 LA CAM\xC9RA",256,160,t,34,400)});function c(u,h,d,p,x){if(["cervin","edelweiss","vache"].includes(u)){sy(i,u,h,d,p,x);return}if(u!=="croix"){yt(i,u,h,d,p,x);return}s(h,d,p,x,"#d3101f");let m=x*.36,g=h+p/2,_=d+x/2;s(g-m,_-m*.31,2*m,m*.62,e),s(g-m*.31,_-m,m*.62,2*m,e)}Xd.forEach(([u,h,d,p],x)=>n(Qd(x),p,()=>{s(5,5,118,118,e),c(u,8,8,112,76),r(h,64,104,p,20,108,"BK"),r(d,64,118,t,12,108)})),[[0,e],[2,"#fff0d2"],[3,"#da080a"],[6,"#121014"],[1,"#17465f"],[5,"#f5ecd9"]].forEach(([u,h],d)=>n(ty(d),h,()=>{let[p,x]=Xd[u];for(let m of[0,128])c(p,m+26,16,76,58),r(x,m+64,102,d>1&&d<5?e:"#121014",21,76)})),ey.forEach(([u,h],d)=>n(j3(d),h,()=>{let p=d===3||d===6?t:e;s(0,0,192,128,h),i.fillStyle="#0006",i.beginPath(),i.roundRect(5,5,182,118,7),i.fill(),i.fillStyle=t,i.beginPath(),i.roundRect(8,7,176,114,6),i.fill(),s(17,15,158,66,"#f5ecd9"),s(17,15,158,20,h),r(u,96,32,p,19,150),i.fillStyle=t,i.beginPath(),i.roundRect(48,42,96,31,15),i.fill();for(let x of[66,126])o(x,57,11,"#f5ecd9"),o(x,57,5,t);s(60,96,72,20,"#2a272c")})),[["dame","CARTES","54, DONT UNE REINE","#da080a"],["des","D\xC9S PIP\xC9S","GARANTIS","#121014"],["briquet","ALLUMETTES","DERNI\xC8RE CHANCE","#e8b44c"],["tours","FEUILLES","LONGUES COMME LA NUIT","#1d46d0"],["couronne","PIN\u2019S","NE PAS PORTER SAGEMENT","#121014"],["leopard","FAUX ONGLES","GRIFFES INCLUSES","#da080a"],["bandana","LACETS","ROUGES, FORC\xC9MENT","#8d0408"],["huit","PORTE-BONHEUR","NON REMBOURS\xC9","#6a2599"]].forEach(([u,h,d,p],x)=>n(Q3(x),p,()=>{yt(i,u,0,38,192,112),s(0,0,192,40,p);let m=x===2?t:e;r(h,96,31,m,33,180),s(0,148,192,44,p),r(d,96,176,m,20,182)}));for(let[u,h,d]of[[0,"MAGNET","4.50"],[1,"MUG","9.90"]])n(ny(u),"#fbf8de",()=>{s(0,0,256,30,"#d3101f"),r(h+" SOUVENIR",128,23,e,22,236,"Arial"),r("CHF "+d,128,98,t,62,226)})}function Ru(i){return Ru.map??=i(1024,192,e=>{e.fillStyle="#fff7e6",e.fillRect(0,0,1024,192),e.fillStyle="#da080a",e.fillRect(0,0,230,192),e.fillRect(794,0,230,192),e.textAlign="center",e.fillStyle="#fff7e6",e.font="700 128px BK",e.fillText("24",115,142),e.fillText("24",909,142),e.fillStyle="#121014",e.font="700 150px BK",e.fillText("TABAC",512,150,520)})}function ry(i){return i(256,640,e=>{let t=(n,r,s,o,a,l)=>{e.save(),e.translate(n,r),e.rotate(a),e.fillStyle="#0005",e.fillRect(-s/2+3,-o/2+5,s,o),l(s,o),e.restore()};e.textAlign="center",t(128,120,216,170,-.04,(n,r)=>{e.fillStyle="#f5ecd9",e.fillRect(-n/2,-r/2,n,r),e.fillStyle="#121014",e.font="700 46px BK",e.fillText("HORS SERVICE",0,-22,196),e.font="700 30px BK",e.fillText("COMME TON EX",0,20,190),e.fillStyle="#da080a",e.fillText("(\xC7A MARCHE QUAND M\xCAME)",0,58,200)}),t(120,330,150,150,.09,(n,r)=>yt(e,"griffes",-n/2,-r/2,n,r)),t(150,470,180,100,-.07,(n,r)=>{e.fillStyle="#121014",e.fillRect(-n/2,-r/2,n,r),e.fillStyle="#fff",e.font="700 60px BK",e.fillText("971",0,24,160)}),t(100,575,150,94,.05,(n,r)=>yt(e,"couronne",-n/2,-r/2,n,r))})}function sy(i,e,t,n,r,s){i.save(),i.translate(t,n),i.scale(r/256,s/160),i.beginPath(),i.rect(0,0,256,160),i.clip();let o=(c,f,u,h,d)=>{i.fillStyle=d,i.fillRect(c,f,u,h)},a=(c,f)=>{i.fillStyle=c,i.fill(new Path2D(f))},l=(c,f,u,h,d)=>{i.fillStyle=d,i.beginPath(),i.ellipse(c,f,u,h,0,0,7),i.fill()};if(e==="cervin")o(0,0,256,160,"#1a1440"),l(206,38,17,17,"#f5ecd9"),a("#3d3a78","M0 118L46 78L74 98L104 70L172 112L214 76L256 108V160H0"),a("#121014","M52 146L112 40Q124 14 142 18L150 34L204 146"),a("#f5ecd9","M112 40Q124 14 142 18L150 34L163 61L150 56L141 78L130 52L118 88L104 74L92 96L88 84"),a("#da080a","M0 134Q60 116 128 136T256 128V160H0");else if(e==="edelweiss"){o(0,0,256,160,"#121014");for(let[c,f,u]of[[9,62,"#c9c4b4"],[9,46,"#f5ecd9"]])for(let h=0;h<c;h++)i.save(),i.translate(128,80),i.rotate(h*2*Math.PI/c+(f<50?.35:0)),a(u,"M-9 0Q-15 "+-f*.6+" 0 "+-f+"Q15 "+-f*.6+" 9 0"),i.restore();for(let c=0;c<7;c++){let f=c*Math.PI/3,u=c===6?0:14;l(128+u*Math.cos(f),80+u*Math.sin(f),8,8,"#e8b44c")}}else o(0,0,256,160,"#e8b44c"),a("#f5ecd9","M70 58Q128 34 186 58Q182 132 128 144Q74 132 70 58"),a("#121014","M70 58Q92 44 112 46Q108 88 80 100Q70 82 70 58M186 58Q168 47 152 45Q152 74 180 92Q186 76 186 58"),a("#121014","M72 62Q38 48 30 66Q46 86 74 78M184 62Q218 48 226 66Q210 86 182 78"),a("#c9b48a","M92 46Q78 34 82 16Q92 32 106 42M164 46Q178 34 174 16Q164 32 150 42"),a("#121014","M80 68H176V80Q170 96 152 94Q136 92 134 78H122Q120 92 104 94Q86 96 80 80Z"),l(128,120,33,20,"#eba58f"),l(115,118,5,7,"#7c3a30"),l(141,118,5,7,"#7c3a30"),i.strokeStyle="#e8b44c",i.lineWidth=5,i.beginPath(),i.arc(128,132,26,.35,2.8),i.stroke();i.restore()}function wu(i,e,t){let n=[],r=[],s=[],o=[],a=new G,l=new Ht,c=new zt,f=new Zt;function u(d,p,x,m,g,_,b,M,T=0,v=0,y=0,S){let{position:A,normal:E,uv:w}=d.attributes,C=n.length/3;c.setFromEuler(l.set(T,v,y));for(let N=0;N<A.count;N++){a.fromBufferAttribute(A,N).set(a.x*_,a.y*b,a.z*M).applyQuaternion(c),n.push(x+a.x,m+a.y,g+a.z),a.fromBufferAttribute(E,N).set(a.x/_,a.y/b,a.z/M).normalize().applyQuaternion(c),r.push(a.x,a.y,a.z);let[P,F,I,D]=S&&N<8?S:p,V=Lt.clamp(w.getX(N),0,1);s.push((P+3+V*(I-6))/Yd,1-(F+3+(1-w.getY(N))*(D-6))/Zd)}for(let N of d.index.array)o.push(N+C)}function h(){let d=new rt;d.setAttribute("position",new We(n,3)),d.setAttribute("normal",new We(r,3)),d.setAttribute("uv",new We(s,2)),d.setIndex(o),e(i,d,t,0,0,0)}return{ajouter:u,paquet:(...d)=>u(f,...d),poser:h}}function oy(){let i=new Zt(1,1,1,4,8,1),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),s=e.getZ(t),o=.05+Math.pow(Math.max(0,1-4*r*r),.6)*(.58+.42*Math.cos(n*Math.PI));e.setXYZ(t,n*(1+.05*Math.cos(2*Math.PI*r)),r,s*o+.038*Math.cos(16*n+r*4))}return i.computeVertexNormals(),i}function ep(i,{abi:e,cible:t,groupe:n,b:r,pl:s,mesh:o,serie:a,tube:l,joint:c,black:f,acier:u,inoxNoir:h,inoxClair:d,ombre:p,blanc:x,chrome:m,std:g,print:_}){let b=4589,M=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,T=_(Yd,Zd,iy),v=g(16777215,.48,.03,{map:T,emissiveMap:T,emissive:16777215,emissiveIntensity:.21,envMapIntensity:.46}),y=g(4343114,.58,.2);function S(E,w,C,N,P,F=.104,I=0){E.paquet(Kd(w),C,N+F/2,P,.067,F,.03,0,I,0,$d(w))}for(let E of[-1,1]){let w=n(E*3.53,0,0,0,i);r(w,f,0,.074,.305,1.888,.143,.61),r(w,c,0,.542,.343,1.992,.843,.686);for(let C=0;C<4;C++){let N=(C-1.5)*.49;for(let[P,F]of[[.433,.59],[.843,.209]])r(w,y,N,P,.697,.483,F,.034),r(w,f,N,P+F*.34,.715,.147,.027,.019),r(w,d,N,P+F*.34+.008,.729,.158,.012,.02);l(w,m,N+.193,.884,.717,.015,.013,"z"),r(w,c,N+.193,.884,.725,.004,.015,.003)}if(r(w,h,0,.981,.378,2.01,.047,.756),r(w,d,0,1.004,.378,2.01,.012,.753),E<0){s(w,p,0,.009,.55,3.8,1.37,-Math.PI/2);continue}r(w,c,0,1.828,.18,1.992,1.639,.31);for(let C of[-.984,0,.984])r(w,y,C,1.846,.381,.032,1.671,.628),r(w,h,C,1.834,.696,.027,1.637,.009);r(w,h,0,2.663,.38,2.015,.094,.76),r(w,x,0,2.611,.644,1.936,.009,.118),Wd(w,{b:r,pl:s,mesh:o,serie:a,std:g,print:_,blanc:x,ombre:p}),s(w,p,0,.009,.55,3.8,1.37,-Math.PI/2)}A();function A(){let E=n(-5.64,0,7.81,Math.PI/2,i),w=wu(E,o,v),C=g(11732491,.42,.22),N=.96;r(E,f,0,1.12,-.02,N+.05,1.8,.22),r(E,C,0,1.12,.05,N,1.76,.2),r(E,h,0,1.12,.151,N-.05,1.7,.012),r(E,x,0,1.885,.15,N-.14,.156,.03),s(E,g(16777215,.6,0,{map:Ru(_),emissive:16777215,emissiveMap:Ru.map,emissiveIntensity:.9}),0,1.885,.167,N-.16,.15);for(let P=0;P<3;P++){let F=1.38-P*.27;r(E,c,-.095,F+.055,.14,.7,.205,.02);for(let I=0;I<8;I++){let D=-.095+(I-3.5)*.0855,V=(I*3+P*5)%16;for(let O=0;O<2;O++)S(w,V,D,F-.032-O*.002,.165-O*.034,.118,(M()-.5)*.03);r(E,d,D,F-.072,.168,.074,.026,.03),r(E,f,D,F-.072,.185,.036,.01,.004)}s(E,g(13425370,.12,.2,{transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:1.6}),-.095,F+.055,.186,.71,.205)}r(E,d,.375,1.31,.16,.15,.44,.016),r(E,f,.375,1.455,.17,.1,.055,.006),r(E,f,.375,1.375,.17,.052,.007,.006);for(let P=0;P<4;P++)for(let F=0;F<3;F++)r(E,c,.375+(F-1)*.036,1.3-P*.034,.17,.026,.022,.008);r(E,f,-.095,.475,.15,.7,.17,.03),r(E,d,-.095,.565,.168,.72,.018,.03),r(E,d,-.095,.392,.168,.72,.018,.03),s(E,g(16777215,.85,0,{map:ry(_),alphaTest:.4}),.362,.83,.16,.2,.5),s(E,p,0,.011,.2,1.5,.8,-Math.PI/2),w.poser()}return E=>{let w=wu(E,o,v),C=g(13425370,.16,.22,{transparent:!0,opacity:.09,depthWrite:!1,envMapIntensity:1.55}),N={"-1":["vrac","badgusa","bonbon","badlerone"],1:["vrac","badlerone","bonbon","badwaves"]};function P(H,W,j,re){let fe=N[H][W];if(!e){for(let Ie=0;Ie<8;Ie++)w.paquet(Au((Ie+W)%6),j+(Ie-3.5)*.108,re+.066,.37,.092,.13,.03,-.05,(M()-.5)*.08);return}if(fe==="vrac"||fe==="bonbon"){let Ae=H<0?[3,1,0,2,4]:[4,2,0,1,3];r(E,f,j,re+.012,.35,.88,.024,.14);for(let Me=0;Me<5;Me++){let be=j+(Me-2)*.176;e.vrac(E,be,re+.024,.352,.172,.146,fe==="vrac"?3:2,Ae[Me],M,fe==="vrac"),Me&&r(E,d,be-.088,re+.05,.35,.003,.08,.14)}r(E,h,j,re+.02,.4235,.884,.034,.004);return}let Ee=fe==="badwaves"?3:2,Q=.88/Ee,ie=e.hauteurs[fe][1];for(let Ie=0;Ie<Ee;Ie++)for(let Ae=0;Ae<2;Ae++)for(let Me=0;Me<2;Me++)Ae&&!Me||e.barre(E,fe,j+(Ie-(Ee-1)/2)*Q+(M()-.5)*.008,re+Me*ie,.392-Ae*.072+(M()-.5)*.004,(M()-.5)*.03)}for(let H of[-1,1]){let W=H*1.79;r(E,f,W,.51,.245,.927,.711,.043);for(let j of[-1,1])r(E,h,W+j*.469,.51,.352,.029,.74,.229),r(E,d,W+j*.469,.51,.467,.011,.738,.008);for(let j of[.157,.866])r(E,h,W,j,.36,.932,.033,.206),r(E,u,W,j,.466,.935,.011,.012);r(E,x,W,.842,.381,.893,.008,.063);for(let j=0;j<4;j++){let re=.201+j*.164;r(E,y,W,re,.348,.907,.014,.154),r(E,c,W,re,.429,.907,.029,.012),P(H,j,W,re+.007)}s(E,C,W,.51,.454,.9,.677),t(E,"bonbons",W,.51,.4,.92,.72,.13,"",4)}{let H=n(-5.26,1.42,-1.628),W=wu(H,o,v);for(let j=0;j<8;j++)W.paquet(Qd(j),(j%4-1.5)*.135+(j>3?.03:0),(j<4?.1:-.07)+(M()-.5)*.05,0,.098,.092,.007,0,0,(M()-.5)*.3);W.poser()}let F=-2.185,I=n(F,1.047,.17,0,E),D=oy();r(I,c,0,.007,0,.404,.014,.361),r(I,y,0,.244,-.173,.398,.48,.017),w.paquet(Ks(0),F,1.464,.013,.392,.145,.009);for(let H=0;H<3;H++){let W=.019+H*.11,j=.115-H*.111;r(I,f,0,W,j,.405,.016,.117),r(I,h,0,W+.024,j+.055,.402,.033,.009);for(let re of[-1,1])r(I,c,.199*re,W+.031,j,.01,.054,.113);for(let re=0;re<4;re++){let fe=(re-1.5)*.094;for(let Ee=0;Ee<2;Ee++){let Q=(M()-.5)*.07;w.ajouter(D,Au((H*2+(re>>1))%6),F+fe,1.129+W,.175+j-.044*Ee,.085,.147,.041,-.137,Q,Q*.65)}}}s(I,p,0,.004,.034,.64,.59,-Math.PI/2);let V=1.847,O=1.045,k=.38;r(E,c,V,O+.01,k,.543,.018,.215),r(E,h,V,O+.04,k+.108,.543,.047,.009);for(let H=0;H<=6;H++)r(E,y,V+(H-3)*.089,O+.041,k,.004,.053,.212);for(let H=0;H<5;H++){let W=.013+.012*H;r(E,c,V,O+.013+W/2,k+.078-.037*H,.541,W,.037)}for(let H=0;H<6;H++)for(let W=0;W<(H===4?3:5);W++)w.paquet(Jd(H),V+(H-2.5)*.089,O+.048+.012*W,k+.078-.037*W,.082,.047,.016,-.53,0,0);w.paquet(Ks(1),V,O+.031,k+.117,.17,.057,.006),s(E,p,V,1.053,k,.724,.421,-Math.PI/2);let B=2.272,K=1.05,te=.252,Y=g(15005437,.105,.2,{transparent:!0,opacity:.18,depthWrite:!1,envMapIntensity:2}),se=[[.008,.001],[.09,.001],[.1,.014],[.1,.218],[.094,.232],[.079,.243],[.079,.256]];o(E,new Kt(se.map(H=>new Ne(...H)),24),Y,B,K,te),l(E,d,B,K+.258,te,.085,.023),l(E,m,B,K+.249,te,.087,.006),l(E,h,B,K+.276,te,.022,.018),l(E,m,B,K+.285,te,.027,.007);let ye=new Yn(1,8,5);for(let H=0;H<6;H++)for(let[W,j]of[[.077,13],[.042,7],[0,1]])if(!(H<5&&W<.07))for(let re=0;re<j;re++){let fe=(re+H%2*.5)*Math.PI*2/j;w.ajouter(ye,jd(Math.floor(M()*6)),B+W*Math.sin(fe),K+.026+H*.032+(M()-.5)*.007,te+W*Math.cos(fe),.018,.017,.018)}let q=new Ut(.101,.101,.046,14,1,!0,-.655,1.31);w.ajouter(q,Ks(2),B,K+.112,te,1,1,1),s(E,p,B,1.052,te,.382,.362,-Math.PI/2),w.poser()}}var tp=[{l:.7004,rang:0,x:.1988,c:[[.0036,.9936],[.0013,.9808],[.0025,.7596],[.0025,.0192],[.0058,.0065],[.0097,.0021],[.0225,4e-4],[.2777,.0026],[.4224,.0026],[.4777,.0143],[.5288,.0312],[.5756,.0568],[.6139,.0873],[.6394,.1152],[.653,.1341],[.6791,.1852],[.6912,.2235],[.7004,.2873],[.6956,.3554],[.683,.4022],[.6704,.4319],[.6369,.483],[.6112,.5085],[.5841,.5279],[.5806,.5341],[.5821,.5383],[.6096,.5639],[.6397,.6021],[.657,.6362],[.671,.683],[.6756,.7383],[.6709,.7851],[.6573,.8361],[.6437,.8657],[.6309,.8863],[.6111,.9127],[.5945,.9297],[.5458,.9643],[.5075,.9821],[.4777,.9911],[.4352,.9994],[.048,.9994],[.014,.9987]],t:[[[.1998,.8064],[.2097,.8097],[.3331,.8097],[.3714,.8092],[.3969,.8112],[.4182,.8076],[.4437,.7976],[.4565,.7877],[.4728,.7681],[.4826,.7468],[.4879,.7255],[.4877,.7128],[.4813,.6872],[.47,.6617],[.4588,.6489],[.4267,.6264],[.3969,.618],[.2012,.618],[.1965,.6234],[.1952,.6319],[.1952,.7936],[.1962,.8021]],[[.2008,.4319],[.2097,.4338],[.4054,.4338],[.4309,.4278],[.4479,.4197],[.465,.4077],[.4786,.3936],[.4947,.3675],[.5005,.3511],[.5053,.3213],[.5049,.3],[.4955,.2617],[.4836,.2405],[.4692,.2241],[.4565,.2141],[.4309,.2016],[.3884,.1924],[.2309,.1924],[.2097,.1926],[.2012,.1963],[.1972,.2064],[.1972,.4192],[.1972,.4277]]]},{l:.8001,rang:0,x:.8697,c:[[.2876,.995],[.2833,.9892],[.2779,.9725],[.2117,.7342],[1e-4,.0066],[.0027,.0024],[.011,2e-4],[.1727,2e-4],[.1855,.0023],[.1915,.0109],[.2438,.1896],[.2493,.198],[.2578,.2009],[.3727,.2011],[.5003,.2011],[.5301,.2006],[.5376,.1981],[.5515,.164],[.5982,.0161],[.6067,.0034],[.6194,.0019],[.7471,.0019],[.7896,.0041],[.7977,.0066],[.8001,.0151],[.7902,.0492],[.7012,.3215],[.4677,.9895],[.4578,.997],[.4365,.9988],[.2961,.9988]],t:[[[.3812,.6838],[.3854,.6828],[.3907,.6704],[.4754,.4066],[.4748,.3955],[.4663,.3919],[.3088,.3919],[.3023,.3938],[.2997,.3981],[.3681,.6491],[.3759,.6746]]]},{l:.6634,rang:0,x:1.675,c:[[.0059,.9893],[2e-4,.9723],[.0042,.9255],[.0098,.4745],[.0136,.2447],[.0136,.0065],[.0227,.0012],[.0312,1e-4],[.2822,1e-4],[.3461,.0046],[.4014,.0176],[.4482,.0352],[.4907,.0604],[.5248,.0881],[.5517,.1171],[.5758,.1516],[.5944,.1852],[.6149,.232],[.6285,.2703],[.6451,.3298],[.6582,.4022],[.6625,.4532],[.6625,.5511],[.6582,.5894],[.6448,.6617],[.6147,.7553],[.5758,.8312],[.5558,.8617],[.5353,.8872],[.5035,.9192],[.478,.9397],[.4269,.9694],[.3673,.9898],[.3333,.9955],[.2482,.9977],[.0184,.9977],[.0104,.9936]],t:[[[.1989,.7979],[.2227,.8006],[.312,.8006],[.3333,.7948],[.3546,.7858],[.3801,.7696],[.4014,.7478],[.4244,.7128],[.441,.6745],[.4535,.6277],[.4627,.5596],[.4645,.4872],[.4584,.4064],[.4493,.3596],[.4318,.3085],[.4073,.266],[.3886,.2439],[.3681,.2277],[.3503,.2178],[.312,.2051],[.2525,.2014],[.2184,.2023],[.2099,.2039],[.2018,.2107],[.2018,.6574],[.1952,.7638],[.1953,.7893]]]},{l:.6632,rang:0,x:2.3813,c:[[.0057,.9913],[7e-4,.9681],[.0038,.8745],[.008,.6277],[.008,.0235],[.0152,.0065],[.019,.0022],[.0269,1e-4],[.1971,.001],[.295,.001],[.3545,.009],[.4014,.022],[.4524,.0467],[.495,.0739],[.5294,.1043],[.5611,.1426],[.5897,.1852],[.6192,.249],[.632,.283],[.6449,.3298],[.6534,.3724],[.6628,.4405],[.6628,.5468],[.6494,.6447],[.6359,.7],[.6231,.7383],[.6074,.7766],[.5806,.8277],[.5439,.8787],[.495,.9272],[.4439,.9611],[.3928,.9826],[.3375,.9954],[.2907,.9988],[.0993,.9972],[.0142,.9972]],t:[[[.2014,.7961],[.2099,.7998],[.3035,.7998],[.3503,.7862],[.3831,.7638],[.407,.7383],[.4273,.7043],[.4406,.6702],[.4536,.6192],[.4584,.5766],[.4597,.5085],[.4597,.4277],[.449,.3681],[.4354,.3225],[.4186,.2873],[.3906,.249],[.3758,.2354],[.3545,.2217],[.312,.2055],[.2737,.2005],[.2184,.2002],[.2099,.2014],[.2021,.2065],[.2007,.6107],[.2007,.7851]]]},{l:.2087,rang:0,x:3.0992,c:[[.0057,.9998],[1e-4,.9871],[.0037,.9105],[.0084,.6509],[.0084,.0127],[.017,.0042],[.028,6e-4],[.1642,6e-4],[.194,.0021],[.2025,.0049],[.2078,.0127],[.2068,.0297],[.2043,.2595],[.2043,.9913],[.1982,.9999],[.1812,1.0046],[.0153,1.0046]],t:[]},{l:.5853,rang:0,x:3.3952,c:[[.0044,1.0005],[6e-4,.9911],[.0012,.9741],[.0012,.7018],[.0068,.5996],[.0068,.3912],[.0105,.3273],[.0105,.021],[.0131,.0082],[.0172,.0037],[.0257,7e-4],[.115,.0013],[.532,.0013],[.5745,.0044],[.5823,.0082],[.5845,.021],[.5845,.1869],[.5817,.1954],[.577,.1997],[.5618,.2013],[.2129,.2013],[.2054,.2039],[.2015,.2125],[.2015,.4209],[.2037,.4294],[.2129,.4324],[.2427,.4345],[.515,.4345],[.523,.438],[.5286,.4465],[.5279,.455],[.5279,.6167],[.5192,.6233],[.4937,.6243],[.2086,.6243],[.2001,.6281],[.1979,.6379],[.1979,.8039],[.2001,.8106],[.2044,.8152],[.5618,.8152],[.5747,.8209],[.5782,.8337],[.5782,.9953],[.5753,1.0038],[.5703,1.0085],[.5618,1.0077],[.0172,1.0077]],t:[]},{l:.6798,rang:0,x:4.0101,c:[[.1129,.9713],[.0818,.9383],[.0599,.9042],[.0404,.8617],[.0309,.8276],[.0257,.7979],[.0261,.7255],[.0391,.6745],[.0517,.6447],[.0687,.6149],[.0954,.5809],[.1171,.5588],[.1554,.5279],[.2277,.4824],[.3937,.3952],[.4322,.3681],[.449,.3504],[.4621,.3298],[.4677,.3128],[.469,.283],[.4632,.2575],[.454,.2405],[.4343,.2192],[.4149,.206],[.3809,.1935],[.3469,.1877],[.3256,.1879],[.2958,.1924],[.2703,.2016],[.249,.2134],[.232,.2272],[.2181,.2447],[.2017,.283],[.1965,.3171],[.196,.3554],[.1895,.3647],[.0873,.3647],[.0107,.3611],[.0042,.3554],[2e-4,.3383],[4e-4,.3],[.0049,.2575],[.0181,.2064],[.036,.1639],[.057,.1298],[.0816,.1001],[.1001,.0822],[.1426,.0509],[.1724,.0352],[.215,.0186],[.2448,.0098],[.2958,7e-4],[.3767,7e-4],[.432,.009],[.466,.0177],[.5085,.0341],[.5382,.049],[.569,.0703],[.5925,.0916],[.6194,.1213],[.6467,.1639],[.6631,.2022],[.6756,.249],[.6798,.2915],[.6755,.3383],[.6625,.3851],[.6494,.4149],[.6286,.449],[.6086,.4745],[.5851,.4994],[.5426,.5358],[.4657,.5851],[.3086,.665],[.2648,.6915],[.2431,.7128],[.2316,.7298],[.2221,.7596],[.2217,.7766],[.2267,.7979],[.2349,.8149],[.2489,.8319],[.266,.8452],[.3001,.859],[.3213,.8627],[.3511,.8627],[.3724,.8584],[.3995,.8489],[.4192,.8365],[.4368,.8191],[.451,.7979],[.4585,.7808],[.4636,.7596],[.4654,.7255],[.4703,.7167],[.4788,.7154],[.666,.7154],[.6714,.7213],[.6724,.7298],[.6719,.7596],[.6673,.7893],[.654,.8404],[.6325,.8872],[.6064,.9265],[.5858,.951],[.5383,.9904],[.5,1.0125],[.4617,1.0284],[.432,1.0374],[.3894,1.0461],[.3298,1.0495],[.283,1.0462],[.2362,1.0371],[.2107,1.0293],[.1682,1.0107],[.1341,.9899]],t:[]},{l:.7856,rang:1,x:1.2394,c:[[.003,.9864],[5e-4,.975],[.0027,.3665],[.0039,.1708],[.0039,.0134],[.0072,.0061],[.0157,.0027],[.1987,.0027],[.2072,.0036],[.2114,.0067],[.2138,.0176],[.2138,.3112],[.2182,.3197],[.2692,.3836],[.2846,.4006],[.2923,.4036],[.2969,.4006],[.3143,.3751],[.5476,.0069],[.5561,.0021],[.5646,.0017],[.7093,.0017],[.7433,1e-4],[.7773,.0024],[.784,.0049],[.7841,.0134],[.7738,.0304],[.5462,.3878],[.4395,.558],[.4345,.5708],[.4455,.5898],[.7518,.9764],[.7554,.9835],[.7536,.9877],[.7263,.9899],[.5093,.9899],[.5003,.9877],[.4909,.9792],[.461,.9409],[.2847,.7112],[.2202,.6303],[.2157,.6276],[.2114,.6294],[.2097,.6346],[.2097,.9622],[.2071,.9835],[.2029,.9875],[.1944,.9898],[.0157,.9898]],t:[]},{l:.2257,rang:1,x:2.0654,c:[[.0024,.9856],[2e-4,.9755],[.0044,.7925],[.0072,.5032],[.0072,.0139],[.0152,.0043],[.0279,.0013],[.1726,.0013],[.2066,.001],[.2213,.0054],[.2255,.0139],[.2235,.0692],[.2223,.2224],[.218,.5458],[.218,.9797],[.2086,.9883],[.1981,.9905],[.0152,.9905],[.0067,.9892]],t:[]},{l:.6384,rang:1,x:2.3975,c:[[.0065,.9888],[.0012,.9808],[1e-4,.9723],[.0042,.8829],[.0081,.5936],[.0081,.0192],[.0149,.0065],[.0235,.0012],[.032,1e-4],[.232,.0019],[.4234,.0025],[.5766,.0025],[.6234,.0044],[.6357,.0107],[.638,.0235],[.638,.1894],[.6364,.2022],[.6319,.2082],[.6234,.2107],[.5681,.2101],[.249,.2101],[.232,.2103],[.2247,.2149],[.2205,.2235],[.2204,.7128],[.2204,.9042],[.218,.9808],[.212,.9893],[.2022,.9918],[.015,.9918]],t:[]},{l:.6549,rang:1,x:3.0915,c:[[.0102,.9852],[.0018,.9687],[.0019,.9474],[.0019,.7645],[.014,.5985],[.0151,.4368],[.0151,.0326],[.0165,.0114],[.0187,.005],[.0273,7e-4],[.0485,3e-4],[.6272,3e-4],[.6442,.0019],[.6517,.0071],[.6545,.0199],[.6545,.1816],[.6532,.1943],[.648,.2028],[.6357,.205],[.24,.205],[.2323,.2071],[.2272,.2113],[.2261,.4581],[.2274,.7304],[.227,.8283],[.227,.973],[.2187,.9857],[.1974,.9888],[.023,.9888]],t:[]}];function ly(){let i=Wt(640,400),e=i.getContext("2d"),t=cn(i),n=(o,a,l,c,f)=>{e.fillStyle=f,e.fillRect(o,a,l,c)},r=(o,a,l,c,f)=>{e.fillStyle=f,e.font="500 "+c+"px Code",e.fillText(o,a,l)},s=(o,a)=>{n(0,0,640,400,"#d7e0e0"),n(0,0,640,55,"#163044"),r("CAISSE 01",20,36,23,"white"),r("GEN\xC8VE",516,36,21,"#adcece"),n(14,70,346,175,"#fbfcf9"),r(o?"BADDIES KILL":"EN ATTENTE",32,108,22,"#1b2e35"),n(32,132,309,2,"#ced4d8"),r(o+" ARTICLE"+(o>1?"S":""),32,173,23,"#1b2e35"),n(14,258,346,124,"#234254"),r("TOTAL",31,295,23,"#d5e8eb"),r(o?a:window.montantBK?.(0)??"0",31,357,43,"#fff");for(let l=0;l<12;l++){let c=374+l%3*84,f=70+Math.floor(l/3)*68;n(c,f,77,61,"#f8f8f6"),r("789456123C0,"[l],c+30,f+39,26,"#163044")}n(374,342,245,40,"#227c68"),r("ENCAISSER",437,369,21,"white"),t.needsUpdate=!0};return s(0,""),{map:t,afficherVente:s}}function cy(i,{groupe:e,b:t,pl:n,plaque:r,cible:s,tube:o,metal:a,chrome:l,acier:c,black:f,joint:u,laque:h,rubber:d,print:p,std:x}){let m=e(1.808,1.044,-.004,-.31,i);m.scale.setScalar(.79),t(m,d,0,.009,0,.501,.017,.302),t(m,f,0,.04,0,.527,.053,.331),t(m,h,0,.069,0,.509,.011,.317),o(m,u,0,.098,0,.065,.052),o(m,c,0,.211,0,.049,.204),o(m,l,0,.126,0,.05,.008),o(m,a,0,.313,-.018,.056,.201,"x");let g=e(0,.358,0,0,m);g.rotation.x=-.14,r(g,u,0,0,0,.628,.383,.089,.021),t(g,f,0,0,-.061,.312,.238,.035);for(let M=0;M<9;M++)t(g,u,0,.104-M*.007,-.08,.256,.003,.004);for(let M of[-.282,.282])for(let T of[-.157,.157])o(g,c,M,T,-.049,.005,.006,"z");let _=p(256,256,M=>{M.fillStyle="#24272a",M.fillRect(0,0,256,256),M.strokeStyle="#e3e3da",M.lineWidth=7,M.lineCap="round",M.beginPath(),M.roundRect(38,93,82,69,9),M.stroke(),M.fillStyle="#e3e3da",M.fillRect(38,107,82,12);for(let T=0;T<4;T++)M.beginPath(),M.arc(103,128,40+T*20,-.61,.61),M.stroke()});t(m,f,-.218,.041,.217,.196,.079,.231),o(m,c,-.218,.094,.187,.041,.17,"x");let b=e(-.218,.121,.232,0,m);return b.rotation.x=-1.05,r(b,h,0,0,0,.189,.191,.037,.018),n(b,x(16777215,.48,.12,{map:_}),0,0,.0225,.163,.163),s(b,"cart",0,0,.018,.202,.201,.05,"Passer \xE0 la caisse"),m}function np(i,e){let{groupe:t,b:n,pl:r,plaque:s,tube:o,curve:a,metal:l,chrome:c,acier:f,black:u,joint:h,ink:d,laque:p,rubber:x,inoxClair:m,inoxNoir:g,ombre:_,lit:b,std:M,print:T}=e,v=Math.PI/2,y=t(0,0,0,Math.PI,i),S=cy(i,e),{map:A,afficherVente:E}=ly(),w=t(-1.454,1.044,.334,-.057,y);n(w,h,0,.012,0,.26,.024,.195),n(w,p,0,.025,0,.235,.009,.176),o(w,l,0,.04,0,.049,.029),o(w,g,0,.126,0,.038,.212),o(w,c,0,.123,0,.039,.006),o(w,f,0,.21,0,.031,.145,"x");let C=t(0,.224,.042,0,w);C.rotation.x=-.367,s(C,u,0,0,0,.387,.25,.037,.014),n(C,p,0,0,.022,.376,.239,.004),r(C,b(16777215,.82,A),0,0,.025,.366,.229),n(C,h,0,0,-.027,.239,.161,.018);for(let O=0;O<9;O++)n(C,u,0,.024+O*.0057,-.037,.19,.003,.004);for(let O of[-.176,.176])for(let k of[-.103,.103])o(C,f,O,k,-.022,.003,.004,"z");let N=t(-1.454,.804,.443,0,y);n(N,u,0,0,0,.568,.181,.091),n(N,p,0,0,.05,.55,.155,.012),n(N,h,0,-.023,.058,.322,.007,.005),n(N,u,0,.041,.059,.239,.038,.006),n(N,m,0,.053,.068,.232,.012,.018),o(N,c,.213,.008,.06,.017,.01,"z"),n(N,u,.213,.008,.066,.004,.017,.003);for(let O of[-.258,.258])for(let k of[-.057,.057])o(N,f,O,k,.058,.004,.004,"z");for(let O=0;O<8;O++){let k=(O-3.5)*.581,B=O===1?.594:.779;if(n(y,d,k,.107+B/2,.416,.571,B,.018),n(y,g,k,B+.005,.431,.164,.028,.021),n(y,m,k,B+.013,.446,.173,.013,.012),O===0||O===7)for(let K=0;K<6;K++)n(y,u,k,.318+K*.024,.426,.401,.011,.004)}n(y,l,0,.066,.409,4.647,.067,.028),o(y,f,0,.18,.501,.017,4.452,"x");for(let O of[-2.19,0,2.19])o(y,l,O,.18,.46,.014,.092,"z"),o(y,f,O,.18,.428,.033,.009,"z");let P=t(-1.898,1.044,.355,.458,y),F=M(16250089,.9,.01);n(P,x,0,.008,0,.157,.016,.176),n(P,h,0,.075,0,.167,.127,.186),n(P,p,0,.151,-.025,.162,.042,.131,.1),n(P,u,0,.141,.049,.121,.011,.022),n(P,F,0,.189,.064,.082,.107,.002,.29);let I=T(208,256,O=>{O.fillStyle="#f7f4e9",O.fillRect(0,0,208,256),O.fillStyle="#242525",O.textAlign="center",O.font="700 25px BK",O.fillText("BADDIES KILL",104,33),O.font="500 13px Code",O.fillText("GEN\xC8VE",104,53);for(let k=74;k<157;k+=18)O.fillRect(19,k,67+k%5*8,4),O.fillRect(148,k,38,4);for(let k=19;k<188;k+=4)O.fillRect(k,182,1+k*k%7%3,36)});r(P,M(16777215,.9,.01,{map:I}),0,.19,.066,.081,.101,.29),n(P,f,.052,.11,.094,.035,.012,.007);for(let O=0;O<5;O++)n(P,u,.084,.045+O*.01,-.021,.003,.004,.084);let D=t(-1.057,1.033,.316,-.54,y);n(D,h,0,.013,0,.126,.026,.162),n(D,g,0,.029,0,.074,.012,.086),n(D,u,0,.083,0,.043,.144,.049,-.27),n(D,f,0,.098,.021,.027,.039,.017,-.27),n(D,p,0,.173,-.007,.086,.074,.128,.3),n(D,d,0,.155,.056,.076,.056,.009,.3),n(D,m,0,.15,.062,.059,.006,.003,.3);for(let[O,k,B]of[[-1.228,.191,1.033],[-2.098,.214,1.044]])o(y,g,O,B+.002,k,.029,.006),o(y,u,O,B+.006,k,.021,.005);a(y,u,.004,[[-1.017,1.046,.252],[-.988,1.047,.182],[-1.026,1.043,.144],[-1.145,1.043,.161],[-1.22,1.059,.196],[-1.228,1.038,.191]]),a(y,u,.005,[[-1.335,1.057,.308],[-1.292,1.051,.289],[-1.26,1.057,.21],[-1.228,1.038,.191]]),a(y,u,.005,[[-1.934,1.095,.276],[-1.967,1.067,.229],[-2.063,1.052,.199],[-2.098,1.078,.207],[-2.098,1.05,.214]]),n(y,x,-.77,.009,1.012,2.62,.017,.682),r(y,_,-.77,.008,1.012,3.54,.99,-v);let V=t(1.448,0,.795,0,y);return r(V,_,0,.011,0,.85,.85,-v),o(V,u,0,.021,0,.208,.042),o(V,f,0,.064,0,.063,.078),o(V,c,0,.338,0,.026,.5),o(V,u,0,.571,0,.13,.034),o(V,p,0,.622,0,.185,.071),o(V,x,0,.658,0,.174,.018),{afficherVente:E,pos:S}}function ip(i,e,t,n){let r=n,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Wt(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let f=(s()-.5)*53,u=0;for(let h=0;h<e;h++){let d=4*(c*e+h);u=.96*u+(s()-.5)*16;let p=128;i==="inox"&&(p+=f+u+(s()-.5)*29),i==="toile"&&(p+=31*Math.cos((h+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(h%8>3?2:0))*Math.PI*.5)+s()*12),i==="gomme"&&(p+=Math.cos((h+c)*Math.PI/6)*43+Math.cos((h-c)*Math.PI/6)*43+s()*11),l.data[d]=l.data[d+1]=l.data[d+2]=p,l.data[d+3]=255}}if(a.putImageData(l,0,0),i==="inox")for(let c=0;c<480;c++){let f=s()*e,u=s()*t;a.strokeStyle=s()<.52?"#fff5":"#0004",a.lineWidth=s()+.17,a.beginPath(),a.moveTo(f,u),a.lineTo(f+s()**4*117,u+(s()-.5)*20),a.stroke()}return cn(o,{srgb:!1,rep:[1,1],aniso:8})}function fy(i){let e=[],n=0;for(let s of[0,1]){let o=tp.filter(c=>c.rang===s),a=o[0].x;for(let c of o){let f=h=>h.map(([d,p])=>new Ne(i*(n+c.x-a+d),i*p)),u=new Qn(f(c.c));u.holes=c.t.map(h=>new Ni(f(h))),e.push(u)}let l=o.at(-1);n+=l.x+l.l-a+.3}let r=new Ui(e,{depth:.052,bevelSegments:2,bevelSize:.0028,bevelThickness:.0042,curveSegments:2});return r.center(),r}function rp({abi:i,groupe:e,b:t,pl:n,mesh:r,serie:s,cible:o,tube:a,curve:l,metal:c,chrome:f,acier:u,black:h,joint:d,ombre:p,produits:x,espace:m,sign:g,print:_,lit:b,std:M,stock:T,couronne:v,reel:y}){let S=Math.PI/2,A=M(1184791,.39,.62),E=M(2763054,.52,.62),w=ip("inox",2048,512,876),C=ip("gomme",768,384,445);C.repeat.set(1.75,1.35);let N=(de,z=.77,ke=.68)=>M(de,ke,z,{roughnessMap:w,bumpMap:w,bumpScale:.00125,envMapIntensity:1.04}),P=N(12501451),F=N(4605513,.73,.77),I=M(1447707,.88,.12,{bumpMap:C,bumpScale:.0026,roughnessMap:C}),D=M(2303274,.47,.29,{bumpMap:w,bumpScale:3e-4}),V=b(16775666,1.36),O=b(16060964,1.75),k=M(16513519,.43,.09,{emissive:16776436,emissiveIntensity:.28}),B=M(13015905,.39,.61),K=M(5841191,.42,.08),te=M(6503467,.58,.02),Y=M(13609586,.41,.53),se=e(0,0,-8.51),ye=(de,z,ke,Pe,Be,he,ee,_e,Re=.02)=>{let U=he/2-Re,R=ee/2-Re,J=new Qn;J.moveTo(-U,-R-Re),J.lineTo(U,-R-Re),J.quadraticCurveTo(U+Re,-R-Re,U+Re,-R),J.lineTo(U+Re,R),J.quadraticCurveTo(U+Re,R+Re,U,R+Re),J.lineTo(-U,R+Re),J.quadraticCurveTo(-U-Re,R+Re,-U-Re,R),J.lineTo(-U-Re,-R),J.quadraticCurveTo(-U-Re,-R-Re,-U,-R-Re);let ge=new Ui(J,{depth:_e,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});ge.translate(0,0,-_e/2);let ce=ge.attributes.uv;for(let Le=0;Le<ce.count;Le++)ce.setXY(Le,ce.getX(Le)/he+.5,ce.getY(Le)/ee+.5);return r(de,ge,z,ke,Pe,Be)},q=(de,z,ke,Pe,Be=.012)=>{a(de,h,z,ke,Pe,Be*1.29,.006,"z"),a(de,P,z,ke,Pe+.004,Be,.007,"z"),t(de,d,z,ke,Pe+.008,Be*.26,Be*1.34,.002,0,0,.8)},H=ep(se,{abi:i,cible:o,groupe:e,b:t,pl:n,mesh:r,serie:s,tube:a,joint:d,black:h,acier:u,inoxNoir:F,inoxClair:P,ombre:p,blanc:V,chrome:f,std:M,print:_});t(se,A,0,1.71,.075,4.99,3.39,.26);for(let de=-49;de<=49;de++){let z=de*.049;t(se,c,z,1.78,.24,.046,1.91,.068),t(se,E,z+.019,1.78,.277,.005,1.91,.009)}for(let de of[-1,1])t(se,te,de*2.444,1.889,.41,.13,2.38,.57),t(se,Y,de*2.398,1.88,.716,.013,2.36,.063);ye(se,te,0,3.019,.48,5.067,.744,.468,.037),ye(se,Y,0,3.014,.73,5.02,.715,.055,.04),ye(se,K,0,3.014,.766,4.994,.681,.032,.033),ye(se,Y,0,3.014,.789,4.873,.59,.01,.067),ye(se,K,0,3.014,.8,4.85,.567,.01,.062);let W=fy(.375);W.computeBoundingBox();let j=W.boundingBox.max.x*2;r(se,W,[k,B],0,3.016,.834,Math.min(1.12,4.1/j),1,.85),t(se,te,0,3.413,.51,5.143,.053,.686),t(se,Y,0,3.388,.816,5.109,.011,.036);for(let de of[2.623,1.205])t(se,F,0,de,.459,4.82,.072,.525),t(se,Y,0,de,.733,4.85,.016,.035);t(se,V,0,2.57,.594,4.75,.019,.182);let re=.316,fe=new Set,Ee=Dd(),Q=fa,ie=dn.l*Q,Ie=dn.h*Q,Ae=dn.p*Q,Me=ie+.0058;function be(de,z,ke,Pe,Be,he,ee=0){let _e=e(de,z,ke,0,se);_e.rotation.z=ee;let Re=(ge,ce,Le,ne,ae,le,we)=>{let X=new Ct(ge,ce),Se=X.attributes.uv;for(let ve=0;ve<4;ve++)Se.setX(ve,Le+Se.getX(ve)*(ne-Le));r(_e,X,Ee,ae,0,le,1,1,1,0,we,0)},U=Pe/(Be*4)*1,R=.25,J=Math.min(.25,U*.5);Re(Pe,Be,R-J,R+J,0,he/2+.0025,0);for(let ge of[-1,1])Re(he,Be,.5,.5+he/(Be*4),ge*(Pe/2+.0015),0,ge*S)}for(let de=0;de<4;de++){let z=1.262+de*re;for(let ke of[-1,1]){let Pe=+(ke>0),Be=Pe?"violet":"bleu",he=ke*(de?1.12:1.36),ee=de?1.45:2;t(se,F,he,z-.01,.49,ee,.012,.27),t(se,de?E:F,he,z-.008,.627,ee,.014,.009),de&&t(se,V,he,z-.018,.606,ee-.03,.004,.014);let _e=de===2?0:de===1&&Pe===1?8:null,Re=_e===null?0:10;if(de===0||_e!==null){let U=de===0?5:2,R=de===0?.592:.6+_e*Me,J=de===0?.388:.384;for(let ce=0;ce<U;ce++)for(let Le=0;Le<2;Le++){let ne=ke*(R+ce*J),ae=e(ne,z+.0025+Kn.h*(.5+Le)+Le*.001,.588-Le*.003,(y()-.5)*.012,se);T.etui(ae,Pe,ce===4?Be:"rouge")}de===0&&be(ke*(R+4*J),z+Kn.h,.588,Kn.l+.012,.082,Kn.p+.004,ke*.16);let ge=o(se,"case"+Pe,ke*(R+(U-1)*J/2),z+.124,.62,(U-1)*J+.376,.254,.132);ge.userData.etui=!0}if(de>0){for(let U=0;U<18;U++)for(let R=0;R<2;R++){if(_e!==null&&U>=_e&&U<_e+Re)continue;let J=ke*(.452+U*Me),ge=.59+(y()-.5)*.006,ce=U>=14&&de===2,Le=T.paquet(se,"pack"+Pe,J,z+.002+Ie*(.5+R)+R*8e-4,ge,Q,ce?0:(y()-.5)*.05,ce?Be:"rouge");fe.add(Le.mat)}de===2&&be(ke*(.452+15.5*Me),z+Ie*.98,.59,4*Me+.006,.092,Ae+.006,ke*.055)}if(de===1){let U=_(512,854,R=>md(R,0,0,512,{inverse:!Pe}));t(se,A,ke*2.114,2.047,.562,.508,.907,.161),n(se,b(16777215,.82,U),ke*2.114,2.047,.658,.47,.784);for(let R of[-1,1])t(se,F,ke*2.114+R*.24,2.042,.668,.009,.864,.013);o(se,"pack"+Pe,ke*2.114,2.043,.68,.478,.865,.068)}}}for(let de of fe)de.roughness=.6,de.metalness=0,de.envMapIntensity=.42,de.color.setScalar(.86),de.emissiveIntensity=.16;ye(se,A,0,1.895,.6,.66,1.27,.07,.03),ye(se,F,0,1.895,.585,.7,1.31,.06,.035),n(se,v,0,2.127,.645,.285,.453);let $=_(512,270,de=>fi(de,0,0,512,{h:270,inverse:!0}));n(se,b(16777215,.87,$),0,1.671,.646,.515,.272);for(let[de,z]of m.comptoir.entries()){let ke=de?1:-1,Pe=e(ke*1.372,0,.6,0,se),Be=o(Pe,"pack"+de,0,2.032,.02,1.96,.935,.12,"Stickers",10);Be.userData.piece=!0,Be.userData.tarif="Stickers",Be.userData.rank=de}function Ce(de){t(de,d,0,.51,-.092,4.67,.975,.632),t(de,A,0,.51,.309,2.624,.824,.238),t(de,D,0,.083,.32,4.677,.126,.248),t(de,D,0,.894,.313,4.677,.056,.235),ye(de,D,0,.49,.43,2.603,.812,.037,.044);for(let he=-1;he<=1;he++)t(de,A,he*.85,.5,.443,.841,.748,.023);for(let he of[-1,1]){t(de,A,he*2.302,.495,.303,.066,.829,.259),t(de,P,2.302*he,.496,.442,.068,.769,.052);for(let ee of[.15,.814])q(de,2.302*he,ee,.471,.016)}t(de,te,0,.955,0,4.84,.115,1.109);let z=M(12044247,.47,.77,{map:w,bumpMap:w,roughnessMap:w,bumpScale:.0018,envMapIntensity:1.04});t(de,z,0,1.015,0,4.865,.033,1.116);let ke=(he,ee,_e,Re,U=1.034)=>n(de,p,he,U,ee,_e,Re,-S);for(let he of[-1,1]){ke(he*1.77,.048,1.59,1.46,1.048);for(let ee=0;ee<5;ee++)ke(he*(1.364+ee*.16),he<0?.224:-.07,.327,.61,1.049),t(de,c,he*(.959+ee*.086),1.032,-.343,.034,.001,.194,0,-.52,0)}for(let he of[-.985,.985])ke(he,.03,.8,.52,1.046);ke(1.58,.129,.582,.48,1.052);for(let he of[-.214,0,.212])ke(he,-.238,.495,.636,1.05);for(let he=0;he<3;he++){let ee=he-1;t(de,F,ee*.21,1.053,-.24,.198,.013,.13),t(de,h,ee*.21,1.067,-.178,.187,.014,.006)}for(let he of[-.526,.535])a(de,P,0,1.012,he,.021,4.856,"x");for(let he of[.083,.891,.984])a(de,f,0,he,.487,.015,4.655,"x");t(de,O,0,.107,.473,4.526,.012,.017);for(let he of[-1,1]){t(de,A,he*1.875,1.036,.011,1.038,.009,1.008);for(let ee=0;ee<15;ee++)t(de,c,he*1.875,1.042,-.438+ee*.063,.996,.003,.006)}t(de,I,0,1.037,.018,1.79,.019,.742);for(let he of[-1,1])t(de,A,0,1.047,.018+he*.352,1.751,.003,.007),t(de,c,he*.866,1.049,.016,.006,.003,.704);n(de,g("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-S),t(de,Y,0,.981,.557,4.834,.009,.012),n(de,p,0,.01,.51,8,2.1,-S),H(de);let{afficherVente:Pe,pos:Be}=np(de,{groupe:e,b:t,pl:n,plaque:ye,cible:o,tube:a,curve:l,metal:c,chrome:f,acier:u,black:h,joint:d,ink:A,laque:D,rubber:I,inoxClair:P,inoxNoir:F,ombre:p,lit:b,std:M,print:_});return{plaque:ye,inoxClair:P,led:O,afficherVente:Pe,pos:Be}}function Ue(de){let z=.09+.91*de;k.emissiveIntensity=z*.28,O.color.setHex(16060964).multiplyScalar(z*1.75),V.color.setHex(16775666).multiplyScalar(z*1.36),v.color.setHex(13112361).multiplyScalar(z*.78)}return{cadre:se,comptoir:Ce,eclairer:Ue}}function sp({scene:i,print:e,std:t,acier:n,joint:r,black:s,b:o,tube:a,solOmbre:l}){let c=159,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=e(1024,1024,b=>{let M="#f0e5c7",T="#17191c",v="#a32230",y=(A,E,w,C,N)=>{b.fillStyle=N,b.fillRect(A,E,w,C)},S=(A,E,w,C,N,P,F="BK")=>{b.font="700 "+C+'px "'+F+'"',b.fillStyle=N,b.textAlign="center",b.fillText(A,E,w,P)};y(0,0,1024,1024,T),y(24,22,976,432,v),y(33,31,958,414,"#292929"),y(39,37,946,402,M),y(42,40,940,396,"#232326"),S("BADDIES KILL",512,284,186,M,834),S("G E N \xC8 V E",512,365,31,M,650,"Arial");for(let A=0;A<1024;A+=5)y(A,0,2,480,"#00000039");for(let A=0;A<69e3;A++)y(f()*1024,f()*474,.8+f()*3,1+f()*3,A%3?"#00000029":"#ffffdd23");for(let A=0;A<4;A++){b.save(),b.translate(A*256,496);let E=["#17131a","#da080a","#17131a","#2b5bff"][A];y(0,0,256,282,E),y(8,8,240,266,M),y(12,12,232,258,E),yt(b,["levres","sucette","briquet","dame"][A],19,21,218,139),S(["LA DALLE","DU SUCRE","DU FEU","DU STYLE"][A],128,216,51,M,211),S(["SAL\xC9","SANS REGRET","S\u2019IL TE PLA\xCET","SI TU PEUX"][A],128,250,20,M,200,"Arial"),b.restore()}y(0,792,148,232,"#ece8d9"),S("BK   KIOSQUE",74,826,24,T,128);for(let A=0;A<8;A++)y(13,841+A*13,19+f()*53,3,T),y(102,841+A*13,28,3,T);for(let A=12;A<136;A+=4)y(A,967,1+f()*2,32,T);for(let A=0;A<3;A++){let E=160+A*288;y(E,792,288,232,M),y(E+4,796,280,224,T),y(E+7,799,274,218,M),S(["CROUSTILLE","\xC7A COLLE","NOIR"][A],E+144,868,56,v,252),S(["971","BK","85 %"][A],E+144,975,120,T,241)}}),h=[],d=[],p=[];function x(b,M,T,v,y,S,A,E,w,C,N,P){let F=new tt().makeRotationFromEuler(new Ht(S,A,E,"YXZ")).setPosition(b,M,T),I=h.length/3;for(let D=0;D<4;D++){let V=D%2,O=D>>1;h.push(...new G((V-.5)*v,(O-.5)*y,0).applyMatrix4(F).toArray()),d.push((w+2+V*(N-4))/1024,1-(C+2+(1-O)*(P-4))/1024)}p.push(I,I+1,I+2,I+2,I+1,I+3)}let m=Math.PI/2;o(i,s,0,.005,-4.891,1.868,.01,.891),x(0,.011,-4.891,1.85,.871,-m,0,0,0,0,1024,473);for(let[b,M,T]of[[-1.228,-3.22,.47],[3.04,-.951,-.82],[-4.12,-4.62,-.48]])x(b,.0098,M,.071,.122,-m,T,0,0,792,148,232),l(i,b,M,.207,.26);for(let b of[-1,1]){let M=b*1.85;for(let T of[-1,1]){let v=M+T*.445;a(i,n,v,.071,-3.48,.014,2.38,"z");for(let A of[-2.32,-3.48,-4.64])a(i,r,v,.041,A,.019,.069);if(a(i,n,M,.071,-3.48+T*1.215,.014,.85,"x"),T>0)continue;let y=(b>0?2:0)+(T>0?1:0),S=-3.48+T*1.254;o(i,s,M,.858,S,.146,.155,.009),o(i,n,M,.887,S-T*.019,.044,.014,.045),x(M,.858,S+T*.005,.142,.152,0,T>0?0:Math.PI,0,y*256,496,256,282)}for(let T=0;T<3;T++){let v=-2.9-T*.57,y=M-b*.453,S=[.602,.853,1.086][T];o(i,n,y+b*.016,S+.035,v,.06,.008,.024),o(i,r,y,S,v,.009,.076,.094),x(y-b*.005,S,v,.092,.074,0,-b*m,0,160+288*((T+(b>0?1:0))%3),792,288,232)}}let g=new rt;g.setAttribute("position",new We(h,3)),g.setAttribute("uv",new We(d,2)),g.setIndex(p),g.computeVertexNormals();let _=new lt(g,t(16777215,.91,0,{map:u}));_.layers.set(2),i.add(_)}function op(i,e){let n=Wt(1536,1536),r=n.getContext("2d"),s=Wt(384,192),o=s.getContext("2d"),a=54304,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;r.fillStyle="#d2cabc",r.fillRect(0,0,1536,1536),r.globalAlpha=.31,r.drawImage(i.image,0,0,1536,1536),r.globalAlpha=1;for(let u=0;u<8;u++)for(let h=-1;h<4;h++){let d=e();if(h===-1)continue;let p=(h+u%2*.5)*384,x=u*192;o.clearRect(0,0,384,192),o.fillStyle=["#85674f22","#90775817","#efe0c92b","#fffae72c","#75583e12"][Math.floor(d*5)],o.fillRect(0,0,384,192);let m=(l()-.5)*.51;for(let g=0;g<8;g++){let _=l()*240-24;o.beginPath(),o.moveTo(0,_);for(let b=1;b<=100;b++)_+=(l()-.5)*4.7+m*4,o.lineTo(b*4,_+Math.sin(b*.13)*5);o.strokeStyle="#8269500c",o.lineWidth=5+l()*9,o.stroke(),o.strokeStyle=g%2?"#7253341c":"#fffbef40",o.lineWidth=.6+l()*1.2,o.stroke()}for(let g=0;g<580;g++){let _=l()*384,b=l()*192,M=.4+l()**4*3.3;o.fillStyle=g%3?"#5d482b3d":"#fffbea73",o.fillRect(_,b,M,.45+l()*.96)}o.lineWidth=1,o.strokeStyle="#f8eedcd9",o.strokeRect(1.7,1.7,380.6,188.6),o.lineWidth=2.7,o.strokeStyle="#5e574c",o.strokeRect(0,0,384,192),r.drawImage(s,p,x),p+384>1536&&r.drawImage(s,p-1536,x)}let c=cn(n,{rep:[1,1]}),f=1/(Math.sqrt(2)*2.4);return c.matrixAutoUpdate=!1,c.matrix.set(12.4*f,8.65*f,0,-12.4*f,8.65*f,0,0,0,1),c}function ap({scene:i,std:e,lit:t,b:n,pl:r,print:s,groupe:o,serie:a,tube:l,sphere:c,metal:f,acier:u,joint:h,black:d,blanc:p,normalMap:x,map:m,reel:g}){let _=Math.PI/2,b=s(512,512,E=>{E.fillStyle="#c9c8c0",E.fillRect(0,0,512,512);for(let w=0;w<44e3;w++)E.fillStyle=w%4?"#5d594e28":"#ffffff81",E.fillRect(g()*512,g()*512,.6+g()*1.7,.7+g()*1.3);E.strokeStyle="#74736e",E.lineWidth=4,E.strokeRect(4,4,504,504),E.strokeStyle="#f9f8f3",E.lineWidth=2,E.strokeRect(1,1,510,510)});b.wrapS=b.wrapT=ln,b.repeat.set(19,14);let M=e(16777215,.91,0,{map:b,emissive:16777215,emissiveMap:b,emissiveIntensity:.026});r(i,M,0,3.478,-4.34,11.78,8.68,_);let T=t(16774632,1.02,s(128,128,E=>{E.fillStyle="#fffef9",E.fillRect(0,0,128,128);for(let w=0;w<9;w++)E.strokeStyle="rgba(103,108,116,"+.39/(w+1)+")",E.lineWidth=2,E.strokeRect(w,w,128-w*2,128-w*2)}));for(let E=-8;E<=8;E+=4)for(let w=1;w<=12;w+=3){let C=E*.62,N=-(w+.5)*.62;n(i,p,C,3.462,N,.605,.022,.605),(w===10||(E/4+(w-1)/3)%2===0)&&r(i,T,C,3.448,N,.583,.583,_)}let v=o(-1.24,3.429,-3.72);n(v,p,0,0,0,1.15,.095,1.15),n(v,h,0,-.05,0,1.094,.012,1.094),n(v,p,0,-.074,0,.92,.05,.92);for(let E of[-1,1])n(v,p,E*.51,-.059,0,.023,.02,1),n(v,p,0,-.059,E*.51,1.05,.02,.023);for(let E=0;E<28;E++)n(v,u,0,-.1,(E-13.5)*.024,.59,.006,.012);n(v,f,.38,-.1,.38,.07,.009,.021);let y=e(4737098,.67,.09,{map:m,normalMap:x,normalScale:new Ne(.29,.29)}),S=e(14210507,.87,0,{normalMap:x,normalScale:new Ne(.18,.18)});n(i,S,0,1.76,-8.7,12.4,3.55,.13);let A=e(11245184,.46,.43);for(let E of[-1,1]){n(i,y,E*5.88,1.74,-4.31,.16,3.49,8.64),n(i,S,E*5.79,1.736,-.655,.04,3.47,1.31);for(let w=0;w<7;w++)n(i,A,E*5.79,1.737,-1.32-w*1.193,.035,3.47,.019);n(i,f,E*5.75,.068,-4.25,.1,.132,8.5),n(i,f,E*4.86,.068,-8.56,1.85,.132,.093);for(let w of[-1.22,-7.77]){let C=o(E<0&&w===-1.22?-3.48:E*4.4,3.44,w);E<0&&w===-1.22&&(C.position.set(-3.536,3.233,-1.131),l(C,u,0,.126,0,.026,.228),l(C,p,0,.229,0,.081,.035)),l(C,p,0,0,0,.103,.071),a(C,c,d,0,-.036,0,.081,.075,.081),E<0&&w===-1.22?(a(C,c,u,.036,-.08,-.057,.024,.024,.024),a(C,c,d,.046,-.085,-.073,.017,.017,.017)):a(C,c,u,-E*.038,-.078,w<-3?.045:-.045,.019,.019,.019)}}}var Cu=Math.PI/2;function uy(){let i=Wt(2048,1024),e=i.getContext("2d");e.scale(2,2);let t=(o,a,l,c,f)=>{e.fillStyle=f,e.fillRect(o,a,l,c)},n=(o,a,l,c,f,u)=>{e.fillStyle=u,e.font="700 "+c+"px BK",e.textAlign="center",e.fillText(o,a,l,f)},r=(o,a,l,c,f,u=0)=>{e.fillStyle=f,e.beginPath(),e.ellipse(o,a,l,c,u,0,Math.PI*2),e.fill()},s=o=>{let a=e.createLinearGradient(0,0,256,0);return o.forEach((l,c)=>a.addColorStop(c/(o.length-1),l)),a};for(let o=0;o<2;o++){e.save(),e.translate(o*256,0);let a=o?"#0c6953":"#14589b",l=o?"#accebd":"#b8d7e5",c=o?"#769585":"#7893aa";t(0,0,256,512,s([c,l,"#edf6ff","#78939b","#415563",l,"#eef7fb","#748da2","#f9ffff",c,l,"#e1f8fe",c,"#627985",l,"#f1ffff",c]));for(let f=0;f<21;f++){let u=f<7?61+f*18:355+(f-7)*11;t(0,u,256,2,"#20416075"),t(0,u+3,256,2,"#ffffffa6")}for(let f=0;f<70;f++){let u=f*121%256,h=f*89%510;t(u,h,1+f%3*.65,7+f%4*19,f%4?"#fff5":"#25344929")}t(0,0,256,35,a),t(0,33,256,3,"#0e293b");for(let f=0;f<256;f+=5)t(f,13,1.5,20,"#ffffff66");t(0,12,256,1,"#ffffff77"),t(0,36,256,5,a),t(0,182,256,162,"#f6f7ee"),t(0,182,256,6,a),t(0,332,256,12,a),yt(e,"tours",0,188,256,49),n(o?"BULLE":"NUIT",128,278,60,78,a),n(o?"EAU GAZEUSE":"EAU PLATE",128,301,17,78,a),n("P\xC2QUIS  \xB7  1,5 L",128,321,13,80,a),t(17,252,11,45,a),n("CH",22,277,10,9,"#fff");for(let f=179;f<236;f+=2)t(f,245,f%4*.33+.36,37,"#263b44");for(let f=0;f<5;f++)t(35,251+f*9,38-f%2*7,2,c);e.restore()}for(let o=0;o<2;o++){e.save(),e.translate(512+o*256,0),t(0,0,256,314,o?"#e3421c":"#f1ae30");for(let a=0;a<256;a+=4)t(a,0,1.3,18,"#fffa"),t(a,298,1.3,15,"#fffa");r(128,104,97,48,"#981d16",-.1),r(128,97,97,48,"#ffe792",-.1),e.save(),e.translate(128,97),e.rotate(-.1),e.font="900 62px Arial",e.textAlign="center",e.fillStyle="#19273b",e.fillText("CRAC",0,22,178),e.restore();for(let a=0;a<4;a++){let l=55+a*43,c=195+11*Math.sin(a*2),f=Math.sin(a*11)*.72;r(l,c+5,47,24,"#854015",f),r(l,c,47,24,"#ffd164",f),r(l-4,c-8,34,11,"#ffe599",f)}n(o?"PIMENT BITUME":"SEL DE M\xC8RE",128,269,25,200,"#412216"),t(0,0,256,314,s(["#0003","#fff4","#fff0","#fff0","#fff2","#0004"])),e.restore()}t(512,320,512,192,"#c29a6e"),t(520,329,496,174,"#a37d55"),t(522,331,492,170,"#cca375"),n("BAD CHIPS",648,439,72,201,"#5d442c"),n("9  \xD7  150 g",648,474,29,180,"#634931"),t(791,364,182,115,"#f2eee1"),n("FRAGILE, COMME TON EGO",882,390,21,148,"#2d2925");for(let o=804;o<965;o+=4)t(o,406,1+o%3,51,"#231f18");return cn(i,{aniso:4})}function lp(i,e,t=!1){let n=t?[[0,0],[.045,.012],[.045,.235],[.014,.29],[.016,.317],[0,.317]]:[[0,.004],[.036,0],[.044,.01],[.0455,.02],[.043,.031],[.0455,.038],[.0455,.065],[.043,.07],[.045,.074],[.045,.102],[.043,.106],[.043,.205],[.0455,.209],[.0455,.229],[.0435,.234],[.045,.239],[.0425,.25],[.032,.267],[.014,.282],[.014,.288],[.018,.289],[.018,.292],[.014,.2925],[.0156,.295],[.0156,.315],[.0138,.317],[0,.317]],r=new Kt(n.map(([a,l])=>new Ne(a,l)),e),s=r.attributes.uv,o=r.attributes.position;for(let a=0;a<s.count;a++){let l=s.getX(a),c=n[a%n.length][1];if(!t&&c<.02){let f=Math.cos(10*Math.PI*l);o.setY(a,c+.0034*(1+f))}s.setXY(a,(i+.006+.988*l)*.25,.005+.99*c/.317)}return r}function cp(i){let e=new Ct(1,1,4,4),{position:t,uv:n}=e.attributes;for(let r=0;r<t.count;r++){let s=t.getX(r),o=t.getY(r);t.setXYZ(r,s*(.92+.32*o*o),o,(1-4*s*s)*(1-4*o*o)*(.5+.046*Math.sin(30*s+11*o))),n.setXY(r,.502+.25*i+.246*n.getX(r),.392+.599*n.getY(r))}return e.computeVertexNormals(),e}function hy(){let i=new Zt(.286,.305,.193,12,8,6),{position:e,uv:t,normal:n}=i.attributes;for(let r=0;r<e.count;r++){let s=e.getX(r),o=e.getY(r),a=e.getZ(r),l=s-Lt.clamp(s,-.093,.093),c=a-Lt.clamp(a,-.0465,.0465),f=Lt.smoothstep(o,.062,.157),u=Math.sin(93*s+5*o)*Math.cos(62*a+29*o),h=.0494-.022*f+.0011*u,d=Math.min(1,h/Math.hypot(l,c)),p=n.getY(r)>.1;e.setXYZ(r,s+l*(d-1),o+(o>.146?.0017*u:0),a+c*(d-1)),(p||n.getY(r)<-.1)&&t.setY(r,.34+.43*t.getY(r))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function dy(){let i=new Ct(.032,.19,1,16),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=-e.getY(t),s=Math.abs(r)/.095,o=.323+.012*(1-s*s)-.051*s**6;e.setXYZ(t,n,o,r*(1-.013*s))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function fp({abi:i,groupe:e,serie:t,std:n,print:r,solOmbre:s,b:o}){let a=n(16777215,.28,.1,{map:uy(),envMapIntensity:.85}),l=n(11701089,.88),c=n(7820347,.94),f=[0,1].map(v=>{let y=lp(v,10);return y.userData.loin=lp(v,6,!0),y}),u=n(16777215,.19,.12,{transparent:!0,depthWrite:!1,opacity:.67,envMapIntensity:1.55,map:r(512,512,v=>{v.fillStyle="#def1fb38",v.fillRect(0,0,512,512);for(let y=0;y<56;y++){let S=y*173%512,A=y%2?0:512;v.fillStyle=y%3?"#ffffff8c":"#49749042",v.beginPath(),v.moveTo(S,A),v.lineTo(S+3+y%11,A),v.lineTo((S-256)*.74+256,A+(A?-1:1)*(39+y%6*31)),v.fill()}v.fillStyle="#ffffffc2",v.fillRect(0,388,512,3),v.fillRect(0,462,512,2),v.fillStyle="#15456c",v.fillRect(0,392,512,69),v.fillStyle="#fff",v.font="700 54px BK",v.textAlign="center",v.fillText("6 \xD7 1,5 L",256,444,175);for(let y of[118,394])v.fillStyle="#ffffffbc",v.fillRect(y-13,421,26,8),v.fillRect(y-4,412,8,26)})}),h=n(16777215,.38,.07,{side:Pt,map:r(96,512,v=>{v.fillStyle="#efece6",v.fillRect(0,0,96,512),v.fillStyle="#3873a3",v.fillRect(0,0,4,512),v.fillRect(92,0,4,512);for(let y of[0,461])v.fillRect(0,y,96,51);v.translate(48,256),v.rotate(-Cu),v.font="700 51px BK",v.textAlign="center",v.textBaseline="middle",v.fillText("6 \xD7 1,5 L",0,0,216);for(let y of[-145,145])for(let S=0;S<3;S++)v.fillRect(y+8*S,-25,3,50)})}),d=hy(),p=dy(),x=[-1.855,-2.16,-2.473,-3.711,-4.02,-5.57,-5.875,-6.185,-6.5];for(let[v,y]of x.entries()){let S=e(-4.769+.006*Math.cos(v*13.8),0,y,Cu+.036*Math.cos(23*v)),A=v<3||v>6?0:1;o(S,l,0,.003,0,.29,.006,.2);for(let E of[-1,1])o(S,l,0,.014,E*.098,.29,.028,.004),o(S,c,0,.028,E*.098,.29,.001,.004),o(S,l,E*.143,.014,0,.004,.028,.192);for(let E=0;E<3;E++)for(let w=0;w<2;w++)t(S,f[A],a,.093*(E-1),.006,(w-.5)*.093,1,1,1,0,Math.PI+.38*Math.cos(21*v+7*E+w)+(v===2&&E===1?1.69:0));t(S,d,u,0,.174,0),t(S,p,h,0,.005,0),s(S,0,0,.66,.48)}let m=e(-5.25,0,-1.05,2.13),g=new Ct(.414,.15),_=g.attributes.uv;for(let v=0;v<_.count;v++)_.setXY(v,.504+.49*_.getX(v),.005+.365*_.getY(v));o(m,l,0,.134,0,.532,.268,.354),o(m,c,0,.262,0,.534,.004,.356),o(m,l,0,.275,0,.53,.014,.352);for(let v of[-1,1])o(m,l,.262*v,.409,0,.009,.268,.352),o(m,l,0,.355,.171*v,.517,.165,.009),o(m,c,0,.435,.171*v,.517,.003,.01);t(m,g,a,0,.137,.178),t(m,g,a,0,.355,.176);let b=new Ct(.147,.044),M=n(16777215,.78,0,{map:r(256,80,v=>{v.fillStyle="#ac8052",v.fillRect(0,0,256,80);for(let[y,S]of[[5,"#deb67e"],[0,"#2d2117"]])v.fillStyle=S,v.beginPath(),v.roundRect(10,9+y,236,56,28),v.fill()})});for(let v of[-1,1]){for(let y of[.205,.489])t(m,b,M,.268*v,y,0,1,1,1,0,Cu*v);o(m,c,.265*v,.519,0,.006,.003,.352),o(m,l,.262*v,.55,0,.009,.017,.352)}o(m,l,0,.255,.177,.066,.049,.004);let T=[cp(0),cp(1)];for(let v=0;v<3;v++)for(let y=0;y<3;y++){if(v===0&&y===1)continue;let S=e((y-1)*.164,.413+v*.016,(v-1)*.105,.056*Math.sin(y*3+v),m);if(S.rotation.x=-.1,S.rotation.z=.057*Math.cos(v+y*6),i){i.chips(S,["paprika","nature","vinegar"][(v+y)%3],.236,0,-.118,0);continue}for(let A of[0,Math.PI])t(S,T[(v+y)%2],a,0,0,0,.16,.245,.093,0,A)}s(m,0,0,1.26,.91)}function py(i,e,t,n){let r=new Zt(1,1,1,5,5,5),s=r.attributes.position,o=r.attributes.normal,a=new G(i/2-n,e/2-n,t/2-n),l=new G,c=new G;for(let f=0;f<s.count;f++){l.fromBufferAttribute(s,f),c.set(Math.sign(l.x),Math.sign(l.y),Math.sign(l.z)).multiply(a);for(let u of["x","y","z"])l[u]=Math.sign(l[u])*Math.max(0,Math.abs(l[u])-.101);l.normalize(),o.setXYZ(f,l.x,l.y,l.z),c.addScaledVector(l,n),s.setXYZ(f,c.x,c.y,c.z)}return r}function up(i,{bois:e,laiton:t,vert:n,feuille:r}){let{groupe:s,b:o,pl:a,mesh:l,serie:c,tube:f,metal:u,chrome:h,acier:d,alum:p,blanc:x,black:m,joint:g,ombre:_,lit:b,std:M,print:T,cible:v}=i,y=Math.PI/2,S=s(-3.53,0,-8.51),A=M(16773074,.36,.04),E=M(7422252,.51),w=M(1514267,.3,.2),C=b(16770747,1.3),N=M(4662551,.38,.04),P=M(7353390,.48),F=($,Ce,Ue,de,z,ke,Pe,Be,he)=>l($,py(ke,Pe,Be,he),Ce,Ue,de,z),I=($,Ce=20)=>new Kt($.map(Ue=>new Ne(...Ue)),Ce),D=($,Ce,Ue,de,z,ke=1.015)=>a($,_,Ce,ke,Ue,de,z,-y),V=T(1024,512,$=>{$.fillStyle="#efe8d5",$.fillRect(0,0,1024,512);for(let Ce=0;Ce<7;Ce++)for(let Ue=-1;Ue<10;Ue++){let de=(Ue+.5*(Ce%2))*102.4,z=Ce*73.14;$.fillStyle=["#7b9783","#698e80","#678678","#809786","#749583"][(Ue*7+Ce*Ce+14)%5],$.fillRect(de+1,z+1,100,71),$.fillStyle="#ffffff33",$.fillRect(de+2,z+2,98,2),$.fillRect(de+2,z+2,2,68),$.fillStyle="#0003",$.fillRect(de+2,z+68,98,3),$.fillRect(de+98,z+2,3,68)}});o(S,E,0,1.827,.005,1.99,1.645,.22),a(S,M(16777215,.32,.01,{map:V,bumpMap:V,bumpScale:.0014}),0,1.487,.116,1.914,.968);for(let $ of[-1,1])o(S,e,$*.978,1.816,.362,.057,1.628,.735),o(S,E,$*.978,1.841,.728,.051,1.59,.015);let O=T(1024,256,$=>{$.fillStyle="#ebe3ce",$.fillRect(0,0,1024,256);for(let Ce=0;Ce<7200;Ce++)$.fillStyle=["#59302038","#82614144","#fffeff9c","#c89f8844"][Ce%4],$.fillRect((487*Ce+.113*Ce*Ce)%1024,(Ce*131+.39*Ce*Ce)%256,1+Ce%3,.6+Ce%2)});F(S,M(16777215,.42,0,{map:O}),0,1.003,.39,2.025,.038,.805,.01),o(S,e,0,2.26,.359,1.936,.589,.641),o(S,E,0,1.967,.367,1.969,.043,.66),o(S,t,0,1.982,.701,1.97,.008,.01),o(S,C,0,1.941,.582,1.831,.009,.041),o(S,E,0,2.554,.368,2.025,.047,.737),o(S,e,0,2.596,.356,2.062,.047,.786);let k=T(1536,426,$=>{$.fillStyle="#fff0ce",$.fillRect(0,0,1536,426),$.strokeStyle="#975431",$.lineWidth=4,$.strokeRect(16,16,1504,394),$.lineWidth=1.6,$.strokeRect(24,24,1488,378),$.fillStyle="#8c4732",$.fillRect(788,57,3,312),$.textAlign="center",$.font="700 236px BK",$.fillStyle="#da080a",$.fillText("CAF\xC9",400,262,624),$.font="500 33px Code",$.fillText("NOIR, COMME TON REGARD",398,333,548);for(let[Ce,Ue]of["Espresso","Cr\xE8me","Cappuccino","Chocolat chaud"].entries()){let de=113+76*Ce;$.textAlign="left",$.fillStyle="#3e2920",$.font="700 58px BK",$.fillText(Ue.toUpperCase(),860,de,409),$.font="500 42px Code",$.textAlign="right",$.fillText(["2.50","3.20","4.00","4.50"][Ce],1440,de),Ce<3&&($.fillStyle="#b59575",$.fillRect(860,de+22,580,2))}});a(S,M(16777215,.64,0,{map:k,emissive:16777215,emissiveMap:k,emissiveIntensity:.15}),0,2.268,.684,1.806,.504);for(let $=0;$<4;$++){let Ce=($-1.5)*.49;for(let[Ue,de]of[[.433,.589],[.844,.208]])o(S,e,Ce,Ue,.714,.482,de,.043),o(S,n,Ce,Ue,.738,.435,de-.051,.008),o(S,t,Ce,Ue+de*.29,.75,.154,.013,.019)}let B=s(-.1,1.022,.415,0,S);D(S,-.1,.424,.839,.836,1.023),F(B,n,0,.313,-.05,.435,.591,.454,.042),F(B,w,0,.282,.045,.36,.486,.306,.025),F(B,A,0,.474,.083,.446,.275,.357,.037),F(B,w,0,.478,.264,.408,.225,.026,.013),F(B,d,0,.043,.022,.458,.066,.619,.021),o(B,w,0,.081,.224,.414,.011,.197);for(let $=-13;$<=13;$++)o(B,p,$*.0145,.088,.23,.008,.004,.161);for(let $ of[-1,1])f(B,m,$*.176,.01,.256,.024,.021),o(B,A,$*.197,.214,.171,.035,.272,.091),o(B,t,$*.197,.218,.221,.015,.248,.007),f(B,h,$*.016,.275,.247,.009,.035),f(B,g,$*.016,.258,.247,.007,.006),f(B,t,$*.163,.48,.284,.024,.017,"z"),f(B,m,$*.163,.48,.296,.019,.009,"z"),o(B,x,$*.163,.491,.302,.0018,.011,.002);f(B,h,.147,.219,.248,.008,.19),f(B,m,.147,.135,.248,.012,.038),K();function K(){F(B,m,0,.327,.218,.163,.104,.125,.02),F(B,h,0,.311,.278,.143,.044,.024,.011),o(B,C,0,.287,.277,.098,.004,.013)}let te=M(10659737,.24,.14,{transparent:!0,opacity:.39,depthWrite:!1,envMapIntensity:1.68,side:Pt});for(let $ of[-1,1]){let Ce=$*.105;f(B,m,Ce,.619,-.06,.092,.026),c(B,I([[.068,0],[.093,.055],[.093,.133],[.088,.134],[.088,.056],[.064,.002]],24),te,Ce,.626,-.06),c(B,I([[.065,0],[.087,.052],[.087,$<0?.102:.081],[.001,$<0?.102:.081]],20),N,Ce,.626,-.06),f(B,w,Ce,.764,-.06,.098,.014);for(let Ue=0;Ue<38;Ue++){let de=Ue*2.399,z=.076-.015*(Ue%4);c(B,i.sphere,Ue%4?N:E,Ce+Math.cos(de)*z,.626+($<0?.102:.081)+Math.sin(de*4)*.005,-.06+Math.sin(de)*z,.011,.006,.007,.4,de,.31)}}let Y=I([[.031,0],[.032,.005],[.044,.106],[.045,.108],[.045,.111],[.042,.112],[.041,.106],[.029,.007],[.001,.007]],28),se=new Ut(.0416,.0372,.036,28,1,!0);function ye($,Ce,Ue,de,z,ke){c($,Y,ke,Ce,Ue,de),c($,se,n,Ce,Ue+.057,de),z&&f($,ke,Ce,Ue+.11+z*.004,de,.043,z*.008);for(let Pe=0;Pe<=z;Pe++)f($,A,Ce,Ue+.11+Pe*.008,de,.045,.0037);z&&f($,E,Ce,Ue+.112+z*.008,de,.041,.001)}ye(B,0,.091,.249,0,r);let q=l(B,new Ut(1,1,.0018,24),M(12021811,.32),0,.107,.249);q.scale.set(.029,1,.029);let H=[-1,1].map($=>l(B,new Ut(.0025,.0018,1,8),M(8405527,.27),$*.016,.228,.247));H.forEach($=>$.visible=!1);let W=T(624,350,()=>{}),j=W.image.getContext("2d");function re($){j.fillStyle="#0b211e",j.fillRect(0,0,624,350),j.fillStyle="#fbebca",j.textAlign="center",j.font="bold 60px Georgia",j.fillText("Espresso",312,79),j.fillRect(242,179,140,6),j.fillRect(267,105,90,64),j.strokeStyle="#fbebca",j.lineWidth=10,j.beginPath(),j.arc(359,134,22,-1.57,1.57),j.stroke(),j.fillStyle=$===1?"#ca994b":"#f6deb1",j.fillRect(36,214,552,108),j.fillStyle="#172321",j.font="700 50px Arial",j.fillText(["Servir","En cours\u2026","Pr\xEAt !"][$],312,285),W.needsUpdate=!0}re(0),a(B,b(16777215,1.04,W),0,.479,.278,.248,.14),v(B,"cafe",0,.359,.027,.598,.791,.641),v(S,"cafe",0,2.25,.677,1.937,.56,.052);let fe=-1;function Ee(){fe>=0||(fe=0,re(1))}function Q($,Ce){if(fe<0)return;fe+=$;let Ue=fe>.22&&fe<1.88&&!Ce;for(let de of H)de.visible=Ue;q.position.y=Ce||fe>1.88?.204:.113+Math.min(.091,Math.max(0,fe-.22)*.055),q.scale.x=q.scale.z=.029+.011*(q.position.y-.107)/.097;for(let de of H)Ue&&(de.scale.y=.255-q.position.y,de.position.y=.255-de.scale.y/2);fe-$<1.88&&fe>=1.88&&re(2),fe>4.1&&(fe=-1,re(0))}for(let $=0;$<3;$++){let Ce=-.81+$*.152;o(S,n,Ce,1.097,.369,.146,.15,.166),ye(S,Ce,1.144,.372,[10,18,14][$],$===1?P:r),o(S,t,Ce,1.169,.45,.144,.009,.009),D(S,Ce,.42,.297,.3,1.024)}F(S,n,-.74,1.117,.603,.292,.19,.226,.025),F(S,d,-.74,1.211,.604,.289,.011,.223,.005),o(S,m,-.74,1.219,.603,.209,.006,.034);for(let $=0;$<4;$++)o(S,r,-.74,1.25+$*.006,.605,.183,.068,.003,.34-$*.19);f(S,E,-.484,1.088,.614,.062,.131),f(S,t,-.484,1.151,.614,.063,.008);for(let $=0;$<21;$++)o(S,e,-.484+Math.sin(7*$)*.044,1.164+Math.sin($)*.027,.61+Math.cos($*13)*.041,.009,.127,.002,0,.72*$,.17*Math.cos(7*$));let ie=I([[.001,0],[.042,.002],[.047,.015],[.047,.209],[.046,.222],[.04,.234],[.023,.248],[.018,.255],[.017,.296],[.001,.296]],24),Ie=new Ut(.0475,.0475,.132,28,1,!0,-Math.PI,2*Math.PI),Ae=[["Vanille","#edcd84",9721627],["Noisette","#b5754b",5713689],["Caramel","#ac4426",7418133]];o(S,e,.527,1.051,.526,.588,.059,.272);for(let $ of[-1,1])o(S,E,.527+$*.286,1.108,.526,.017,.108,.272);for(let[$,[Ce,Ue,de]]of Ae.entries()){let z=s(.527+($-1)*.164,1.082,.521,[.13,0,-.17][$],S),ke=T(768,320,Pe=>{Pe.fillStyle="#fff3d4",Pe.fillRect(0,0,768,320),Pe.fillStyle=Ue,Pe.fillRect(0,5,768,12),Pe.fillRect(0,298,768,15),Pe.fillStyle="#38201a",Pe.textAlign="center",Pe.font="bold 26px Georgia",Pe.fillText("SIROP",384,52),Pe.save(),Pe.translate(384,121);let Be=(he,ee,_e,Re,U,R=0)=>{Pe.fillStyle=U,Pe.beginPath(),Pe.ellipse(he,ee,_e,Re,R,0,Math.PI*2),Pe.fill()};if($===0){Be(11,7,9,83,"#432e22",1.03),Be(4,17,7,77,"#8a502b",1.11);for(let he=0;he<6;he++)Pe.rotate(Math.PI/3),Be(0,-29,13,28,"#ecba53"),Be(0,-29,10,26,"#fffbea");Be(0,0,16,15,"#cb7436")}else if($===1){Be(24,-22,54,23,"#536337",-.52),Be(-37,-31,47,19,"#728948",.6);for(let he of[-25,24])Be(he,13,34,37,"#79351e"),Be(he-4,9,27,34,"#ab5c2a"),Be(he-14,4,5,21,"#d49560",.16),Be(he,40,25,11,"#cc9e68")}else for(let he=0;he<3;he++)Pe.save(),Pe.translate(he===2?0:he*64-31,he===2?-24:24),Pe.rotate(he*.14-.08),Pe.fillStyle="#9e481c",Pe.fillRect(-28,-20,59,43),Pe.fillStyle="#d77929",Pe.fillRect(-28,-20,56,35),Pe.fillStyle="#ffc15d",Pe.fillRect(-28,-20,56,8),Pe.restore();Pe.restore(),Pe.fillStyle="#391814",Pe.font="bold 54px Georgia",Pe.fillText(Ce,384,235,220),Pe.font="500 23px Code",Pe.fillText("70 cl",384,278);for(let he=0;he<20;he++)Pe.fillRect(602+5*he,168,he%4+1,75);for(let he=0;he<12;he++)Pe.fillRect(63,41+he*16,134-he%4*11,5)});c(z,ie,M(de,.16,.11,{envMapIntensity:1.55}),0,0,0),c(z,Ie,M(16777215,.53,0,{map:ke}),0,.121,0),f(z,g,0,.288,0,.023,.042),f(z,t,0,.27,0,.0235,.005),f(z,A,0,.326,0,.008,.039),o(z,m,0,.349,.029,.022,.013,.087),o(z,m,0,.341,.068,.018,.02,.014),D(S,z.position.x,.521,.177,.177,1.082)}f(S,t,.527,1.123,.646,.006,.59,"x");let Me=T(320,442,$=>{$.fillStyle="#e2b681",$.fillRect(0,0,320,442),$.fillStyle="#59311e";for(let Ce of[11,422])$.fillRect(7,Ce,306,4);$.fillStyle="#fbebca",$.fillRect(27,89,266,267),yt($,"levres",39,109,242,137),$.fillStyle="#2e3529",$.font="700 62px BK",$.fillText("NUIT BLANCHE",46,312,228)}),be=M(16777215,.65,0,{map:Me});for(let $ of[-1,1]){let Ce=$<0?-.652:.568;o(S,e,Ce,1.518,.262,.567,.028,.298),o(S,t,Ce,1.514,.414,.567,.01,.006);for(let de of[-1,1])o(S,t,Ce+de*.214,1.438,.164,.015,.138,.093);for(let de=0;de<3;de++){let z=Ce+(de-1)*.157;$<0?(F(S,de===1?P:E,z,1.652,.27,.135,.235,.079,.011),a(S,be,z,1.652,.311,.133,.228),o(S,e,z,1.777,.263,.14,.025,.014)):(f(S,de===2?P:n,z,1.636,.27,.063,.208),f(S,t,z,1.749,.27,.064,.019),f(S,E,z,1.767,.27,.019,.017)),D(S,z,.268,.261,.243,1.534)}let Ue=s(2.435*$,0,-7.11,$*y);o(Ue,e,0,.489,0,1.405,.862,.055),o(Ue,n,0,.491,.03,1.32,.741,.01),o(Ue,E,0,.937,0,1.457,.038,.078)}return{maj:Q,servir:Ee}}function hp(i,e,{bois:t,laiton:n,vert:r,feuille:s}){let{b:o,pl:a,print:l,std:c,verre:f,chrome:u,cible:h}=i,d=[["Jackpot","des","#17141b","#e8b44c",2],["Garde \xE0 vue","plaque","#4a4560","#f5ecd9",5],["Mauvaise pioche","dame","#b9060a","#ffe383",2],["Noctambus","bus","#27357e","#ffcf4b",3],["Mauvais \u0153il","oeil","#6a2599","#ffd1ef",2],["La poisse","chat","#121014","#ff4a3d",5],["3 h 17","tours","#14265b","#e2c784",3],["Boule noire","huit","#1f49d6","#ffffff",2],["Coup de griffe","griffes","#8d0408","#ffd9b0",2],["Lingot","couronne","#17141b","#e8b44c",5],["\xC0 croquer","cerises","#c2456a","#fff0c9",2],["C\u0153ur bris\xE9","coeur","#241d2b","#ff6a5a",3],["Plein phare","voiture","#15151b","#ff5a3c",3],["Talon d\u2019or","talon","#5c2387","#ffcb6a",3]],p=1536,x=[],m=kt("carte-bk"),g=l(p,p,w=>{let C=(F,I,D,V,O)=>{w.fillStyle=O,w.fillRect(F,I,D,V)},N=(F,I,D,V,O,k,B="BK")=>{w.font="bold "+V+"px "+B,w.fillStyle=O,w.fillText(F,I,D,k)},P=(F,I,D,V,O,k,B)=>{let K=w.createLinearGradient(F,I,F+D,I+V);["#889498","#d7dcd9","#a4a8aa","#efefe4","#a3acb0"].forEach((te,Y)=>K.addColorStop(Y/4,te)),w.save(),w.translate(F,I);for(let te=0;te<k;te++)for(let Y=0;Y<O;Y++){let se=D/O,ye=V/k,q=Y*se,H=te*ye;w.beginPath(),w.roundRect(q+2,H+2,se-4,ye-4,B?Math.min(se,ye)*.46:4),w.fillStyle=K,w.fill(),w.strokeStyle="#fcf8dd",w.lineWidth=1.5,w.stroke(),w.textAlign="center",N(["?","\u2605","\u2726","7","?"][B],q+se*.5,H+ye*.75,ye*.65,"#536268",se*.7,"Arial")}w.restore()};d.forEach(([F,I,D,V,O],k)=>{let B=k>=9,K=B?300:512,te=B?500:336,Y=B?(k-9)*K:k%3*K,se=B?1008:Math.floor(k/3)*te;x.push([Y+3,se+3,K-6,te-6]),w.save(),w.translate(Y,se),w.beginPath(),w.rect(0,0,K,te),w.clip(),C(0,0,K,te,D),w.save(),w.translate(K*.37,te*.38);for(let H=0;H<23;H++)w.rotate(Math.PI*2/23),w.fillStyle="#ffedb624",w.beginPath(),w.moveTo(0,0),w.lineTo(620,0),w.lineTo(620,70),w.fill();w.restore(),w.strokeStyle=V,w.lineWidth=4,w.strokeRect(9,9,K-18,te-18),w.textAlign="left",N("S\xC9RIE   "+(k+11)+"   /   971",20,32,14,"white",140,"Arial"),w.save(),w.translate(20,99),w.rotate(-.048);let ye="BK",q=B?54:74;for(let[H,W]of[[4,"#1b1529"],[1,V],[-1,"#fff9d7"]])N(F,H,H,q,W,K-(B?92:119),ye);w.restore(),w.fillStyle=V,w.beginPath(),w.arc(K-48,51,B?27:33,0,Math.PI*2),w.fill(),w.textAlign="center",N(O+".\u2013",K-48,65,41,"#201726",49),B?(yt(w,I,21,119,258,150),P(22,282,256,131,k===11?2:3,2,k%5)):k%3===1?(yt(w,I,274,114,213,136),P(23,110,239,146,3,3,k%5)):(yt(w,I,21,113,210,141),P(247,110,242,146,k%2?3:2,k%2?3:2,k%5)),N(k%2?"3 PAREILS, TU PLEURES":"GRATTE, NE REGARDE PAS",K/2,te-55,20,V,K-57,"Arial"),C(0,te-41,K,41,"#faf6e9");for(let H=0;H<31;H++)C(14+H*3,te-35,H%3+1,26,"#231929");N("SP\xC9CIMEN",K/2,te-15,16,"#282420",K*.27,"Arial"),N("GE "+(20348+k*713),K-57,te-15,16,"#1a1b1b",79,"Code"),w.restore()}),m&&(w.drawImage(m,0,1010,318,500),x[9]=[1,1011,316,498])}),_=[],b=[],M=[],T=c(16777215,.49,.055,{map:g,emissiveMap:g,emissive:16777215,emissiveIntensity:.097}),v=f.clone();v.opacity=.032,v.envMapIntensity=.55,v.roughness=.43;let y=.478;o(e,t,y,1.595,.763,.966,1.165,.14),o(e,r,y,1.513,.832,.931,1.004,.024);for(let w of[-1,1])o(e,n,y+w*.468,1.532,.857,.012,1.015,.072);let S=l(1024,144,w=>{w.fillStyle="#121014",w.fillRect(0,0,1024,144),w.fillStyle="#e8b44c",w.font="700 100px BK",w.textAlign="center",w.fillText("GRATTE, ON SAIT JAMAIS",512,108,960)});a(e,c(16777215,.49,0,{map:S}),y,2.099,.836,.918,.115);function A(w,C,N,P,F){let[I,D,V,O]=x[w],k=_.length/3;o(e,s,C,N,.862,P,F,.029);for(let[B,K]of[[0,0],[1,0],[1,1],[0,1]])_.push(C+(B-.5)*P,N+(K-.5)*F,.878),b.push((I+B*V)/p,1-(D+(1-K)*O)/p);M.push(k,k+1,k+2,k,k+2,k+3),o(e,v,C,N,.882,P+.004,F+.005,.004),o(e,u,C,N-F*.5-.004,.88,.054,.005,.014)}for(let[w,C]of[0,.174,.348,.522,.812].entries()){let N=w===3,P=N?5:4,F=N?.265:.142,I=.919/P,D=1.055+C;o(e,n,y,D-.008,.86,.92,.01,.054);for(let V=0;V<P;V++){let O=y+(V-(P-1)/2)*I;A(N?m?9:9+V:[0,1,3,6,5,8,2,4,7,3,0,5,4,2,6,1][(w>3?3:w)*4+V],O,D+F*.5,N&&m?F*.636:I-.011,F),V&&o(e,r,O-I/2,D+F*.5,.859,.007,F+.024,.049)}}let E=new rt;E.setAttribute("position",new We(_,3)),E.setAttribute("uv",new We(b,2)),E.setIndex(M),E.computeVertexNormals(),e.add(new lt(E,T)),h(e,"billets",y,1.59,.866,.961,1.155,.052),m&&h(e,"gratter",y,1.71,.9,.93,.28,.05,"Carte \xE0 gratter",3.4)}async function my({print:i,std:e,scene:t}){let n=new Map,r=2048,s=[0,6,1,1,2,2,5,5,3,7,3,1,6,0,5,4,4,7,4,4],o=i(r,r,u=>{let h="#121014",d="#f5ecd9",p="#da080a",x="#e8b44c",m="#121014",g="#f5ecd9",_=(C,N,P,F,I)=>{u.fillStyle=I,u.fillRect(C,N,P,F)},b=(C,N,P,F,I,D,V="BK")=>{u.font="700 "+F+'px "'+V+'"',u.fillStyle=I,u.fillText(C,N,P,D)},M=(C,N,P)=>{u.strokeStyle=N,u.lineWidth=P,u.stroke(new Path2D(C))};function T(C,N,P,F,I,D,V){n.set(C,[N+2,P+2,F-4,I-4]),u.save(),u.translate(N,P),u.beginPath(),u.rect(0,0,F,I),u.clip(),_(0,0,F,I,D),V(F,I),u.restore()}function v(C,N){_(C,N,71,35,"white");for(let P=0;P<20;P++)_(C+5+P*3,N+3,P%3?1:2,25,h)}function y(C,N,P,F,I){let D=Math.min(C.width,C.height*F/I),V=D*I/F;u.drawImage(C,(C.width-D)/2,(C.height-V)*.37,D,V,N,P,F,I)}let S=C=>kt("photo-"+C);[["La Nuit","Calvitie pr\xE9coce : l\u2019enqu\xEAte pi\xE9tine","plaque","#f5eee1",h],["Le Matin Tard","Le bus de 4 h \xE9tait \xE0 l\u2019heure","bus","#f7f2e3","#181419"],["Sport de Rue","Elle gagne sans courir","des","#ffeece","#a50509"],["BADDIES","HORS-S\xC9RIE","m0","#fff"],["MUGSHOT","OBJET : BEING BAD","m1","#da080a"],["SANS FILTRE","LE NUM\xC9RO QUI RIT","m2","#da080a"],["BITUME","PORTI\xC8RE OUVERTE","m3","#fff"],["3 H 17","RAYON FROID","m5","#fff"],["NOCTURNE","DE DOS, C\u2019EST PIRE","m4","#ff3b30"],["LA BANDE","ILS \xC9TAIENT QUATRE","m6","#fff"],["ALL\xC9E 3","COURSES \xC0 DEUX","m7","#ffd94a"],["ESCALIER C","PERSONNE NE DESCEND","m8","#da080a"]].forEach(([C,N,P,F,I],D)=>T("p"+D,2+D%6*340,2+Math.floor(D/6)*432,336,428,D<3?F:h,()=>{if(D<3){_(12,13,310,2,I),b("N\xBA "+(24+D*3)+"     /     \xC9DITION DE NUIT",14,31,11,I,236,"Arial"),b("3.50",279,31,13,I,40,"Arial"),b(C,11,101,62,I,311,"Georgia"),_(12,111,312,4,I),b(N,13,150,32,h,307,"Georgia"),yt(u,P,13,164,213,132);for(let O=0;O<4;O++)for(let k=0;k<(O?14:31);k++)_(O?12+(O-1)*77:235,(O?305:171)+k*7,(O?65:86)-k*37%15,k===0?5:3,"#222a30ce")}else{let O=S(P);if(O){let K=Math.max(336/O.width,428/O.height),te=O.width*K,Y=O.height*K;u.drawImage(O,(336-te)/2,(428-Y)*.4,te,Y)}let k=u.createLinearGradient(0,0,0,428);for(let[K,te]of[[0,"#000b"],[.24,"#0003"],[.5,"#0000"],[.76,"#0002"],[1,"#000c"]])k.addColorStop(K,te);_(0,0,336,428,k),u.font="700 112px BK";let B=u.measureText(C).width;u.save(),u.translate(14,98),u.scale(308/B,1),u.fillStyle=F,u.fillText(C,0,0),u.restore(),b("N\xBA "+(D+8)+"      971 / 1200      8.90 CHF",15,118,13,"#fff",300,"Arial"),_(14,362,232,38,g),b(N,22,392,30,h,216)}v(253,383);let V=u.createLinearGradient(0,0,336,0);for(let[O,k]of[[0,"#0006"],[.022,"#fff5"],[.06,"#0001"],[.68,"#fff0"],[.95,"#fff2"],[1,"#0004"]])V.addColorStop(O,k);_(0,0,336,428,V)})),["USB-C","\xC9COUTEURS","PRISE CH","POWER BANK","CARTE SIM","PILES AA","C\xC2BLE 2 M","MICRO SD"].forEach((C,N)=>T("m"+N,2+N*256,866,252,348,N===4?"#da080a":N%3===0?h:"#f4f3e8",()=>{let P=N===4||N%3===0?d:h,F=[p,"#2b5bff",x,p][N%4];if(_(0,0,252,12,F),_(104,23,44,7,"#19191c"),b(C,16,85,47,P,222),b(["60 W","ST\xC9R\xC9O","EU  /  CH","5000 mAh","PREPAID","4 \xD7 1.5 V","FAST","64 GB"][N],19,115,20,P,196,"Arial"),N===0||N===6){for(let I=0;I<4;I++)M("M174 165 C16 100 19 307 150 268 C222 247 186 172 149 161 L97 142","#d4d7d2",6),u.translate(2,4);_(64,126,37,29,"#aaa"),_(43,132,22,17,"white"),_(161,134,25,32,"#eee")}else if(N===1)for(let I of[74,164])_(I,165,18,77,h),u.beginPath(),u.ellipse(I+7,168,26,34,.5,0,7),u.fill(),M("M"+(I+9)+" 231q-7 51 "+(126-I)+" 62",h,4);else if(N===4||N===7){_(66,145,118,129,N===4?d:h),_(85,191,78,59,x);for(let I=0;I<4;I++)_(84,193+I*16,80,2,"#966923");_(126,190,2,58,"#966923")}else{for(let I=0;I<(N===5?4:1);I++){let D=N===5?51+I*38:70;_(D,144,N===5?31:115,133,N===2?"#c2cac8":"#373e43"),_(D,144,N===5?31:115,19,N===5?x:"#727e83")}if(N===2)for(let I=0;I<3;I++)_(85+I*33,I===1?184:218,13,15,h);N===3&&b("\u2022\u2022\u2022\u2022",92,195,22,"white",70,"Arial")}_(0,310,252,38,F),b("d\xE9pannage",13,337,19,h,140,"Arial"),v(175,312)})),["PRESSE","MOBILE","CHOCOLATS","SOUVENIRS"].forEach((C,N)=>T(C,2+N%3*680,1572+Math.floor(N/3)*152,676,148,N%2?"#da080a":h,()=>{_(13,11,650,3,"#fff8"),_(13,134,650,3,"#fff8"),u.textAlign="center",b(["LECTURES","D\xC9PANNAGE","LA DALLE","LE N\xC9CESSAIRE"][N],338,112,108,d,599,"BK")}));for(let C=0;C<4;C++)T("prix"+C,2,1402+C*40,734,38,"#2c3032",()=>{for(let N=0;N<5;N++){let P=s[C*5+N],F=20+N*147;_(F,1,106,36,d),b(["9.90","12.\u2013","6.50","24.\u2013","4.90","5.50","14.\u2013","18.\u2013"][P],F+34,30,31,h,65),b("CHF",F+5,28,12,h,26,"Arial");for(let I=0;I<11;I++)_(F+5+I*2.35,7,I%3?1:2,9,h)}});T("abo",3,1878,1240,166,"#e7e2cc",()=>{b("PLUS DE CR\xC9DIT ?     NOUS NON PLUS.",46,113,89,h,1160)})}),a=e(16777215,.52,.025,{map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.235,envMapIntensity:.35}),l=new Map;function c(u,h,d,p,x,m,g,_=0,b=0){let[M,T,v,y]=n.get(h),S=new tt().makeRotationFromEuler(new Ht(_,0,b)).setPosition(d,p,x);u.updateWorldMatrix(!0,!1),S.premultiply(u.matrixWorld);let A=Math.floor(S.elements[12]/1.8);l.has(A)||l.set(A,{p:[],uv:[],i:[]});let{p:E,uv:w,i:C}=l.get(A),N=E.length/3;for(let[P,F]of[[0,0],[1,0],[1,1],[0,1]]){let I=new G((P-.5)*m,(F-.5)*g,0).applyMatrix4(S);E.push(I.x,I.y,I.z),w.push((M+P*v)/r,1-(T+(1-F)*y)/r)}C.push(N,N+1,N+2,N,N+2,N+3)}function f(){for(let{p:u,uv:h,i:d}of l.values()){let p=new rt;p.setAttribute("position",new We(u,3)),p.setAttribute("uv",new We(h,2)),p.setIndex(d),p.computeVertexNormals(),t.add(new lt(p,a))}}return{plaque:c,finir:f,articles:s}}function gy({std:i,print:e}){let t=3819,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=e(512,512,s=>{s.fillStyle="#6f4129",s.fillRect(0,0,512,512);for(let o=0;o<2250;o++){let a=n()*523-5,l=n()*615-100;s.beginPath(),s.moveTo(a,l),s.bezierCurveTo(a-3,l+22,a+5,l+69,a+1,l+137),s.lineWidth=.25+n()**4*3,s.strokeStyle=n()>.4?"#24100640":"#d9995c3d",s.stroke()}for(let o=0;o<8;o++)s.fillStyle=o%3===0?"#1c0b0430":"#ffc97910",s.fillRect(o*64,0,64,512),s.fillStyle="#2b140aab",s.fillRect(o*64,0,1.3,512)});return i(16777215,.61,.04,{map:r,bumpMap:r,bumpScale:.0018,envMapIntensity:.35})}async function dp(i,e){let{groupe:t,b:n,pl:r,serie:s,tube:o,metal:a,acier:l,chrome:c,alum:f,blanc:u,black:h,joint:d,verre:p,ombre:x,lit:m,std:g,print:_,scene:b}=i,{plaque:M,finir:T,articles:v}=await my(i),y=gy(i),S=g(14200688,.37,.62),A=g(2755343,.36,.16),E=g(15590087,.8),w=g(6890786,.49),C=m(16770747,1.13),N=Math.PI/2;function P(te,Y,se,ye,q,H){n(te,y,0,Y,H,ye,q,.064),n(te,S,0,Y,H+.035,ye-.026,q-.019,.007),M(te,se,0,Y,H+.04,ye-.038,q-.028)}for(let te of[-1,1]){let Y=t(te*1.85,0,-2.588);n(Y,y,0,.661,.02,.846,1.134,.043),n(Y,d,0,.126,.153,.844,.062,.309);for(let ye of[-1,1])n(Y,y,ye*.408,.65,.146,.032,1.119,.292),n(Y,S,ye*.408,.65,.294,.034,1.117,.005),n(Y,y,ye*.412,1.239,.146,.022,.172,.291);if(P(Y,1.272,te<0?"PRESSE":"MOBILE",.85,.19,.272),n(Y,a,0,1.34,.12,.799,.018,.235),n(Y,C,0,1.175,.255,.764,.005,.03),te<0)for(let ye=0;ye<4;ye++){let q=.161+ye*.246;n(Y,A,0,q,.166,.79,.012,.25);for(let H=0;H<3;H++){let W=(H-1)*.251+.004*Math.sin(ye+H),j=ye===3?.25:.226,re=ye===3?-.24:-.208,fe=t(W,q+j*.5+.011,.238-.004*((ye+2*H)%3),0,Y);fe.rotation.x=re,fe.rotation.z=.019*Math.sin(ye*24+H*2),n(fe,E,0,0,-.013,.228,j,.036);for(let Ee=1;Ee<=2;Ee++)n(fe,u,-.004*Ee,.003*Ee,-.038-.006*Ee,.225,j,.005);M(fe,"p"+(ye*3+H),0,0,.0056,.228,j),n(fe,l,-.114,0,-.013,.001,j,.035)}n(Y,A,0,q+.012,.284,.789,.033,.02),o(Y,S,0,q+.05,.279,.005,.811,"x");for(let H=-1;H<=1;H+=2)o(Y,S,H*.126,q+.029,.279,.004,.045);r(Y,x,0,q+.009,.205,.994,.251,-N)}else{let ye=_(512,512,q=>{q.fillStyle="#313538",q.fillRect(0,0,512,512);for(let H=0;H<32;H++)for(let W=0;W<32;W++)q.fillStyle="#151719",q.beginPath(),q.arc(8+W*16,8+H*16,2.1,0,7),q.fill()});r(Y,g(16777215,.66,.2,{map:ye}),0,.658,.043,.782,1.013);for(let q=0;q<4;q++){let H=1.108-q*.223;for(let W=0;W<5;W++){let j=(W-2)*.15,re=v[q*5+W],fe=re%3===0?d:re===4?w:u;o(Y,c,j,H,.164,.0038,.255,"z"),o(Y,c,j,H+.006,.288,.0038,.016);let Ee=1+(q*13+W*7)%3;for(let Q=0;Q<Ee;Q++){let ie=.245-Q*.048;n(Y,fe,j,H-.077,ie-.015,.117,.17,.029),M(Y,"m"+re,j,H-.077,ie+8e-4,.117,.17),!Q&&re!==4&&n(Y,p,j,H-.094,ie+.004,.104,.093,.007)}}n(Y,l,0,H+.037,.243,.786,.034,.03),M(Y,"prix"+q,0,H+.037,.259,.754,.033)}n(Y,d,0,.208,.18,.784,.094,.191),M(Y,"abo",0,.208,.277,.764,.084)}for(let ye of[-1,1])n(Y,y,ye*.424,.636,-.013,.018,1.086,.072);let se=t(te*1.85,0,-3.48,-te*N);n(se,y,0,1.114,.412,1.73,.039,.014),n(se,S,0,1.131,.434,1.734,.005,.009),n(se,S,.33,.859,.444,.589,.112,.014),M(se,te>0?"SOUVENIRS":"CHOCOLATS",.33,.859,.452,.572,.098);for(let ye of[-1,1])n(se,y,ye*.857,.629,.423,.026,1.11,.025)}let F=t(5.72,0,-4.63,-N);for(let te of[.12,.78,2.53])n(F,y,0,te,.912,5.878,.053,.019),n(F,S,0,te-.025,.923,5.878,.006,.003);for(let te of[-2.88,-.96,.96,2.88])n(F,y,te,1.32,.743,.058,2.47,.081);for(let te=0;te<48;te++){let Y=(te-23.5)*.053;n(e,y,Y,.504,.462,.049,.743,.014)}for(let te of[.143,.857])n(e,S,0,te,.477,2.56,.014,.017);o(e,S,0,.21,.507,.015,2.508,"x");for(let te of[-1.22,-.41,.41,1.22])o(e,S,te,.21,.48,.012,.058,"z");for(let te of[-1,1]){let Y=t(2.337*te,0,0,te*N,e);n(Y,y,0,.5,0,.788,.794,.015),n(Y,S,0,.89,.009,.809,.014,.011)}let I={bois:y,laiton:S,vert:A,feuille:E},D=up(i,I),V=t(3.53,0,-8.51);hp(i,V,I),n(V,y,0,2.659,.77,2.017,.09,.037),n(V,S,0,2.61,.775,2.013,.009,.037);let O=t(1.335,1.036,.319,-.13,e);n(O,A,0,.022,0,.226,.018,.226);for(let te of[-1,1])n(O,S,te*.108,.039,0,.006,.036,.224);n(O,E,-.006,.044,0,.164,.027,.206);let k=_(256,320,te=>{te.fillStyle="#fffae8",te.fillRect(0,0,256,320),te.fillStyle="#b72919",te.font="700 31px BK",te.fillText("GRILLE   /   01",14,36);for(let Y=0;Y<10;Y++)for(let se=0;se<8;se++)te.strokeStyle="#c13b23",te.strokeRect(14+se*29,52+Y*24,21,19),te.font="13px Arial",te.fillText(String(Y*8+se+1),17+se*29,67+Y*24)});r(O,g(16777215,.79,0,{map:k}),-.006,.058,0,.164,.206,-N),o(O,h,.09,.037,-.004,.006,.142,"z"),o(O,S,.09,.037,.071,.005,.014,"z");let B=_(384,384,te=>{te.fillStyle="#fffae7",te.fillRect(0,0,384,384),te.translate(192,192);for(let se=0;se<60;se++)te.fillStyle="#182328",te.fillRect(se%5?-2:-5,-174,se%5?4:10,se%5?12:34),te.rotate(Math.PI/30);let Y=[3,17];for(let[se,ye,q,H]of[[(Y[0]+Y[1]/60)/12,16,104,"#172024"],[Y[1]/60,9,147,"#172024"],[.71,4,125,"#ab231a"]])te.save(),te.rotate(se*Math.PI*2),te.fillStyle=H,te.fillRect(-ye/2,-q,ye,q+25),te.restore();te.beginPath(),te.arc(0,0,11,0,7),te.fill()});o(V,a,0,3.142,-.04,.264,.163,"z"),o(V,S,0,3.142,.053,.254,.034,"z");let K=new Br(.238,48);return s(V,K,m(16777215,.82,B),0,3.142,.072),T(),D}function pp({p:i,caseAtlas:e,rects:t,boite:n,rond:r,forme:s,texte:o,degrade:a,film:l,H:c,PI:f}){let{nuit:u,creme:h,rouge:d,bleu:p,or:x,violet:m}=Te,g=()=>n(-6,-6,268,268,a(0,0,256,0,"#0005","#fff2","#fff0","#fff0","#fff1","#fff0","#0004")),_=(I,D,V,O,k=236,B=128,K="BK")=>o(I,D,V,O,'700 "'+K+'"',k,B);[[u,"NUIT NOIRE","85 % SANS PITI\xC9","tours",h],[d,"LAIT PAS SAGE","NOISETTES EN BANDE ORGANIS\xC9E","levres",h],[x,"SEL & REGRETS","FLEUR DE SEL","coeur",u],[m,"MENTHE MORTELLE","FRA\xCECHEUR SUSPECTE","talon",h],[h,"BLANC SEC","CONDENS\xC9, 18 MOIS FERME","des",u],[p,"DERNIER CARR\xC9","ON NE PARTAGE PAS","huit","#fff"]].forEach(([I,D,V,O,k],B)=>e("choc"+B,I,()=>{let K=B%2;yt(i,O,-6,K?-6:78,268,168),n(-6,K?160:-6,268,K?102:86,I),_(D,K?196:36,D.length>11?46:58,k,238),_(V,K?228:66,17,k,226),K?_("CHOCOLAT  \u2022  100 g",249,13,k,226):(n(-6,234,268,30,I),_("CHOCOLAT  \u2022  100 g  \u2022  GEN\xC8VE",248,14,k,226)),g()})),e("choc6",x,()=>{n(-6,-6,268,268,a(0,0,290,50,"#723909","#ffc559","#ffeda4","#eca23c","#fff0a7","#a66720"));for(let D of[6,12])i.strokeStyle="#6b3a08",i.lineWidth=D===6?3:1,i.strokeRect(D,D,256-2*D,256-2*D);let I=kt("couronne");I&&(i.globalCompositeOperation="multiply",i.drawImage(I,92,22,72,114),i.globalCompositeOperation="source-over"),_("LINGOT",170,74,"#50240c",220),_("LE SEUL QUI BRILLE",212,20,"#50240c",210),_("750 \u2030 CACAO",236,15,"#50240c",200),g()});for(let[I,D,V]of[["A",u,h],["B",d,h]])e("dos"+I,D,()=>{i.translate(0,256),i.rotate(-c),n(0,10,256,5,V),n(0,241,256,5,V),_("BK CACAO",92,74,V,156,94),_("INTERDIT AUX GENTILS",172,26,V,156,95),n(192,28,51,200,h);for(let O=196;O<240;O+=3)n(O,42,1+O%2,160,u)});[0,2,4].forEach(I=>t["doschoc"+I]=t.dosA),[1,3,5,6].forEach(I=>t["doschoc"+I]=t.dosB);let M=[["jour","neon","CE SOIR","OU JAMAIS",u,h],["carte0","chapka","BAL DES BADDIES","TENUE FROIDE EXIG\xC9E",d,h],["carte1","coeur","KARAOK\xC9","DES C\u0152URS BRIS\xC9S",u,h],["carte2","huit","BINGO DE MINUIT","PERDANTS BIENVENUS",p,"#fff"],["carte3","cassette","SOUND SYSTEM","LAVOMATIC, 3 H",x,u]];for(let[I,D,V,O,k,B]of M)e(I,k,()=>{yt(i,D,-6,40,268,160,k),n(-6,-6,268,50,k),_(V,24,50,B,240),n(-6,196,268,68,k),_(O,216,29,B,238),_("971  \xD7  1200     ENTR\xC9E LIBRE, SORTIE DIFFICILE",242,13,B,240)});[[d,"PIMENT BITUME"],[p,"SEL DE M\xC8RE"],[m,"VINAIGRE & RANCUNE"],["#1a1719","FROMAGE QUI TUE"]].forEach(([I,D],V)=>e("sel"+V,I,()=>{for(let O=0;O<17;O++){let k=O*2*f/17;s("#ffffff26",127,91,127+Math.cos(k)*212,91+Math.sin(k)*212,127+Math.cos(k+.13)*212,91+Math.sin(k+.13)*212)}r(127,81,93,47,"#0008",-.11),r(127,77,93,46,V===3?d:"#ffd94a",-.11),i.save(),i.translate(124,75),i.rotate(-.11),o("CRAC",2,70,V===3?h:u,"900 Arial",186,0),i.restore();for(let O=0;O<5;O++){i.save(),i.translate(55+O*37,166+12*Math.sin(O*3)),i.rotate(-.7+O*.38),r(1,5,49,24,"#1a060077"),r(0,1,49,23,"#b56218"),r(0,-3,49,23,a(0,-24,0,42,"#e28d22","#fff5a2","#f9b72a","#c76c22"));for(let k=0;k<16;k++)r(k*37%74-37,k*19%28-18,1.4,1.4,V===0?"#b11a10":"#79230288");i.restore()}n(-6,206,268,30,u),_(D,221,24,h,236),l()})),e("sel4","#a30a12",()=>{let I=kt("chips");I?i.drawImage(I,-6,-6,268,268):(n(-6,150,268,112,u),_("BADDIES",178,54,h),_("KILL",226,54,h))}),[["#e4447a","GRIFFES","FRAISE QUI PIQUE","griffes"],["#f0b91c","LARMES","CITRON, SANS EXCUSES","oeil"],["#5a2a86","PETITES PESTES","COLA ACIDE","chat"],["#17151a","BISOUS NOIRS","R\xC9GLISSE","levres"]].forEach(([I,D,V,O],k)=>e("mix"+k,I,()=>{yt(i,O,8,74,240,132),i.strokeStyle=h,i.lineWidth=5,i.strokeRect(8,74,240,132),_(D,42,D.length>9?47:62,k===1?u:h,236),n(-6,212,268,32,h),_(V,228,23,u,232),l()})),[[h,"LES INSOLENTS","PUR BEURRE, MAUVAIS CARACT\xC8RE","damier",u],[u,"CROQUE-MITAINE","CACAO","chat",h],[p,"LES MIETTES","CE QU\u2019IL RESTE","telephone","#fff"],[d,"DERNIER BISCUIT","NOISETTE","dame",h]].forEach(([I,D,V,O,k],B)=>{e("sable"+B,I,()=>{yt(i,O,-6,84,268,122),n(-6,-6,268,92,I),_(D,40,D.length>12?48:54,k,240),_(V,71,18,k,234),n(-6,204,268,60,I),_("8 BISCUITS  \u2022  180 g",226,22,k,230)}),B!==1&&e("dossable"+B,I,()=>{i.translate(0,256),i.rotate(-c),_(D,110,62,k,240),_("GEN\xC8VE",168,28,k,200)})}),t.dossable1=t.dosA,e("mug0",h,()=>{for(let I of[64,192])fi(i,I-54,72,108,{h:60})}),e("mug1",d,()=>{for(let I of[64,192])_("MAUVAISE",96,42,h,112,I),_("HUMEUR",138,48,h,112,I),_("PERMANENTE",172,20,h,108,I)}),e("mug2",u,()=>{for(let I of[64,192]){let D=kt("couronne");if(D){let V=document.createElement("canvas");V.width=90,V.height=143;let O=V.getContext("2d");O.drawImage(D,0,0,90,143),O.globalCompositeOperation="source-in",O.fillStyle=d,O.fillRect(0,0,90,143),i.drawImage(V,I-36,44,72,114)}_("CAF\xC9 NOIR, REGARD NOIR",192,15,h,116,I)}});for(let I=0;I<3;I++)e("heure"+I,[u,h,d][I],()=>{let D=I===1?u:h;i.save(),i.translate(128,128);for(let V=0;V<60;V++){let O=V%5?2:7;n(-O/2,-117,O,O*2.5,D),i.rotate(f/30)}i.restore(),_("3 H 17",80,22,D),_("GEN\xC8VE",98,11,D);for(let[V,O,k]of[[3.28/12*2*f,10,58],[17/60*2*f,6,94],[I===2?0:f*.78,3,103]])i.save(),i.translate(128,128),i.rotate(V),n(-O*.5,-k,O,k+12,O===3?x:D),i.restore();r(128,128,8,8,x)});e("ecrin","#17171a",()=>{_("3 H 17",92,72,x),_("\xC7A NE FERME JAMAIS",176,30,x,220)}),e("bracelet","#232126",()=>{for(let I=0;I<8;I++){n(0,I*32,256,30,a(0,I*32,0,30,"#444","#fff","#878c91","#b5babc","#4e5154"));for(let D of[63,193])n(D,I*32,4,30,"#393840")}}),e("ajours","#33343a",()=>{for(let I=0;I<4;I++)for(let D=0;D<8;D++)n(24+64*I,8+32*D,16,16,"#111015")});for(let I=0;I<2;I++)e("pellicule"+I,I?d:u,()=>{_(I?"FLASH":"NUIT",60,76,I?h:x),n(-6,112,268,78,I?x:h),_(I?"800":"400",152,76,u),_("135  \u2022  36 POSES",222,26,h)});[[u,"BLACKBOOK","CARNET DE TAGS","couronne",h],[h,"GARDER LE SILENCE","MANUEL PRATIQUE","plaque",u],[d,"P\xC2QUIS BY NIGHT","GUIDE DE SURVIE","neon",h]].forEach(([I,D,V,O,k],B)=>e("guide"+B,I,()=>{yt(i,O,-6,78,268,140),n(-6,-6,268,86,I),_(D,34,D.length>12?42:54,k,240),_(V,66,22,k,230),n(-6,214,268,50,I),_("971  /  1200",238,24,k,200)})),[[d,"ROUGE 971"],[p,"BLEU 1200"],["#17151a","NOIR 3 H 17"]].forEach(([I,D],V)=>e("fer"+V,I,()=>{for(let O of[64,192])n(O-58,70,116,96,h),_("BK",112,84,V===2?d:u,96,O),_("SPRAY",154,24,u,96,O),_(D,196,24,h,112,O),_("400 ml",222,17,h,100,O)})),e("briquet","#fff",()=>{let I=kt("couronne");if(I){i.save(),i.globalCompositeOperation="source-over";let D=document.createElement("canvas");D.width=120,D.height=190;let V=D.getContext("2d");V.drawImage(I,0,0,120,190),V.globalCompositeOperation="source-in",V.fillStyle=u,V.fillRect(0,0,120,190),i.drawImage(D,68,44),i.restore()}});for(let[I,D]of[d,u].entries())e("bandana"+I,D,()=>{yt(i,"bandana",-6,-6,134,134,D),yt(i,"bandana",128,-6,134,134,D),yt(i,"bandana",-6,128,134,134,D),yt(i,"bandana",128,128,134,134,D)});let E=[["CHIPS 150 g","3.90"],["BONBONS","2.50"],["CHOCOLAT","4.80"],["BISCUITS","5.20"],["FLYER","0.\u2013"],["MUG","9.90"],["MONTRE","29.90"],["FILM 36","12.50"],["CARNET","7.50"],["BRIQUET","2.\u2013"],["BOMBE","11.\u2013"],["BANDANA","9.90"]],w=(I,D)=>{i.scale(1,2.7),o(I,19,18,u,"700 Arial",112,61),o("CHF",20,16,u,"700 Arial",47,151);for(let V=9;V<110;V+=4)n(V,38,1+V*7%3,36,u);o(D,55,47,u,'700 "BK"',128,182),n(0,86,256,4,"#c4c0ac")};E.forEach(([I,D],V)=>e("prix"+V,[2,7,9].includes(V)?"#ffdc86":"#fbf8de",()=>{if(V){w(I,D);return}for(let[O,...k]of[[0,I,D],[128,"CHIPS BK 125 g","?.??"]])i.save(),i.translate(0,O),i.scale(1,.5),w(...k),i.restore()}));let[C,N,P,F]=t.prix0;t.prix12=[C,N,P,F/2],t.prix0=[C,N+F/2,P,F/2]}var ir=Math.PI,Nn=ir/2;function gp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function xy(){let i=matchMedia("(pointer:coarse)").matches?1536:2048,e=Wt(i,i),t=e.getContext("2d"),n=i/8,r={},s=gp(194),o="#fffcf0",a="#141f34",l="#ecc47d",c="#d61629",f=(_,b,M,T,v)=>{t.fillStyle=v,t.fillRect(_,b,M,T)},u=(_,b,M,T,v,y=0)=>{t.fillStyle=v,t.beginPath(),t.ellipse(_,b,M,T,y,0,ir*2),t.fill()},h=(_,...b)=>{t.fillStyle=_,t.beginPath();for(let M=0;M<b.length;M+=2)t.lineTo(b[M],b[M+1]);t.fill()};function d(_,b,M,T=o,v='700 "BK"',y=224,S=128){t.fillStyle=T,t.textAlign="center",t.textBaseline="middle",t.font=v.replace(" "," "+M+"px "),t.fillText(_,S,b,y)}function p(_,b,M,T,...v){let y=t.createLinearGradient(_,b,_+M,b+T);return v.forEach((S,A)=>y.addColorStop(A/(v.length-1),S)),y}let x=0;function m(_,b,M){let T=x%8*n,v=Math.floor(x/8)*n,y=n/268;t.save(),t.beginPath(),t.rect(T,v,n,n),t.clip(),t.translate(T+6*y,v+6*y),t.scale(y,y),f(-6,-6,268,268,b),M&&M(),t.restore(),r[_]=[(T+6*y)/i,1-(v+262*y)/i,256*y/i,256*y/i],x++}m("uni","#fff"),m("tablette","#36373a",()=>{f(-6,-6,268,268,p(0,0,0,256,"#121215","#202023","#292a2c","#353639"))});function g(){for(let _=0;_<2;_++){let b=_?243:1;f(0,b,256,12,"#25092622");for(let M=0;M<256;M+=4)f(M,b,1.3,12,"#fffa");for(let M=0;M<32;M++){let T=s()*256;h(s()<.5?"#fffeef27":"#24091c2a",T,b+6,T+6,b+6,T+17*s()-8,b+(_?-1:1)*s()*55)}}f(0,0,256,256,p(0,0,256,0,"#0003","#fff4","#fff0","#fff0","#fff0","#fff1","#fff0","#fff2","#0004"))}if(pp({p:t,caseAtlas:m,rects:r,boite:f,rond:u,forme:h,texte:d,degrade:p,film:g,H:Nn,PI:ir}),x>64)throw Error("Planche des rayons pleine");return{map:cn(e,{aniso:4}),rects:r}}var It=(i,e,t,n,r=0,s=0,o=0)=>new tt().makeRotationFromEuler(new Ht(r,s,o,"YXZ")).setPosition(e,t,n).premultiply(i);function vy(i){let e=new Zt,t=new Ct,n=new Ut(.5,.46,1,18,1,!0,-Nn),r=new Ut(.45,.4,1,18,1,!0),s=r.attributes.normal,o=r.index.array;for(let v=0;v<s.array.length;v++)s.array[v]*=-1;for(let v=0;v<o.length;v+=3)[o[v],o[v+2]]=[o[v+2],o[v]];let a=new hr(.45,.5,18),l=new Br(.5,18),c=new kn(.026,.006,6,10,ir*1.04),f=new hr(.414,.5,20),u=new Ut(.5,.5,1,20),h=new Kt([[.001,0],[.049,0],[.075,.029],[.08,.063],[.071,.102],[.08,.113],[.077,.119],[.069,.117],[.049,.101],[.001,.095]].map(v=>new Ne(...v)),24,-Nn);for(let v=0;v<h.attributes.uv.count;v++)h.attributes.uv.setY(v,h.attributes.position.getY(v)/.119);let d=new Yn(.5,9,6),p=new Kt([[0,-.52],[.115,-.34],[.42,.12],[.45,.32],[.36,.44],[0,.49]].map(v=>new Ne(...v)),9),x=new kn(.022,.005,5,8,ir),m=new Ut(.5,.5,1,12,1,!0,-Nn),g=new Ct(1,1,4,4),_=g.attributes.position;for(let v=0;v<_.count;v++){let y=_.getX(v),S=_.getY(v),A=1-4*S*S,E=(1-4*y*y)*A*(.523+.044*Math.sin((y+S)*26));_.setXYZ(v,y*(1-.09*A),S-.043*y*y,E)}g.computeVertexNormals();let b=new Map,M=v=>(b.has(v)||b.set(v,new ht(v)),b.get(v));function T(){let v=[],y=[],S=[],A=[],E=[],w=new G,C=new G;function N(F,I,D,V,O,k="uni",B=16777215,K=.84){let te=v.length/3,Y=F.attributes,se=M(B),ye=i[k],q=F===e&&i["dos"+k];for(let H=0;H<Y.position.count;H++){w.fromBufferAttribute(Y.position,H);let W=K+(1-K)*(w.y+.5),j=Y.uv.getX(H),re=Y.uv.getY(H),[fe,Ee,Q,ie]=q&&H<8?q:ye;F===e&&k!=="uni"&&(H<8?q||(j=H<4?.97-j*.015:.015+j*.015):H<12?re=.984-re*.115:H<16&&(re=.125-re*.11)),A.push(fe+Q*j,Ee+ie*re),w.set(w.x*D,w.y*V,w.z*O).applyMatrix4(I),v.push(w.x,w.y,w.z),C.fromBufferAttribute(Y.normal,H),C.set(C.x/D,C.y/V,C.z/O).transformDirection(I),y.push(C.x,C.y,C.z),S.push(se.r*W,se.g*W,se.b*W)}for(let H of F.index.array)E.push(te+H)}function P(F,I){let D=new rt;for(let[O,k]of[["position",v],["normal",y],["uv",A],["color",S]])D.setAttribute(O,new We(k,O==="uv"?2:3));D.setIndex(E);let V=new lt(D,I);return F.add(V),V}return{ajouter:N,finir:P}}return{lot:T,bloc:e,plan:t,tasse:n,interieur:r,bord:a,disque:l,anse:c,lunette:f,boitier:u,sachet:g,bidon:m,pot:h,fruit:d,carotte:p,poignee:x}}var yy={sel:0,mix:1,choc:2,pile:2,sable:3,carte:4,mug:5,heure:6,film:7,guide:8,feu:9,fer:10,bandana:11},_y={sel:.172,mix:.129,choc:.093,pile:.191,sable:.131,carte:.136,mug:.15,heure:.119,film:.052,guide:.105,feu:.25,fer:.078,bandana:.19},My=[15854297,12718106,1512730];function mp(i,e,t,n){let{groupe:r,cible:s,solOmbre:o}=i,{lot:a,bloc:l,plan:c,tasse:f,interieur:u,bord:h,disque:d,anse:p,lunette:x,boitier:m,sachet:g}=e,{bidon:_,pot:b,fruit:M,carotte:T,poignee:v}=e,y=a(),S=a(),A=y.ajouter,E=gp(n?881:675),w=r(n?1.85:-1.85,0,-3.48),C=new tt,N=2105638,P=3684928,F=9343384,I=16579056,D=(q,H,W,j,re,fe,Ee,Q=N,ie="uni")=>A(l,It(q,H,W,j),re,fe,Ee,ie,Q),V=(q,H,W,j,re,fe,Ee,Q=0,ie=0,Ie=16777215)=>A(c,It(q,H,W,j,Q,ie),re,fe,1,Ee,Ie);function O(q,H){let W=My[H];A(f,It(q,0,.059,0),.099,.118,.099,"mug"+H,16777215,.45),A(u,It(q,0,.067,0),.099,.102,.099,"uni",I,.18),A(d,It(q,0,.016,0,-Nn),.08,.08,1,"uni",9867914),A(h,It(q,0,.118,0,-Nn),.099,.099,1,"uni",I),A(p,It(q,.05,.059,0,0,0,-ir*.52),1,1.28,1,"uni",W)}function k(q,H){D(q,0,.024,0,.108,.048,.155,P),D(q,0,.046,0,.101,.012,.149,1053207),V(q,0,.0521,.038,.084,.05,"ecrin",-Nn);let W=It(q,0,.049,-.003,-.45);D(W,0,.067,-.032,.107,.153,.023,N),D(W,0,.067,-.018,.094,.141,.009,4078144),S.ajouter(l,It(W,0,.067,-.01),.025,.134,.009,"bracelet",H===2?16371069:I),S.ajouter(m,It(W,0,.067,.002,Nn),.06,.015,.06,"uni",F),S.ajouter(x,It(W,0,.067,.01),.061,.061,1,"uni",H===2?16504459:I),S.ajouter(m,It(W,.031,.067,.001,0,0,Nn),.009,.006,.009,"uni",I),A(d,It(W,0,.067,.0107),.051,.051,1,"heure"+H)}function B(q,H,W,j,re){let fe=It(q,0,j*.5+re*.045,0,-.09);A(l,fe,W,j,re,H,16777215,.52)}function K(q,H,W,j){let re=It(q,0,j*.5+.002,0,-.04,0,(E()-.5)*.11);for(let fe of[0,ir])A(g,It(re,0,0,0,0,fe),W,j,.106,H,16777215,.48)}function te(q,H,W){if(H==="sel"&&W===4&&window.BKchips?.atlas){w.updateWorldMatrix(!0,!1),(i.sachets??=[]).push(new tt().multiplyMatrices(w.matrixWorld,It(q,0,.002,0,-.05,0,(E()-.5)*.05)));return}if(H==="sel"&&W<4&&i.abi){w.updateWorldMatrix(!0,!1),(i.badchips??=[]).push([new tt().multiplyMatrices(w.matrixWorld,It(q,0,.002,0,-.05,0,(E()-.5)*.06)),["paprika","nature","vinegar"][W%3]]);return}if(H==="sel"&&K(q,"sel"+W,W===4?.186:.168,W===4?.274:.24),H==="mix"&&K(q,"mix"+W,.127,W%2?.164:.188),H==="fer"){let j=[14158354,2841599,2104610][W];A(_,It(q,0,.083,0),.066,.166,.066,"fer"+W,16777215,.62),A(m,It(q,0,.003,0),.067,.006,.067,"uni",11120050),A(m,It(q,0,.169,0),.066,.006,.066,"uni",12172738),A(m,It(q,0,.176,0),.052,.01,.052,"uni",13028046),A(m,It(q,0,.198,0),.046,.036,.046,"uni",j)}if(H==="feu"){let j=[14288906,1578522,2841599,15919832,8007600,15250508,14288906];D(q,0,.012,0,.226,.024,.118,1315350);for(let re=0;re<3;re++){let fe=.024+re*.017,Ee=.036-re*.036;D(q,0,fe-.006,Ee-.002,.222,.012+re*.02,.034,1907231);for(let Q=0;Q<7;Q++){let ie=(Q-3)*.0305;A(l,It(q,ie,fe+.031,Ee,0,0,(E()-.5)*.07),.0235,.062,.0115,"briquet",j[(Q+re*2)%7]),A(l,It(q,ie,fe+.069,Ee),.0225,.014,.0112,"uni",12106946)}}}if(H==="bandana")for(let j=0;j<4+Math.floor(E()*3);j++)A(l,It(q,(E()-.5)*.006,.0095+j*.018,(E()-.5)*.008,-Nn,(E()-.5)*.08,0),.166,.166,.0165,"bandana"+W,16777215,.8);if(H==="choc"){let j=4+Math.floor(E()*4);for(let re=0;re<j;re++)B(It(q,0,0,-re*.024),"choc"+(re&&W===6?4:W),.086,.181,.019)}if(H==="pile"){let j=4+Math.floor(E()*5);for(let re=0;re<j;re++){let fe=It(q,(E()-.5)*.004,.01+re*.02,(E()-.5)*.01,-Nn,(E()-.5)*.055,Nn);A(l,fe,.086,.181,.019,"choc"+W)}}if(H==="sable"&&B(q,"sable"+W,.128,W===2?.121:W===3?.176:.156,W===2?.081:.069),H==="carte"){let j=W?"carte"+(W-1):"jour";for(let re=2;re>=0;re--){let fe=re*.014;re&&D(q,0,fe*.5,-re*.016,.12,fe,.024,N),B(It(q,(E()-.5)*.005,fe,-re*.016),j,.124,.175,.005)}}if(H==="guide")for(let j=0;j<4;j++)B(It(q,0,0,-j*.018),"guide"+W,.095,.2,.015);if(H==="mug"&&O(It(q,-.009,0,0,0,(E()-.5)*.49),W),H==="heure"&&k(q,W),H==="film")for(let j=0;j<2+(E()>.32?1:0);j++)D(q,0,.032+j*.064,0,.05,.064,.043,16777215,"pellicule"+W)}function Y(q,H,W,j,re,fe){let Ee=It(q,0,j,0),Q=W-.015;D(Ee,0,-.009,Q*.5,H,.018,Q,P),D(Ee,0,-.014,Q,H,.034,.014,N),D(Ee,0,.002,Q,H,.004,.015,F),D(Ee,0,-.031,Q+.002,H,.005,.015,P);let ie=(H-.026)/re.length;for(let Ie=0;Ie<re.length;Ie++){let[Ae,Me]=re[Ie],be=(Ie-(re.length-1)/2)*ie,$=Math.max(1,Math.floor(ie/(Ae==="sel"&&Me<4&&i.abi?.166:_y[Ae]))),Ce=Q-({mug:.072,heure:.09,choc:.06,pile:.075,sable:.065,carte:.06,film:.06,guide:.06,feu:.07,fer:.055,bandana:.1}[Ae]||.09),Ue=["mug","sable","sel","mix","pile","fer"].includes(Ae),de=E()*.014;V(Ee,be,5e-4,Q*.49,ie,Q*.95,"tablette",-Nn);for(let ke=0;ke<$;ke++){if($>2&&ke!==0&&E()<.052&&!fe)continue;let Pe=be+(ke-($-1)*.5)*(ie/$),Be=Me,he=Ae==="choc"&&Me===6&&ke===0||Ae==="heure"&&Me===2&&ke===1;Me===6&&!he&&(Be=4),Ae==="heure"&&Me===2&&!he&&(Be=ke%2);let ee=he?Ae==="heure"?.278:.336:Ce-E()*.013-de;if(te(It(Ee,Pe,.001,ee,0,(E()-.5)*.11),Ae,Be),Ae==="sel"&&Be===4){let _e=new G(Pe,.137,ee-.03).applyMatrix4(Ee);s(w,"chips0",_e.x,_e.y,_e.z,.178,.276,.178)}if(Ue&&E()>.13){let _e=ee-.122;te(It(Ee,Pe,.001,_e,0,(E()-.5)*.15),Ae,Be)}if(he){let _e=new G(Pe,Ae==="heure"?.107:.095,ee).applyMatrix4(Ee);s(w,Ae==="heure"?"souvenir2":"souvenir1",_e.x,_e.y,_e.z,Ae==="heure"?.146:.119,.222,.177)}}if((Ae==="carte"||Ae==="choc"||Ae==="guide")&&(D(Ee,be,.017,Q-.029,ie-.011,.036,.009,N),D(Ee,be,.036,Q-.029,ie-.011,.003,.009,F)),fe){let ke=Ae==="choc"?.255:Ae==="sel"||Ae==="pile"||Ae==="mug"?.293:.166,Pe=Ae==="carte"||Ae==="guide"?.103:.067;D(Ee,be,Pe/2,Q-ke,ie-.006,Pe,.007,P),D(Ee,be,Pe,Q-ke,ie-.006,.003,.009,F);for(let Be of[-1,1])D(Ee,be+Be*(ie-.005)/2,.023,Q-ke*.52,.003,.046,ke*.944,P)}let z=be+ie*.041;D(Ee,z,-.014,Q+.009,.087,.033,.004,P),V(Ee,z,-.014,Q+.0115,.081,.028,"prix"+(Ae==="sel"&&Me===4&&window.BKchips?.atlas?12:yy[Ae])),Ie>0&&j<1.131&&(D(Ee,be-ie*.5,.014,Q*.57,.003,.026,Q*.82,P),D(Ee,be-ie*.5,.01,Q-.004,.013,.023,.005,F))}}D(C,0,.048,0,.825,.096,2.38,N),D(C,0,.62,0,.035,1.15,1.746,N);for(let q of[-1,1]){D(C,0,.627,q*.875,.832,1.145,.021,P);for(let H of[-.395,.395])D(C,H,.627,q*.875,.027,1.165,.032,N)}let se={p:"sel",g:"mix",t:"choc",a:"pile",b:"sable",c:"carte",m:"mug",h:"heure",f:"film",v:"guide",k:"feu",d:"fer",n:"bandana"};function ye(q,H,W,j,re){let fe=It(C,Math.sin(q)*H,0,Math.cos(q)*H,0,q),Ee=[.126,.386,.642,.895,1.132];for(let Q=0;Q<5;Q++){let ie=re[Q].split(" ").map(Ie=>[se[Ie[0]],Number(Ie[1])]);Y(fe,W,j,Ee[Q],ie,Q===4)}for(let Q of[-1,1]){let ie=Q*(W/2-.022);D(fe,ie,.647,.011,.029,1.119,.024,P);for(let Ie=0;Ie<4;Ie++)V(fe,ie,.246+Ie*.25,.024,.022,.201,"ajours")}}n?(ye(-Nn,.022,1.736,.408,["d0 d1 d2 d0 d1","n0 n1 d2 n1 n0","f0 f1 v0 v1 v2","m1 m0 m2 k0 m0","c0 c1 h2 c2 c4"]),ye(Nn,.022,1.736,.408,["d2 d0 d1 d2 d0","n1 n0 n1 n0 n1","f1 k0 f0 k0","v2 m2 v0 m1 v1","m2 m1 v1 c3 c4"]),ye(ir,.889,.85,.331,["d0 d1","n0 n1","f0 f1 k0","v0 v1 v2","c2 c1 c4"])):(ye(Nn,.022,1.736,.408,["b1 b3 b2 b3 b1 b0","p3 p4 p1 p4 p1","g1 g0 g2 g3 g1 g2","p2 p1 p0 p2 p1","t6 t1 a0 a4 t2 t3"]),ye(-Nn,.022,1.736,.408,["b0 b2 b1 b3 b2","g2 g1 g0 g3 g0 g1","b1 b0 b3 b2 b0","p1 p2 p3 p1 p2","p4 p1 b0 p0 b3"]),ye(ir,.889,.85,.331,["b3 b0 b2","t5 t4 t2","g3 g0 g2","t1 t2 t3","p4 p4"]));for(let q of[-.83,0,.83])o(w,0,q,2.18,2.32);y.finir(w,t.carton),n&&S.finir(w,t.inox)}function xp(i){let{map:e,rects:t}=xy(),n=vy(t),r=(o,a)=>new qt({map:e,vertexColors:!0,roughness:o,metalness:a,envMapIntensity:.46}),s={carton:r(.58,.035),inox:r(.26,.64)};mp(i,n,s,!1),mp(i,n,s,!0)}function vp({reel:i,serie:e}){let t=[["NUIT","EAU PLATE","#1d2a6b","#f1f8fe","#2b5bff","tours"],["DISTANT","TH\xC9 FROID","#a8431f","#ffe3a6","#7c1b14","levres"],["CLASH","AGRUMES QUI PIQUENT","#f1a916","#17131a","#da080a","griffes"],["BULLE","EAU GAZEUSE","#0b5c66","#e2fbff","#c4d6db","oeil"],["AM\xC8RE","LIMONADE","#efcb4d","#17131a","#17131a","coeur"],["EMBROUILLE","JUS DE RAISIN","#571234","#f5e3bc","#271c29","des"],["DISCORDE","JUS DE POMME","#80a436","#fff8c6","#17131a","cerises"],["BONNE POIRE","NECTAR","#77411a","#fff2c3","#e3b13e","sucette"]],n=Wt(1024,1024),r=n.getContext("2d");for(let[a,[l,c,f,u,h,d]]of t.entries()){r.save(),r.translate(a%4*256,Math.floor(a/4)*512);let p=a===0||a===4,x=a===0||a===3,m=p?"#b4d2df":a===6?"#cc9334":a===7?"#d8ae5b":f;r.fillStyle=m,r.fillRect(0,0,256,512);let g=r.createLinearGradient(0,0,256,0);[0,.15,.23,.27,.39,.45,.53,.6,.77,.89,1].forEach((v,y)=>g.addColorStop(v,y%2?"#ffffff54":"#001a3035")),r.fillStyle=g,r.fillRect(0,0,256,512);for(let v=0;v<52;v++)r.fillStyle=v%4?"#ffffff46":"#16233533",r.fillRect(89*v%256,58+147*v%440,1+v%3*.65,7+v%4*19);r.fillStyle=h,r.fillRect(0,0,256,46);for(let v=0;v<256;v+=5)r.fillStyle="#fff5",r.fillRect(v,3,1,32),r.fillStyle="#131b2744",r.fillRect(v+2,3,1,32);r.fillStyle="#160f1166",r.fillRect(0,39,256,4),r.fillStyle="#fff7",r.fillRect(0,48,256,3),r.fillStyle="#f8fbf62b",r.fillRect(0,55,256,18),r.fillStyle="#14203465",r.fillRect(0,46,256,4),r.fillStyle="#fffee729";for(let v=0;v<20;v++)r.fillRect(v*13,8,2,38);for(let v=0;v<4;v++)r.fillStyle="#ffffff45",r.fillRect(0,392+v*22,256,4),r.fillStyle="#08121738",r.fillRect(0,398+v*22,256,6);r.fillStyle="#ffffff69",r.fillRect(0,94,256,6),r.fillRect(0,124,256,2);let _=a>=5,b=a===2||a===4,M=_?360:b?388:330,T=_?145:b?178:161;r.fillStyle=u,r.fillRect(0,T,256,M-T),r.fillStyle=f,r.fillRect(0,T+4,256,4),r.fillRect(0,M-8,256,4),r.textAlign="center",_?(r.font="700 42px BK",r.fillText(l,128,197,102),yt(r,d,76,205,104,97),r.fillStyle=f,r.fillRect(0,309,256,35),r.fillStyle=u,r.font="700 22px BK",r.fillText(c,128,335,97)):b?(r.font="700 58px BK",r.fillText(l,128,237,98),yt(r,d,72,246,112,89),r.font="700 22px BK",r.fillText(c,128,366,93)):(yt(r,d,65,171,126,69),r.font="700 54px BK",r.fillText(l,128,284,99),r.font="700 21px BK",r.fillText(c,128,311,97)),r.fillStyle=f,r.font="500 15px Code",r.fillText("50 cl",215,244,42);for(let v=188;v<238;v+=2)r.fillRect(v,251,v%4*.33+.36,37);for(let v=0;v<7;v++)r.fillRect(23,244+v*9,38-v%2*7,2);r.fillStyle="#10192661",r.fillRect(0,489,256,23),r.restore()}let s=new qt({map:cn(n,{aniso:4}),roughness:.27,metalness:.18,envMapIntensity:.97,vertexColors:!0}),o=t.map((a,l)=>{let c=[.218,.198,.232,.218,.232,.195,.181,.181][l],f=l===2||l===4?[[.001,0],[.035,.014],[.039,.06],[.037,.53],[.031,.64],[.015,.775],[.014,.91],[.017,.925],[.017,.97],[.001,.97]]:l>=5?[[.001,0],[.041,.018],[.044,.077],[.044,.685],[.041,.75],[.024,.826],[.023,.9],[.026,.916],[.026,.986],[.001,1]]:[[.001,0],[.038,.014],[.041,.068],[.039,.72],[.038,.756],[.018,.851],[.016,.9],[.019,.91],[.019,.99],[.001,1]],u=l===2||l===4,h=l>=5,d=u?.015:h?.023:.016,p=d+.003,x=u?[[.035,.575],[.03,.638],[.024,.683],[.017,.729]]:h?[[.043,.731],[.041,.758],[.033,.795],[.025,.822]]:[[.039,.734],[.038,.763],[.034,.791],[.024,.824]],m=[...f.slice(0,4),...x,[d,.855],[d,.888],[p,.898],[p,.91],[d,.916],[p,.924],[p,.982],[p-.002,.995],[.001,1]];function g(M,T=1){let v=M>6?m:f,y=new Kt(v.map(([E,w])=>new Ne(E*(w<.85?.87:.92),c*w)),M),S=y.attributes.uv,A=new Float32Array(S.count*3);for(let E=0;E<S.count;E++){let w=v[E%v.length][1],C=T*(w<.025?.48:1);A.fill(C,3*E,3*E+3),S.setXY(E,(l%4+.004+S.getX(E)*.992)/4,1-(Math.floor(l/4)+.003+(1-w)*.994)/2)}return y.setAttribute("color",new Rt(A,3)),y}let _=g(5,.42).rotateY(.41).translate(.013,0,.089),b=Dn([g(13),_]);return b.userData.loin=g(5),b});return(a,l,c,f,u)=>e(a,o[u],s,l,c,f,1,1,1,0,Math.PI+(i()-.5)*.238)}var Iu={x:2.196,y:2.134,z:-6.392,yaw:2.13,pitch:-.335};function Sy(i,{groupe:e,b:t,tube:n,serie:r,sphere:s,mesh:o,cible:a,joint:l,black:c,metal:f,acier:u,alum:h,chrome:d,blanc:p,red:x}){let{x:m,y:g,z:_,yaw:b,pitch:M}=Iu;t(i,u,0,.147,-.129,.066,.247,.035);for(let y of[-.023,.023])t(i,f,y,.15,-.148,.008,.204,.008);t(i,c,0,.247,-.015,.181,.009,.071),t(i,f,0,.262,-.037,.184,.023,.227),t(i,u,0,.243,.027,.184,.045,.016),t(i,l,0,.243,-.057,.184,.043,.018);for(let y of[-.067,.067])n(i,d,y,.239,.037,.007,.006,"z"),t(i,c,y,.239,.041,.002,.009,.002,0,0,.72),n(i,u,y,.275,-.073,.008,.008);n(i,h,.006,.283,.046,.048,.022),n(i,f,.006,.301,.046,.038,.019),r(i,s,u,.006,.322,.046,.035,.034,.035),n(i,d,.006,.316,.046,.012,.085,"x");let T=e(m,g,_);T.rotation.set(-M,b-Math.PI,0,"YXZ"),n(T,h,0,0,-.091,.066,.136,"z"),n(T,p,0,0,-.077,.067,.098,"z"),n(T,u,0,0,-.154,.061,.018,"z"),n(T,c,0,0,-.019,.062,.015,"z"),n(T,d,0,0,-.016,.036,.009,"z"),n(T,l,0,0,-.01,.032,.011,"z"),n(T,f,0,0,-.006,.026,.008,"z"),r(T,s,c,0,0,-.004,.022,.022,.004),r(T,s,d,-.009,.008,-.001,.004,.004,.0015);for(let y=0;y<8;y++){let S=y*Math.PI/4;n(T,y===6?x:u,Math.cos(S)*.047,Math.sin(S)*.047,-.011,.005,.003,"z")}n(T,l,0,0,-.17,.014,.025,"z");let v=new In([[-.038,.414,-.032],[-.045,.425,-.128],[0,.381,-.18],[0,.28,-.163],[0,.176,-.157],[0,.094,-.158],[-.05,.013,-.179],[-.107,-.116,-.124],[-.105,-.134,-.088]].map(y=>new G(...y)));o(i,new Pn(v,35,.006,7),c,0,0,0);for(let y of[.094,.21])t(i,l,0,y,-.149,.074,.013,.031);a(T,"cam04",0,0,-.073,.161,.161,.179)}function by(i,{b:e,pl:t,mesh:n,tube:r,metal:s,black:o,acier:a,chrome:l,joint:c,ombre:f}){let u=1.044-i.position.y,h=-.326;t(i,f,h,u+.004,-.043,.39,.33,-Math.PI/2),e(i,o,h,u+.005,-.043,.164,.012,.123),e(i,a,h,u+.015,-.043,.156,.013,.117);for(let p of[-.058,.058])for(let x of[-.084,-.002])r(i,l,h+p,u+.023,x,.006,.005),e(i,s,h+p,u+.026,x,.002,.001,.008,0,.7);r(i,s,h,u+.04,-.076,.03,.04),r(i,a,h,u/2,-.076,.021,-u-.044),r(i,s,h,0,-.076,.029,.103),r(i,l,h,.052,-.076,.023,.005);for(let p of[u+.085,-.36,-.069])r(i,c,h,p,-.076,.025,.02);e(i,s,-.282,0,-.109,.112,.049,.036,0,.644),e(i,a,-.119,0,-.142,.238,.047,.03);for(let p of[-.238,0])r(i,c,p,0,-.142,.027,.077),r(i,l,p,.039,-.142,.016,.005);e(i,s,0,0,-.12,.048,.057,.058),e(i,a,0,0,-.096,.133,.133,.016);for(let p of[-.05,.05])for(let x of[-.05,.05])r(i,s,p,x,-.106,.006,.005,"z");for(let p=0;p<20;p++)e(i,c,(p-9.5)*.021,.116,-.09,.013,.021,.003);let d=new In([[-.094,-.126,-.088],[-.139,-.161,-.14],[-.246,-.136,-.147],[h,-.069,-.101],[h,-.36,-.101],[h,u+.085,-.101],[h+.033,u+.054,-.082],[h+.039,u+.02,-.041]].map(p=>new G(...p)));n(i,new Pn(d,27,.005,6),o,0,0,0),r(i,c,h+.039,u+.022,-.041,.014,.006)}async function yp(i,e){let{groupe:t,b:n,pl:r,metal:s,black:o,acier:a,tube:l,cible:c,lit:f}=i,u=(C,N,P,F,I,D)=>{let V=t(C,N,P,F),O=I*9/16;return n(V,o,0,0,-.015,I+.058,O+.066,.066),n(V,s,0,0,-.06,I*.66,O*.72,.058),n(V,a,0,-O/2-.022,.019,.066,.006,.003),c(V,D,0,0,.022,I+.058,O+.066,.045),V},h=u(-3.74,2.38,-.55,Math.PI-.46,1.63,"tele");for(let C of[-.32,.32])l(h,s,C,.797,-.091,.021,.62);let d=t(-3.43,3.062,-7.31,.46);d.scale.setScalar(.82);let{joint:p,rouge:x,alum:m,sign:g}=i,_=t(0,0,0,0,d);_.rotation.x=.138,n(_,s,0,0,-.218,.976,.687,.418),n(_,o,0,0,-.017,.966,.663,.048),n(_,p,-.069,.013,.008,.794,.604,.032),n(_,a,-.069,.013,.021,.748,.567,.009),n(_,s,-.069,.013,.028,.74,.558,.009),n(_,o,.402,-.047,.015,.128,.471,.014);for(let C=0;C<19;C++)n(_,s,.401,-.243+C*.012,.025,.104,.005,.009);for(let C of[.216,.11])l(_,a,.398,C,.021,.043,.019,"z"),l(_,s,.398,C,.037,.035,.021,"z"),n(_,m,.403,C+.015,.049,.004,.021,.004);n(_,x,.378,-.012,.025,.016,.009,.008),r(_,g("BK    /    ARCHIVES","#efe8d8","#1e2022",1,5),-.066,-.306,.015,.202,.036);let b=t(-.069,.013,.036,0,_);c(_,"retro",0,0,.032,.986,.684,.044),n(_,p,0,-.354,-.211,1.019,.025,.493);for(let C of[-.501,.501])n(_,a,C,-.18,-.22,.014,.366,.076),l(_,s,C,0,-.22,.046,.054,"x"),n(d,s,C,.177,-.216,.026,.354,.058);n(d,a,0,.349,-.216,1.04,.047,.067),l(d,s,0,.431,-.216,.051,.163),n(d,s,0,.494,-.216,.308,.026,.204);let M=.75,T=u(2.305,1.777,-6.437,-1.6,M,"cam04");by(T,i),Sy(T,i);let v=new jn,y=new tt,S=null,A=null;async function E(C,N,P,F){let I=await e(P),D=document.createElement("video");D.muted=!0,D.playsInline=!0,D.preload="none",D.loop=!0;let V=new To(D);V.colorSpace=Bt;let O=f(16777215,F,I),k=P==="retro",B=k?N*.75:N*9/16;k&&(O.customProgramCacheKey=()=>"bk-tube09",O.onBeforeCompile=q=>q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",`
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
   `)),r(C,O,0,0,.02,N,B);let K=q=>{O.map!==q&&(O.map=q,O.needsUpdate=!0)};D.onplaying=()=>K(V),D.onerror=()=>{K(I),D.dataset.blocked="1"},C.updateWorldMatrix(!0,!1);let te=new G(0,0,1).transformDirection(C.matrixWorld),Y=new G,se=new G().setFromMatrixPosition(C.matrixWorld),ye=new Yt(new G(-N/2,-B/2,.019),new G(N/2,B/2,.021)).applyMatrix4(C.matrixWorld);return{v:D,maj(q,H,W){let j=v.intersectsBox(ye)&&Y.subVectors(q.position,se).dot(te)>.12;if(H||W||!j){D.paused||D.pause(),W&&K(I);return}if(D.ended&&(D.currentTime=0),!(!D.paused||D.dataset.blocked)){if(!D.hasAttribute("src")){if(k&&location.protocol==="file:"&&!window.BKretro){!A&&typeof window.script=="function"&&(A=window.script("visite/retro").catch(()=>null));return}location.protocol==="file:"&&!window.BKtele&&!S&&typeof window.script=="function"&&(S=window.script("visite/tele").catch(()=>null));let re=location.protocol==="file:"?k?window.BKretro:window.BKtele?.[P+".mp4"]:"media/films/"+P+".mp4";if(!re)return;D.src=re,D.dataset.film=P}D.play().catch(re=>{re.name!=="AbortError"&&(D.dataset.blocked="1")})}}}}let w=await Promise.all([E(h,1.63,"kiosque",1.35),E(T,M,"surveillance",1.12),E(b,.73,"retro",1.34)]);return{videos:w.map(C=>C.v),maj(C,N,P,F){C.updateMatrixWorld(),v.setFromProjectionMatrix(y.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));for(let I of w)I.maj(C,P,F)}}}var Rn=Math.PI,$s=Rn/2,Lu=(i,e,t)=>{let n=new rt;return n.setAttribute("position",new We(i,3)),t&&n.setAttribute("uv",new We(t,2)),n.setIndex(e),n.computeVertexNormals(),n};function _p(i=33,e=10){let t=[],n=[],r=[];for(let s=0;s<i;s++){let o=2*s/(i-1)-1,a=Math.abs(o),l=.212*o,c=-.012-.052*a**1.45-.004*a**6,f=-.016*a**2,u=.0075+.0115*a**2.2,h=.0125-.002*a;for(let d=0;d<e;d++){let p=2*Rn*d/e;t.push(l,c+h*Math.sin(p),-(f+u*Math.cos(p))),r.push(o*2,d/e*.4)}if(s<i-1)for(let d=0;d<e;d++){let p=s*e+d,x=s*e+(d+1)%e;n.push(p,p+e,x,x,p+e,x+e)}}for(let[s,o]of[[0,1],[(i-1)*e,-1]])for(let a=1;a<e-1;a++)o>0?n.push(s,s+a,s+a+1):n.push(s,s+a+1,s+a);return Lu(t,n,r)}var Ty=[[.08,.047,.05,.004],[.03,.048,.051,.007],[.004,.058,.055,.01],[-.018,.088,.058,.012],[-.036,.124,.063,.012],[-.06,.15,.07,.01],[-.1,.156,.08,.006],[-.15,.152,.09,.002],[-.205,.146,.095,0],[-.26,.136,.09,.002],[-.32,.124,.083,.004],[-.37,.119,.08,.006],[-.42,.128,.086,.008],[-.48,.146,.097,.01],[-.56,.164,.108,.014],[-.64,.17,.112,.016]];function Ey(i,e){let t=[];for(let n=0;n<=(i.length-1)*e;n++){let r=n/e,s=Math.min(Math.floor(r),i.length-2),o=r-s,a=[i[Math.max(s-1,0)],i[s],i[s+1],i[Math.min(s+2,i.length-1)]];t.push(i[0].map((l,c)=>.5*(2*a[1][c]+(a[2][c]-a[0][c])*o+(2*a[0][c]-5*a[1][c]+4*a[2][c]-a[3][c])*o*o+(-a[0][c]+3*a[1][c]-3*a[2][c]+a[3][c])*o**3)))}return t}function wy(i=.003,e=3,t=44){let n=Ey(Ty,e),r=[],s=[],o=[],a=(p,x,m,g,_=1)=>{for(let b=0;b<t;b++){let M=2*Rn*b/t,T=Math.cos(M),v=Math.sin(M),y=.88,S=(x*_-i)*Math.sign(T)*Math.abs(T)**y,A=g-(m*_-i)*Math.sign(v)*Math.abs(v)**y;if(v>0){let E=0;for(let w of[-.068,.068]){let C=(p+.188)/(p>-.188?.05:.04);E+=Math.exp(-(((S-w)/.05)**2)-C*C)}A-=.04*E*Math.min(1,v*2.2)}r.push(S,p,-A),o.push(b/t*3,p*3)}};for(let[p,x,m,g]of n)a(p,x,m,g);let[l,c,f,u]=n.at(-1);a(l-.012,c,f,u,.965),a(l-.018,c,f,u,.86);let h=n.length+2;for(let p=0;p<h-1;p++)for(let x=0;x<t;x++){let m=p*t+x,g=p*t+(x+1)%t;s.push(m,m+t,g,g,m+t,g+t)}let d=r.length/3;r.push(0,l-.018,-u),o.push(0,0);for(let p=0;p<t;p++)s.push(d,(h-1)*t+(p+1)%t,(h-1)*t+p);return Lu(r,s,o)}function Pu({l:i,p:e,h:t,haut:n,cote:r,encolure:s,graine:o=1}){let a=o*7919,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=[l()*6,l()*6,l()*6,l()*6],f=56,u=[],h=[],d=[],p=[],x=[],m=[];for(let E=0;E<=4;E++){let w=-$s+E*Rn/4*.95;u.push([Math.cos(w),.25+.25*Math.sin(w)])}for(let E=0;E<=4;E++){let w=-$s*.92+E*(Rn*.96)/4;u.push([Math.cos(w)*1.02,.75+.25*Math.sin(w)])}let g=t*.27,_=.03,b=(E,w,C,N)=>{h.push(E,w,C);let P=r==="dos"?-E:E,F=n-(C+e/2);d.push(P+.5,F+.8),m.push(P,F+.2191);let I=Math.max(0,Math.hypot(P,(F-s.y)*1.05)-s.r);p.push(Math.round(255*Math.max(.32,Math.min(1,N))),255,r==="dos"?0:255,Math.round(255*Math.min(1,I/.051)))},M=E=>{let w=i/2-_,C=e/2-_,N=4*(w+C)+2*Rn*_,P=(E%1+1)%1*N;for(let[F,I,D,V,O,k]of[[2*C,w+_,-C,1,0,0],[Rn/2*_,w,C,0,0,1],[2*w,w,C+_,0,1,2],[Rn/2*_,-w,C,0,0,3],[2*C,-w-_,C,-1,0,4],[Rn/2*_,-w,-C,0,0,5],[2*w,-w,-C-_,0,-1,6],[Rn/2*_,w,-C,0,0,7]]){if(P<=F+1e-9){let B=P/F;if(k===0)return[I,D+2*C*B,1,0];if(k===2)return[I-2*w*B,D,0,1];if(k===4)return[I,D-2*C*B,-1,0];if(k===6)return[I+2*w*B,D,0,-1];let K={1:0,3:$s,5:Rn,7:-$s}[k]+B*$s;return[I+_*Math.cos(K),D+_*Math.sin(K),Math.cos(K),Math.sin(K)]}P-=F}return[i/2,0,1,0]},T=(E,w)=>.0022*Math.sin(26*E+9*w+c[0])+.0014*Math.sin(61*E-17*w+c[1])+.0011*Math.sin(23*w+c[2]);for(let E=0;E<f;E++){let[w,C,N,P]=M(E/f),F=1+.1*Math.sin(E/f*4*Rn+c[3]);u.forEach(([I,D],V)=>{let O=g*(I-1)*F,k=T(w,C);b(w+N*O+N*.0016*Math.sin(E*1.7+c[1]),t*D+(V>4?k:k*.3),C+P*O,V===4||V===5?.42:V<3?.45+.1*V:.8+.05*(V-6))})}let v=u.length;for(let E=0;E<f;E++)for(let w=0;w<v-1;w++){let C=E*v+w,N=(E+1)%f*v+w;x.push(C,C+1,N,N,C+1,N+1)}let y=h.length/3,S=7;for(let E=1;E<=S;E++){let w=1-E/S;for(let C=0;C<f;C++){let[N,P,F,I]=M(C/f),D=(N-F*g)*w,V=(P-I*g)*w,O=T(D,V);b(D,t*(.995+.045*(1-w*w))+O,V,.98)}}for(let E=0;E<f;E++){let w=E*v+v-1,C=(E+1)%f*v+v-1,N=y+E,P=y+(E+1)%f;x.push(w,N,C,C,N,P)}for(let E=0;E<S-1;E++)for(let w=0;w<f;w++){let C=y+E*f+w,N=y+E*f+(w+1)%f;x.push(C,C+f,N,N,C+f,N+f)}let A=new rt;return Object.assign(A.userData,{l:i,p:e,h:t}),A.setAttribute("position",new We(h,3)),A.setAttribute("uv",new We(d,2)),A.setAttribute("plan",new We(m,2)),A.setAttribute("color",new Rt(new Uint8Array(p),4,!0)),A.setIndex(x),A.computeVertexNormals(),A}function Ay(i,e,t){let s=[],o=[];for(let a=0;a<30;a++){let l=2*Rn*a/30;for(let c=0;c<6;c++){let f=2*Rn*c/6;s.push((i+t*Math.cos(f))*Math.cos(l),t*.62*Math.sin(f),(e+t*Math.cos(f))*Math.sin(l))}}for(let a=0;a<30;a++)for(let l=0;l<6;l++){let c=a*6+l,f=(a+1)%30*6+l,u=a*6+(l+1)%6,h=(a+1)%30*6+(l+1)%6;o.push(c,u,f,f,u,h)}return Lu(s,o)}async function Mp(i,{atelier:e,produits:t,models:n,travee:r,base:s,rail:o}){let{groupe:a,b:l,pl:c,mesh:f,serie:u,tube:h,curve:d,chrome:p,acier:x,metal:m,joint:g,ombre:_,print:b,lit:M,std:T,reel:v}=i,y=b(256,64,(W,j,re)=>{W.fillStyle="#8a4f2a",W.fillRect(0,0,j,re);for(let fe=0;fe<130;fe++)W.fillStyle=fe%3?"#4b230f38":"#e0a06a2e",W.fillRect(0,v()*re,j,.6+v()*2.2)});y.wrapS=y.wrapT=ln;let S=T(16777215,.36,.04,{map:y,envMapIntensity:.8}),A=T(1512730,.5,.1),E=T(1315351,.62,.06,{envMapIntensity:.7}),w=T(13211982,.28,.85),C=_p(),N=_p(13,6);C.userData.loin=N;let P=[],F=new Map,I=new In([[-.019,.15,0],[-.0215,.166,0],[-.012,.183,0],[.004,.1865,0],[.0185,.177,0],[.0215,.16,0],[.012,.143,0],[.001,.128,0],[0,.1,0],[0,.012,0]].map(W=>new G(...W))),D=new Pn(I,34,.0022,7,!1);D.userData.loin=new Pn(I,12,.0024,4,!1);let V=.1865-.0022,O=b(512,320,(W,j,re)=>{W.fillStyle="#f3ead8",W.fillRect(0,0,j,re),W.fillStyle="#121014",W.fillRect(0,0,j,10),W.fillRect(0,re-10,j,10)});for(let W=0;W<t.length;W++){let j=t[W],re=(W-(t.length-1)/2)*r,fe=n[W],Ee=fe.children[0],Q=Ee.geometry.userData.tete,ie=fe.scale.x,Ie=Sc(j.modele)==="deb",[Ae,Me,be]=Q.centre,$=a(re,0,o.z,0,e),Ce=(await Hs(j.modele)).map,Ue=ea(j.modele,Ce),de={value:new Nt},z=Ue.onBeforeCompile;Ue.customProgramCacheKey=()=>"coton16-pend-"+j.modele,Ue.onBeforeCompile=(Pe,Be)=>{z(Pe,Be),Pe.uniforms.retard=de,Pe.vertexShader=`uniform vec4 retard;
`+Pe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    {float ch=clamp((${(Q.taille[1]/2-.05).toFixed(4)}-position.y)/${Q.taille[1].toFixed(4)},0.,1.),c2=ch*ch;
     float bras=smoothstep(.17,.30,abs(position.x));
     transformed.x+=retard.x*c2;transformed.z+=retard.y*(c2+bras*.35)+retard.w*sin(position.x*9.+ch*5.)*c2;
     float a=retard.z*c2,co=cos(a),si=sin(a);transformed.xz=mat2(co,-si,si,co)*transformed.xz;}`)},Ee.material=Ue,Ee.frustumCulled=!0;let ke=j.pose==="dos"?Rn:0;if(Ie){let Pe=s+.86,Be=new _t;Be.position.set(0,Pe,.1),Be.rotation.y=.16,$.add(Be);let he=f(Be,wy(),E,0,0,0,ie,ie,ie);he.name="buste",fe.position.set(Ae*ie,Me*ie,be*ie),fe.rotation.y=0,Be.add(fe);for(let U of[-1,1]){let R=new _t;R.position.set(U*.14*ie,-.062*ie,-.01*ie),R.rotation.z=U*(Rn/2-.55)*-1+(U>0?Rn:-Rn)*0,Be.add(R),f(R,i.sphere,E,0,0,0,.0445*ie,.05*ie,.0445*ie),f(R,i.rond,E,0,.02*ie,0,.0405*ie,.045*ie,.0405*ie),f(R,i.rond,S,0,.0445*ie,0,.0375*ie,.006*ie,.0375*ie),f(R,i.sphere,w,0,.0485*ie,0,.007*ie,.004*ie,.007*ie)}let ee=(U,R,J,ge,ce=-.006)=>f(Be,i.rond,U,0,R*ie,ce*ie,J*ie,ge*ie,J*ie);ee(S,.0885,.0485,.018),ee(w,.0985,.05,.004);let _e=f(Be,i.sphere,S,0,.128*ie,-.006*ie,.021*ie,.026*ie,.021*ie);ee(w,.1045,.012,.01);let Re=Pe-.66*ie-s;f(Be,i.rond,w,0,-.66*ie-Re/2,-.016*ie,.0125,Re,.0125),f(Be,i.rond,A,0,s-Pe+.014,-.016*ie,.155,.024,.155),f(Be,i.rond,w,0,s-Pe+.028,-.016*ie,.15,.004,.15),P.push({id:j.id,g:Be,axe:Be.rotation.y,retard:de,u:re,buste:!0,etat:new Float32Array(10),phase:W*2.1}),F.set(j.id,{x:re,y:Pe})}else{let Be=o.y+.004;h($,p,0,Be,.235/2-.02,.0095,.235+.04,"z"),u($,i.sphere,p,0,Be,.235+.004,.0135,.0135,.0135),l($,p,0,o.y,0,.034,.058,.052);let he=new _t;he.position.set(0,Be+.0095,.235-.036),$.add(he);let ee=new _t;ee.position.y=-V*ie,ee.rotation.y=ke,he.add(ee),f(ee,D,p,0,0,0,ie,ie,ie),f(ee,C,S,0,0,0,ie,ie,ie).name="cintre",fe.position.set(Ae*ie,Me*ie,be*ie),fe.rotation.y=0,ee.add(fe),f(ee,i.rond,A,0,.02*ie,0,.0085*ie,.02*ie,.0085*ie),P.push({id:j.id,g:he,axe:0,retard:de,u:re,etat:new Float32Array(10),phase:W*2.1}),F.set(j.id,{x:re,y:Be});let _e=await Hs(j.modele);for(let Re=1;Re<=2;Re++){let U=a(0,Be+.0095-V*ie,.19899999999999998-Re*.07,ke+(v()-.5)*.09,$);u(U,D,p,0,0,0,ie,ie,ie),u(U,C,S,0,0,0,ie,ie,ie),u(U,Ee.geometry,_e,Ae*ie,Me*ie,be*ie*.34,ie*.995,ie,ie*.34)}}}let k=_c(window.BKvetements.loin),B=_c(window.BKvetements.debLoin),K=1.16,te={};for(let W of t)te[W.modele]=await Hs(W.modele);let Y=(W,j,re)=>{let fe=Sc(j)==="deb"?B:k,Ee=fe.userData.tete,Q=a(W,o.y+.022-V*K,o.z,re*$s+(v()-.5)*.15,e);Q.rotation.z=(v()-.5)*.03,u(Q,D,p,0,0,0,K,K,K,0,0),u(Q,C,S,0,0,0,K,K,K),u(Q,fe,te[j],Ee.centre[0]*K,Ee.centre[1]*K,Ee.centre[2]*K*.3,K,K,K*.3)},se=t.length*r/2;for(let W=0;W<=t.length;W++){let j=(W-t.length/2)*r,re=W===0||W===t.length,fe=4;for(let Ee of[-1,1])if(!(W===0&&Ee<0||W===t.length&&Ee>0))for(let Q=0;Q<fe;Q++)Y(j+Ee*(.085+Q*.066+v()*.008),t[Ee>0?W:W-1].modele,Ee>0?1:-1)}let ye=1.16,q={"tee-blanc":[1,2,3].map(W=>Pu({l:.262*ye,p:.335*ye,h:.034,haut:-.062,cote:"devant",encolure:{y:-.04,r:.075},graine:W})),"tee-noir":[4,5,6].map(W=>Pu({l:.3*ye,p:.335*ye,h:.034,haut:-.062,cote:"dos",encolure:{y:-.03,r:.075},graine:W})),"deb-blanc":[7,8].map(W=>Pu({l:.215*ye,p:.25*ye,h:.026,haut:-.075,cote:"devant",encolure:{y:-.06,r:.055},graine:W}))},H={};for(let W in q)H[W]=await Hs(W);return{actifs:P,tas:q,matieres:H,encolurePliee:Ay,cache:F,bois:S,laiton:w,cintreGeo:C,crochet:D}}function Sp(i,e){let t=new G,n=new G,r=new G,s=!1,o=0,a=0,l=new Map(i.actifs.map(u=>[u.id,u])),c=matchMedia("(prefers-reduced-motion: reduce)");return{get nombre(){return i.actifs.length},pousser:(u,h=0,d=0,p=0)=>{let x=l.get(u);if(!x||c.matches)return;let m=x.etat;m[1]+=h,m[3]+=d,m[5]+=p,o=1},etat:()=>i.actifs.map(u=>[u.id,...u.etat].map(h=>typeof h=="number"?+h.toFixed(4):h)),charger:()=>Promise.resolve(i.actifs.length),avancer(u,h,d,p){let x=p?0:1;o+=(x-o)*Math.min(1,u*3),a+=u,d.getWorldPosition(t);let m=s?n.subVectors(t,n).divideScalar(Math.max(u,.001)):n.set(0,0,0),g=m.x,_=m.z,b=Math.hypot(g,_);n.copy(t),s=!0;for(let M of i.actifs){let T=M.etat,v=Math.min(6,Math.ceil(u/.012)),y=u/v;M.g.getWorldPosition(r);let S=Math.hypot(r.x-t.x,r.z-t.z),A=Math.max(0,1-S/2.1)**2,E=b>4?0:1,w=x*(.1*Math.sin(h*.43+M.phase)*Math.sin(h*.19+M.phase*2)+.05*Math.sin(h*1.13+M.phase*3)),C=E*A*_*1.7,N=E*A*(g*1.2+Math.abs(_)*.5)+w*.35,P=E*A*_*3.4+w*1.1;for(let I=0;I<v;I++)T[1]+=y*(C-21*T[0]-1.5*T[1]),T[0]+=y*T[1],T[3]+=y*(N-19*T[2]-1.7*T[3]),T[2]+=y*T[3],T[5]+=y*(P-5.2*T[4]-1.05*T[5]),T[4]+=y*T[5],T[7]+=y*(-(T[6]+T[0]*.3)*62-T[7]*4.6),T[6]+=y*T[7],T[9]+=y*(-(T[8]+T[2]*.34)*54-T[9]*4.2),T[8]+=y*T[9];let F=(I,D)=>D*Math.tanh(I/D);M.buste?M.g.rotation.y=M.axe+F(T[4]*.1,.05):M.g.rotation.set(F(-T[2],.22),M.axe+F(T[4],.42),F(T[0],.2),"YXZ"),M.retard.value.set(F(T[6]*(M.buste?.35:.9),.09),F(T[8]*(M.buste?.5:1),.1),F(-T[5]*(M.buste?.03:.085),.22),F(T[9]*.02+w*.012,.014))}}}}var yi=class extends Zt{constructor(e,t,n,r,s){let o=r*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new G(e/2,t/2,n/2),c=new G,f=c.clone(),u=l.clone().addScalar(-s),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),f.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),m=5/o;c[p]=Math.sign(c[p])*(x<m?x*u[p]/m:u[p]+s*(x-m)/(1-m))}f.copy(c).clamp(u.clone().negate(),u),c.sub(f).normalize(),h.setXYZ(d,c.x,c.y,c.z),f.addScaledVector(c,s),a.setXYZ(d,f.x,f.y,f.z)}}};var Ry={A:[[[0,1],[.18,.42],[.4,-.06],[.56,.45],[.7,1.06]],[[.08,.66],[.42,.6],[.78,.62]]],B:[[[.12,.02],[.08,.5],[.04,1.02]],[[-.04,.06],[.42,-.04],[.62,.16],[.44,.4],[.12,.47],[.52,.5],[.72,.76],[.44,1.02],[-.02,1]]],D:[[[.12,0],[.08,.5],[.05,1]],[[-.06,.04],[.46,.02],[.74,.44],[.52,.9],[-.02,1.02]]],E:[[[.62,.02],[.14,.06],[.1,.48],[.06,.94],[.66,.98]],[[.1,.5],[.5,.46]]],G:[[[.66,.12],[.34,-.02],[.04,.44],[.2,.98],[.62,.88],[.66,.56],[.38,.56]]],H:[[[.1,-.02],[.06,.5],[.02,1.04]],[[.04,.54],[.6,.44]],[[.66,-.06],[.6,.5],[.58,1.08]]],I:[[[.12,0],[.08,.5],[.04,1.02]]],K:[[[.1,-.02],[.06,.5],[.02,1.04]],[[.64,-.04],[.12,.52],[.36,.66],[.74,1.1]]],L:[[[.12,0],[.06,.55],[.04,.98],[.36,1],[.66,.9]]],N:[[[.04,1.02],[.1,.02],[.36,.5],[.6,1],[.66,-.04]]],O:[[[.38,0],[.06,.28],[.1,.84],[.42,1],[.7,.62],[.6,.1],[.3,.02]]],S:[[[.64,.1],[.3,-.02],[.08,.24],[.36,.48],[.62,.7],[.36,1],[-.02,.88]]],V:[[[0,0],[.2,.56],[.34,1.02],[.5,.44],[.74,-.08]]],e:[[[.1,.7],[.5,.62],[.44,.4],[.16,.44],[.06,.76],[.24,1],[.56,.9]]],o:[[[.3,.44],[.06,.62],[.14,.96],[.44,.94],[.5,.6],[.26,.46]]],0:[[[.34,0],[.06,.34],[.1,.86],[.38,1],[.62,.58],[.54,.12],[.3,.02]]],1:[[[-.04,.26],[.26,-.04],[.2,.5],[.16,1.04]]],2:[[[.02,.2],[.28,-.02],[.56,.18],[.4,.52],[.02,.98],[.7,.94]]],3:[[[.04,.08],[.4,-.02],[.54,.22],[.22,.44],[.6,.62],[.44,.98],[-.02,.92]]],7:[[[-.04,.06],[.6,-.02],[.36,.48],[.2,1.06]],[[.14,.52],[.58,.44]]],9:[[[.56,.12],[.22,0],[.06,.28],[.28,.5],[.58,.26],[.52,.66],[.36,1.06]]]," ":[]};function bp(i,e,t,n,r,s,{graine:o=7,plume:a=.15,angle:l=-.75,coulures:c=3,pente:f=-.1,serre:u=.8}={}){let h=o*104729,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;i.save(),i.translate(t,n),i.transform(1,0,f,1,0,0),i.fillStyle=s,i.strokeStyle=s;let p=r*a,x=Math.cos(l)*p/2,m=Math.sin(l)*p/2,g=[],_=0;for(let b of e){let M=Ry[b]||[],T=.42;for(let v of M){let y=v.map(([E,w])=>[_+(E+(d()-.5)*.05)*r*.82,(w+(d()-.5)*.05)*r]);for(let E of v)T=Math.max(T,E[0]);let S=y.length,A=[];for(let E=0;E<S-1;E++)for(let w=0;w<14;w++){let C=w/14,N=[y[Math.max(0,E-1)],y[E],y[E+1],y[Math.min(S-1,E+2)]];A.push([0,1].map(P=>.5*(2*N[1][P]+(N[2][P]-N[0][P])*C+(2*N[0][P]-5*N[1][P]+4*N[2][P]-N[3][P])*C*C+(-N[0][P]+3*N[1][P]-3*N[2][P]+N[3][P])*C**3)))}A.push(y[S-1]);for(let E=1;E<A.length;E++){let w=1-.35*(E/A.length)**3,[C,N]=[A[E-1],A[E]];i.beginPath(),i.moveTo(C[0]-x*w,C[1]-m*w),i.lineTo(C[0]+x*w,C[1]+m*w),i.lineTo(N[0]+x*w,N[1]+m*w),i.lineTo(N[0]-x*w,N[1]-m*w),i.closePath(),i.fill(),i.lineWidth=p*.24,i.lineJoin=i.lineCap="round",i.stroke()}for(let E of[A[0],A.at(-1)])E[1]>r*.7&&g.push(E)}_+=(T+.13)*r*u}for(let b=0;b<c&&g.length;b++){let M=g[Math.floor(d()*g.length)],T=r*(.18+d()*.55),v=p*(.1+d()*.1);i.beginPath(),i.moveTo(M[0]-v*1.6,M[1]),i.quadraticCurveTo(M[0]-v,M[1]+T*.3,M[0]-v*.8,M[1]+T),i.arc(M[0],M[1]+T,v*.95,Math.PI,0,!0),i.quadraticCurveTo(M[0]+v,M[1]+T*.3,M[0]+v*1.6,M[1]),i.fill()}for(let b=0;b<r*.5;b++){let M=d()*_,T=(d()*1.3-.15)*r,v=.3+d()**4*r*.012;i.globalAlpha=.35+d()*.5,i.beginPath(),i.arc(M,T,v,0,7),i.fill()}return i.restore(),_}var Sn=Math.PI/2,Du=Math.PI,jt="#121014",Tr="#f0ebe0",ni="#da080a",Tp="#aaa4b2";async function Ep(i){let{scene:e,print:t,std:n,lit:r,groupe:s,serie:o,b:a,tube:l,mesh:c,cible:f,chrome:u,acier:h,metal:d,black:p,joint:x,ombre:m,pl:g,rond:_,sphere:b}=i,M=4817,T=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296,v={fond:[0,0,2048,640],mur:[0,644,560,1400],photos:[564,644,760,1140],credit:[1328,644,360,240],camera:[1692,644,356,240],porte:[1328,888,360,240],fumer:[1692,888,356,240],tapis:[1328,1132,720,330],loi:[1328,1466,356,480],perdu:[1688,1466,360,480],ardoise:[564,1788,370,256],caution:[938,1788,190,256],colis:[1132,1788,192,256],rouge:[1328,1950,60,60],noir:[1392,1950,60,60]},y=2048,S=t(y,y,ee=>{let _e=(ne,ae,le,we,X)=>{ee.fillStyle=X,ee.fillRect(ne,ae,le,we)},Re=(ne,ae,le,we,X,Se,ve="left",ze="BK")=>{ee.fillStyle=X,ee.textAlign=ve,ee.font="700 "+we+'px "'+ze+'"',ee.fillText(ne,ae,le,Se)},U=(ne,ae)=>{let[le,we,X,Se]=v[ne];ee.save(),ee.translate(le,we),ee.beginPath(),ee.rect(0,0,X,Se),ee.clip(),ae(X,Se),ee.restore()},R=(ne,ae,le,we="#ffffff0c",X="#00000016")=>{for(let Se=0;Se<le;Se++)_e(T()*ne,T()*ae,1+T()*3,1+T()*2.4,Se%2?we:X)},J=(ne,ae,le,we,X,Se=.4)=>{let ve=kt("photo-"+ne);if(!ve){_e(ae,le,we,X,Tp);return}let ze=Math.max(we/ve.width,X/ve.height),Fe=ve.width*ze,Ve=ve.height*ze;ee.save(),ee.beginPath(),ee.rect(ae,le,we,X),ee.clip(),ee.drawImage(ve,ae+(we-Fe)/2,le+(X-Ve)*Se,Fe,Ve),ee.restore()},ge=(ne,ae,le,we,X,Se,ve)=>{ee.save(),ee.translate(ne,ae),ee.rotate(X),ee.beginPath();let ze=9;for(let Fe=0;Fe<=le;Fe+=ze)ee.lineTo(Fe-le/2,-we/2+T()*5*(T()<.2?4:1));for(let Fe=0;Fe<=we;Fe+=ze)ee.lineTo(le/2-T()*5*(T()<.15?5:1),Fe-we/2);for(let Fe=le;Fe>=0;Fe-=ze)ee.lineTo(Fe-le/2,we/2-T()*5*(T()<.2?5:1));for(let Fe=we;Fe>=0;Fe-=ze)ee.lineTo(-le/2+T()*5*(T()<.15?5:1),Fe-we/2);ee.closePath(),ee.shadowColor="#0007",ee.shadowBlur=9,ee.shadowOffsetY=3,ee.fillStyle=Se,ee.fill(),ee.shadowColor="transparent",ee.clip(),ee.translate(-le/2,-we/2),ve?.(le,we);for(let Fe=0;Fe<6;Fe++){let Ve=T()*we;_e(0,Ve,le,1.4,Fe%2?"#00000017":"#ffffff24")}ee.restore()};_e(0,0,y,y,jt),U("fond",(ne,ae)=>{_e(0,0,ne,ae,"#8e8a86"),R(ne,ae,2600,"#ffffff07","#00000009")});let ce=(ne,ae,le,we,X)=>{_e(0,0,ne,ae,Tp);let Se=ee.createLinearGradient(0,0,ne,0);Se.addColorStop(0,"#5c566630"),Se.addColorStop(.3,"#ffffff10"),Se.addColorStop(1,"#4b455440"),_e(0,0,ne,ae,Se),R(ne,ae,2600);for(let ve=60;ve<=250;ve+=5){let ze=ae*(1-(ve/100-le)/(we-le));if(ze<0||ze>ae||ve<100&&X||ve>200)continue;let Fe=ve%10===0;if(_e(Fe?ne*.13:ne*.05,ze-(Fe?2.4:.9),Fe?ne*.74:ne*.9,Fe?4.8:1.8,"#17131a"),Fe&&X)for(let[Ve,et]of[[ne*.035,"left"],[ne*.965,"right"]])Re(String(ve),Ve,ze+9,27,"#17131a",ne*.1,et,"Arial")}};U("mur",(ne,ae)=>{ce(ne,ae,0,3.27,!0);for(let le=0;le<26;le++){ee.strokeStyle="#17131a22",ee.lineWidth=1+T()*2,ee.beginPath();let we=T()*ne,X=ae*(.72+T()*.27);ee.moveTo(we,X),ee.lineTo(we+(T()-.5)*60,X+(T()-.5)*24),ee.stroke()}Re("ON REGARDE L\u2019OBJECTIF.",ne/2,ae*.232,44,"#17131a",ne*.7,"center"),Re("ON NE SOURIT PAS. ENFIN SI.",ne/2,ae*.262,27,"#17131a",ne*.62,"center")}),U("photos",(ne,ae)=>{_e(0,0,ne,ae,"#7d5733");for(let we=0;we<9e3;we++)_e(T()*ne,T()*ae,1+T()*4,1+T()*3,["#a37a4a66","#4a301a66","#c39a6633"][we%3]);ge(ne/2,66,ne*.88,92,-.012,Tr,(we,X)=>{Re("CLIENT\xB7E\xB7S FID\xC8LES",we/2,72,74,jt,we*.94,"center")});let le=["R\xC9CIDIVISTE","TOUJOURS \xC0 L\u2019HEURE","PAIE EN SOURIRES","NE REND PAS LA MONNAIE","ENTR\xC9E PAR LA PORTE","SORTIE PAR LE CHARME","MULTIR\xC9CIDIVISTE","ALIBI EN B\xC9TON","A VU L\u2019HEURE"];for(let we=0;we<9;we++){let X=134+we%3*246+(T()-.5)*12,Se=262+Math.floor(we/3)*322+(T()-.5)*10;ee.save(),ee.translate(X,Se),ee.rotate((T()-.5)*.09),ee.shadowColor="#000a",ee.shadowBlur=10,ee.shadowOffsetY=4,_e(-112,-128,224,276,"#f7f3ea"),ee.shadowColor="transparent",J("c"+we,-101,-117,202,206,.35),Re(le[we],0,124,27,jt,200,"center"),ee.fillStyle=we%3?ni:"#2b5bff",ee.beginPath(),ee.arc(0,-122,7,0,7),ee.fill(),ee.fillStyle="#fff9",ee.beginPath(),ee.arc(-2,-124,2.2,0,7),ee.fill(),ee.restore()}ge(ne*.5,ae-34,ne*.62,46,.012,"#e8b44c",we=>Re("LA MAISON VOUS A RECONNU\xB7E\xB7S.",we/2,34,30,jt,we*.92,"center"))});let Le=(ne,ae,le,we)=>U(ne,(X,Se)=>{_e(0,0,X,Se,le),_e(5,5,X-10,Se-10,ae);let ve=0,ze=we.reduce((Fe,Ve)=>Fe+Ve[1]*1.02,0);ve=(Se-ze)/2;for(let[Fe,Ve,et]of we)ve+=Ve*.9,Re(Fe,X/2,ve,Ve,et||le,X-34,"center"),ve+=Ve*.12;R(X,Se,300)});Le("credit","#f5ecd9",jt,[["PAS DE CR\xC9DIT.",56],["PAS DE MONNAIE.",56],["PAS DE QUESTIONS.",56,ni]]),Le("camera","#ffd21e",jt,[["SOURIEZ,",58],["VOUS \xCATES",58],["COUPABLE.",84]]),Le("porte","#2b5bff","#fff",[["FERME LA PORTE.",60],["LE FROID AUSSI",46],["A DES SENTIMENTS.",46]]),Le("fumer","#f5ecd9",ni,[["INTERDIT DE FUMER",50],["(ON FAIT SEMBLANT)",46,jt]]),U("tapis",(ne,ae)=>{_e(0,0,ne,ae,"#1b181a"),_e(14,14,ne-28,ae-28,"#2a2527");for(let le=0;le<16e3;le++)_e(T()*ne,T()*ae,1.4,3+T()*4,le%2?"#00000050":"#ffffff10");Re("ESSUIE TES TALONS",ne/2,150,118,Tr,ne-90,"center"),Re("ILS ONT VU PIRE QUE TOI",ne/2,232,54,ni,ne-190,"center");for(let le=0;le<9e3;le++)_e(T()*ne,T()*ae,1.2,2+T()*4,"#1b181a8c")}),U("loi",(ne,ae)=>{_e(0,0,ne,ae,"#f7f3ea"),Re("R\xC8GLEMENT",ne/2,58,58,ni,ne-40,"center"),_e(24,72,ne-48,4,jt),["1. On entre avec du style.","2. On ne touche pas la chapka.","3. Le client a tort apr\xE8s minuit.","4. Le chat a toujours raison.","5. Les gens sages sont","    raccompagn\xE9s \xE0 la porte.","6. Il est toujours 3 h 17."].forEach((le,we)=>Re(le,24,118+we*42,27,jt,ne-44,"left","Arial")),Re("LA DIRECTION (INTROUVABLE)",ne/2,446,26,jt,ne-60,"center")}),U("perdu",(ne,ae)=>{_e(0,0,ne,ae,"#fdfdfb"),Re("PERDU",ne/2,82,96,jt,ne-60,"center"),yt(ee,"coeur",50,104,ne-100,170),Re("Un c\u0153ur, taille unique.",ne/2,312,29,jt,ne-50,"center","Arial"),Re("Vu pour la derni\xE8re fois ici.",ne/2,346,25,jt,ne-50,"center","Arial"),Re("R\xC9COMPENSE : AUCUNE",ne/2,388,34,ni,ne-60,"center");for(let le=0;le<8;le++){if(le===2||le===5){_e(le*ne/8,404,ne/8,76,jt);continue}ee.save(),ee.translate(le*ne/8+ne/16+7,474),ee.rotate(-Sn),Re("971 1200",0,0,19,jt,64,"left","Arial"),ee.restore(),_e(le*ne/8,404,1.5,76,"#0005")}}),U("ardoise",(ne,ae)=>{_e(0,0,ne,ae,"#3f2413"),_e(12,12,ne-24,ae-24,"#1b1d1c");for(let le=0;le<700;le++)_e(12+T()*(ne-24),12+T()*(ae-24),20*T(),1.4,"#ffffff08");Re("CE SOIR",ne/2,68,54,"#f5f0e2",ne-60,"center"),Re("BAGARRE DE STYLE",ne/2,122,46,"#ffb3a8",ne-50,"center"),Re("ENTR\xC9E : UN REGARD",ne/2,170,36,"#f5f0e2",ne-60,"center"),Re("FERM\xC9 LE JOUR",ne/2,218,34,"#ffd98a",ne-60,"center")}),U("caution",(ne,ae)=>{_e(0,0,ne,ae,Tr),_e(0,0,ne,14,ni),_e(0,ae-14,ne,14,ni),Re("CAUTION",ne/2,92,60,jt,ne-22,"center"),Re("POUR LES",ne/2,138,32,jt,ne-40,"center"),Re("COPINES",ne/2,178,42,ni,ne-30,"center"),Re("(NON REMBOURSABLE)",ne/2,216,20,jt,ne-26,"center")}),U("colis",(ne,ae)=>{_e(0,0,ne,ae,"#fbf8ef"),_e(0,0,ne,44,jt),Re("FRAGILE",ne/2,34,36,"#fff",ne-20,"center"),Re("DE : 971",14,88,34,jt,ne-28),Re("\xC0 : 1200",14,130,34,jt,ne-28),_e(14,142,ne-28,3,jt),Re("CONTENU : DU CARACT\xC8RE",14,172,22,jt,ne-28);for(let le=0;le<ne-30;le+=5)_e(15+le,186,1+T()*3,52,jt)}),U("rouge",(ne,ae)=>_e(0,0,ne,ae,ni)),U("noir",(ne,ae)=>_e(0,0,ne,ae,jt))}),A=t(1024,512,ee=>{ee.clearRect(0,0,1024,512);let _e=(U,R,J)=>{ee.save(),ee.beginPath(),ee.rect(U*256,R*128,256,128),ee.clip(),ee.translate(U*256,R*128),J(),ee.restore()};[["971",Tr],["oSe",ni],["1200","#2f62ff"],["GVA",Tr],["3H17",Tr],["1200",ni],["oSe",Tr],["971",ni]].forEach(([U,R],J)=>_e(J%4,Math.floor(J/4),()=>bp(ee,U,22,22,U.length>5?44:U.length>3?58:74,R,{graine:31+J,plume:.14,coulures:4})));let Re=kt("couronne");[[Tr,0],[ni,1],["#2f62ff",2],[jt,3]].forEach(([U,R])=>_e(R,2,()=>{let J=document.createElement("canvas");J.width=256,J.height=128;let ge=J.getContext("2d");ge.drawImage(Re,92,2,78,124),ge.globalCompositeOperation="source-in",ge.fillStyle=U,ge.fillRect(0,0,256,128),ee.drawImage(J,0,0)})),_e(0,3,()=>fi(ee,66,30,124,{h:68})),_e(1,3,()=>yt(ee,"griffes",30,10,196,104,"#0000")),_e(2,3,()=>{ee.fillStyle="#0f0c0e";for(let U of[30,90])ee.beginPath(),ee.ellipse(150,U,40,15,0,0,7),ee.fill(),ee.beginPath(),ee.ellipse(74,U,8,7,0,0,7),ee.fill()}),_e(3,3,()=>{ee.strokeStyle="#f2c230",ee.lineWidth=16;for(let[U,R]of[[70,1],[186,-1]])ee.beginPath(),ee.moveTo(U,24),ee.lineTo(U,104),ee.stroke(),ee.beginPath(),ee.moveTo(U-26,64),ee.lineTo(U+26,64),ee.stroke()})}),E=()=>({p:[],u:[],i:[]}),w=E(),C=E(),N=new tt,P=new G;function F(ee,_e,Re,U,R,J,ge,ce,Le,ne,ae=0,le=0,we=0,X=1,Se=0){R.updateWorldMatrix(!0,!1),N.compose(P.set(J,ge,ce).clone(),new zt().setFromEuler(new Ht(ae,le,we,"YXZ")),new G(1,1,1)).premultiply(R.matrixWorld),window.auditBK&&window.auditBK(R,new Zt(Le,ne,.009),{visible:!0},N);let ve=ee.p.length/3,[ze,Fe,Ve,et]=_e,dt=.8;for(let Oe=0;Oe<2;Oe++)for(let $e=0;$e<=X;$e++){let st=$e/X,Ze=new G((st-.5)*Le,(.5-Oe)*ne,Se*(1-(2*st-1)**2)).applyMatrix4(N);ee.p.push(Ze.x,Ze.y,Ze.z),ee.u.push((ze+dt+st*(Ve-2*dt))/Re,1-(Fe+dt+Oe*(et-2*dt))/U)}for(let Oe=0;Oe<X;Oe++)ee.i.push(ve+Oe,ve+X+1+Oe,ve+Oe+1,ve+Oe+1,ve+X+1+Oe,ve+X+2+Oe)}let I=(ee,..._e)=>F(w,v[ee],y,y,..._e),D=(ee,..._e)=>F(C,[ee%4*256,Math.floor(ee/4)*128,256,128],1024,512,..._e),V=s(5.72,0,-4.63,-Sn);I("fond",V,0,1.69,.082,1.92*3-.05,1.72);let k=s(5.735,0,-.7,-Sn);I("mur",k,0,1.655,.004,1.24,3.1),a(k,p,0,3.22,.012,1.27,.03,.03),a(k,p,0,.09,.012,1.27,.17,.03);for(let ee of[-1,1])a(k,p,ee*.632,1.65,.012,.022,3.12,.03);D(15,e,5.18,.0095,-.7,.42,.21,-Sn,Sn,0);let B=t(640,460,ee=>{ee.fillStyle="#1c1a1b",ee.fillRect(0,0,640,460);for(let _e=0;_e<4200;_e++)ee.fillStyle=["#ffffff10","#00000040","#8a6a4a20"][_e%3],ee.fillRect(T()*640,T()*460,1+T()*6,1+T()*2);ee.strokeStyle="#a98f73",ee.lineWidth=5,ee.strokeRect(9,9,622,442),ee.fillStyle="#eee9df",ee.textAlign="center",ee.font="700 74px BK",ee.fillText("GEN\xC8VE",320,84),ee.font="700 58px BK",ee.fillText("POLICE DEPARTMENT",320,146,560),ee.textAlign="left",ee.font="700 44px BK";for(let[_e,[Re,U]]of[["N\xB0 :","971200"],["DATE :","26/01/2025"],["OBJET :","BEING BAD"]].entries())ee.fillRect(34,176+_e*70,572,3),ee.fillText(Re,44,232+_e*70),ee.fillText(U,250,232+_e*70);ee.fillRect(34,386,572,3),ee.textAlign="center",ee.fillText("@oSe.art",320,434)}),K=n(16777215,.74,.02,{map:B}),te=s(0,1.32,.055,.05,k);te.rotation.z=.055,a(te,p,0,0,-.008,.405,.295,.014),c(te,new Ct(.4,.288),K,0,0,5e-4);for(let ee of[-1,1])l(te,u,ee*.105,.225,-.012,.0022,.23).multiply(new tt().makeRotationZ(ee*.94));l(k,u,0,1.605,.03,.008,.05,"z");let Y=s(4.02,0,-.7,Sn);for(let ee=0;ee<3;ee++){let _e=ee*2*Du/3+.5,Re=s(0,1.02,0,_e,Y),U=s(0,0,0,0,Re);U.rotation.z=.3,l(U,d,0,-.535,0,.011,1.09),l(U,u,0,-.24,0,.014,.06)}l(Y,d,0,1.17,0,.014,.34),a(Y,p,0,1.355,0,.09,.03,.09);let se=new yi(.165,.115,.085,2,.014);o(Y,se,p,0,1.43,0),a(Y,x,0,1.5,-.004,.062,.032,.055),l(Y,p,0,1.428,.075,.042,.09,"z"),l(Y,u,0,1.428,.116,.043,.01,"z"),l(Y,n(660528,.05,.3),0,1.428,.122,.035,.004,"z");let ye=new Kt([[0,0],[.045,.008],[.085,.03],[.112,.066],[.116,.07]].map(ee=>new Ne(...ee)),22),q=n(14672870,.16,.96,{side:Pt});o(Y,ye,q,0,1.63,-.01,1,1,1,Sn),l(Y,p,0,1.555,-.02,.012,.1),a(Y,p,0,1.63,-.035,.05,.05,.05);let H=r(16774364,.9);o(Y,b,H,0,1.63,.03,.02,.02,.02),g(Y,m,0,.012,0,1.1,1.1,-Sn),f(e,"mugshot",5.6,1.5,-.7,.34,2.6,1.24),f(e,"mugshot",4.02,1.35,-.7,.3,.7,.3);let W=s(-5.14,0,-8.615);I("photos",W,0,1.86,.02,1.02,1.53),a(W,i.blanc,0,1.86,.004,1,1.51,.02);let j=n(5976605,.44,.05);for(let ee of[-1,1])a(W,j,ee*.523,1.86,.018,.034,1.6,.036),a(W,j,0,1.86+ee*.782,.018,1.08,.034,.036);I("loi",s(5.735,0,-1.47,-Sn),0,2.12,.012,.3,.404,0,0,-.02),I("camera",e,-5.784,2.62,-7.72,.36,.243,0,Sn,0);let re=s(0,0,-6.33);{let ee=s(.775,1.056,.335,.1,re);I("credit",ee,0,.075,.012,.21,.14,-.24,0,0),a(ee,p,0,.075,.0085,.214,.144,.004,-.24),a(ee,p,0,.004,-.012,.16,.008,.07)}I("porte",e,-4.883,1.86,-4.42,.25,.167,0,Sn,.03),I("tapis",e,0,.0125,-.66,1.72,.788,-Sn,Du,0),I("perdu",e,5.73,1.58,-1.48,.29,.387,0,-Sn,.03),I("ardoise",e,1.62,.3,-.262,.44,.305,-.16,Du,0),a(e,j,1.62,.29,-.235,.46,.32,.012,.16,0,0),D(14,e,.42,.0092,-2.3,.36,.18,-Sn,.2,0),D(14,e,.3,.0092,-2.92,.36,.18,-Sn,-.06,0),D(14,e,.44,.0092,-3.55,.36,.18,-Sn,.12,0);let fe=(ee,_e,Re,U,R)=>{let J=s(ee,_e,Re,U),ge=.33,ce=.28;for(let Le of[.012,.1,.155,.21,ce-.012])for(let ne of[-1,1])a(J,R,0,Le,ne*ge/2,ge,.022,.014),a(J,R,ne*ge/2,Le,0,.014,.022,ge);for(let Le of[-1,1])for(let ne of[-1,1])a(J,R,Le*ge/2,ce/2,ne*ge/2,.024,ce,.024);for(let Le=1;Le<6;Le++){let ne=-ge/2+Le*ge/6;for(let ae of[-1,1])a(J,R,ne,.09,ae*ge/2,.011,.18,.012),a(J,R,ae*ge/2,.09,ne,.012,.18,.011);a(J,R,ne,.006,0,.01,.01,ge)}return g(J,m,0,.004-_e+.006,0,.62,.62,-Sn),J},Ee=n(11865874,.42,.02),Q=n(1853135,.42,.02);fe(-1.66,0,-.42,.16,Q),fe(-1.64,.284,-.43,-.1,Ee);let ie=new yi(.33,.055,.33,2,.024);o(s(-1.64,.592,-.43,-.1),ie,n(1512730,.7,.02),0,0,0);let Ie=new Ut(.135,.108,.24,22,1,!0);Ie.userData.loin=new Ut(.135,.108,.24,10,1,!0);let Ae=s(1.6,.122,-.62,.4);o(Ae,Ie,n(2764081,.45,.5,{side:Pt}),0,0,0),l(Ae,n(14275264,.5),0,.055,0,.126,.012),l(Ae,u,0,.118,0,.138,.008),g(Ae,m,0,-.114,0,.5,.5,-Sn);let Me=s(.03,.1,0,0,Ae);Me.rotation.z=-.42,l(Me,j,0,.24,0,.012,.5),a(Me,x,0,-.02,0,.17,.05,.045);let be=n(15327954,.8),$=s(1.38,0,-.44,.55);for(let[ee,_e,Re,U]of[[0,.034,0,0],[.075,.034,.02,.05],[.036,.096,.01,-.04]]){let R=s(ee,_e,Re,U,$);l(R,be,0,0,0,.034,.62,"z"),l(R,x,0,0,.311,.024,.002,"z")}let Ce=n(10187336,.86),Ue=s(-4.98,0,-.36,.34);a(Ue,Ce,0,.17,0,.46,.34,.36),a(Ue,n(12163683,.4),0,.3415,0,.462,.003,.06),I("colis",Ue,0,.18,.182,.16,.213);let de=s(-4.99,.34,-.38,.1);a(de,Ce,0,.11,0,.34,.22,.28),a(de,n(12163683,.4),0,.2215,0,.342,.003,.05),I("colis",de,.02,.1,.142,.11,.147);let z=n(12163683,.4),ke=n(15776028,.42,.05);for(let[ee,_e,Re,U,R,J]of[[-1.85,-4.09,.188,.1,.35,.02],[-1.85,-3.63,.186,.122,.42,-.03],[-1.85,-3.1,.188,.094,.36,.04],[1.8,-4.06,.24,.104,.38,-.03],[1.79,-3.58,.23,.128,.4,.04],[1.8,-3.08,.24,.098,.38,-.02]]){let ge=s(ee,1.2,_e,J);a(ge,Ce,0,U/2,0,Re,U,R),a(ge,z,0,U,0,.046,.0016,R+.0016),I("colis",ge,J>0?.035:-.03,U+.0022,R*.12,.105,.139,-Sn,0,J*2)}{let ee=s(1.8,1.33,-3.5,.5);l(ee,z,0,.024,0,.052,.048),l(ee,x,0,.0245,0,.036,.0485)}{let ee=s(-1.86,1.324,-3.5,1.05);a(ee,ke,0,.008,0,.024,.016,.135),a(ee,x,0,.0165,.012,.013,.004,.03),a(ee,u,0,.008,-.08,.016,.0016,.03)}let Pe=s(1.175,1.056,.135,.1,re),Be=n(13622492,.08,.1,{transparent:!0,opacity:.28,depthWrite:!1});l(Pe,Be,0,.075,0,.052,.15),l(Pe,u,0,.153,0,.054,.01),l(Pe,n(11569989,.35,.7),0,.022,0,.047,.036);{let ee=[];for(let ge=0;ge<=8;ge++)ee.push(ge);let _e=w.p.length/3,[Re,U,R,J]=v.caution;Pe.updateWorldMatrix(!0,!1);for(let ge=0;ge<2;ge++)for(let ce of ee){let Le=(ce/8-.5)*1.7,ne=new G(Math.sin(Le)*.0528,.118-ge*.09,Math.cos(Le)*.0528).applyMatrix4(Pe.matrixWorld);w.p.push(ne.x,ne.y,ne.z),w.u.push((Re+1+ce/8*(R-2))/y,1-(U+1+ge*(J-2))/y)}for(let ge=0;ge<8;ge++)w.i.push(_e+ge,_e+9+ge,_e+ge+1,_e+ge+1,_e+9+ge,_e+10+ge)}for(let[ee,_e,Re]of[[w,n(16777215,.78,.01,{map:S,envMapIntensity:.45,emissive:16777215,emissiveMap:S,emissiveIntensity:.1}),"imprimes"],[C,n(16777215,.42,.02,{map:A,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),"tags"]]){let U=new rt;U.setAttribute("position",new We(ee.p,3)),U.setAttribute("uv",new We(ee.u,2)),U.setIndex(ee.i),U.computeVertexNormals();let R=new lt(U,_e);R.name=Re,ee===C&&(R.renderOrder=2),e.add(R)}let he=0;return{eclair(){he=1},maj(ee){he>0&&(he=Math.max(0,he-ee*2.6),H.color.setRGB(.9+9*he,.86+8.6*he,.78+8*he))}}}function Cy(){let i=[],e=(t,n,r,s,o,a,l=0,c=0,f=0,u=0,h=1)=>{let d=new Yn(1,22,13),p=d.attributes.position,x=d.attributes.uv,m=[];for(let g=0;g<p.count;g++)x.setXY(g,(x.getX(g)*5+u)*h,x.getY(g)*2.6*h+u),m.push(1);d.scale(s,o,a),d.rotateX(l),d.rotateY(c),d.rotateZ(f),d.translate(t,n,r),i.push(d)};return e(0,.128,.098,.122,.05,.024,-.22,0,0,3.1),e(-.118,.036,.012,.022,.112,.062,.05,0,-.13,5.7),e(.118,.036,.012,.022,.112,.062,.05,0,.13,8.3),e(-.098,.108,.052,.034,.04,.05,0,0,.2,13.3),e(.098,.108,.052,.034,.04,.05,0,0,-.2,17.7),e(0,.098,-.106,.112,.046,.022,.2,0,0,11.9),Dn(i)}function wp({groupe:i,mesh:e,cible:t,chrome:n,std:r,lit:s,print:o,black:a,ombre:l,pl:c,rond:f,sphere:u,b:h},d,{x:p,y:x,z:m,leger:g=!1}){let _=i(p,x,m,.18,d),b=g?11:18,M=Cy(),T=new Float32Array(b);for(let te=0;te<b;te++)T[te]=te/(b-1);let v=new Vr;v.index=M.index,v.setAttribute("position",M.attributes.position),v.setAttribute("normal",M.attributes.normal),v.setAttribute("uv",M.attributes.uv),v.setAttribute("couche",new Di(T,1)),v.instanceCount=b,v.boundingSphere=new Jn(new G(0,.09,0),.34);let y={value:0},S={value:0},A=new en({uniforms:{temps:y,niveau:S},vertexShader:`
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
  }`}),E=new lt(v,A);E.position.y=.115,E.scale.setScalar(1.16),_.add(E);let w=new G,C=new G;E.onBeforeRender=(te,Y,se)=>{let ye=te.getRenderTarget()?.height??te.domElement.height,q=C.setFromMatrixPosition(se.matrixWorld).distanceTo(w.setFromMatrixPosition(E.matrixWorld));S.value=Math.min(3,Math.max(0,Math.log2(4.2*2*q/(.003*ye*se.projectionMatrix.elements[5])))),A.uniformsNeedUpdate=!0};let N=r(854797,.4,.06,{envMapIntensity:1.1}),P=r(3813686,.6);e(_,u,N,0,.115+.128*1.16,-.006,.112*1.16,.092*1.16,.118*1.16);for(let te of[Math.PI/4,-Math.PI/4]){let Y=e(_,new kn(1,.0085,5,40,Math.PI),P,0,.26348,-.006,.1305,.10729999999999999,.13745999999999997);Y.rotation.y=te}e(_,u,N,0,.115+.222*1.16,-.006,.013,.008,.013);for(let te of[-1,1])e(_,new Pn(new In([[te*.136,.045,.02],[te*.142,.02,.03],[te*.132,-.004,.035]].map(Y=>new G(Y[0],Y[1]+.012,Y[2]))),12,.0022,5),N,0,.02,0);let F=r(7027230,.34,.04),I=r(1313035,.22,.2),D=r(13211982,.26,.88),V=(te,Y=30)=>new Kt(te.map(se=>new Ne(...se)),Y);e(_,V([[0,.012],[.075,.012],[.078,.022],[.03,.036],[.016,.06],[.015,.105],[.024,.122],[.046,.15],[.055,.2],[.047,.24],[.026,.262],[0,.268]]),F,0,0,0),e(_,V([[0,0],[.215,0],[.22,.006],[.216,.013],[0,.013]],44),I,0,0,0),e(_,new kn(.2055,.0034,8,56),D,0,.0145,0,1,1,1,Math.PI/2);let O=new qt({color:14674666,roughness:.05,metalness:.05,transparent:!0,opacity:.085,depthWrite:!1,envMapIntensity:2.6,side:Pt}),k=e(_,V([[.2,.014],[.2,.27],[.194,.318],[.176,.36],[.144,.394],[.098,.418],[.048,.43],[0,.433]],46),O,0,0,0);k.renderOrder=5,e(_,u,D,0,.449,0,.015,.017,.015),e(_,f,D,0,.434,0,.01,.006,.01);let B=o(420,150,te=>{te.fillStyle="#f5ecd9",te.fillRect(0,0,420,150),te.fillStyle="#da080a",te.fillRect(0,0,420,12),te.textAlign="center",te.fillStyle="#121014",te.font="700 62px BK",te.fillText("NE PAS TOUCHER.",210,80,390),te.fillStyle="#da080a",te.font="700 48px BK",te.fillText("ELLE MORD.",210,130,380)}),K=i(0,.03,.236,0,_);return K.rotation.x=-.42,h(K,a,0,0,-.004,.152,.058,.005),e(K,new Ct(.146,.052),r(16777215,.7,0,{map:B}),0,0,0),c(_,l,0,-.002,0,.62,.62,-Math.PI/2),t(_,"chapka",0,.22,0,.42,.46,.42),{maj:te=>{y.value=te%600}}}async function Ap(i,e,{x:t,y:n,z:r,ry:s=0,taille:o=.5,leger:a=!1}){let l=window.BKchat;if(!l?.photo)return null;let{groupe:c,mesh:f,cible:u,pl:h,ombre:d,std:p,rond:x}=i,m=atob(l.maille),g=Uint8Array.from(m,R=>R.charCodeAt(0)),_=new DataView(g.buffer).getUint32(0,!0),b=JSON.parse(new TextDecoder().decode(g.subarray(4,4+_))),M=4+_,T=(R,J)=>{let ge=new R(g.buffer.slice(M,M+J*R.BYTES_PER_ELEMENT));return M+=Math.ceil(J*R.BYTES_PER_ELEMENT/4)*4,ge},v=b.sommets,y=T(Int16Array,3*v),S=T(Int8Array,3*v),A=T(Int8Array,3*v),E=T(Uint8Array,4*v),w=T(Uint16Array,3*b.triangles),C=new Float32Array(3*v),N=new Float32Array(3*v),P=new Float32Array(3*v);for(let R=0;R<3*v;R++)C[R]=y[R]*b.echelle/32767,N[R]=S[R]/127,P[R]=A[R]/127;let F=a?8:16,I=new Float32Array(F);{let R=[0,F-1],J=new Set(R);for(let ge=F;ge>1;ge/=2)for(let ce=ge/2;ce<F;ce+=ge){let Le=Math.round(ce);!J.has(Le)&&Le<F&&(J.add(Le),R.push(Le))}for(let ge=0;ge<F;ge++)J.has(ge)||R.push(ge);R.forEach((ge,ce)=>I[ce]=ge/(F-1))}let D=new Vr;D.setAttribute("position",new Rt(C,3)),D.setAttribute("normal",new Rt(N,3)),D.setAttribute("sens",new Rt(P,3)),D.setAttribute("mesure",new Rt(E,4,!0)),D.setIndex(new Rt(w,1)),D.setAttribute("couche",new Di(I,1)),D.instanceCount=F,D.boundingSphere=new Jn(new G(0,.28,0),.75);let V=await new Fi().loadAsync(l.photo);V.colorSpace=Bt,V.anisotropy=8,V.wrapS=V.wrapT=di;let O=R=>new G(...R),k=O(b.cou),B=O(b.axe).normalize(),K=b.photo,te=R=>new Nt(...R),Y={photo:{value:V},tourne:{value:new mt},cou:{value:k},axe:{value:B},temps:{value:0},ouvre:{value:0},cligne:{value:0},fremit:{value:new Ne},pr:{value:te(K.r)},pu:{value:te(K.u)},pv:{value:te(K.v)},optique:{value:te([K.dist,K.f,K.cx,K.cy])},cadre:{value:te([K.cadre[0]/1280,(K.cadre[1]-360)/1280,1280/K.cadre[2],1280/K.cadre[3]])},oeil:{value:te([...b.yeux[0],...b.yeux[1]])},brins:{value:a?190:250}},se=new en({uniforms:Y,vertexShader:`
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
  }`}),ye=c(t,n,r,s-b.face,e);ye.scale.setScalar(o);let q=new lt(D,se);q.name="chat",ye.add(q);let H=p(11013394,.42,.03),W=p(14725202,.3,.75,{emissive:7030546,emissiveIntensity:.35}),j=b.collier.map(O),re=new In(j,!0),fe=new _t;fe.position.copy(k),ye.add(fe);let Ee=new Pn(re,72,.0125,7,!0).translate(-k.x,-k.y,-k.z);f(fe,Ee,H,0,0,0);let Q=j.reduce((R,J)=>J.y<R.y?J:R),ie=Q.clone().sub(k).setY(0).normalize(),Ie=Q.clone().sub(k).addScaledVector(ie,.02).add(new G(0,-.046,0)),Ae=new _t;Ae.position.copy(Ie),Ae.rotation.set(0,Math.atan2(ie.x,ie.z),0),fe.add(Ae),f(Ae,x,W,0,0,0,.03,.005,.03,Math.PI/2-.12),f(Ae,new kn(.0085,.0022,6,16),W,0,.036,0);let Me=new _t;Me.position.copy(k),ye.add(Me);let be=[];b.moustaches.forEach((R,J)=>{let ge=O(R.p).sub(k),ce=O(R.n),Le=J%4,ne=new G(Math.cos(b.face),0,-Math.sin(b.face)).multiplyScalar(R.c),ae=ge.clone().addScaledVector(ne,.075).addScaledVector(ce,.03).add(new G(0,.022-.012*Le,0)),le=ge.clone().addScaledVector(ne,.165-.012*Le).addScaledVector(ce,.012).add(new G(0,.012-.03*Le,0)),we=new Or(ge,ae,le).getPoints(9);for(let X=0;X<9;X++)be.push(we[X],we[X+1])}),Me.add(new Nr(new rt().setFromPoints(be),new ur({color:14276045,transparent:!0,opacity:.34,depthWrite:!1}))),h(ye,d,0,.004,-.02,1.05,1.35,-Math.PI/2),u(ye,"chat",0,.27,0,.66,.6,1);let $=ye.getWorldPosition(new G),Ce=0,Ue=0,de=0,z=0,ke=0,Pe=0,Be=2.5,he=4,ee=new tt,_e=new Ht(0,0,0,"YXZ"),Re=new G;function U(){Me.setRotationFromEuler(_e.set(de,Ue,0)),ee.makeRotationFromEuler(_e),Y.tourne.value.setFromMatrix4(ee),fe.rotation.y=Ue*.35}return U(),{reveiller(){Ce=1,Pe=0,he=0,Be=1e9},maj(R,J,ge,ce){{let le=ge.getWorldPosition(Re).distanceTo($);D.instanceCount=Math.max(3,Math.round(F*(le<1.9?1:le<3.2?.62:le<5?.38:.25)))}if(ce){Y.ouvre.value+=((Ce>.45?1:0)-Y.ouvre.value)*Math.min(1,R*9),Ce>0&&(Ce=Math.max(0,Ce-R*.5));return}if(Y.temps.value=J%4e3,J>Pe){Pe=J+1.4+2.3*Math.abs(Math.sin(J*3.7)),ge.getWorldPosition(Re),ye.worldToLocal(Re);let le=Math.hypot(Re.x,Re.z),we=Ce<.5&&Math.sin(J*1.31)>.62;if(le*o<5.5&&!we){let X=Math.atan2(Re.x,Re.z)-b.face;z=Math.max(-.55,Math.min(.5,Math.atan2(Math.sin(X),Math.cos(X))*.8)),ke=Math.max(-.12,Math.min(.1,-Math.atan2(Re.y-.42,le)*.45+.05))}else z=-.2*Math.sin(J*.7),ke=.06}Be>1e8&&Ce<.3&&(Be=J+1.5),J>Be+.26&&(Be=J+2.6+4.2*Math.abs(Math.sin(J*2.3)));let Le=(J-Be)/.26;Y.cligne.value=Le>0&&Le<1?Math.sin(Math.PI*Le):0,he===0&&(he=J),J>he+.42&&(he=J+3.5+6*Math.abs(Math.sin(J*1.9)));let ne=J-he;Y.fremit.value.set(ne>0&&ne<.42?Math.sin(ne*46)*(1-ne/.42):0,ne>.08&&ne<.42?Math.sin(ne*39)*(1-ne/.42)*.7:0);let ae=1-Math.exp(-R*2.4);Ue+=(z-Ue)*ae,de+=(ke-de)*ae,Y.ouvre.value+=((Ce>.3?1:0)-Y.ouvre.value)*(1-Math.exp(-R*(Ce>.3?12:1.8))),Ce>0&&(Ce=Math.max(0,Ce-R*.34)),U()}}}var Nu=512,Uu=728,Js=4;async function Rp(i,{print:e,std:t}){let n=1209,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=e(Nu*Js,Uu*2,d=>{let p="#121014",x="#da080a",m=(v,y,S,A,E)=>{d.fillStyle=E,d.fillRect(v,y,S,A)},g=(v,y,S,A,E,w,C="left")=>{d.fillStyle=E,d.textAlign=C,d.font="700 "+A+"px BK",d.fillText(v,y,S,w)},_=(v,y,S,A,E,w=.4)=>{let C=kt("photo-"+v);if(!C)return;let N=Math.max(A/C.width,E/C.height),P=C.width*N,F=C.height*N;d.save(),d.beginPath(),d.rect(y,S,A,E),d.clip(),d.drawImage(C,y+(A-P)/2,S+(E-F)*w,P,F),d.restore()},b=(v,y,S,A,E=12)=>{m(v,y,S,A,p),m(v+E,y+E,S-2*E,A-2*E,vn);let w=Math.min((S-2*E)*.88,(A-2*E)*1.72),C=kt("lettres"+An);C&&d.drawImage(C,v+(S-w)/2,y+(A-w/2)/2,w,w/2)},M=(v,y,S,A,E)=>{m(y,S,A,E,p),m(y+9,S+9,A-18,E-18,"#fbfaf5");let w=(E-34)/v.length;v.forEach((C,N)=>g(C,y+A/2,S+17+w*(N+.8),w*.94,p,A-64,"center"))};[()=>{_("a0",19,22,474,682,.2),b(19,544,474,160)},()=>{_("a1",19,22,474,682,.1),M(["Une seule baddie peut mener","\xE0 une addiction s\xE9v\xE8re"],19,592,474,112)},()=>{_("a2",19,22,474,682,.15),M(["Fr\xE9quenter une baddie peut","d\xE9clencher une calvitie pr\xE9coce"],19,592,474,112)},()=>{_("a3",19,22,474,682,.5),g("DE DOS,",40,118,104,"#fff",430),g("C\u2019EST PIRE.",40,664,104,"#fff",432)},()=>ra(d,19,22,474,682),()=>{_("a5",19,22,474,540,.35),m(19,556,474,148,p),g("BEING",38,662,126,"#fff",246),g("BAD",298,662,126,x,176),g("N\xB0 971200     \u2022     GEN\xC8VE",40,692,24,"#fff",430)},()=>{m(19,22,474,682,p);let v=kt("couronne");if(v){let y=document.createElement("canvas");y.width=248,y.height=393;let S=y.getContext("2d");S.drawImage(v,0,0,248,393),S.globalCompositeOperation="source-in",S.fillStyle=x,S.fillRect(0,0,248,393),d.drawImage(y,132,56)}g("OUVERT.",256,582,140,vn,430,"center"),g("MALHEUREUSEMENT.",256,652,58,x,424,"center")},()=>{m(19,22,474,682,"#e8b44c"),yt(d,"cassette",40,214,432,270,"#e8b44c"),g("SOUND",256,132,120,p,430,"center"),g("SYSTEM",256,206,86,p,430,"center"),g("LAVOMATIC DES P\xC2QUIS",256,560,58,p,430,"center"),g("3 H 17     971 \xD7 1200",256,622,48,x,430,"center"),g("ENTR\xC9E LIBRE, SORTIE DIFFICILE",256,672,32,p,430,"center")}].forEach((v,y)=>{d.save(),d.translate(y%Js*Nu,Math.floor(y/Js)*Uu),v();for(let S=0;S<5200;S++)m(20+r()*469,23+r()*678,1+r()*2.4,1+r()*1.6,S%2?"#ffffff12":"#08050316");for(let S of[249,476])m(19,S,474,2,"#0e0a0c30"),m(19,S+2,474,1.6,"#ffffff30");m(255,22,1.6,682,"#ffffff1c");for(let S=0;S<9;S++){let A=40+r()*430,E=60+r()*610,w=6+r()*20,C=d.createRadialGradient(A-w*.3,E-w*.3,1,A,E,w);C.addColorStop(0,"#ffffff26"),C.addColorStop(.7,"#ffffff08"),C.addColorStop(1,"#0000"),d.fillStyle=C,d.fillRect(A-w,E-w,2*w,2*w)}for(let[S,A,E]of[[62,34,-.37],[450,690,-.44],[456,31,.36],[47,686,.37]]){d.save(),d.translate(S,A),d.rotate(E),m(-46,-15,92,30,"#0d0b0ce8"),m(-46,-15,92,2,"#ffffff2a");for(let w=-40;w<40;w+=7)m(w,-15,1,30,"#ffffff0d");d.restore()}d.restore()})}),o=[],a=[],l=[];function c(d,p,x,m,g,_){let b=o.length/3,M=new tt().makeRotationZ(_).setPosition(p,x,m);for(let T=0;T<4;T++){let v=T%2,y=T>>1;o.push(...new G((v-.5)*g,(y-.5)*Uu/Nu*g,0).applyMatrix4(M).toArray()),a.push((d%Js+.006+.988*v)/Js,1-(Math.floor(d/Js)+.006+.988*(1-y))/2)}l.push(b,b+1,b+2,b+2,b+1,b+3)}c(4,-4.06,1.88,.016,.74,.022),c(1,-4.98,1.8,.013,.66,-.03),c(7,-5.48,1.2,.015,.44,.05),c(0,3.98,1.84,.013,.76,-.018),c(3,5,1.8,.015,.66,.026),c(2,5.5,1.24,.018,.46,-.022),c(5,1.86,1.12,.012,.46,-.03),c(6,.6,1.6,-1.302,.4,.035);let f=new rt;f.setAttribute("position",new We(o,3)),f.setAttribute("uv",new We(a,2)),f.setIndex(l),f.computeVertexNormals();let u=t(16775923,.86,0,{map:s,alphaTest:.47,emissiveMap:s,emissive:16775404,emissiveIntensity:.24}),h=new lt(f,u);h.renderOrder=1,i.add(h)}function Cp(i,{b:e,pl:t,mesh:n,tube:r,print:s,std:o,metal:a,chrome:l,acier:c,black:f,joint:u,glace:h,red:d,cible:p,normalMap:x},m){let g=s(1536,288,(S,A,E)=>{let w=S.createLinearGradient(0,0,A,0);for(let[P,F]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])w.addColorStop(P,F);S.fillStyle=w,S.fillRect(0,0,A,E),S.save(),S.translate(A/2,E/2),S.fillStyle="#fff5e3",S.font="700 225px BK",S.textAlign="center",S.scale(1084/S.measureText("BADDIES KILL").width,1),S.fillText("BADDIES KILL",0,78),S.restore();let C=34153,N=()=>(C=Math.imul(C,48271)>>>0)/4294967296;for(let P=0;P<1800;P++)S.fillStyle=P%2?"#ffffff0d":"#03030715",S.fillRect(N()*A,N()*E,4+N()**3*119,N()*1.7);for(let P=0;P<E;P+=72)S.fillStyle="#00000573",S.fillRect(0,P,A,3),S.fillStyle="#c2dae43a",S.fillRect(0,P+3,A,2)}),_=o(16777215,.48,.42,{map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:.67,envMapIntensity:.55}),b=new Ct(2.23,.388,1,24),M=b.attributes.position,T=b.attributes.uv,v=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let S=0;S<M.count;S++){let A=Math.floor(S*.5),[E,w]=v[A%6],C=(Math.floor(A/6)+E)/4;M.setY(S,.388*(.5-C)),M.setZ(S,w),T.setY(S,1-C)}b.computeVertexNormals(),n(i,b,_,0,2.638,.125),e(i,f,0,2.65,.011,2.31,.45,.216),e(i,a,0,2.427,.108,2.276,.053,.112),e(i,c,0,2.45,.168,2.22,.012,.018),e(i,u,0,2.395,.12,2.18,.018,.062);let y=o(2631473,.85,.07,{normalMap:x,normalScale:new Ne(.29,.29)});e(i,y,0,-.018,-.642,2.32,.044,1.311),e(i,f,0,2.654,-.67,2.35,.544,1.36),e(i,c,0,2.376,-.485,1.69,.019,.212),e(i,h,0,2.363,-.485,1.65,.013,.06),e(i,a,0,1.19,-1.288,.036,2.383,.071);for(let S of[-1,1]){e(i,a,S*1.135,1.43,.094,.076,2.81,.095),e(i,c,S*1.103,1.43,.127,.013,2.81,.026),e(i,u,S*1.09,1.205,.093,.017,2.39,.022);for(let A=0;A<6;A++)r(i,l,S*1.138,.19+A*.466,.145,.009,.009,"z");e(i,a,S*1.16,1.203,-.628,.112,2.408,1.382),e(i,f,S*1.097,.125,-.635,.021,.24,1.32),e(i,f,S*1.066,1.19,-1.284,.09,2.38,.119),e(i,c,S*1.021,1.19,-1.242,.015,2.34,.039),t(i,m,S*.52,1.208,-1.313,1.034,2.318),e(i,a,S*.531,.092,-1.277,1.043,.18,.062),e(i,c,S*.531,.177,-1.242,1.043,.013,.016),e(i,a,S*.531,2.312,-1.277,1.043,.116,.067),e(i,c,S*.531,2.249,-1.24,1.043,.014,.025);for(let A of[.855,1.455])r(i,l,S*.151,A,-1.248,.021,.141,"z");r(i,c,S*.151,1.155,-1.172,.019,.762),r(i,f,S*.151,1.155,-1.172,.02,.5);for(let A of[.895,1.415])r(i,l,S*.151,A,-1.172,.021,.013)}p(i,"door",0,1.197,-1.236,2.18,2.38,.148)}function Ip(i,e){let t=new _t;i.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function r(u,h,d,p=!1){let x=new en({uniforms:{temps:e},transparent:!0,blending:Vo,depthWrite:!1,depthTest:!0,side:Pt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+h,fragmentShader:`uniform float temps;
`+d}),m=p?new bo(u,x):new lt(u,x);m.renderOrder=3,m.frustumCulled=!1,m.layers.set(2),t.add(m)}let s=new Ut(2.4,.62,140,12,30,!0);r(s,`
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
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new rt,c=matchMedia("(pointer:coarse)").matches?4600:8900,f=new Float32Array(c*3);for(let u=0;u<c;u++)f.set([a(),a(),a()],u*3);return l.setAttribute("position",new Rt(f,3)),r(l,`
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
  }`,!0),{actualiser(u){t.visible=!!u&&-.249*Math.sin(u.rotation.y)-.969*Math.cos(u.rotation.y)>-.31}}}function Iy(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,l,c,f){for(let u=Math.floor(a-c);u<=a+c;u++)for(let h=Math.floor(o-l);h<=o+l;h++){let d=(u-a)/c,p=(h-o)/l*(1+.19*d),x=d*d+p*p;if(x>1)continue;let m=4*((h&511)+512*(u&511)),g=Math.min(1,(1-x)*5)*f;e[m]=128+124*p*g,e[m+1]=128+120*d*g,e[m+2]=Math.min(255,(17+230*Math.max(0,-d*.98+p*.41)**3+70*Math.max(d,0)**5)*g)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let f=12+n()*84;for(let u=2;u<f;u+=1.3)r(a+Math.sin(u*.21)*.65+u*.018,l+u,1.05,1.9,.32*(1-u/f))}r(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let s=new xn(e,512,512);return s.wrapS=s.wrapT=ln,s.generateMipmaps=!0,s.minFilter=Jt,s.magFilter=Ot,s.needsUpdate=!0,s}function Pp(i){let e=new xn(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:Iy()},temps:{value:0}},n=Ip(i,t.temps),r=new en({uniforms:t,depthWrite:!1,vertexShader:`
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
   }`});async function s(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(f=>a?.[f]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(f=>new Fi().loadAsync(a[f])))).forEach((f,u)=>{f.colorSpace=Bt,t[l[u]].value=f}),e.dispose(),performance.mark("rue")}let o;return{verre:r,chargerVille:()=>o??=s(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}function Py(){let i=[],e=[],t=[];function n(b,M=1){let T=b.attributes.position,v=[];for(let y=0;y<T.count;y++){let S=typeof M=="function"?M(T.getX(y),T.getY(y),T.getZ(y)):M;v.push(S,S,S)}b.setAttribute("color",new We(v,3)),i.push(b)}let r=[-1,1],s=new yi(1.626,.135,.526,3,.052),o=s.attributes.position;for(let b=0;b<o.count;b++){let M=o.getX(b),T=o.getY(b),v=o.getZ(b);T>0&&o.setY(b,T+.012*(1-(M/.813)**2)*(1-(v/.263)**2))}n(s,(b,M,T)=>(.36+.64*Lt.smoothstep(T,-.19,-.068))*(.65+.35*Lt.smoothstep(M,-.068,.007))),s.translate(0,.402,.048);let a=14,l=1.568/a,c=a*8,f=[[-.206,.037,0],[-.186,.066,.32],[-.142,.075,1],[0,.068,1],[.151,.058,1],[.181,.055,.92],[.198,.046,.68],[.208,.028,.41],[.211,.008,.18],[.207,-.019,0],[.197,-.037,0],[.17,-.049,0],[-.174,-.049,0],[-.199,-.027,0],[-.206,.037,0]],u=[],h=[],d=[],p=f.length;for(let b=0;b<=c;b++){let M=l*(b/8-a/2),T=Math.pow(Math.abs(M)/.784,6),v=Math.pow(Math.sin(Math.PI*(b%8)/8),.54);for(let y=0;y<p;y++){let[S,A,E]=f[y],w=b*p+y;u.push(M,S+.005*E*v,A+.045*T+.021*E*v),h.push(b/c,1-y/(p-1)),!(b===c||y===p-1)&&d.push(w,w+p,w+1,w+1,w+p,w+p+1)}}for(let b of r){let M=u.length/3,T=b<0?0:c*p;u.push(b*.784,0,.051),h.push(b<0?0:1,.5);for(let v=0;v<p-1;v++){let y=T+v;b<0?d.push(M,y,y+1):d.push(M,y+1,y)}}let x=new rt;x.setIndex(d),x.setAttribute("position",new We(u,3)),x.setAttribute("uv",new We(h,2)),x.computeVertexNormals(),n(x,(b,M)=>(.52+.48*Lt.smoothstep(Math.abs(Math.sin(Math.PI*b/l)),0,.55))*(.29+.71*Lt.smoothstep(M,-.19,-.09))),x.rotateX(-.152),x.translate(0,.658,-.209);let m=new yi(1.64,.442,.132,3,.058),g=m.attributes.position;for(let b=0;b<g.count;b++)g.setZ(b,g.getZ(b)+.045*(g.getX(b)/.784)**6);n(m,.58),m.rotateX(-.152),m.translate(0,.654,-.251);function _(b,M,T,v=32){let y=new In(T.map(S=>new G(...S)));b.push(new Pn(y,v,M,8,!1))}for(let b of r){let M=.835*b;_(e,.019,[[M,.469,-.226],[M,.559,-.174],[M,.602,-.116],[M,.608,-.054],[M,.605,.155],[M,.586,.213],[M,.526,.232],[M,.379,.232],[M,.329,.2],[M,.318,.13],[M,.318,-.146],[M,.358,-.226],[M,.469,-.226]],48);let T=new yi(.068,.056,.346,2,.027);n(T,.76),T.translate(M,.613,.023);let v=.597*b;_(e,.026,[[v,.312,-.171],[v,.109,-.187],[v,.051,-.169],[v,.034,-.131],[v,.034,.142],[v,.045,.195],[v,.091,.219],[v,.312,.194]],36),_(t,.0035,[[0,.428,.311],[.35*b,.428,.311],[.72*b,.428,.311],[.761*b,.428,.311],[.781*b,.428,.307],[.798*b,.428,.296],[.809*b,.428,.279],[.813*b,.428,.259],[.813*b,.428,.19],[.813*b,.428,-.168]],60),_(t,.0034,[[0,.87,-.231],[b*.41,.87,-.23],[b*.63,.871,-.217],[b*.739,.873,-.197],[b*.77,.872,-.189],[b*.785,.864,-.168],[b*.786,.833,-.136],[b*.786,.742,-.11],[b*.786,.633,-.09],[b*.786,.454,-.064]],48)}return{sellerie:Dn(i),tubes:Dn(e),bords:Dn(t)}}async function Lp(i){let{groupe:e,b:t,pl:n,serie:r,tube:s,metal:o,acier:a,black:l,ombre:c,print:f,std:u,normalMap:h,roughnessMap:d}=i,p=Math.PI/2,x=e(0,0,0,Math.PI),m=Pp(i.scene);Cp(x,i,m.verre),window.construireSonde&&await m.chargerVille();let g=u(1644315,.44,.75,{normalMap:h,roughnessMap:d});t(x,g,0,3.271,.024,12.46,.695,.366),t(x,l,0,2.936,.069,12.3,.102,.24),t(x,a,0,.006,.02,2.25,.012,.162);for(let A of[-1,1]){t(x,g,A*1.24,1.452,0,.16,2.914,.254);for(let E of[3.69,5.986])t(x,o,A*E,1.407,0,.089,2.893,.22);for(let[E,w]of[[2.5,2.4],[4.808,2.27]])n(x,m.verre,A*E,2.879-2.13/2,0,w,2.13);t(x,g,A*3.604,.393,.059,4.61,.777,.134);for(let E=0;E<12;E++)t(x,a,A*3.604,.073+E*.057,.131,4.61,.006,.026)}await Rp(x,i);let _=u(8531243,.43,.018,{vertexColors:!0,normalMap:h,normalScale:new Ne(.055,.055),envMapIntensity:.74}),b=u(13135184,.52,.025),M=u(3748917,.35,.49),T=u(13024688,.24,.68),v=Py(),y=new yi(1.64,.064,.576,2,.027),S=c.clone();S.opacity=.37;for(let A of[-1,1]){let E=e(2.84*A,0,.52,0,x);r(E,v.sellerie,_,0,0,0),r(E,v.tubes,T,0,0,0),r(E,v.bords,b,0,0,0),r(E,y,M,0,.314,.014);for(let w of[-.597,.597]){n(E,c,w,.011,.014,.47,.86,-p);for(let C of[-.113,.146])t(E,l,w,.009,C,.062,.018,.072),s(E,a,w,.282,C,.038,.023)}for(let w of[-.17,.211])s(E,a,0,.306,w,.028,1.66,"x");s(E,T,0,.315,.295,.01,1.57,"x");for(let w of[-.38,0,.38])n(E,S,w,.012,.014,1.82,1.34,-p)}return m}function Dp({groupe:i,b:e,pl:t,mesh:n,cible:r,serie:s,tube:o,metal:a,chrome:l,acier:c,black:f,joint:u,red:h,rouge:d,glace:p,ombre:x,sign:m,print:g,lit:_,std:b,reel:M}){let T=Math.PI/2,v=Math.PI,S=["S","M","L"].map((q,H)=>_(16777215,.94,g(256,96,W=>{W.fillStyle="#efe7d5",W.fillRect(0,0,256,96),W.fillStyle=H===1?"#151419":"#bd0c1e",W.fillRect(166,0,90,96),fi(W,9,10,148,{h:76}),W.fillStyle="#fff9eb",W.font="700 75px BK",W.textAlign="center",W.fillText(q,211,74)}))),A=_(16777215,.91,g(512,256,q=>fi(q,0,0,512,{h:256}))),E=_(16777215,1,g(256,256,(q,H,W)=>{q.fillStyle="#e41224",q.beginPath();for(let j=0;j<36;j++){let re=j*v/18,fe=j%2?109:126;q.lineTo(128+Math.cos(re)*fe,128+Math.sin(re)*fe)}q.fill(),q.save(),q.translate(128,128),q.textAlign="center",q.fillStyle="#fff4dc",q.font="700 127px BK",q.fillText("BK",0,36),q.font="700 22px BK",q.fillText("GEN\xC8VE",0,68),q.restore()}),{alphaTest:.55}),w=b(1184020,.86),C=b(14209476,.9),N=b(3880755,.95),P=new Map;function F(q,H,W,j,re){let fe=H.tas[W],Ee=W==="deb-blanc",Q=W==="tee-noir",ie=Ee?5+(j===2?1:0):4+(j===1?1:0),Ie=H.matieres[W],Ae=Q?w:C,Me=1;P.has(W)||P.set(W,H.encolurePliee(...Ee?[.058,.042,.006]:[.085,.045,.0095]));let be=.81;for(let $=0;$<ie;$++){let Ce=fe[(j+$)%fe.length],Ue=Ce.userData.h,de=$===ie-1,z=i(re+(M()-.5)*.016,be,.055+(M()-.5)*.014,(M()-.5)*.07,q);if(s(z,Ce,Ie,0,0,0),be+=Ue*.97,de){let ke=-Ce.userData.p/2+(Ee?.047:.05);s(z,P.get(W),Ae,0,Ue*1.03,ke),s(z,I,N,0,Ue*1.028,ke,Ee?.054:.079,1,Ee?.038:.04),t(z,S[j],0,Ue*1.05,ke-.016,.04,.015,-T)}s(z,D,S[j],Ce.userData.l*.3,Ue*.52,Ce.userData.p/2+.0035,.034,.016,1)}t(q,x,re,.8125,.055,.5,.56,-T),e(q,a,re,.779,.383,.357,.066,.029),t(q,S[j],re,.78,.401,.117,.045)}let I=new Ut(1,1,.001,28),D=new Ct,V=(q,H=18)=>new Kt(q.map(W=>new Ne(...W)),H),O=V([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),k=new Ut(.0379,.0379,.108,16,1,!0),B=V([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);O.userData.loin=V([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),B.userData.loin=V([[.018,.233],[.018,.246],[0,.246]],9),k.userData.loin=new Ut(.0379,.0379,.108,10,1,!0);let te=[4787480,2712715,2763052].map(q=>b(q,.12,.43,{envMapIntensity:1.55,emissive:q,emissiveIntensity:.21})),Y=["BK","ICE","OZ"].map((q,H)=>{let W=g(768,352,(j,re,fe)=>{let Ee=["#b10a19","#d3eaf4","#191820"][H],Q=H===1?"#102230":"#fff4db";j.fillStyle=Ee,j.fillRect(0,0,re,fe),j.fillStyle=Q;for(let ie of[6,336])j.fillRect(0,ie,re,7);j.textAlign="center",j.font="700 32px BK",j.fillText("BADDIES KILL",384,52),j.save(),j.translate(384,236),j.font="700 197px BK",j.fillText(q,0,0,225),j.restore(),j.font="700 27px BK",j.fillText("R O U G E   /   0 1",384,304);for(let ie of[57,579])ia(j,ie,59,132),fi(j,ie,209,132,{h:68});j.fillRect(264,268,236,4)});return b(16777215,.36,.19,{map:W,emissiveMap:W,emissive:16777215,emissiveIntensity:.28})});function se(q,H,W,j,re){s(q,O,te[re],H,W,j),s(q,k,Y[re],H,W+.084,j,1,1,1,0,v+(M()-.5)*.37),s(q,B,[d,l,c][re],H,W,j),o(q,[d,p,d][re],H,W+.201,j,.018,.009),o(q,l,H,W+.019,j,.0394,.0024)}function ye(q){let H=639,W=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296,j=g(512,256,(be,$,Ce)=>{let Ue=be.createLinearGradient(0,0,0,Ce);Ue.addColorStop(0,"#472216"),Ue.addColorStop(.22,"#aa653e"),Ue.addColorStop(.76,"#773c23"),Ue.addColorStop(1,"#391e15"),be.fillStyle=Ue,be.fillRect(0,0,$,Ce);for(let de=0;de<640;de++){let z=Ce*W(),ke=-$*W()*.45;be.beginPath(),be.moveTo(ke,z),be.bezierCurveTo(150,z+Math.sin(z*.08)*10,330,z+Math.cos(z*.11)*17,$,z+4*W()),be.lineWidth=.2+W()**3*1.9,be.strokeStyle=W()>.61?"#fff5b92b":"#250d041e",be.stroke()}}),re=b(16777215,.42,.04,{map:j,bumpMap:j,bumpScale:.0012}),fe=b(13674348,.39,.61),Ee=b(15325619,.42,.07),Q=g(1200,448,(be,$,Ce)=>{let Ue=(z,ke,Pe,Be,he)=>{be.fillStyle=he,be.fillRect(z,ke,Pe,Be)};Ue(0,0,$,Ce,"#251f19");for(let z of[279,914])be.beginPath(),be.arc(z,133,126,0,2*v),be.fillStyle="#090706",be.fill();for(let z=0;z<150;z++){Ue(8*z,0,3,259,"#c7ab7b"),Ue(8*z,0,1.3,259,"#f3d9a8");for(let ke=0;ke<32;ke++)Ue(8*z,8*ke+4*(z%2),8,3,"#9b7955")}for(let z=0;z<64;z++)Ue(0,4*z,$,1.3,"#efdaa88a");Ue(0,260,$,188,"#211d19"),Ue(0,262,$,5,"#c7a364"),Ue(0,422,$,3,"#a5895a");let de=be.createLinearGradient(0,280,0,414);de.addColorStop(0,"#30211b"),de.addColorStop(.58,"#59422b"),de.addColorStop(1,"#1b140c"),Ue(211,279,778,131,de),Ue(221,336,758,2,"#d7b371"),be.textAlign="center",be.font="500 18px Code",be.fillStyle="#f8c677",be.fillText("FM",181,333),be.fillText("AM",181,365),be.fillText("MHz",1024,333),be.fillText("kHz",1024,365);for(let z=0;z<=100;z++){let ke=232+7.35*z;Ue(ke,338,z%5?1:2,z%5?9:17,"#eed899"),z%10===0&&(be.fillText(88+z/5,ke,328),be.fillText(550+10*z,ke,379))}be.font="700 18px Georgia",be.fillStyle="#ffda99";for(let[z,ke]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())be.fillText(ke,303+z*148,402);Ue(774,283,4,126,"#ff4322"),Ue(776,283,1,126,"#ffe9b9"),Ue(0,273,$,22,"#ffffff0d"),Ue(483,77,234,86,"#ac8c55"),Ue(486,80,228,80,"#3b261b"),be.font="700 70px BK",be.fillStyle="#ffe2a2",be.fillText("97.1",600,144)}),ie=b(16777215,.59,.07,{map:Q,emissiveMap:Q,emissive:16777215,emissiveIntensity:.13});s(q,new yi(.662,.267,.195,2,.024),re,0,.018,0),e(q,fe,0,.018,.099,.612,.234,.008),e(q,f,0,.018,.104,.606,.228,.006),t(q,ie,0,.018,.108,.598,.223),e(q,fe,0,-.001,.109,.6,.003,.003);for(let be of[-1,1]){e(q,f,be*.241,-.121,0,.081,.017,.138);let $=.257*be;o(q,f,$,-.043,.11,.041,.009,"z"),o(q,fe,$,-.043,.117,.039,.008,"z"),o(q,Ee,$,-.043,.131,.034,.023,"z"),o(q,fe,$,-.043,.143,.025,.004,"z"),o(q,Ee,$,-.043,.146,.022,.003,"z"),e(q,u,$+be*.009,-.026,.148,.0025,.013,.002,0,0,-be*.45);for(let Ce of[-.09,.124])o(q,fe,be*.292,Ce,.109,.003,.002,"z")}e(q,f,0,-.093,.109,.269,.024,.015);for(let be=0;be<7;be++)e(q,Ee,(be-3)*.036,-.092,be===5?.117:.126,.034,.014,.038,-.16);o(q,fe,-.242,.156,-.051,.017,.016);let Ie=i(-.242,.163,-.051,0,q);Ie.rotation.z=-.88,o(Ie,l,0,.083,0,.005,.166),o(Ie,c,0,.257,0,.003,.184),o(Ie,u,0,.35,0,.005,.011);let Ae=_(16225597,.32);o(q,Ae,.282,.112,.111,.005,.003,"z");let Me=!1;return()=>{let be=!!window.BKradio?.playing;be!==Me&&(Me=be,Ae.color.setHex(16225597).multiplyScalar(be?1.8:.32),ie.emissiveIntensity=be?.29:.13)}}return{plier:F,bouteille:se,poste:ye,badge:A,embleme:E}}function Np(i,e){let t=[],n=[],r=[],s=new Map,o=new jn,a=new tt,l=new G;for(let{geo:f,mat:u,list:h}of e.values()){let d=new So(f,u,h.length);h.forEach((b,M)=>d.setMatrixAt(M,b)),i.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(f.index?.count||f.attributes.position.count)/3,m=f.userData.loin,g={inst:d,box:p,geo:f,detail:m,mat:u,list:h};for(let b of h)s.set(b,g);let _=p.getSize(l);if(h.length>9&&_.length()>2.2&&x*h.length>1600){let b=new Map;for(let M=0;M<h.length;M++){let T=h[M],v=T.elements,y=Math.floor(v[12]/1.23)+","+Math.floor(v[14]/1.38)+","+Math.floor(v[13]/1.34);b.has(y)||b.set(y,{box:new Yt,members:[]});let S=b.get(y);S.box.union(f.boundingBox.clone().applyMatrix4(T)),S.members.push(T)}g.cells=[...b.values()],g.mask=Array(g.cells.length).fill(!0),r.push(g)}else(x*h.length>=100||h.length>=6)&&n.push(g);m&&t.push(g),(_.length()<.255||f.userData.sansReflet)&&d.layers.set(2)}function c(f,u){o.setFromProjectionMatrix(a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=u?p:d;for(let h of r){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let m=o.intersectsBox(h.cells[x].box);m!==h.mask[x]&&(p=!0,h.mask[x]=m)}if(p){let x=0;for(let m=0;m<h.cells.length;m++)if(h.mask[m]){let g=h.cells[m].members;for(let _=0;_<g.length;_++)g[_].sorti||d.setMatrixAt(x++,g[_])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(f,u)=>{if(f.type==="mur"){f.modele.visible=!u;return}for(let h of f.matrices){h.sorti=u;let d=s.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}var js=1024,Qs=2048;function Ly(){let i=[],e=(t,n,r,s,o,a,l,c,f,u,h)=>{let d=a?[0,s]:[s,0],p=a?[o,0]:[0,-o];i.push({x:t,y:n,z:r,u:d,v:p,px:l,py:c,nx:f,ny:u,gain:h})};for(let t of[-1,1]){let n=+(t>0);[.126,.386,.642,.895,1.132].forEach((r,s)=>e(t*1.85,r+.00145,-3.646,2.071,.818,!0,n*512,s*130,512,130,.77));for(let r=0;r<3;r++)for(let s=0;s<7;s++)e(-5.261,.3901+s*.269,-2.56-r*1.86-t*.45,.839,.553,!0,(r*2+n)*170,650+54*s,170,54,.96);if(t>0)for(let r=0;r<10;r++)e(t*3.53,1.032+r*.159,-8.042,1.961,.335,!1,n*386,1028+35*r,386,35,.91);for(let r=0;r<4;r++)e(t*(r?1.12:1.36),1.25865+r*.316,-8.02,r?1.44:1.99,.266,!1,n*512,1378+r*37,512,37,.9),e(t*1.79,.2086+r*.164,-5.982,.901,.151,!1,772,1028+(4*n+r)*41,250,41,.93)}i.push({x:0,y:3.474,z:-4.314,u:[11.58,0],v:[0,8.628],normal:[0,-1,0],px:0,py:1536,nx:620,ny:504,gain:.81}),i.push({x:0,y:1.739,z:-8.63,u:[11.58,0],v:[0,0],normal:[0,0,1],px:620,py:1536,nx:404,ny:144,gain:.88});for(let t of[-1,1])i.push({x:5.796*t,y:1.739,z:-4.31,u:[0,t*8.62],v:[0,0],normal:[-t,0,0],px:620,py:t>0?1680:1860,nx:404,ny:180,gain:.84});return i}function Dy(i){let e=new Map;return i.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial||!t.material.map||t.material.transparent)return;let n=t.geometry,r=n.attributes.position.count;if(!(!n.index||n.userData.confection||!n.attributes.normal)){if(t.isInstancedMesh){if(!n.userData.loin&&!(n.type==="BoxGeometry"&&n.parameters.width<.4))return}else if(n.type!=="BufferGeometry"||r<500)return;e.has(n)||e.set(n,{g:n,meshes:[]}),e.get(n).meshes.push(t)}}),[...e.values()]}function Ny(i,e){let t=new Map,n=js*Qs;for(let{g:r,meshes:s}of i){let o=r.attributes.position.count,a=r.attributes.color;a||(a=new Rs(new Uint8Array(3*o).fill(255),3,!0),r.setAttribute("color",a));let l=0;for(let f=0;f<o;f++){let u=e[n++]/255;l+=u,a.setXYZ(f,a.getX(f)*u,a.getY(f)*u,a.getZ(f)*u)}a.needsUpdate=!0;let c=r.userData.loin;c&&!c.attributes.color&&c.setAttribute("color",new Rs(new Uint8Array(3*c.attributes.position.count).fill(Math.round(255*l/o)),3,!0));for(let f of s){let u=f.material;if(!u.vertexColors){if(!t.has(u)){let h=u.clone();h.vertexColors=!0,h.onBeforeCompile=u.onBeforeCompile,h.customProgramCacheKey=()=>u.customProgramCacheKey()+"-rayon",t.set(u,h)}f.material=t.get(u)}}}}function Uy(i,e,t){let n=new xn(t.subarray(0,js*Qs),js,Qs,Oi);n.magFilter=Ot,n.minFilter=Jt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let r=[],s=[],o=[];for(let{x:f,y:u,z:h,u:d,v:p,px:x,py:m,nx:g,ny:_,normal:b}of e){let M=r.length/3;for(let[T,v]of[[0,0],[1,0],[1,1],[0,1]])r.push(f+(T-.5)*d[0]+(v-.5)*p[0],u+(b?.[1]===0?(v-.5)*3.478:0),h+(T-.5)*d[1]+(v-.5)*p[1]),s.push((x+2+T*(g-4))/js,(m+2+v*(_-4))/Qs);o.push(M,M+1,M+2,M,M+2,M+3)}let a=new rt;a.setAttribute("position",new We(r,3)),a.setAttribute("uv",new We(s,2)),a.setIndex(o);let l=new en({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:n}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D atlas;void main(){gl_FragColor=vec4(.003,.003,.004,texture2D(atlas,v).r);}"}),c=new lt(a,l);c.layers.set(2),c.renderOrder=-2,i.add(c)}async function Up(i,e){if(!window.cuireRayons&&!window.BKombresRayons)return;let t=Dy(i),n=Ly(),r=t.reduce((o,{g:a})=>o+a.attributes.position.count,js*Qs);window.cuireRayons&&window.cuireRayons({Matrix4:tt,Matrix3:mt,Vector3:G},i,t,n,js,Qs,r);let s=await e(window.BKombresRayons);s?.length===r&&(Ny(t,s),Uy(i,n,s))}async function Fp(i){if(!i||!window.DecompressionStream)return null;try{let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function Fy(){let i=await Fp(window.BKombres);if(!i||i.length!==1024*2432)return null;let e=new xn(i,1024,2432,Oi);return e.magFilter=Ot,e.minFilter=Jt,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}async function Bp(i,e){let[t]=await Promise.all([Fy(),Up(i,Fp)]);if(!t)return;e.occlusion.value=t;let n=(r,s,o,a,l,c,f,u,h,d)=>{let p=new en({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new G((c+1)/2432,(f-2)/2432,u)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),x=new lt(new Ct(r,s),p);x.position.set(o,a,l),x.rotation.set(d,h,0,"YXZ"),x.renderOrder=2,x.layers.set(2),i.add(x)};n(5,1.25,0,1.053,-6.33,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(5.88,2.37,5.633,1.336,-4.63,2048,384,.8,-Math.PI/2,0),n(6,1.5,5.135,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function Op(){let i=105,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=512,r=new Uint8Array(t*n*4);for(let o=0;o<r.length;o+=4)r[o]=128,r[o+1]=128,r[o+2]=255,r[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,f=1+e()**4*1.29;for(let u=Math.floor(l-c*f);u<=l+c*f;u++)for(let h=Math.floor(a-c);h<=a+c;h++){let d=(h-a)/c,p=(u-l)/(c*f),x=d*d+p*p;if(x>=1)continue;let m=4*((h&t-1)+(u&n-1)*t);r[m]=128+d*101,r[m+1]=128+p*101,r[m+2]=128+Math.sqrt(1-x)*127}}let s=new xn(r,t,n,Gn);return s.generateMipmaps=!0,s.minFilter=Jt,s.magFilter=Ot,s.wrapS=s.wrapT=ln,s.repeat.set(1,2.4),s.anisotropy=4,s.needsUpdate=!0,s}function zp(i){let e=new qt({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:i,normalScale:new Ne(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function kp(i){let e=new kr(16773342,0,1.52,1.5);i.add(e);let t=new zt,n=new G,r=null;return(s,o,a)=>{if(r&&s!==r&&e.intensity>.004){e.intensity=Lt.damp(e.intensity,0,32,a);return}if(s&&r!==s){r=s,e.intensity=0;let c=s.o,{frigo:f}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(f?.24:0,f?.48:.35,f?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(f?12641023:16773346)}let l=s?o*(s.o.userData.frigo?.115:.39):0;e.intensity=Lt.damp(e.intensity,l,s?10:14,a),!s&&e.intensity<.001&&(e.intensity=0)}}var Uc=class{constructor(e,t,n){this.rt=new yn(512,512,{type:un,generateMipmaps:!0,minFilter:Jt,samples:0}),this.cam=new an,this.mat4={value:new tt},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new G,this.pose=new zt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new Yt(new G(-5.01,0,-5.76),new G(5.01,.004,.01)),this.clip=new jn,this.vp=new tt,t.onBeforeCompile=r=>{r.uniforms.tOcclusion=this.occlusion,r.uniforms.tMiroir={value:this.rt.texture},r.uniforms.mMiroir=this.mat4,r.uniforms.fMiroir=this.force,r.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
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
        #include <opaque_fragment>`)},this.mesh=new lt(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,r){if(!this.visible(e))return this.epoque=-1,!1;let s=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(r||s<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&s<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,r){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let s=this.cam;n.updateMatrixWorld(),s.copy(n,!1),s.layers.set(0);let o=new G().setFromMatrixPosition(n.matrixWorld),a=new G(0,0,-1).transformDirection(n.matrixWorld);s.position.set(o.x,-o.y,o.z),s.up.set(0,1,0),s.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),s.updateMatrixWorld(),s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrix.elements[0]*=.925,s.projectionMatrix.elements[5]*=.925;let l=new Xn(new G(0,1,0),-.004).applyMatrix4(s.matrixWorldInverse),c=new Nt(l.normal.x,l.normal.y,l.normal.z,l.constant),f=s.projectionMatrix.elements,u=new Nt((Math.sign(c.x)+f[8])/f[0],(Math.sign(c.y)+f[9])/f[5],-1,(1+f[10])/f[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),c.multiplyScalar(2/c.dot(u)),f[2]=c.x,f[6]=c.y,f[10]=c.z+1,f[14]=c.w,this.trier?.(s,!0);let h=r.map(x=>x.visible);r.forEach(x=>{x.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=gi,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,s),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,r.forEach((x,m)=>{x.visible=h[m]})}};var Wp=Math.PI/2;function Gp(i,e,t){let n=e*i.l/i.h/2,r=[[0,0],...i.profil.map(([l,c])=>[c*n*.985,l*e]),[0,e]].map(l=>new Ne(...l)),s=new Kt(r,t),o=s.attributes.position,a=s.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,.5+o.getX(l)/n*.475,Math.min(.995,Math.max(.005,o.getY(l)/e)));return s}function Vp(i,e,t,n){let r=e*i.l/i.h,s=e/.392,o=[],a=[],l=[];for(let c of[1,-1]){let f=o.length/3;for(let u=0;u<=n;u++)for(let h=0;h<=t;h++){let d=h/t,p=u/n,x=Math.sin(Math.PI*d)**.62,m=Math.min(1,Math.max(0,(Math.min(p,1-p)-.045)/.24)),g=Math.sin(m*Wp)**.8,_=.0045*Math.sin(d*23+p*5)*(1-m)+.003*Math.sin(d*9-p*14);o.push((d-.5)*r*(1-.035*g),p*e,c*s*(.0015+.052*x*g+_*x)),a.push(c>0?d:1-d,p)}for(let u=0;u<n;u++)for(let h=0;h<t;h++){let d=f+u*(t+1)+h;c>0?l.push(d,d+1,d+t+2,d,d+t+2,d+t+1):l.push(d,d+t+2,d+1,d,d+t+1,d+t+2)}}return qp(o,a,l)}function qp(i,e,t){let n=new rt;return n.setAttribute("position",new We(i,3)),n.setAttribute("uv",new We(e,2)),t&&n.setIndex(t),n.computeVertexNormals(),n}function Hp(i,e,t,n){let r=new Zt(i,e,t).translate(0,e/2,0),s=r.attributes.uv;for(let o=0;o<s.count;o++)(o<16||o>19)&&s.setXY(o,n[0]+(s.getX(o)-.5)*.012,n[1]+(s.getY(o)-.5)*.02);return r}function By(i,e,t){let n=e*Math.sin(Math.PI/3),r=i/2,s=e/2,o=[],a=[],l=(c,f)=>{for(let u of[0,1,2,0,2,3]){let h=Math.min(u,c.length-1);o.push(...c[h]),a.push(...f?f[h]:[t[0]+.004*u,t[1]])}};l([[-r,0,s],[r,0,s],[r,n,0],[-r,n,0]],[[0,0],[1,0],[1,1],[0,1]]),l([[r,0,-s],[-r,0,-s],[-r,n,0],[r,n,0]],[[0,0],[1,0],[1,1],[0,1]]);for(let c of[-1,1])l(c<0?[[-r,0,-s],[-r,0,s],[-r,n,0]]:[[r,0,s],[r,0,-s],[r,n,0]]);return qp(o,a)}function Xp({serie:i,print:e}){let t=window.BKproduits;if(!t||!kt("abi-badcola"))return null;let n={},r={},s=(g,_)=>(g.userData.loin=_,g);function o(g){if(n[g])return n[g];let _=new sn(kt("abi-"+g));_.colorSpace=Bt,_.anisotropy=8,_.needsUpdate=!0;let b=/^bad(vella|cola|dose)$/.test(g),M=!!t[g].profil,T=/^(paprika|nature|vinegar)$/.test(g);return n[g]=new qt({map:_,emissive:16777215,emissiveMap:_,emissiveIntensity:M?.4:T?.16:.3,roughness:b?.18:.42,envMapIntensity:b?.8:.45,alphaTest:T?.5:0})}let a=(g,_)=>r[g]??=_(),l={badcola:.238,badvella:.238,baddose:.186,cappuccino:.172,macchiato:.172},c=(g,_,b,M,T,v=0)=>i(g,a(_,()=>s(Gp(t[_],l[_],16),Gp(t[_],l[_],8))),o(_),b,M,T,1,1,1,0,v),f=(g,_,b,M,T,v,y=0,S=0,A=0)=>i(g,a(_+b,()=>s(Vp(t[_],b,10,12),Vp(t[_],b,5,6))),o(_),M,T,v,1,1,1,y,S,A),u={badlerone:[()=>By(.365,.07,[.3,.93]),.0615],badgusa:[()=>Hp(.36,.066,.05,[.7,.1]),.067],badwaves:[()=>Hp(.236,.064,.04,[.03,.94]),.065]},h=(g,_,b,M,T,v=0)=>i(g,a(_,u[_][0]),o(_),b,M,T,1,1,1,0,v),d=new Yn(.0165,10,7),p=new Ao(.0125,.02,7,1,!0).rotateZ(Wp);d.userData.loin=new Yn(.0165,6,4);let x=[14158354,16116436,1907232,6959022,2841599].map(g=>new qt({color:g,roughness:.24,envMapIntensity:.9,emissive:g,emissiveIntensity:.2,side:Pt}));function m(g,_,b,M,T,v,y,S,A,E=!1){for(let w=0;w<y;w++)for(let C=0;C<Math.floor(T/.04)-w%2;C++)for(let N=0;N<Math.floor(v/.036);N++){let P=x[S],F=_-T/2+.02+C*.04+w%2*.02+(A()-.5)*.01,I=M-v/2+.018+N*.036+(A()-.5)*.01,D=b+.016+w*.024+(A()-.5)*.005,V=A()*3;if(i(g,d,P,F,D,I,E?1.15:1,E?1.15:1,E?1.15:1),!E&&w===y-1)for(let O of[-1,1])i(g,p,P,F+O*.0225*Math.cos(V),D,I-O*.0225*Math.sin(V),1,1,1,0,V+(O<0?Math.PI:0),0)}}return{boisson:c,chips:f,barre:h,vrac:m,hauteurs:u}}function Yp(i){let e=new Set,t=new Map;i.traverse(r=>{if(r.isInstancedMesh)for(let s of[r.material].flat())e.add(s)});let n=r=>{if(!e.has(r)||r.transparent&&r.side===Pt)return r;if(!t.has(r)){let s=new mi;t.set(r,Object.create(r,{id:{value:s.id},uuid:{value:s.uuid}}))}return t.get(r)};return i.traverse(r=>{!r.isMesh||r.isInstancedMesh||(r.material=Array.isArray(r.material)?r.material.map(n):n(r.material))}),t.size}var Zp=i=>window.BKdata[i],Oy=1.16;async function zy(i){let e=await Ws(i.modele,"mur");return e.scale.setScalar(Oy),e}var Kp=Math.PI,ns=Kp/2,pa=G,$p=(i,e=1)=>new ht(i).multiplyScalar(e),ii=(i,e=.45,t=0,n={})=>new qt({color:i,roughness:e,metalness:t,...n}),_i=(i,e=1,t=null,n={})=>new wi({color:$p(i,e),map:t,...n}),Fc=(i,e,t)=>{let n=Wt(i,e);return t(n.getContext("2d"),i,e),cn(n)};function ma(i,e="#fff",t="#141617",n=1,r=5){return _i(16777215,n,Fc(1024,Math.round(1024/r),(s,o,a)=>{s.fillStyle=t,s.fillRect(0,0,o,a),s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.font="700 "+Math.round(a*.91)+'px "BK"',s.fillText(i,o/2,a*.45,o*.95)}))}var ui=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>setTimeout(i,0));async function Jp(i,e,t){let n=412,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=new Li,o=[],a=[],l=new Map,[c,f]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(De=>new Fi().loadAsync(Zp("garage_floor_"+De+"_1k.jpg")))),Promise.all(e.map(De=>zy(De))),pd()]),u=null,h=async De=>{let qe=await new Fi().loadAsync(Zp(De+".webp"));return qe.colorSpace=Bt,qe.anisotropy=6,qe},d=new Zt,p=new Ct,x=new Ut(1,1,1,16),m=new Yn(1,12,8),g=new kn(1,.057,7,30);function _(De,qe,He,at=0,ut=s){let pt=new _t;return pt.position.set(De,qe,He),pt.rotation.y=at,ut.add(pt),pt}function b(De,qe,He,at,ut,pt,Ft=1,Tt=1,fn=1,pn=0,Hn=0,oe=0){let xe=new lt(qe,He);return xe.position.set(at,ut,pt),xe.scale.set(Ft,Tt,fn),xe.rotation.set(pn,Hn,oe),De.add(xe),window.auditBK?.(De,qe,He,xe),xe}function M(De,qe,He,at,ut,pt,Ft=1,Tt=1,fn=1,pn=0,Hn=0,oe=0){let xe=qe.uuid+(Array.isArray(He)?He.map(Xe=>Xe.uuid).join(":"):He.uuid);l.has(xe)||l.set(xe,{geo:qe,mat:He,list:[]});let Ge=new tt().compose(new pa(at,ut,pt),new zt().setFromEuler(new Ht(pn,Hn,oe)),new pa(Ft,Tt,fn));return De.updateWorldMatrix(!0,!1),l.get(xe).list.push(Ge.premultiply(De.matrixWorld)),window.auditBK?.(De,qe,He,Ge),Ge}let T=(De,qe,...He)=>M(De,d,qe,...He),v=(De,qe,He,at,ut,pt,Ft,Tt=0,fn=0,pn=0)=>M(De,p,qe,He,at,ut,pt,Ft,1,Tt,fn,pn),y=(De,qe,He,at,ut,pt,Ft,Tt="y")=>M(De,x,qe,He,at,ut,pt,Ft,pt,Tt==="z"?ns:0,0,Tt==="x"?ns:0);function S(De,qe,He,at){let ut=new In(at.map(pt=>new pa(...pt)));b(De,new Pn(ut,Math.max(14,at.length*3),He,7,!1),qe,0,0,0)}function A(De,qe,He,at,ut,pt,Ft,Tt,fn="",pn=10){let Hn=b(De,d,K,He,at,ut,pt,Ft,Tt);return o.push({id:qe,o:Hn,label:fn,max:pn}),Hn}function E(De,qe,He,at,ut,pt){let Ft=new kr(De,qe,pt,1.8);return Ft.position.set(He,at,ut),s.add(Ft),Ft}let w=ii(8620433,.27,.87),C=ii(15592941,.16,.94),N=ii(1315864,.54,.19),P=ii(2566187,.3,.76),F=ii(592140,.55),I=ii(12369088,.34,.68),D=ii(15000022),V=ii(13110302,.27,.43),O=_i(16768938,3),k=_i(14491174,1.52),B=_i(15267839,1.33),K=new wi({visible:!1}),te=ii(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:Pt}),Y=zp(Op()),se=yd(),ye=_i(0,1,se,{transparent:!0,depthWrite:!1,opacity:.94});function q(De,qe,He,at,ut){v(De,ye,qe,.008,He,at,ut,-ns)}s.background=$p(461590),s.fog=new vo(2631731,.015);let[H,W,j]=c;H.colorSpace=Bt,c.forEach(De=>{De.wrapS=De.wrapT=ln,De.repeat.set(2.5,2),De.anisotropy=8});let re=new Uc(new Ct(12.4,8.65).rotateX(-ns).translate(0,0,-4.32),ii(13748670,.82,.025,{map:op(H,r),normalMap:W,roughnessMap:j,normalScale:new Ne(.096,.096),envMapIntensity:.32}),2);s.add(re.mesh);let fe={scene:s,groupe:_,b:T,pl:v,mesh:b,cible:A,serie:M,tube:y,metal:P,chrome:C,acier:w,black:F,joint:N,red:k,rouge:V,glace:B,ombre:ye,sign:ma,print:Fc,lit:_i,std:ii,map:H,normalMap:W,roughnessMap:j,reel:r,solOmbre:q,rond:x,sphere:m,alum:I,blanc:D,verre:te,arrondi:g};fe.abi=Xp(fe),await ui(),ap(fe),await ui(),xp(fe),await ui(),sp(fe),await ui(),fp(fe);let Ee=t.canettes.map((De,qe)=>_i(16777215,.85,Fc(256,72,(He,at,ut)=>{He.fillStyle="#ffedde",He.fillRect(0,0,at,ut),He.fillStyle="#181917";for(let pt=7;pt<99;pt+=4)He.fillRect(pt,7,1+r()*3,44);He.font="bold 20px sans-serif",He.fillText("BK  0"+(qe+1),10,69),He.fillStyle="#cd0b16",He.font='700 50px "BK"',He.fillText("330 ML",113,54,139)}))),Q=ua(16),ie=e.find(De=>De.type==="debardeur"),Ie=ua(9);Q.corps.userData.loin=Ie.corps,Q.metal.userData.loin=Ie.metal,m.userData.loin=new Yn(1,7,5),x.userData.loin=new Ut(1,1,1,8);let Ae=Nd(ie),Me=-Kp*.94,be=Y.normalMap.clone();be.repeat.set(1,1),be.needsUpdate=!0,Ae.normalMap=be,Ae.normalScale=new Ne(.37,.37);let $=await Gd({serie:M,produits:e,espace:t,models:f});if(fe.sachets?.length){let De=oa(24,28),qe=await vu();De.userData.loin=oa(12,14);for(let He of fe.sachets){let at=new _t;at.applyMatrix4(He),$.ajouter("chips0",[M(at,De,qe,0,aa*.502,0,aa,aa,aa)],qe)}}for(let[De,qe]of fe.badchips||[]){let He=new _t;He.applyMatrix4(De),fe.abi.chips(He,qe,.226,0,0,0)}let Ce=(De,qe,He,at,ut,pt,Ft)=>{let Tt=-ns+pt+(r()-.5)*.31;$.ajouter("can"+Ft,[M(De,Q.corps,Ae,qe,He,at,ut,ut,ut,0,Tt),M(De,Q.metal,I,qe,He,at,ut,ut,ut)],Ae)};await ui();let Ue=Dp(fe),de=ii(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39});await ui();let z=vp(fe),ke=["500 ml","250 ml","250 ml"].map(De=>ma(De,"#181a20","#e6e5dc",.95,3.55)),Pe=["CHANGE D\u2019ADDICTION","BADDIES KILL","PRENDS TA DOSE D\u2019ART"].map(De=>ma(De,"#ebe9dd","#19252a",.91,7)),Be=[["badcola","badvella"],["baddose","baddose"],["cappuccino","macchiato"]],he=ii(592654,.62),ee=_i(2314495,2.3);for(let De=0;De<3;De++){let qe=_(-5.705,0,-2.56-De*1.86,ns);T(qe,P,0,1.31,0,1.85,2.62,.24),T(qe,de,0,1.32,.132,1.76,2.12,.035),T(qe,N,0,.16,.39,1.852,.32,.78),T(qe,w,0,2.455,.39,1.852,.3,.78),T(qe,N,0,2.45,.774,1.81,.27,.033),v(qe,Pe[De],0,2.454,.796,1.15,.161),De!==1&&T(qe,ee,De===0?-.92:.92,1.323,.81,.012,2.53,.014);for(let He of[.06,2.586])T(qe,ee,0,He,.81,1.85,.012,.014);for(let He=0;He<11;He++)T(qe,he,0,.052+He*.021,.794,1.74,.013,.028);for(let He of[-.899,0,.899]){T(qe,P,He,1.32,.47,.057,2.02,.715),T(qe,w,He,1.32,.828,.021,1.99,.018);for(let at of[-1,1])Math.abs(He+at*.045)<.9&&T(qe,B,He+at*.045,1.32,.682,.016,1.994,.014)}for(let He of[-1,1]){let at=.45*He;v(qe,Y,at,1.326,.81,.834,1.965);for(let ut of[.35,2.29])T(qe,P,at,ut,.81,.87,.042,.056);y(qe,C,He*.11,1.38,.898,.016,.65);for(let ut of[1.06,1.7])y(qe,w,He*.11,ut,.85,.017,.106,"z");for(let ut=0;ut<7;ut++){let pt=.38+ut*.269;T(qe,w,at,pt,.444,.84,.019,.555),T(qe,N,at,pt+.012,.727,.838,.031,.018);let Ft=De===1?ut<2||ut>4:ut!==3&&ut!==(He>0==(De===0)?4:2);for(let Tt=0;Tt<3;Tt++)v(qe,Ft?ke[De]:Ee[De],at+(Tt-1)*.285,pt+.015,.738,.103,.029);for(let Tt=0;Tt<8;Tt++)for(let fn=0;fn<1;fn++){if(r()<.03)continue;let pn=at+(Tt-3.5)*.099,Hn=.63-fn*.104-r()*.012;if(Ft){if(fe.abi){let Ge=Be[De][(+(He>0)+(ut>2?1:0))%2];fe.abi.boisson(qe,Ge,pn,pt+.011,Hn,(r()-.5)*.24);continue}let xe=[[0,3,5,6,7,0,6],[3,0,5,7,2,6,0],[4,2,1,1,4,2,1]][De][(ut+(He>0?2:0)+(Tt>=5?1:0))%7];z(qe,pn,pt+.01,Hn,xe);continue}Ce(qe,pn,pt+.01,Hn,1.16,ut%3===1?Me:0,De)}}}q(qe,0,.76,4.4,1.3),A(qe,"can"+De,0,1.29,.831,1.84,De===1?.8:.63,.09,De===1?ie.court:"",8).userData.frigo=!0}await ui();let _e=_(5.72,0,-4.63,-ns);T(_e,P,0,1.35,0,5.92,2.7,.1);for(let De=0;De<27;De++)T(_e,w,0,.05+.1*De,.06,5.89,.01,.024);let Re=5.76/e.length;for(let De=0;De<=e.length;De++){let qe=(De-e.length/2)*Re;for(let He of[.18,.75])y(_e,w,qe,1.31,He,.031,2.62);for(let He of[.12,.78,2.07,2.55])y(_e,w,qe,He,.465,.023,.61,"z")}for(let De of[.12,.78,2.53])T(_e,N,0,De,.465,5.88,.059,.81),T(_e,w,0,De,.883,5.88,.03,.044),T(_e,w,0,De-.034,.79,5.77,.013,.024);y(_e,C,0,2.16,.54,.022,5.84,"x");let U=_i(16777215,.85,gd(),{transparent:!0}),R=.81,J=await Mp(fe,{atelier:_e,produits:e,models:f,travee:Re,base:R,rail:{y:2.16,z:.54}});for(let De=0;De<e.length;De++){let qe=(De-(e.length-1)/2)*Re,He=e[De],at=_(qe,0,.54,0,_e);window.BKombres||v(at,ye,0,1.53,-.42,2.3,1.84);let ut=ma((De+1).toString().padStart(2,"0")+"    /    "+He.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);v(at,ut,0,2.343,.12,1.334,.211),T(at,O,0,2.215,.125,1.13,.009,.071),T(at,w,0,2.236,.116,1.156,.027,.093);for(let pt=0;pt<3;pt++){let Ft=(pt-1)*.53;T(at,N,Ft,.427,-.05,.391,.5,.525),v(at,U,Ft,.427,.218,.2,.11),(He.type!=="debardeur"||pt!==1)&&Ue.plier(at,J,He.modele,pt,Ft)}q(at,0,.31,3,1.32),A(at,He.id,0,1.37,.065,1.8,2.25,.44,He.court,8).userData.rack=!0}await ui();let ge=_i(16718374,2.1,xd(),{transparent:!0,depthWrite:!1}),ce=rp({abi:fe.abi,stock:$,couronne:ge,reel:r,groupe:_,b:T,pl:v,mesh:b,cible:A,serie:M,curve:S,tube:y,rond:x,metal:P,chrome:C,acier:w,black:F,joint:N,red:k,rouge:V,chaud:O,ombre:ye,produits:e,espace:t,sign:ma,print:Fc,lit:_i,std:ii});await ui();let Le=await yp(fe,h);a.push(...Le.videos);let ne=_(0,0,-6.33),{afficherVente:ae,pos:le}=ce.comptoir(ne),we=Wt(512,284),X=cn(we);v(le,_i(16777215,1.37,X),0,.362,.049,.578,.323,-.14);function Se(De,qe){let He=we.getContext("2d");He.fillStyle="#021914",He.fillRect(0,0,512,284),He.fillStyle="#a1fbe0",He.font='500 27px "Code"',He.fillText("BK  /  CAISSE 01",31,52),He.fillText("-------------------------",31,78),He.font='700 105px "BK"',He.fillText(De?qe:qe||"BIENVENUE",27,182,460),He.font='500 27px "Code"',He.fillText(De?De+" ARTICLE"+(De>1?"S":""):"GEN\xC8VE",31,252),X.needsUpdate=!0,ae(De,qe)}Se(0,""),A(ne,"cart",0,.512,.457,2.56,.988,.043),A(le,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let De=0;De<3;De++){let qe=fa,He=_((De-1)*.106,1.054+dn.h*qe/2,.064,(De-1)*.14,ne);$.paquet(He,De>1?"pack1":"pack0",0,0,0,qe,0),A(He,["pack0","sticker","pack1"][De],0,0,.008,.102,.142,.062)}for(let De of[-1,1]){let qe=_(De*.985,1.052,.02,-De*.16,ne),He=fa,at=dn.l*He+.009,ut=dn.h*He,pt=De<0&&!!window.BKchat;if(!pt){T(qe,F,0,-.004,0,.285,.012,.118);for(let fn=0;fn<3;fn++)for(let pn=0;pn<3-fn;pn++)$.paquet(qe,De<0?"pack0":"pack1",(pn-(2-fn)/2)*at,ut*(fn+.5)+.003,(r()-.5)*.01,He,(r()-.5)*.12)}let Ft=_(De*.426,1.115,.247,-De*.075,ne);$.etui(Ft,+(De>0));let Tt=A(Ft,"case"+ +(De>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(De>0?"Blanc":"Noir"),6.6);Tt.userData.etui=!0,Tt.userData.tarif="T-shirt",pt||A(qe,De<0?"pack0":"pack1",0,.178,0,.265,.356,.12)}let ve=_(-1.524,1.176,.24,.155,ne),ze=Ue.poste(ve);A(ve,"radio",0,.02,.01,.69,.31,.24);let Fe=ve.getWorldPosition(new pa),Ve=new pa,et=-1;E(16772571,1.52,.14,3.17,-3.54,5.94),await ui();let dt=await dp(fe,ne);{let De=_(-5.13,.055,-8.3,.1),qe=1.02/dn.h;T(De,F,0,-.028,0,.74,.055,.34),T(De,V,0,.002,0,.71,.004,.31),$.paquet(De,"pack0",0,.51,0,qe,0),A(De,"pack0",0,.51,0,dn.l*qe,1.02,dn.p*qe+.03),q(De,0,0,1.15,.75)}let Oe=await Ap({...fe,pl:v},ne,{x:-.965,y:1.049,z:0,ry:.16,taille:.5,leger:matchMedia("(pointer:coarse)").matches}),$e=wp({...fe,cible:A,pl:v},s,{x:-1.85,y:1.369,z:-2.47,leger:matchMedia("(pointer:coarse)").matches}),st=Ep({...fe,focus:o,pl:v,chaud:O,image:h});await st;let Ze=await Lp(fe);await ui();let St=Np(s,l);re.trier=St;let tn=new Bi(13884922,12035744,.49);s.add(tn);for(let De of[-1.4,1.4])E(16724016,.022,De,.086,-5.698,.93);for(let De of[-1,1])E(16772048,2.36,De*1.257,2.644,-7.008,3.51),E(De<0?16768420:16772057,De<0?3.14:2.65,De*3.47,2.93,-6.69,4.5),E(13359344,1.62,De*2.45,3.18,-1.32,5.26);E(13033215,1.79,-4.13,2.75,-5.76,5.5),E(13033215,1.71,-4.07,2.65,-2.86,4.38),E(16773089,2.84,4.18,2.267,-5.976,4.98),E(16774119,2.75,4.07,2.266,-3.18,4),E(16770758,5.46,.08,2.91,-5.95,4.32),window.cuireBK&&window.cuireBK({Matrix4:tt,Vector3:G},s),await ui(),await Bp(s,re),performance.mark("geometrie"),s.environment=await Vd(i,s,re),s.environmentIntensity=.33,await ui();let ri=kp(s);Yp(s);let Un=matchMedia("(prefers-reduced-motion: reduce)"),$n=Sp(J,s),is=await st,Er={cible:null,cam:null};function wr(De,qe,He,at,ut,pt=1,Ft=!0){if(ce.eclairer(pt,qe),Ze.step(De,qe,He),$n.avancer(De,qe,He,Un.matches||at),is.maj(De,qe,He,Un.matches),$e.maj(qe),Oe?.maj(De,qe,He,Un.matches),ze(qe),dt.maj(De,Un.matches),window.BKradio?.playing){He.getWorldPosition(Ve);let Tt=Math.round(20/(1+.34*Math.max(0,Ve.distanceTo(Fe)-1.1)**1.45))/20;Tt!==et&&(et=Tt,dispatchEvent(new CustomEvent("oreille-bk",{detail:Tt})))}else et=-1;Le.maj(He,qe,at,Un.matches||!!navigator.connection?.saveData)}return{servir:dt.servir,portant:J,scene:s,sol:re,trier:St,stock:$,tissus:u,focus:o,maj:wr,afficheur:Se,clips:a,signal:ri,chargerVille:Ze.chargerVille,souffle:$n,compilation:Er,eclair:()=>is.eclair?.(),reveiller:()=>Oe?.reveiller()}}function jp(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:i,plateau:e,stick:t,spots:n,items:r,rayons:s,selectThing:o,highlight:a,help:l,reduced:c,perdu:f,basketState:u,held:h})=>{let d=i.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new Gs({canvas:i,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=Hr,p.toneMapping=Ho,p.toneMappingExposure=1.06;let x=new an(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let m=new Map(jp().produits.map(oe=>[oe.id,oe])),g=s.portants.map(oe=>{let xe=r.get(oe),Ge=m.get(xe?.modele||oe);if(!Ge)throw Error("Mod\xE8le du portant absent");return{...Ge,id:oe,modele:Ge.id,court:xe?.nom||"Indisponible",prix:xe?.prix??0,tarif:xe?xe.statut==="archive"?"Archive":xe.statut==="bientot"?"Bient\xF4t":window.montantBK(xe.prix):"Indisponible"}}),_=oe=>oe.map(xe=>{let Ge=g.findIndex(Xe=>Xe.id===xe);if(Ge<0)throw Error("Emplacement 3D sans mod\xE8le");return Ge}),b={comptoir:_(s.cartouches),canettes:_(s.canettes)},M=document.querySelector("#pack-pin"),T=document.querySelector("#cam-pin");T.onclick=()=>o("cam04"),performance.mark("moteur");let v=await Jp(p,g,b);if(f())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let y=Od(v.scene),S=null,A=null,E=null,w={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:v.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let C=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,N=zd(p,v.scene,x,C),P=N.target,F=null,I=null,D=null,V=!0,O=0,k=52,B=62,K=(C?89e4:177e4)*(window.modeLeger?.55:1),te=K,Y=0,se=0,ye=0,q=0,H=!0,W=.03,j=!0;function re(){let oe=innerWidth,xe=innerHeight,Ge=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(te/(oe*xe)));p.setSize(Math.round(oe*Ge),Math.round(xe*Ge),!1),N.setSize(i.width,i.height),v.sol.taille(i.width,i.height),x.aspect=oe/xe,k=Ae(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),B=Math.max(k,x.aspect>1.45?76:x.aspect<.59?92:65),Me.home[5]=x.aspect>1.45?Ae((Math.atan(1.195/x.aspect)*360/Ie-k)/(B-k),.49,1):1,x.fov=Lt.lerp(k,B,O),Me.counter[1]=-7.61+Ae((x.aspect<.82?2.16:2.72)/(x.aspect*Math.tan(k*Math.PI/360)),4.94,5.99);let Xe=Ae((1.62-x.aspect)*2.5,0,1);Me.counter[3]=-.015-.03*Xe,Me.counter[4]=1.88-.064*Xe,Me.counter[5]=B<=k?0:Ae((61.5-k)/(B-k),0,1),Me.home[1]=x.aspect<.87?-.26:-.15,Me.home[2]=0,Me.cafe[1]=x.aspect<.82?-6.94:-6.61,Me.cafe[4]=x.aspect<.82?1.43:1.52,Me.billets[1]=x.aspect<.82?-6.43:-6.75;let L=x.aspect>=1.55,Z=L?2.62:1.04,ue=Math.max(B,Math.min(116,Math.atan((L?1.33:.675)/x.aspect)*360/Ie));Me.rack[0]=Z,Me.cold[0]=-Z,Me.cold[4]=Me.rack[4]=L?1.55:2.28,Me.cold[3]=Me.rack[3]=L?-.062:-.147,B===k&&ue>k&&(Me.home[5]=0,B=ue),Me.cold[5]=Me.rack[5]=B===k?1:(ue-k)/(B-k),Me.door[2]=Ie+.246,Me.home[3]=x.aspect<.87?-.105:-.09,F?he():!A&&I&&Me[I]&&!be.length&&z(Me[I]),x.updateProjectionMatrix(),A&&S.cadrer(),j=!0}let fe=new AbortController,Ee={signal:fe.signal};addEventListener("resize",()=>{H||re()},Ee);let Q=x.position,ie=x.rotation,Ie=Math.PI,Ae=Lt.clamp,Me={counter:[0,-3.22,0,-.045,1.816,0],cafe:[-3.63,-6.61,0,-.076,1.52,0],billets:[4.007,-6.75,0,-.046,1.61,0],home:[0,-.15,0,-.09,1.58],cold:[-1,-4.42,Ie/2,-.057,1.59],rack:[1,-4.63,-Ie/2,-.059,1.514],door:[1.78,-1.96,Ie+.246,.084,1.55,0]},be=[],$=null,Ce=null,Ue=0,de=0;function z([oe,xe,Ge,Xe,L,Z=1]){O!==Z&&(O=Z,x.fov=Lt.lerp(k,B,Z),x.updateProjectionMatrix()),Q.set(oe,L,xe),ie.set(Xe,Ge,0),j=!0}function ke(oe,xe=!1){let Ge=id([Q.x,Q.z],oe.slice(0,2));if(!Ge)return!1;let Xe=rd(Ge),L=[Q.x,Q.z,ie.y,ie.x,Q.y,O],Z=oe.slice();Z[5]??=1,Z[2]=L[2]+Math.atan2(Math.sin(Z[2]-L[2]),Math.cos(Z[2]-L[2]));let ue=xe?Math.max(.22,Xe.longueur/2.65):Ae(.42+Xe.longueur*.141+Math.abs(Z[2]-L[2])*.095,.49,1.73);return be=[{from:L,to:Z,duration:ue,age:0,guide:Xe}],xe&&y.placer(Z[0],Z[1]),!0}function Pe(){Ce=null,Ue=de=0,t.firstElementChild.style.transform=""}function Be(){$e=null,st=null,be=[],y.effacer(),$=null,Pe(),h.clear()}function he(){let oe=x.aspect<.82;if(F.numero===4){let{x:xe,y:Ge,z:Xe,yaw:L,pitch:Z}=Iu;Q.set(xe,Ge,Xe),ie.set(Z,L,0),x.fov=Ae(Math.atan(.958/x.aspect)*360/Ie,69,101)}else Q.set(-3.48,3.13,-1.22),ie.set(oe?-.36:-.39,oe?-.56:-.573,0),x.fov=oe?Ae(Math.atan(.431/x.aspect)*360/Ie,70,91):54;x.updateProjectionMatrix(),j=!0}function ee(oe,xe=4){if(oe&&F&&xe!==F.numero){F.numero=xe,he(),v.sol.epoque=-1;return}if(oe!==!!F){if(Un.stop(),Be(),$e=st=null,V=!1,oe)F={pose:[Q.x,Q.z,ie.y,ie.x,Q.y,O],anchor:I,numero:xe},I=null,e(!1),M.hidden=!0,he();else{let Ge=F;F=null,I=Ge.anchor,z(Ge.pose),a(I),x.fov=Lt.lerp(k,B,O),x.updateProjectionMatrix(),v.sol.epoque=-1,j=!0}v.signal(null,0,1)}}function _e(oe){if(!(F||A)&&Object.hasOwn(Me,oe)){if(Un.stop(),Be(),V=!1,$e=null,st=null,I=oe,a(oe),c.matches){z(Me[oe]);return}ke(Me[oe])||(I=null,a(null))}}function Re(oe,xe){let Ge=Q.x,Xe=Q.z;Mr([Ge,Xe],[Ge+oe,Xe+xe])?(Q.x+=oe,Q.z+=xe):(Mr([Ge,Xe],[Ge+oe,Xe])&&(Q.x+=oe),Mr([Q.x,Xe],[Q.x,Xe+xe])&&(Q.z+=xe)),j=!0}let U=(...oe)=>Number(oe.some(xe=>h.has(xe)));function R(oe){let xe=Ue+U("d")-U("q","a"),Ge=de+U("z","w","arrowup")-U("s","arrowdown"),Xe=U("arrowleft")-U("arrowright"),L=oe*2.15;if((xe||Ge)&&(Q.y>1.82||O>1.01)){let Z=c.matches?1:1-Math.exp(-9*oe);z([Q.x,Q.z,ie.y,ie.x,Lt.lerp(Q.y,1.58,Z),Lt.lerp(O,1,Z)])}if(Xe||xe||Ge){I&&(I=null,a(null)),V=!1,be=[],y.effacer(),ie.y+=Xe*oe*1.72;let Z=Math.cos(ie.y),ue=Math.sin(ie.y),me=L/Math.max(1,Math.hypot(xe,Ge));Re((xe*Z-Ge*ue)*me,(-Ge*Z-xe*ue)*me);return}if(!be.length&&!V&&!$&&!st&&!E&&Un.avancer(oe,$e,ri),be.length){let Z=be[0],ue=Math.min(1,(Z.age+=oe)/Z.duration),me=ue*ue*(3-2*ue),pe=Z.from.map((Ye,Qe)=>Lt.lerp(Ye,Z.to[Qe],me));[pe[0],pe[1]]=Z.guide.position(me),ue>=1?(be.shift(),I&&Me[I]?z(Me[I]):z(pe)):z(pe)}}let J=new Go,ge=new Ne,ce=new G,Le=new Xn(new G(0,1,0),0),ne=new Ei,ae=new G,le=new Yt(new G(-.5,-.5,-.5),new G(.5,.5,.5));for(let oe of v.focus)oe.o.updateWorldMatrix(!0,!1),oe.inv=oe.o.matrixWorld.clone().invert(),oe.centre=new G().setFromMatrixPosition(oe.o.matrixWorld);let we=hu.map(({x:oe,z:xe,demiX:Ge,demiZ:Xe,h:L})=>new Yt(new G(oe-Ge,0,xe-Xe),new G(oe+Ge,L,xe+Xe))),X=new G,Se=!1;function ve(oe,xe){J.setFromCamera(ge.set(oe/innerWidth*2-1,1-xe/innerHeight*2),x);let Ge=1/0,Xe=null;for(let L of v.focus)if(ne.copy(J.ray).applyMatrix4(L.inv),ne.intersectBox(le,ae)){let Z=ae.applyMatrix4(L.o.matrixWorld).distanceToSquared(Q);Z<Ge&&(Ge=Z,Xe=L)}Se=!1;for(let L of we)if(J.ray.intersectBox(L,X)){let Z=Xe?.id.startsWith("souvenir")?.17:.001;if(X.distanceTo(Q)+Z<Math.sqrt(Ge))return Se=!0,null}return Xe&&(Xe.recul=Math.sqrt(Ge)),Xe}let ze=oe=>!!oe&&/^(pack|case)\d+$/.test(oe.id)&&v.stock.indisponible(oe.id,J.ray);function Fe(){let oe=new Map;for(let xe of v.stock.units)!xe.disponible&&!oe.has(xe.code)&&(ce.copy(xe.centre).project(x),ce.z>0&&ce.z<1&&Math.abs(ce.x)<.95&&Math.abs(ce.y)<.9&&oe.set(xe.code,[Math.round((ce.x+1)*innerWidth/2),Math.round((1-ce.y)*innerHeight/2)]));return[...oe.values()]}let Ve=[0,.07,-.07,.14,-.14,.22,-.22,.3,-.3,.38,-.38];function et(){if(H||be.length||A||E||F)return null;x.updateMatrixWorld();for(let oe of[0,-.06,.06,-.12,.12])for(let xe of Ve){let Ge=innerWidth*(.5+oe),Xe=innerHeight*(.5+xe),L=ve(Ge,Xe);if(L&&L.id!=="door"&&!ze(L)&&L.recul<2.5)return{f:L,x:Ge,y:Xe}}return null}function dt(oe,xe,Ge){if(oe.id==="cafe"){Q.z>-6.03||Math.abs(Q.x+3.63)>.72?_e("cafe"):v.servir();return}if(oe.id==="billets"){_e("billets");return}o(oe.id,{x:xe,y:Ge,edition:oe.o.userData.edition})}for(let oe of v.focus)if(oe.label&&!oe.id.startsWith("film")){let xe=document.createElement("button");if(xe.dataset.id=oe.id,xe.hidden=!0,xe.textContent=oe.id==="door"?"\u2197":"+",oe.o.userData.tarif){xe.className="tarif",xe.dataset.p=oe.id,xe.textContent=oe.o.userData.tarif;let Xe=document.createElement("i");Xe.textContent="+",xe.append(Xe)}(oe.o.userData.rack||oe.o.userData.frigo)&&(xe.className="article-3d",xe.setAttribute("title",oe.label));let Ge=document.createElement("span");Ge.textContent=oe.label,xe.append(Ge),xe.setAttribute("aria-label",oe.label+(oe.o.userData.piece?", voir le paquet":"")),oe.o.userData.etui&&(xe.title=oe.label),xe.onclick=()=>{let Xe=xe.getBoundingClientRect();o(oe.id,{x:Xe.x+Xe.width/2,y:Xe.y+Xe.height/2})},n.append(xe),oe.el=xe}function Oe(){M.hidden=!!F||I!=="counter"||!!be.length,x.updateMatrixWorld();let oe=[];T.hidden=M.hidden||x.aspect>=.82,T.hidden||(ce.set(2.285,1.777,-6.437).project(x),T.style.top=Math.round((1-ce.y)*innerHeight/2)+"px"),M.hidden||(ce.set(0,.955,-5.76).project(x),M.style.top=Math.round((1-ce.y)*innerHeight/2+(x.aspect<.82?11:0))+"px"),n.dataset.vue=I||"";for(let xe of v.focus)if(xe.el){let Ge=xe.el;if(xe.shown=!1,be.length||xe.o.userData.etui&&I!=="counter"||I==="home"||I==="cafe"||I==="billets"&&xe.id!=="gratter"||I==="cold"&&!xe.o.userData.frigo||I==="counter"&&(xe.o.userData.rack||xe.o.userData.frigo)||I==="rack"&&!xe.o.userData.rack||(ce.copy(xe.centre),ce.distanceTo(Q)>xe.max)||xe.id==="cart"&&(x.aspect<.82||xe.centre.x<1.7))continue;if(xe.o.userData.piece){if(I!=="counter"&&ce.distanceTo(Q)>8)continue;ce.y=2.5}else xe.o.userData.rack?ce.y-=.29:xe.id.startsWith("film")?ce.y+=.49:xe.id==="cart"&&ce.set(1.079,.605,-5.858);ce.project(x);let Xe=(ce.x+1)*innerWidth/2,L=(1-ce.y)*innerHeight/2,Z=xe.o.userData.piece?innerWidth<670?33:45:22;if(ce.z>1||ce.z<0||Xe<Z||Xe>innerWidth-Z||L<(innerHeight<480?52:81)||L>innerHeight-90||xe.o.userData.piece&&I!=="counter"&&(oe.some(ue=>Math.abs(ue.x-Xe)<74&&Math.abs(ue.y-L)<40)||Math.cos(ie.y)<.4)||!xe.o.userData.piece&&(oe.some(ue=>Math.abs(ue.x-Xe)<(ue.tag?65:44)&&Math.abs(ue.y-L)<39)||ve(Xe,L)?.id!==xe.id))continue;Ge.style.transform="translate3d("+Math.round(Xe)+"px,"+Math.round(L)+"px,0) translate(-50%,-50%)",xe.shown=!0,oe.push({x:Xe,y:L,tag:xe.o.userData.piece})}for(let xe of v.focus)xe.el&&xe.el.hidden===xe.shown&&(xe.el.hidden=!xe.shown)}let $e=null,st=null,Ze=!1,St=null,tn=v.focus.filter(oe=>{let xe=oe.o.userData;return xe.piece||xe.rack||xe.frigo});function ri(oe,xe){I&&(I=null,a(null)),V=!1,y.effacer(),be=[],ie.y+=oe,ie.x=Ae(ie.x+xe,-1.09,1.07),j=!0}let Un=kd(c);for(let oe of v.focus)if(oe.el){let xe=()=>{st=oe,$e=null},Ge=()=>{st===oe&&(st=null)};oe.el.onpointerenter=xe,oe.el.onpointerleave=Ge,oe.el.onfocus=xe,oe.el.onblur=Ge}let $n=null;function is(oe){x.updateMatrixWorld();let xe=Q.z<-4.31&&Math.abs(Q.x)<2.33&&Math.cos(ie.y)>.69&&ie.x>-.845&&ie.x<.42&&!be.length,Ge=xe&&e.selection(),Xe=Ge&&tn.find(pe=>pe.o.userData.piece&&pe.id===Ge)||st||!$&&$e&&ve($e.x,$e.y);if(Xe?.o?.userData.rack&&$e&&!$){let pe=$n?.id===Xe.id?$e.x-$n.x:0,Ye=$n?.id===Xe.id?$e.y-$n.y:0;$n?.id!==Xe.id?(v.souffle.pousser(Xe.id,0,-.16,.5),dispatchEvent(new CustomEvent("son-bk",{detail:{nom:"cintre",volume:.4,vitesse:.95+.1*Math.random(),mini:420}}))):(pe||Ye)&&v.souffle.pousser(Xe.id,Ae(-pe*.0042,-.35,.35),Ae(-Ye*.0015,-.2,.2),Ae(-pe*.017,-1.3,1.3)),$n={id:Xe.id,x:$e.x,y:$e.y}}else $n=null;let L=null,Z=0,ue=100;if(!be.length&&!V)for(let pe of tn){ce.copy(pe.centre);let Ye=ce.distanceTo(Q);if(ce.project(x),ce.z<0||ce.z>1||Math.abs(ce.x)>1.05||Math.abs(ce.y)>1.08)continue;let Qe=Xe===pe,Ke=pe.o.userData.piece?3.7:pe.o.userData.frigo?2.36:2.08;if(!Qe&&(Ye>Ke||Math.abs(ce.x)>.72||Math.abs(ce.y)>.77))continue;let Je=Qe?-1:Math.hypot(ce.x,ce.y*.62)+Ye*.102-(pe===St?.035:0);Je>=ue||!Qe&&ve((1+ce.x)*innerWidth/2,(1-ce.y)*innerHeight/2)!==pe||(ue=Je,L=pe,Z=Qe?1:Lt.smoothstep(Ke-Ye,0,.92))}St!==L&&(St?.el?.classList.remove("lit"),L?.el?.classList.add("lit"),St=L),v.signal(St,Z,oe);let me=xe;(me||Ze!==me)&&e(me,St?.o.userData.piece?St.id:null),Ze=me}i.onpointerdown=oe=>{oe.button!==0&&oe.button!==2||$||($e=st=null,i.setPointerCapture(oe.pointerId),$={id:oe.pointerId,x:oe.clientX,y:oe.clientY,d:0,button:oe.button})},i.oncontextmenu=oe=>oe.preventDefault(),i.onpointerleave=()=>{$e=null},i.onpointermove=oe=>{let xe=oe.clientX,Ge=oe.clientY;if(!$){$e=oe.pointerType==="mouse"&&!H&&!be.length&&!A&&!E?{x:xe,y:Ge}:null;let Z=ve(xe,Ge);i.style.cursor=Z&&!ze(Z)?"pointer":"grab";return}if(oe.pointerId!==$.id)return;let Xe=xe-$.x,L=Ge-$.y;$.x=xe,$.y=Ge,$.d+=Math.abs(Xe)+Math.abs(L),!($.d<5)&&ri(...Un.glisser(oe,Xe,L,x.fov))},i.onpointerup=oe=>{if(!$||$.id!==oe.pointerId)return;let xe=$.d<5&&$.button===0;if($=null,!xe)return;let Ge=ve(oe.clientX,oe.clientY);if(ze(Ge))return;if(Ge){dt(Ge,oe.clientX,oe.clientY);return}if(Se)return;let Xe=J.ray.intersectPlane(Le,new G);if(Xe&&Xe.distanceTo(Q)<12){let[L,Z]=nd(Xe.x,Xe.z);if(Math.hypot(L-Q.x,Z-Q.z)<.06)return;I=null,V=!1,a(null);let ue=[L,Z,ie.y,ie.x,1.58,1];c.matches?z(ue):ke(ue,!0)}},i.onpointercancel=()=>$=null;function Er(oe){if(oe.pointerId!==Ce)return;let xe=t.getBoundingClientRect(),Ge=oe.clientX-xe.left-xe.width/2,Xe=oe.clientY-xe.top-xe.height/2,L=xe.width*.33,Z=Math.max(L,Math.hypot(Ge,Xe));Ue=Ge/Z,de=-Xe/Z,t.firstElementChild.style.transform="translate("+Ue*L+"px,"+-de*L+"px)"}t.onpointerdown=oe=>{Ce=oe.pointerId,t.setPointerCapture(Ce),Er(oe)},t.onpointermove=Er,t.onlostpointercapture=Pe,addEventListener("blur",Be,Ee);function wr(oe,xe){return oe.startsWith("mur:")?v.stock.portant(oe.slice(4)):(x.updateMatrixWorld(),ge.set(xe?.x!=null?xe.x/innerWidth*2-1:0,xe?.y!=null?1-xe.y/innerHeight*2:0),J.setFromCamera(ge,x),v.stock.chercher(oe,J.ray,x,ge,xe?.edition)||(oe.startsWith("chips")?v.stock.units.find(Ge=>Ge.code===oe):null))}function De(oe,xe,Ge){if(A||E||F)return!1;Un.stop(),Be(),$e=st=null,V=!1,e(!1),l("");let Xe=oe.startsWith("mur:")?"rack":oe.startsWith("can")?"cold":"counter";xe?.x==null&&!oe.startsWith("chips")&&(I!==Xe||!wr(oe,xe))&&_e(Xe);let L=E={code:oe,point:xe,animation:Ge,debut:performance.now()},Z=oe.startsWith("mur:")?v.stock.portant(oe.slice(4)):v.stock.units.find(ue=>ue.code===oe);return Z&&(S??=da(v,x),L.charge=!0,S.haute(Z).finally(()=>{L.charge=!1})),!0}function qe(){let{code:oe,point:xe,animation:Ge}=E;E=null;let Xe=performance.now(),L=wr(oe,xe);if(!L){Ge.absent();return}S??=da(v,x),S.installer(L),A={u:L,animation:Ge,debut:Xe},w.uid=L.uid,w.angle=0,w.depart=L.centre.toArray(),w.style=L.style,v.trier.retrait(L,!0),v.sol.epoque=-1,j=!0,v.clips.forEach(Z=>Z.pause()),Ge.pret(L.uid,L.style)}function He(){E=null,A?(A.u.type==="mur"&&v.souffle.pousser(A.u.produit.id,.42,.55,1.9),v.trier.retrait(A.u,!1),S.ranger(),A=null,w.uid=null,v.sol.epoque=-1,j=!0):be.length&&(Be(),I=null,a(null),j=!0),h.clear(),se=0}let at=0,ut=()=>{at=performance.now()};for(let oe of["pointermove","pointerdown","keydown","focusin"])addEventListener(oe,ut,{passive:!0,...Ee});function pt(oe){if(H)return;(!se||j||V||$||Ce||h.size||be.length||A||E||F)&&(at=oe);let xe=oe-at>2100,Ge=w.repos&&!xe;w.repos=xe;let Xe=xe?c.matches?5:C?15:24:60;if(se&&!Ge&&oe-se<1e3/Xe-.65){q=requestAnimationFrame(pt);return}let L=se&&!Ge?Ae((oe-se)/1e3,0,xe?.22:.11):1/60;ye+=L,se=oe,Y++,D===null&&Y>1&&(D=oe);let Z=V&&!c.matches?Ae((oe-(D??oe))/790,0,1):1;if(V&&Z<1){let me=(1-Z)**3;Q.z=Me[I][1]+.23*me,Q.y=Me[I][4]-.046*me,j=!0}else V&&(V=!1,I&&z(Me[I]));if(N.reveal.value=Z,p.info.reset(),!F&&!A){if(R(L),!xe&&Y%90===0&&!be.length&&!$&&!Ce&&!h.size){let me=Math.min(K,Math.max(46e4,innerWidth*innerHeight*.61)),pe=W>.029?Math.max(me,te*.85):W<.019?Math.min(K,te*1.14):te;pe!==te&&(te=pe,re())}E&&!be.length&&(!E.charge||performance.now()-E.debut>450)&&qe(),!A&&!E&&is(L),y.avancer(L,!!be.length)}if(A){let me=A.animation.update(L);if(A&&me){let pe=j;pe&&(v.sol.actualiser(x,ye,!0,!0),v.sol.rendre(p,v.scene,x,[]),v.trier(x,!1),j=!1),(pe||me.change||S.neuf)&&(S.neuf=!1,w.imagesPrise++,w.angle=me.angle,S.rendre(me),N.render(S,pe),Ft(),A.debut!==null&&(w.premiereImage={cpuMs:Math.round((performance.now()-A.debut)*10)/10,appels:w.appels,programmes:w.programmes},A.debut=null)),q=requestAnimationFrame(pt);return}}v.maj(L,c.matches?0:ye,x,!!F||navigator.connection?.saveData||Z<.7,!1,.45+.55*Z,!xe),Y===1&&performance.mark("avantSol");let ue=v.sol.actualiser(x,ye,j,c.matches);ue&&v.sol.rendre(p,v.scene,x,[]),(ue||j)&&v.trier(x,!1),Y===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=Y===1,w.imagesMonde++,N.render(),Ft(),j&&(F||Oe(),j=!1),xe||(W=.9*W+.1*L),q=requestAnimationFrame(pt)}function Ft(){let{render:oe,memory:xe}=p.info;w.programmes=p.info.programs?.length,w.appels=oe.calls,w.triangles=oe.triangles,w.textures=xe.textures,w.geometries=xe.geometries}function Tt(oe){if(oe===H)return;if(H=oe,H){Un.stop(),$e=st=null,cancelAnimationFrame(q),E?($=null,Pe(),h.clear()):(be.length&&(I=null,a(null)),Be()),v.clips.forEach(Xe=>Xe.pause());return}se=0;let[xe,Ge]=u();v.afficheur(xe,xe?Ge:""),re(),pt(performance.now())}function fn(oe,xe=0){re();let Ge=Me[oe].slice();Ge[2]+=xe,z(Ge),I=oe,a(oe),V=(oe==="counter"||oe==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let oe=Me.counter;z(oe),x.updateMatrixWorld(),v.scene.updateMatrixWorld(),S=da(v,x),S.installer(v.stock.units.find(L=>L.code==="case0"&&L.disponible)),S.preparer(),p.setRenderTarget(P);try{await Promise.all([p.compileAsync(v.scene,x),p.compileAsync(S.scene,S.camera)])}finally{S.ranger(),p.setRenderTarget(null)}let xe=new Set,Ge=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(L=>setTimeout(L,0)),Xe=performance.now();v.scene.traverse(L=>{for(let Z of[L.material].flat())if(Z){for(let ue of Object.values(Z))ue?.isTexture&&ue.image&&xe.add(ue);for(let ue of Object.values(Z.uniforms||{}))ue?.value?.isTexture&&ue.value.image&&xe.add(ue.value)}});for(let L of xe){if(f())break;p.initTexture(L),performance.now()-Xe>9&&(await Ge(),Xe=performance.now())}f()||(v.scene.updateMatrixWorld(),await Ge(),v.sol.rendre(p,v.scene,x,[]),p.setRenderTarget(null),await Ge())}window.cuireCameras&&window.cuireCameras((oe,xe,Ge,Xe,L,Z,ue=1.12)=>(Q.set(oe,xe,Ge),x.lookAt(Xe,ue,L),x.fov=Z,x.updateProjectionMatrix(),x.updateMatrixWorld(),v.maj(0,0,x,!0,!1),v.sol.rendre(p,v.scene,x,[]),v.trier(x,!1),N.render(),i));async function pn(){let oe=async()=>{do await new Promise(xe=>setTimeout(xe,60));while((A||E||H||$||be.length)&&!f())};S??=da(v,x);for(let xe of["pack0","case0","can1","case1","chips0"]){if(await oe(),f())return;let Ge=v.stock.units.find(ue=>ue.code===xe&&ue.disponible);if(!Ge)continue;if(await S.haute(Ge),await oe(),f())return;S.installer(Ge),S.preparer();let Xe=S.textures(),L=p.getRenderTarget();p.setRenderTarget(P);let Z=p.compileAsync(S.scene,S.camera);p.setRenderTarget(L),S.ranger(),await Z;for(let ue of Xe){if(await oe(),f())return;p.initTexture(ue)}}performance.mark("articles")}if(performance.mark("shaders"),f())throw Error("Contexte perdu pendant la compilation");function Hn(){Tt(!0),fe.abort(),cancelAnimationFrame(q);for(let oe of["onpointerdown","onpointermove","onpointerup","onpointercancel","onpointerleave","oncontextmenu"])i[oe]=null;for(let oe of[v.scene,S?.scene])oe?.traverse(xe=>{xe.geometry?.dispose();for(let Ge of[xe.material].flat())Ge?.dispose?.()});S?.scene.clear(),v.scene.clear();try{p.dispose()}catch{}}return{start:fn,go:_e,suspend:Tt,prechauffer:pn,liberer:Hn,devant:()=>{let oe=et();return oe&&{id:oe.f.id,x:oe.x,y:oe.y}},toucher(){let oe=et();return oe&&dt(oe.f,oe.x,oe.y),!!oe},camera04:ee,regard:Un,prendre:De,reposer:He,mesures:()=>({...w,aVenir:Fe(),tissus:v.souffle.nombre}),capturer(oe){if(!F||H)return;let xe=x.aspect;function Ge(){x.updateMatrixWorld(),v.sol.rendre(p,v.scene,x,[]),v.trier(x,!1),N.render()}try{x.aspect=9/16,he(),Ge(),oe(i)}finally{x.aspect=xe,he(),Ge(),v.sol.epoque=-1}},chargerVille:v.chargerVille,eclair:v.eclair,reveiller:v.reveiller,pousser:v.souffle.pousser,balancement:v.souffle.etat,pose:()=>[Q.x,Q.z,ie.y,ie.x,Q.y,O],finish(){V&&(V=!1,I&&z(Me[I]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
