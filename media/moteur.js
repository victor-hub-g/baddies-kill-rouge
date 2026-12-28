(()=>{var bf=0,yu=1,Tf=2;var Br=1,wf=2,Ls=3,ur=0,hn=1,bt=2,Hi=0,Ds=1,Uo=2,Mu=3,Su=4,Ef=5;var Or=100,Af=101,Rf=102,Cf=103,If=104,Pf=200,Lf=201,Df=202,Nf=203,bu=204,Tu=205,Uf=206,Ff=207,Bf=208,Of=209,zf=210,kf=211,Gf=212,Vf=213,Hf=214,Ga=0,Va=1,Ha=2,xs=3,Wa=4,Xa=5,qa=6,Ya=7,wu=0,Wf=1,Xf=2,Kn=0,Eu=1,Au=2,Ru=3,Fo=4,Cu=5,Iu=6,Pu=7;var Lu=300,zr=301,Ns=302,Ml=303,Sl=304,wn=1e3,qn=1001,vs=1002,on=1003,qf=1004;var Bo=1005;var Pt=1006,bl=1007;var an=1008;var Cn=1009,Du=1010,Nu=1011,Us=1012,Tl=1013,ci=1014,Jn=1015,Vt=1016,wl=1017,El=1018,kr=1020,Uu=35902,Fu=35899,Bu=1021,Ou=1022,In=1023,zi=1026,Wi=1027,Fs=1028,Al=1029,hr=1030,Rl=1031;var Cl=1033,Oo=33776,zo=33777,ko=33778,Go=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Bl=37488,Ol=37489,Vo=37490,zl=37491,kl=37808,Gl=37809,Vl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,$l=37817,Kl=37818,Jl=37819,jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,rc=36284,Ho=36285,sc=36286;var oo=2300,Za=2301,Oa=2302,ou=2303,au=2400,lu=2401,cu=2402;var Yf=3200,zu=3201;var oc=0,Zf=1,_n="",_t="srgb",ao="srgb-linear",lo="linear",Tt="srgb";var za=7680;var $f=519,Kf=512,Jf=513,jf=514,ku=515,Qf=516,ed=517,Gu=518,Vu=519,Hu=35044;var Wu="300 es",Yn=2e3,_s=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=ys("canvas");return i.style.display="block",i}var Dh={},Ms=null;function co(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function nd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=nd(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=nd(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Er(...i){let e=i.join(" ");e in Dh||(Dh[e]=!0,je(...i))}function id(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var rd={[Ga]:Ga,[Ha]:qa,[Wa]:Wa,[xs]:Xa,[Va]:Va,[qa]:Ha,[Ya]:Ya,[Xa]:xs},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,no=Math.PI/180,Ar=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function pm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function mm(i,e,t){return i!==e?(t-i)/(e-i):0}function io(i,e,t){return(1-t)*i+t*e}function gm(i,e,t,n){return io(i,e,1-Math.exp(-t*n))}function xm(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mm(i,e){return i+Math.random()*(e-i)}function Sm(i){return i*(.5-Math.random())}function bm(i){i!==void 0&&(Nh=i);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(i){return i*no}function wm(i){return i*Ar}function Em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zu(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nt={DEG2RAD:no,RAD2DEG:Ar,generateUUID:Xi,clamp:ft,euclideanModulo:Xu,mapLinear:pm,inverseLerp:mm,lerp:io,damp:gm,pingpong:xm,smoothstep:vm,smootherstep:_m,randInt:ym,randFloat:Mm,randFloatSpread:Sm,seededRandom:bm,degToRad:Tm,radToDeg:wm,isPowerOfTwo:Em,ceilPowerOfTwo:Am,floorPowerOfTwo:qu,setQuaternionFromProperEuler:Rm,normalize:Zu,denormalize:Yu},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),h=l(n/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new D,Uh=new wt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=r[0],m=r[3],g=r[6],_=r[1],M=r[4],v=r[7],T=r[2],S=r[5],y=r[8];return s[0]=o*x+a*_+l*T,s[3]=o*m+a*M+l*S,s[6]=o*g+a*v+l*y,s[1]=c*x+u*_+f*T,s[4]=c*m+u*M+f*S,s[7]=c*g+u*v+f*y,s[2]=h*x+d*_+p*T,s[5]=h*m+d*M+p*S,s[8]=h*g+d*v+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=t*f+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new nt,Fh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_n?lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var mt=Cm();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Oi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Oc(r[o].image)):s.push(Oc(r[o]))}else s=Oc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Pm=0,zc=new D,Lt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,r=qn,s=Pt,o=an,a=In,l=Cn,c=i.DEFAULT_ANISOTROPY,u=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Xi(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Lu;Lt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(g+1)/2,S=(u+h)/4,y=(f+x)/4,b=(p+m)/4;return M>v&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=S/n,s=y/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=b/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=y/s,r=b/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Lt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,x,m)}set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ji.crossVectors(n,Dn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ji.crossVectors(n,Dn)),ji.normalize(),ha.crossVectors(Dn,ji),r[0]=ji.x,r[4]=ha.x,r[8]=Dn.x,r[1]=ji.y,r[5]=ha.y,r[9]=Dn.y,r[2]=ji.z,r[6]=ha.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],v=n[11],T=n[15],S=r[0],y=r[4],b=r[8],R=r[12],A=r[1],P=r[5],U=r[9],H=r[13],C=r[2],N=r[6],B=r[10],k=r[14],Z=r[3],O=r[7],$=r[11],W=r[15];return s[0]=o*S+a*A+l*C+c*Z,s[4]=o*y+a*P+l*N+c*O,s[8]=o*b+a*U+l*B+c*$,s[12]=o*R+a*H+l*k+c*W,s[1]=u*S+f*A+h*C+d*Z,s[5]=u*y+f*P+h*N+d*O,s[9]=u*b+f*U+h*B+d*$,s[13]=u*R+f*H+h*k+d*W,s[2]=p*S+x*A+m*C+g*Z,s[6]=p*y+x*P+m*N+g*O,s[10]=p*b+x*U+m*B+g*$,s[14]=p*R+x*H+m*k+g*W,s[3]=_*S+M*A+v*C+T*Z,s[7]=_*y+M*P+v*N+T*O,s[11]=_*b+M*U+v*B+T*$,s[15]=_*R+M*H+v*k+T*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*h,M=a*d-c*f,v=a*h-l*f,T=o*d-c*u,S=o*h-l*u,y=o*f-a*u;return t*(x*_-m*M+g*v)-n*(p*_-m*T+g*S)+r*(p*M-x*T+g*y)-s*(p*v-x*S+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-n*o,M=t*l-r*o,v=t*c-s*o,T=n*l-r*a,S=n*c-s*a,y=r*c-s*l,b=u*x-f*p,R=u*m-h*p,A=u*g-d*p,P=f*m-h*x,U=f*g-d*x,H=h*g-d*m,C=_*H-M*U+v*P+T*A-S*R+y*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=(a*H-l*U+c*P)*N,e[1]=(r*U-n*H-s*P)*N,e[2]=(x*y-m*S+g*T)*N,e[3]=(h*S-f*y-d*T)*N,e[4]=(l*A-o*H-c*R)*N,e[5]=(t*H-r*A+s*R)*N,e[6]=(m*v-p*y-g*M)*N,e[7]=(u*y-h*v+d*M)*N,e[8]=(o*U-a*A+c*b)*N,e[9]=(n*A-t*U-s*b)*N,e[10]=(p*S-x*v+g*_)*N,e[11]=(f*v-u*S-d*_)*N,e[12]=(a*R-o*P-l*b)*N,e[13]=(t*P-n*R+r*b)*N,e[14]=(x*M-p*T-m*_)*N,e[15]=(u*T-f*M+h*_)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,x=o*u,m=o*f,g=a*f,_=l*c,M=l*u,v=l*f,T=n.x,S=n.y,y=n.z;return r[0]=(1-(x+g))*T,r[1]=(d+v)*T,r[2]=(p-M)*T,r[3]=0,r[4]=(d-v)*S,r[5]=(1-(h+g))*S,r[6]=(m+_)*S,r[7]=0,r[8]=(p+M)*y,r[9]=(m-_)*y,r[10]=(1-(h+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ns.set(r[0],r[1],r[2]).length(),a=ns.set(r[4],r[5],r[6]).length(),l=ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ni.copy(this);let c=1/o,u=1/a,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Yn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Yn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===_s)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Yn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Yn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===_s)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new D,ni=new tt,Lm=new D(0,0,0),Dm=new D(1,1,1),ji=new D,ha=new D,Dn=new D,Oh=new tt,zh=new wt,Yt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,kh=new D,is=new wt,Li=new tt,fa=new D,Zs=new D,Um=new D,Fm=new wt,Gh=new D(1,0,0),Vh=new D(0,1,0),Hh=new D(0,0,1),Wh={type:"added"},Bm={type:"removed"},rs={type:"childadded",child:null},kc={type:"childremoved",child:null},kt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Yt,n=new wt,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Zs,fa,this.up):Li.lookAt(fa,Zs,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Li),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),rs.child=e,this.dispatchEvent(rs),rs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Om={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=Xu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Gc(o,s,e+1/3),this.g=Gc(o,s,e),this.b=Gc(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return mt.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,s=xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=_t){mt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(da);let n=io(Qi.h,da.h,t),r=io(Qi.s,da.s,t),s=io(Qi.l,da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ze;Ze.NAMES=sd;var _i=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new D,Di=new D,Vc=new D,Ni=new D,ss=new D,os=new D,Xh=new D,Hc=new D,Wc=new D,Xc=new D,qc=new gt,Yc=new gt,Zc=new gt,ir=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ii.subVectors(e,t),r.cross(ii);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ii.subVectors(r,t),Di.subVectors(n,t),Vc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Di),l=ii.dot(Vc),c=Di.dot(Di),u=Di.dot(Vc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(qc,s.x),o.addScaledVector(Yc,s.y),o.addScaledVector(Zc,s.z),o}static isFrontFacing(e,t,n,r){return ii.subVectors(n,t),Di.subVectors(e,t),ii.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ii.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ss.subVectors(r,n),os.subVectors(s,n),Hc.subVectors(e,n);let l=ss.dot(Hc),c=os.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Wc.subVectors(e,r);let u=ss.dot(Wc),f=os.dot(Wc);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ss,o);Xc.subVectors(e,s);let d=ss.dot(Xc),p=os.dot(Xc);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(os,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Xh.subVectors(s,r),a=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(Xh,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(ss,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},It=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),ma.subVectors(this.max,$s),as.subVectors(e.a,$s),ls.subVectors(e.b,$s),cs.subVectors(e.c,$s),er.subVectors(ls,as),tr.subVectors(cs,ls),Sr.subVectors(as,cs);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Sr.z,Sr.y,er.z,0,-er.x,tr.z,0,-tr.x,Sr.z,0,-Sr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Sr.y,Sr.x,0];return!$c(t,as,ls,cs,ma)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,as,ls,cs,ma))?!1:(ga.crossVectors(er,tr),t=[ga.x,ga.y,ga.z],$c(t,as,ls,cs,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,pa=new It,as=new D,ls=new D,cs=new D,er=new D,tr=new D,Sr=new D,$s=new D,ma=new D,ga=new D,br=new D;function $c(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){br.fromArray(i,s);let a=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),l=e.dot(br),c=t.dot(br),u=n.dot(br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bi=zm();function zm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function km(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=ft(i,-65504,65504),Bi.floatView[0]=i;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function Gm(i){let e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var ho=class{static toHalfFloat(e){return km(e)}static fromHalfFloat(e){return Gm(e)}},qt=new D,xa=new Me,Vm=0,xt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zu(e,this.array)}};var fo=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new It,Ks=new D,Kc=new D,Rn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ks,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Kc)),this.expandByPoint(Ks.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wm=0,Xn=new tt,Jc=new kt,us=new D,Nn=new It,Js=new It,sn=new D,st=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Nn.min,Js.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,Js.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(Js.min),Nn.expandByPoint(Js.max))}Nn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),sn.add(us)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let u=new D,f=new D,h=new D,d=new Me,p=new Me,x=new Me,m=new D,g=new D;function _(R,A,P){c[R]=c[A]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(U),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(U),a[R].add(m),a[A].add(m),a[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,A=M.length;R<A;++R){let P=M[R],U=P.start,H=P.count;for(let C=U,N=U+H;C<N;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new D,T=new D,S=new D,y=new D;function b(R){S.fromBufferAttribute(r,R),y.copy(S);let A=a[R];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(y,A);let U=T.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,U)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new xt(h,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new D,Es=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zu(e,this.data.array)}},jc=new D,Xm=new D,qm=new nt,Tn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jc.subVectors(n,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(jc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),r=this.coplanarPoint(jc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ym=0,Zn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ds,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Tu,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new D,Qc=new D,va=new D,_a=new D,si=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Qc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=_a.dot(this.direction),l=-_a.dot(va),c=_a.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Qc).addScaledVector(va,h),d}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),r=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(u),y,b,R,A,P,U,H,C,N,B,k,Z;if(v>=T&&v>=S?(R=l,U=f,N=p,Z=g,l>=0?(y=c,b=u,A=h,P=d,H=x,C=m,B=_,k=M):(y=u,b=c,A=d,P=h,H=m,C=x,B=M,k=_)):T>=S?(R=c,U=h,N=x,Z=_,c>=0?(y=u,b=l,A=d,P=f,H=m,C=p,B=M,k=g):(y=l,b=u,A=f,P=d,H=p,C=m,B=g,k=M)):(R=u,U=d,N=m,Z=M,u>=0?(y=l,b=c,A=f,P=h,H=p,C=x,B=g,k=_):(y=c,b=l,A=h,P=f,H=x,C=p,B=_,k=g)),R===0)return null;let O=y/R,$=b/R,W=1/R,ee=A-O*U,pe=P-$*U,j=H-O*N,ie=C-$*N,ye=B-O*Z,te=k-$*Z,re=ye*ie-te*j,fe=ee*te-pe*ye,ce=j*pe-ie*ee;if(r){if(re<0||fe<0||ce<0)return null}else if((re<0||fe<0||ce<0)&&(re>0||fe>0||ce>0))return null;let ue=re+fe+ce;if(ue===0)return null;let Ie=W*(re*U+fe*N+ce*Z);return(ue>0?Ie<0:Ie>0)?null:this.at(Ie/ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yh=new tt,Tr=new si,ya=new Rn,Zh=new D,Ma=new D,Sa=new D,ba=new D,eu=new D,Ta=new D,$h=new D,wa=new D,ot=class extends kt{constructor(e=new st,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(eu.fromBufferAttribute(f,e),o?Ta.addScaledVector(eu,u):Ta.addScaledVector(eu.sub(t),u))}t.add(Ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),Tr.copy(e.ray).recast(e.near),!(ya.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(ya,Zh)===null||Tr.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Yh.copy(s).invert(),Tr.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let S=a.getX(v),y=a.getX(v+1),b=a.getX(v+2);r=Ea(this,g,e,n,c,u,f,S,y,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Ea(this,o,e,n,c,u,f,_,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let S=v,y=v+1,b=v+2;r=Ea(this,g,e,n,c,u,f,S,y,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;r=Ea(this,o,e,n,c,u,f,_,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Zm(i,e,t,n,r,s,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ur,a),l===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:i}}function Ea(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,ba);let u=Zm(i,e,t,n,Ma,Sa,ba,$h);if(u){let f=new D;ir.getBarycoord($h,Ma,Sa,ba,f),r&&(u.uv=ir.getInterpolatedAttribute(r,a,l,c,f,new Me)),s&&(u.uv1=ir.getInterpolatedAttribute(s,a,l,c,f,new Me)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};ir.getNormal(Ma,Sa,ba,h.normal),u.face=h,u.barycoord=f}return u}var vn=class extends Lt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=on,u=on,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new tt,Kh=new tt,Aa=[],Jh=new It,$m=new tt,js=new ot,Qs=new Rn,mo=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Jh.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Qs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hs),Kh.multiplyMatrices(n,hs),js.matrixWorld=Kh,js.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=s,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(r*this.count),r,this.count,Fs,Jn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new Rn,Km=new Me(.5,.5),Ra=new D,$n=class{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,s=new Tn,o=new Tn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,d-u,g-p,T-_).normalize(),r[1].setComponents(c+o,d+u,g+p,T+_).normalize(),r[2].setComponents(c+a,d+f,g+x,T+M).normalize(),r[3].setComponents(c-a,d-f,g-x,T-M).normalize(),n)r[4].setComponents(l,h,m,v).normalize(),r[5].setComponents(c-l,d-h,g-m,T-v).normalize();else if(r[4].setComponents(c-l,d-h,g-m,T-v).normalize(),t===Yn)r[5].setComponents(c+l,d+h,g+m,T+v).normalize();else if(t===_s)r[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=Km.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new tt,ja=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];jh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $n),n[r].setFromProjectionMatrix(jh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $n),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new D,el=new D,Qh=new tt,eo=new si,Ca=new Rn,tu=new D,ef=new D,tl=class extends kt{constructor(e=new st,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Qa.fromBufferAttribute(t,r-1),el.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new We(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ca.radius+=s,e.ray.intersectsSphere(Ca)===!1)return;Qh.copy(r).invert(),eo.copy(e.ray).applyMatrix4(Qh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),M=Ia(this,e,eo,l,g,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Ia(this,e,eo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Ia(this,e,eo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ia(this,e,eo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ia(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,r),el.fromBufferAttribute(a,s),t.distanceSqToSegment(Qa,el,tu,ef)>n)return;tu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tu);if(!(c<e.near||c>e.far))return{distance:c,point:ef.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var tf=new D,nf=new D,ki=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)tf.fromBufferAttribute(t,r),nf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+tf.distanceTo(nf);e.setAttribute("lineDistance",new We(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nl=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new tt,uu=new si,Pa=new Rn,La=new D,go=class extends kt{constructor(e=new st,t=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;rf.copy(r).invert(),uu.copy(e.ray).applyMatrix4(rf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);La.fromBufferAttribute(f,m),sf(La,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)La.fromBufferAttribute(f,p),sf(La,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function sf(i,e,t,n,r,s,o){let a=uu.distanceSqToPoint(i);if(a<t){let l=new D;uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Rr=class extends Lt{constructor(e=[],t=zr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cr=class extends Lt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends Lt{constructor(e,t,n=ci,r,s,o,a=on,l=on,c,u=zi,f=1){if(u!==zi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends Gi{constructor(e,t=ci,n=zr,r,s,o=on,a=on,l,c=zi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function p(x,m,g,_,M,v,T,S,y,b,R){let A=v/y,P=T/b,U=v/2,H=T/2,C=S/2,N=y+1,B=b+1,k=0,Z=0,O=new D;for(let $=0;$<B;$++){let W=$*P-H;for(let ee=0;ee<N;ee++){let pe=ee*A-U;O[x]=pe*_,O[m]=W*M,O[g]=C,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=S>0?1:-1,u.push(O.x,O.y,O.z),f.push(ee/y),f.push(1-$/b),k+=1}}for(let $=0;$<b;$++)for(let W=0;W<y;W++){let ee=h+W+N*$,pe=h+W+N*($+1),j=h+(W+1)+N*($+1),ie=h+(W+1)+N*$;l.push(ee,pe,ie),l.push(pe,j,ie),Z+=6}a.addGroup(d,Z,R),d+=Z,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends st{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new D,u=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function _(){let v=new D,T=new D,S=0,y=(t-e)/n;for(let b=0;b<=s;b++){let R=[],A=b/s,P=A*(t-e)+e;for(let U=0;U<=r;U++){let H=U/r,C=H*l+a,N=Math.sin(C),B=Math.cos(C);T.x=P*N,T.y=-A*n+m,T.z=P*B,f.push(T.x,T.y,T.z),v.set(N,y,B).normalize(),h.push(v.x,v.y,v.z),d.push(H,1-A),R.push(p++)}x.push(R)}for(let b=0;b<r;b++)for(let R=0;R<s;R++){let A=x[R][b],P=x[R+1][b],U=x[R+1][b+1],H=x[R][b+1];(e>0||R!==0)&&(u.push(A,P,H),S+=3),(t>0||R!==s-1)&&(u.push(P,U,H),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let T=p,S=new Me,y=new D,b=0,R=v===!0?e:t,A=v===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,m*A,0),h.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let U=0;U<=r;U++){let C=U/r*l+a,N=Math.cos(C),B=Math.sin(C);y.x=R*B,y.y=m*A,y.z=R*N,f.push(y.x,y.y,y.z),h.push(0,A,0),S.x=N*.5+.5,S.y=B*.5*A+.5,d.push(S.x,S.y),p++}for(let U=0;U<r;U++){let H=T+U,C=P+U;v===!0?u.push(C,C+1,H):u.push(C+1,C,H),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class i extends cn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,r=[],s=[],o=[],a=new D,l=new tt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ft(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Un{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},il=class extends As{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var of=new D,af=new D,nu=new $u,iu=new $u,ru=new $u,oi=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(af.subVectors(r[0],r[1]).add(r[0]),c=af);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(of.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=of),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),nu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,m),iu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,m),ru.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),iu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),ru.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(nu.calc(l),iu.calc(l),ru.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Jm(i,e){let t=1-i;return t*t*e}function jm(i,e){return 2*(1-i)*i*e}function Qm(i,e){return i*i*e}function ro(i,e,t,n){return Jm(i,e)+jm(i,t)+Qm(i,n)}function e0(i,e){let t=1-i;return t*t*t*e}function t0(i,e){let t=1-i;return 3*t*t*i*e}function n0(i,e){return 3*(1-i)*i*i*e}function i0(i,e){return i*i*i*e}function so(i,e,t,n,r){return e0(i,e)+t0(i,t)+n0(i,n)+i0(i,r)}var yo=class extends Un{constructor(e=new Me,t=new Me,n=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(e,r.x,s.x,o.x,a.x),so(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends Un{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(e,r.x,s.x,o.x,a.x),so(e,r.y,s.y,o.y,a.y),so(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Un{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Un{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ro(e,r.x,s.x,o.x),ro(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ro(e,r.x,s.x,o.x),ro(e,r.y,s.y,o.y),ro(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(lf(a,l.x,c.x,u.x,f.x),lf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:oi,CubicBezierCurve:yo,CubicBezierCurve3:rl,EllipseCurve:As,LineCurve:Mo,LineCurve3:sl,QuadraticBezierCurve:So,QuadraticBezierCurve3:Pr,SplineCurve:bo}),al=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ol[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Mi=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new So(this.currentPoint.clone(),new Me(e,t),new Me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new yo(this.currentPoint.clone(),new Me(e,t),new Me(n,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new As(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fn=class extends Mi{constructor(e){super(e),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Mi().fromJSON(r))}return this}};function r0(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=od(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=c0(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<r;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return To(s,o,t,a,l,c,0),o}function od(i,e,t,n,r){let s;if(r===y0(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=cf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=cf(o/n|0,i[o],i[o+1],s);return s&&Rs(s,s.next)&&(Eo(s),s=s.next),s}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,r,s,o){if(!i)return;!o&&s&&p0(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?o0(i,n,r,s):s0(i)){e.push(l.i,i.i,c.i),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=a0(Lr(i),e),To(i,e,t,n,r,s,2)):o===2&&l0(i,e,t,n,r,s):To(Lr(i),e,t,n,r,s,1);break}}}function s0(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&to(r,a,s,l,o,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o0(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ot(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),g=hu(d,p,e,t,n),_=hu(x,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&to(a,u,l,f,c,h,M.x,M.y)&&Ot(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&to(a,u,l,f,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&to(a,u,l,f,c,h,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&to(a,u,l,f,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function a0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Rs(n,r)&&ld(n,t,t.next,r)&&wo(n,r)&&wo(r,n)&&(e.push(n.i,t.i,r.i),Eo(t),Eo(t.next),t=i=r),t=t.next}while(t!==i);return Lr(t)}function l0(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x0(o,a)){let l=cd(o,a);o=Lr(o,o.next),l=Lr(l,l.next),To(o,e,t,n,r,s,0),To(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function c0(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=od(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(g0(c))}r.sort(u0);for(let s=0;s<r.length;s++)t=h0(r[s],t);return t}function u0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function h0(i,e){let t=f0(i,e);if(!t)return e;let n=cd(t,i);return Lr(n,n.next),Lr(t,t.next)}function f0(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ad(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);wo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&d0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function d0(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function p0(i,e,t,n){let r=i;do r.z===0&&(r.z=hu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,m0(r)}function m0(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function hu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function g0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ad(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function to(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&ad(i,e,t,n,r,s,o,a)}function x0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!v0(i,e)&&(wo(i,e)&&wo(e,i)&&_0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Rs(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function ld(i,e,t,n){let r=Na(Ot(i,e,t)),s=Na(Ot(i,e,n)),o=Na(Ot(t,n,i)),a=Na(Ot(t,n,e));return!!(r!==s&&o!==a||r===0&&Da(i,t,e)||s===0&&Da(i,n,e)||o===0&&Da(t,i,n)||a===0&&Da(t,e,n))}function Da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function v0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function _0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cd(i,e){let t=fu(i.i,i.x,i.y),n=fu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function cf(i,e,t,n){let r=fu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var du=class{static triangulate(e,t,n=2){return r0(e,t,n)}},xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];uf(e),hf(n,e);let o=e.length;t.forEach(uf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,hf(n,t[l]);let a=du.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function uf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vi=class i extends st{constructor(e=new Fn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:M0,M,v=!1,T,S,y,b;if(g){M=g.getSpacedPoints(u),v=!0,h=!1;let J=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,J),S=new D,y=new D,b=new D}h||(m=0,d=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,P=R.holes;if(!xi.isClockWise(A)){A=A.reverse();for(let J=0,de=P.length;J<de;J++){let Ee=P[J];xi.isClockWise(Ee)&&(P[J]=Ee.reverse())}}function H(J){let Ee=10000000000000001e-36,Pe=J[0];for(let xe=1;xe<=J.length;xe++){let ge=xe%J.length,ve=J[ge],He=ve.x-Pe.x,Ge=ve.y-Pe.y,Je=He*He+Ge*Ge,F=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(Pe.x),Math.abs(Pe.y)),it=Ee*F*F;if(Je<=it){J.splice(ge,1),xe--;continue}Pe=ve}}H(A),P.forEach(H);let C=P.length,N=A;for(let J=0;J<C;J++){let de=P[J];A=A.concat(de)}function B(J,de,Ee){return de||et("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(de,Ee)}let k=A.length;function Z(J,de,Ee){let Pe,xe,ge,ve=J.x-de.x,He=J.y-de.y,Ge=Ee.x-J.x,Je=Ee.y-J.y,F=ve*ve+He*He,it=ve*Je-He*Ge;if(Math.abs(it)>Number.EPSILON){let se=Math.sqrt(F),_e=Math.sqrt(Ge*Ge+Je*Je),ne=de.x-He/se,Oe=de.y+ve/se,Se=Ee.x-Je/_e,Te=Ee.y+Ge/_e,I=((Se-ne)*Je-(Te-Oe)*Ge)/(ve*Je-He*Ge);Pe=ne+ve*I-J.x,xe=Oe+He*I-J.y;let E=Pe*Pe+xe*xe;if(E<=2)return new Me(Pe,xe);ge=Math.sqrt(E/2)}else{let se=!1;ve>Number.EPSILON?Ge>Number.EPSILON&&(se=!0):ve<-Number.EPSILON?Ge<-Number.EPSILON&&(se=!0):Math.sign(He)===Math.sign(Je)&&(se=!0),se?(Pe=-He,xe=ve,ge=Math.sqrt(F)):(Pe=ve,xe=He,ge=Math.sqrt(F/2))}return new Me(Pe/ge,xe/ge)}let O=[];for(let J=0,de=N.length,Ee=de-1,Pe=J+1;J<de;J++,Ee++,Pe++)Ee===de&&(Ee=0),Pe===de&&(Pe=0),O[J]=Z(N[J],N[Ee],N[Pe]);let $=[],W,ee=O.concat();for(let J=0,de=C;J<de;J++){let Ee=P[J];W=[];for(let Pe=0,xe=Ee.length,ge=xe-1,ve=Pe+1;Pe<xe;Pe++,ge++,ve++)ge===xe&&(ge=0),ve===xe&&(ve=0),W[Pe]=Z(Ee[Pe],Ee[ge],Ee[ve]);$.push(W),ee=ee.concat(W)}let pe;if(m===0)pe=xi.triangulateShape(N,P);else{let J=[],de=[];for(let Ee=0;Ee<m;Ee++){let Pe=Ee/m,xe=d*Math.cos(Pe*Math.PI/2),ge=p*Math.sin(Pe*Math.PI/2)+x;for(let ve=0,He=N.length;ve<He;ve++){let Ge=B(N[ve],O[ve],ge);fe(Ge.x,Ge.y,-xe),Pe===0&&J.push(Ge)}for(let ve=0,He=C;ve<He;ve++){let Ge=P[ve];W=$[ve];let Je=[];for(let F=0,it=Ge.length;F<it;F++){let se=B(Ge[F],W[F],ge);fe(se.x,se.y,-xe),Pe===0&&Je.push(se)}Pe===0&&de.push(Je)}}pe=xi.triangulateShape(J,de)}let j=pe.length,ie=p+x;for(let J=0;J<k;J++){let de=h?B(A[J],ee[J],ie):A[J];v?(y.copy(T.normals[0]).multiplyScalar(de.x),S.copy(T.binormals[0]).multiplyScalar(de.y),b.copy(M[0]).add(y).add(S),fe(b.x,b.y,b.z)):fe(de.x,de.y,0)}for(let J=1;J<=u;J++)for(let de=0;de<k;de++){let Ee=h?B(A[de],ee[de],ie):A[de];v?(y.copy(T.normals[J]).multiplyScalar(Ee.x),S.copy(T.binormals[J]).multiplyScalar(Ee.y),b.copy(M[J]).add(y).add(S),fe(b.x,b.y,b.z)):fe(Ee.x,Ee.y,f/u*J)}for(let J=m-1;J>=0;J--){let de=J/m,Ee=d*Math.cos(de*Math.PI/2),Pe=p*Math.sin(de*Math.PI/2)+x;for(let xe=0,ge=N.length;xe<ge;xe++){let ve=B(N[xe],O[xe],Pe);fe(ve.x,ve.y,f+Ee)}for(let xe=0,ge=P.length;xe<ge;xe++){let ve=P[xe];W=$[xe];for(let He=0,Ge=ve.length;He<Ge;He++){let Je=B(ve[He],W[He],Pe);v?fe(Je.x,Je.y+M[u-1].y,M[u-1].x+Ee):fe(Je.x,Je.y,f+Ee)}}}ye(),te();function ye(){let J=r.length/3;if(h){let de=0,Ee=k*de;for(let Pe=0;Pe<j;Pe++){let xe=pe[Pe];ce(xe[2]+Ee,xe[1]+Ee,xe[0]+Ee)}de=u+m*2,Ee=k*de;for(let Pe=0;Pe<j;Pe++){let xe=pe[Pe];ce(xe[0]+Ee,xe[1]+Ee,xe[2]+Ee)}}else{for(let de=0;de<j;de++){let Ee=pe[de];ce(Ee[2],Ee[1],Ee[0])}for(let de=0;de<j;de++){let Ee=pe[de];ce(Ee[0]+k*u,Ee[1]+k*u,Ee[2]+k*u)}}n.addGroup(J,r.length/3-J,0)}function te(){let J=r.length/3,de=0;re(N,de),de+=N.length;for(let Ee=0,Pe=P.length;Ee<Pe;Ee++){let xe=P[Ee];re(xe,de),de+=xe.length}n.addGroup(J,r.length/3-J,1)}function re(J,de){let Ee=J.length;for(;--Ee>=0;){let Pe=Ee,xe=Ee-1;xe<0&&(xe=J.length-1);for(let ge=0,ve=u+m*2;ge<ve;ge++){let He=k*ge,Ge=k*(ge+1),Je=de+Pe+He,F=de+xe+He,it=de+xe+Ge,se=de+Pe+Ge;ue(Je,F,it,se)}}}function fe(J,de,Ee){l.push(J),l.push(de),l.push(Ee)}function ce(J,de,Ee){Ie(J),Ie(de),Ie(Ee);let Pe=r.length/3,xe=_.generateTopUV(n,r,Pe-3,Pe-2,Pe-1);ke(xe[0]),ke(xe[1]),ke(xe[2])}function ue(J,de,Ee,Pe){Ie(J),Ie(de),Ie(Pe),Ie(de),Ie(Ee),Ie(Pe);let xe=r.length/3,ge=_.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);ke(ge[0]),ke(ge[1]),ke(ge[3]),ke(ge[1]),ke(ge[2]),ke(ge[3])}function Ie(J){r.push(l[J*3+0]),r.push(l[J*3+1]),r.push(l[J*3+2])}function ke(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return S0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ol[r.type]().fromJSON(r)),new i(n,e.options)}},M0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Me(s,o),new Me(a,l),new Me(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],d=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-f),new Me(h,1-p),new Me(x,1-g)]:[new Me(a,1-l),new Me(u,1-f),new Me(d,1-p),new Me(m,1-g)]}};function S0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qt=class i extends st{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new D,h=new Me,d=new D,p=new D,x=new D,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*r,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*v,f.y=e[S].y,f.z=e[S].x*T,o.push(f.x,f.y,f.z),h.x=_/t,h.y=S/(e.length-1),a.push(h.x,h.y);let y=l[3*S+0]*v,b=l[3*S+1],R=l[3*S+0]*T;c.push(y,b,R)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let v=M+_*e.length,T=v,S=v+e.length,y=v+e.length+1,b=v+1;s.push(T,S,b),s.push(y,b,S)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*h-o;for(let M=0;M<c;M++){let v=M*f-s;p.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),T=_+1+c*(g+1),S=_+1+c*g;d.push(M,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ao=class i extends st{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/r,d=new D,p=new Me;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let g=s+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<r;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,v=_+n+1,T=_+n+2,S=_+1;a.push(M,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ro=class i extends st{constructor(e=new Fn([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function c(u){let f=r.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];xi.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=xi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+f,v=_[1]+f,T=_[2]+f;n.push(M,v,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return b0(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function b0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ai=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new D,h=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,v=o+M*a,T=e*Math.cos(v),S=Math.sqrt(e*e-T*T),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let R=b/t,A=r+R*s;f.x=-S*Math.cos(A),f.y=T,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(R+y,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=u[g][_+1],v=u[g][_],T=u[g+1][_],S=u[g+1][_+1];(g!==0||o>0)&&d.push(M,v,S),(g!==n-1||l<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var un=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=r;g++){let _=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/r),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,M=(r+1)*(x-1)+m,v=(r+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Si=class i extends st{constructor(e=new Pr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Me,u=new D,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function x(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),_(),g()}function m(M){u=e.getPointAt(M/t,u);let v=o.normals[M],T=o.binormals[M];for(let S=0;S<=r;S++){let y=S/r*Math.PI*2,b=Math.sin(y),R=-Math.cos(y);l.x=R*v.x+b*T.x,l.y=R*v.y+b*T.y,l.z=R*v.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let v=1;v<=r;v++){let T=(r+1)*(M-1)+(v-1),S=(r+1)*M+(v-1),y=(r+1)*M+v,b=(r+1)*(M-1)+v;p.push(T,S,b),p.push(S,y,b)}}function _(){for(let M=0;M<=t;M++)for(let v=0;v<=r;v++)c.x=M/t,c.y=v/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Co=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new D,s=new D;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let f=l[c],h=f.start,d=f.count;for(let p=h,x=h+d;p<x;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),_=a.getX(p+(m+1)%3);r.fromBufferAttribute(o,g),s.fromBufferAttribute(o,_),ff(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,f=3*a+(c+1)%3;r.fromBufferAttribute(o,u),s.fromBufferAttribute(o,f),ff(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ff(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function Gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(df(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(df(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Gr(i[t]);for(let r in n)e[r]=n[r]}return e}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function T0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var ud={clone:Gr,merge:yn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ll=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Io=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cs=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var sr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends sr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:s=e,a=2*t-n;break;case cu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:o=e,l=2*n-t;break;case cu:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+_*o[c+T]+M*o[l+T]+v*o[f+T];return s}},hl=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},fl=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends sr{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*h+p*2,_=f[g],M=f[g+1],v=e*h+p*2,T=u[v],S=u[v+1],y=R0(n,t,_,T,r);s[p]=hd(y,x,M,S,m)}return s}};function hd(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function A0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function R0(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=hd(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=A0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ua(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ua(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ua(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&dm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Oa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ua(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Za;var or=class extends Bn{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=oo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};pl.prototype.ValueTypeName="color";var ml=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};ml.prototype.ValueTypeName="number";var gl=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)wt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Po=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Bn{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=oo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};xl.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new vl,Is=class{constructor(e){this.manager=e!==void 0?e:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,_l=class extends Is{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=ds.get(o);f===void 0&&(f=[],ds.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=ys("img");function l(){u(),t&&t(this);let f=ds.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ds.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),ka.remove(`image:${e}`);let h=ds.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}ds.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var li=class extends Is{constructor(e){super(e)}load(e,t,n,r){let s=new Lt,o=new _l(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Dr=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bi=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},su=new tt,xf=new D,vf=new D,Ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new D,Ba=new wt,gi=new D,Lo=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Ba,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fa,Ba,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nr=new D,_f=new Me,yf=new Me,Bt=class extends Lo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,_f,yf),t.subVectors(yf,_f)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pu=class extends Ps{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Do=class extends Dr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mu=class extends Ps{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends Dr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ur=class extends Lo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends Ps{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fr=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ps=-90,ms=1,cr=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(ps,ms,e,t);r.layers=this.layers,this.add(r);let s=new Bt(ps,ms,e,t);s.layers=this.layers,this.add(s);let o=new Bt(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new Bt(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new Bt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",C0=new RegExp("["+Ju+"]","g"),ju="[^"+Ju+"]",I0="[^"+Ju.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",ju),L0=/(WCOD+)?/.source.replace("WCOD",I0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),U0=new RegExp("^"+P0+L0+D0+N0+"$"),F0=["material","materials","bones","map"],xu=class{constructor(e,t,n){let r=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(e){let t=U0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);F0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=xu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);var Mf=new tt,No=class{constructor(e,t,n=0,r=1/0){this.ray=new si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(Sf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)vu(e[r],this,n,t);return n.sort(Sf),n}};function Sf(i,e){return i.distance-e.distance}function vu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)vu(s[o],e,t,!0)}}var _u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Qu(i,e,t,n){let r=B0(n);switch(t){case Bu:return i*e;case Fs:return i*e/r.components*r.byteLength;case Al:return i*e/r.components*r.byteLength;case hr:return i*e*2/r.components*r.byteLength;case Rl:return i*e*2/r.components*r.byteLength;case Ou:return i*e*3/r.components*r.byteLength;case In:return i*e*4/r.components*r.byteLength;case Cl:return i*e*4/r.components*r.byteLength;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ul:case Bl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Vo:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(i){switch(i){case Cn:case Du:return{byteLength:1,components:1};case Us:case Nu:case Vt:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case ci:case Tl:case Jn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function V0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform float backgroundBlurriness;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,uv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,fv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:H0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:Z0,aomap_fragment:$0,aomap_pars_fragment:K0,batching_pars_vertex:J0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:rg,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:ug,color_vertex:hg,common:fg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:xg,colorspace_fragment:vg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:Sg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ng,envmap_vertex:Tg,fog_vertex:wg,fog_pars_vertex:Eg,fog_fragment:Ag,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Fg,lights_phong_fragment:Bg,lights_phong_pars_fragment:Og,lights_physical_fragment:zg,lights_physical_pars_fragment:kg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Hg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:Yg,logdepthbuf_vertex:Zg,map_fragment:$g,map_pars_fragment:Kg,map_particle_fragment:Jg,map_particle_pars_fragment:jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:ex,morphinstance_vertex:tx,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:rx,morphtarget_vertex:sx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:ux,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:vx,project_vertex:_x,dithering_fragment:yx,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:wx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Ux,transmission_fragment:Fx,transmission_pars_fragment:Bx,uv_pars_fragment:Ox,uv_pars_vertex:zx,uv_vertex:kx,worldpos_vertex:Gx,background_vert:Vx,background_frag:Hx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:Zx,depth_frag:$x,distance_vert:Kx,distance_frag:Jx,equirect_vert:jx,equirect_frag:Qx,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:rv,meshlambert_frag:sv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:uv,meshphong_frag:hv,meshphysical_vert:fv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:vv,shadow_frag:_v,sprite_vert:yv,sprite_frag:Mv},Ve={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:yn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:yn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:yn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:yn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:yn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:yn([Ve.points,Ve.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:yn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:yn([Ve.common,Ve.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:yn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:yn([Ve.sprite,Ve.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:yn([Ve.common,Ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:yn([Ve.lights,Ve.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var lc={r:0,b:0,g:0},Sv=new tt,Ud=new nt;Ud.set(-1,0,0,0,1,0,0,0,1);function bv(i,e,t,n,r,s){let o=new Ze(0),a=r===!0?0:1,l,c,u=null,f=0,h=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(_){let M=!1,v=d(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new ot(new Zt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Gr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ud),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ot(new yt(2,2),new Dt({name:"BackgroundMaterial",uniforms:Gr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(lc,Ku(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(P,U,H,C,N){let B=!1,k=f(P,C,H,U);s!==k&&(s=k,c(s.object)),B=d(P,C,H,N),B&&p(P,C,H,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(P,U,H,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,U,H,C){let N=C.wireframe===!0,B=n[U.id];B===void 0&&(B={},n[U.id]=B);let k=P.isInstancedMesh===!0?P.id:0,Z=B[k];Z===void 0&&(Z={},B[k]=Z);let O=Z[H.id];O===void 0&&(O={},Z[H.id]=O);let $=O[N];return $===void 0&&($=h(l()),O[N]=$),$}function h(P){let U=[],H=[],C=[];for(let N=0;N<t;N++)U[N]=0,H[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:C,object:P,attributes:{},index:null}}function d(P,U,H,C){let N=s.attributes,B=U.attributes,k=0,Z=H.getAttributes();for(let O in Z)if(Z[O].location>=0){let W=N[O],ee=B[O];if(ee===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;k++}return s.attributesNum!==k||s.index!==C}function p(P,U,H,C){let N={},B=U.attributes,k=0,Z=H.getAttributes();for(let O in Z)if(Z[O].location>=0){let W=B[O];W===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),N[O]=ee,k++}s.attributes=N,s.attributesNum=k,s.index=C}function x(){let P=s.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let H=s.newAttributes,C=s.enabledAttributes,N=s.attributeDivisors;H[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),N[P]!==U&&(i.vertexAttribDivisor(P,U),N[P]=U)}function _(){let P=s.newAttributes,U=s.enabledAttributes;for(let H=0,C=U.length;H<C;H++)U[H]!==P[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function M(P,U,H,C,N,B,k){k===!0?i.vertexAttribIPointer(P,U,H,N,B):i.vertexAttribPointer(P,U,H,C,N,B)}function v(P,U,H,C){x();let N=C.attributes,B=H.getAttributes(),k=U.defaultAttributeValues;for(let Z in B){let O=B[Z];if(O.location>=0){let $=N[Z];if($===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let W=$.normalized,ee=$.itemSize,pe=e.get($);if(pe===void 0)continue;let j=pe.buffer,ie=pe.type,ye=pe.bytesPerElement,te=ie===i.INT||ie===i.UNSIGNED_INT||$.gpuType===Tl;if($.isInterleavedBufferAttribute){let re=$.data,fe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ce=$.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)g(O.location+ue,re.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ue=0;ue<O.locationSize;ue++)M(O.location+ue,ee/O.locationSize,ie,W,fe*ye,(ce+ee/O.locationSize*ue)*ye,te)}else{if($.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)g(O.location+re,$.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let re=0;re<O.locationSize;re++)m(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let re=0;re<O.locationSize;re++)M(O.location+re,ee/O.locationSize,ie,W,ee*ye,ee/O.locationSize*re*ye,te)}}else if(k!==void 0){let W=k[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(O.location,W);break;case 3:i.vertexAttrib3fv(O.location,W);break;case 4:i.vertexAttrib4fv(O.location,W);break;default:i.vertexAttrib1fv(O.location,W)}}}}_()}function T(){R();for(let P in n){let U=n[P];for(let H in U){let C=U[H];for(let N in C){let B=C[N];for(let k in B)u(B[k].object),delete B[k];delete C[N]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let H in U){let C=U[H];for(let N in C){let B=C[N];for(let k in B)u(B[k].object),delete B[k];delete C[N]}}delete n[P.id]}function y(P){for(let U in n){let H=n[U];for(let C in H){let N=H[C];if(N[P.id]===void 0)continue;let B=N[P.id];for(let k in B)u(B[k].object),delete B[k];delete N[P.id]}}}function b(P){for(let U in n){let H=n[U],C=P.isInstancedMesh===!0?P.id:0,N=H[C];if(N!==void 0){for(let B in N){let k=N[B];for(let Z in k)u(k[Z].object),delete k[Z];delete N[B]}delete H[C],Object.keys(H).length===0&&delete n[U]}}}function R(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function wv(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Ev(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==In&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Cn&&y!==Jn&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function Av(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Tn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:n,M=_*4,v=g.clippingState||null;l.value=v,v=u(p,h,M,d);for(let T=0;T!==M;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Vr=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zt(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Hi});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===an&&(t.minFilter=Pt),new cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},dd=256,Rv=3,Cv=20,Fd=256,Bd=16,Iv=3,Pv=new D,Lv=new Ze,fr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ot(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Pv}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Lv));let m=new cr(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dd,qu(e))}_fromTexture(e,t){e.mapping===zr||e.mapping===Ns?this._setSize(e.image.length===0?dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pd(e,!1,!1),n=Math.log2(e)-Rv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zr||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dv(),this._integrationMaterial=Nv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Bd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Iv)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Fd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uv());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function pd(i,e,t){return new Vr(i,{minFilter:an,generateMipmaps:e,type:Vt,colorSpace:ao,depthBuffer:t})}function qo(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:hn,blending:Hi,depthTest:!1,depthWrite:!1})}function Dv(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function Nv(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function Uv(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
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
	`)}function md(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ml||d===Sl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Vr(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ml||d===Sl,x=d===zr||d===Ns;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new fr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new fr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Ml?h.mapping=zr:d===Sl&&(h.mapping=Ns),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function Bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Er("WebGLRenderer: "+n+" extension not supported."),r}}}function Ov(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?po:fo,v=new M(Math.ceil(_/3)*6,1),T=v.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,R=0;b<_;b+=3){let A=y[b+0],P=y[b+1],U=y[b+2];T[R++]=A,T[R++]=P,T[R++]=P,T[R++]=U,T[R++]=U,T[R++]=A}}else{g=m.version;for(let y=0,b=0;y<_;y+=3){let R=y+0,A=y+1,P=y+2;T[b++]=R,T[b++]=A,T[b++]=A,T[b++]=P,T[b++]=P,T[b++]=R}}v.version=g;let S=s.get(p);S&&e.remove(S),s.set(p,v)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function zv(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Gv(i,e,t){let n=new WeakMap,r=new gt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*f),y=new uo(S,v,T,f);y.type=Jn,y.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let P=m[A],U=g[A],H=_[A],C=v*T*4*A;for(let N=0;N<P.count;N++){let B=N*b;d===!0&&(r.fromBufferAttribute(P,N),S[C+B+0]=r.x,S[C+B+1]=r.y,S[C+B+2]=r.z,S[C+B+3]=0),p===!0&&(r.fromBufferAttribute(U,N),S[C+B+4]=r.x,S[C+B+5]=r.y,S[C+B+6]=r.z,S[C+B+7]=0),x===!0&&(r.fromBufferAttribute(H,N),S[C+B+8]=r.x,S[C+B+9]=r.y,S[C+B+10]=r.z,S[C+B+11]=H.itemSize===4?r.w:1)}}h={count:f,texture:y,size:new Me(v,T)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Vv(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Hv={[Eu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Iu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function Wv(i,e,t,n,r,s){let o=new Jt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new st;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ot(u,f),d=new Ur(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new Jt(S,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(S,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&M.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Gi(S,y),s===!0&&(c.format=Wi,c.type=kr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(S,y),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===Kn&&M.length===0)return!1;if(_=S,S!==null){let y=S.width,b=S.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Kn,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=g,m=!0;let y=o,b=a;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(T,b,y,S),A.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},mt.getTransfer(p)===Tt&&(f.defines.SRGB_TRANSFER="");let R=Hv[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(_),T.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Od=new Lt,zd=new Gi(1,1),kd=new xo(1),Gd=new uo,Vd=new Ja,Hd=new Rr,xd=[],vd=[],_d=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xd[r];if(s===void 0&&(s=new Float32Array(r),xd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function $v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),tn(t,n)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),tn(t,n)}}function Jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),tn(t,n)}}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function n_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function o_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=hc(zd):s=Od,t.setTexture2D(e||s,r)}function a_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vd,r)}function l_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=hc(kd):s=Hd,t.setTextureCube(e||s,r)}function c_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gd,r)}function u_(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return $v;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return r_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(i,e){i.uniform1fv(this.addr,e)}function f_(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function d_(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function p_(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function m_(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g_(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function __(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function b_(i,e){i.uniform2uiv(this.addr,e)}function T_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function E_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=hc(zd):o=Od;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function A_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vd,s[o])}function R_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hc(kd):o=Hd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function C_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gd,s[o])}function I_(i){switch(i){case 5126:return h_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Sd(i,e){i.seq.push(e),i.map[e.id]=e}function P_(i,e,t){let n=i.name,r=n.length;for(eh.lastIndex=0;;){let s=eh.exec(n),o=eh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Sd(t,c===void 0?new nh(a,i,e):new ih(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new rh(a),Sd(t,f)),t=f}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);P_(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L_=37297,D_=0;function N_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Td=new nt;function U_(i){mt._getMatrix(Td,mt.workingColorSpace,i);let e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+N_(i.getShaderSource(e),a)}else return s}function F_(i,e){let t=U_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B_={[Eu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[Fo]:"ACESFilmic",[Iu]:"AgX",[Pu]:"Neutral",[Cu]:"Custom"};function O_(i,e){let t=B_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new D;function z_(){mt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function G_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function Ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(H_,W_)}function W_(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(X_,q_)}function q_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Y_={[Br]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Ns]:"ENVMAP_MODE_REFRACTION"};function K_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[wu]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Z_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=K_(t),f=j_(t),h=k_(t),d=G_(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(x=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Kn?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=sh(o),o=Ed(o,t),o=Ad(o,t),a=sh(a),a=Ed(a,t),a=Ad(a,t),o=Rd(o),a=Rd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,v=bd(r,r.VERTEX_SHADER,_),T=bd(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",U=r.getShaderInfoLog(v)||"",H=r.getShaderInfoLog(T)||"",C=P.trim(),N=U.trim(),B=H.trim(),k=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,v,T);else{let O=wd(r,v,"vertex"),$=wd(r,T,"fragment");et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+O+`
`+$)}else C!==""?je("WebGLProgram: Program Info Log:",C):(N===""||B==="")&&(Z=!1);Z&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:m}})}r.deleteShader(v),r.deleteShader(T),y=new Bs(r,p),b=V_(r,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,L_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var ey=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(i){return i===hr||i===Vo||i===Ho}function ny(i,e,t,n,r,s){let o=new bs,a=new oh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,R,A,P,U){let H=A.fog,C=P.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||N,B),Z=h[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=$!==void 0?$.length:0,ee=0;C.morphAttributes.position!==void 0&&(ee=1),C.morphAttributes.normal!==void 0&&(ee=2),C.morphAttributes.color!==void 0&&(ee=3);let pe,j,ie,ye;if(Z){let Re=wi[Z];pe=Re.vertexShader,j=Re.fragmentShader}else{pe=y.vertexShader,j=y.fragmentShader;let Re=a.getVertexShaderStage(y),ht=a.getFragmentShaderStage(y);a.update(y,Re,ht),ie=Re.id,ye=ht.id}let te=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),fe=P.isInstancedMesh===!0,ce=P.isBatchedMesh===!0,ue=!!y.map,Ie=!!y.matcap,ke=!!k,J=ke&&k.isPMREMTexture===!0,de=!!y.aoMap,Ee=!!y.lightMap,Pe=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,ge=!!y.displacementMap,ve=!!y.emissiveMap,He=!!y.metalnessMap,Ge=!!y.roughnessMap,Je=y.anisotropy>0,F=y.clearcoat>0,it=y.diffuseRoughness>0,se=y.dispersion>0,_e=y.retroreflectivity>0,ne=y.iridescence>0,Oe=y.sheen>0,Se=y.transmission>0,Te=Je&&!!y.anisotropyMap,I=F&&!!y.clearcoatMap,E=F&&!!y.clearcoatNormalMap,X=F&&!!y.clearcoatRoughnessMap,oe=it&&!!y.diffuseRoughnessMap,Q=ne&&!!y.iridescenceMap,we=ne&&!!y.iridescenceThicknessMap,be=Oe&&!!y.sheenColorMap,le=Oe&&!!y.sheenRoughnessMap,he=!!y.specularMap,Ne=!!y.specularColorMap,G=!!y.specularIntensityMap,me=Se&&!!y.transmissionMap,ae=Se&&!!y.thicknessMap,Fe=!!y.gradientMap,Ue=!!y.alphaMap,Be=y.alphaTest>0,$e=!!y.alphaHash,at=!!y.extensions,De=Kn;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(De=i.toneMapping);let Ke=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,lt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:j,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:ce,batchingColor:ce&&P._colorsTexture!==null,instancing:fe,instancingColor:fe&&P.instanceColor!==null,instancingMorph:fe&&P.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ue,matcap:Ie,envMap:ke,envMapMode:ke&&k.mapping,envMapPMREM:J,envMapMaxLod:J?Ke.length-1:null,envMapSize:J?Ke[0].width:null,aoMap:de,lightMap:Ee,bumpMap:Pe,normalMap:xe,displacementMap:ge,emissiveMap:ve,normalMapObjectSpace:xe&&y.normalMapType===Zf,normalMapTangentSpace:xe&&y.normalMapType===oc,packedNormalMap:xe&&y.normalMapType===oc&&ty(y.normalMap.format),metalnessMap:He,roughnessMap:Ge,anisotropy:Je,anisotropyMap:Te,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:it,diffuseRoughnessMap:oe,dispersion:se,retroreflection:_e,iridescence:ne,iridescenceMap:Q,iridescenceThicknessMap:we,sheen:Oe,sheenColorMap:be,sheenRoughnessMap:le,specularMap:he,specularColorMap:Ne,specularIntensityMap:G,transmission:Se,transmissionMap:me,thicknessMap:ae,gradientMap:Fe,opaque:y.transparent===!1&&y.blending===Ds&&y.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Be,alphaHash:$e,combine:y.combine,mapUv:ue&&d(y.map.channel),aoMapUv:de&&d(y.aoMap.channel),lightMapUv:Ee&&d(y.lightMap.channel),bumpMapUv:Pe&&d(y.bumpMap.channel),normalMapUv:xe&&d(y.normalMap.channel),displacementMapUv:ge&&d(y.displacementMap.channel),emissiveMapUv:ve&&d(y.emissiveMap.channel),metalnessMapUv:He&&d(y.metalnessMap.channel),roughnessMapUv:Ge&&d(y.roughnessMap.channel),anisotropyMapUv:Te&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(y.sheenRoughnessMap.channel),specularMapUv:he&&d(y.specularMap.channel),specularColorMapUv:Ne&&d(y.specularColorMap.channel),specularIntensityMapUv:G&&d(y.specularIntensityMap.channel),transmissionMapUv:me&&d(y.transmissionMap.channel),thicknessMapUv:ae&&d(y.thicknessMap.channel),alphaMapUv:Ue&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xe||Je),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(ue||Ue),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:ue&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bt,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:at&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&y.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let b=h[y.type],R;if(b){let A=wi[b];R=ud.clone(A.uniforms)}else R=y.uniforms;return R}function M(y,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new Q_(i,b,y,r),c.push(R),u.set(b,R)),R}function v(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function iy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ry(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,m,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(h,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?r.push(M):t.push(M)}function c(h,d,p,x,m,g){let _=a(h,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||ry),n.length>1&&n.sort(d||Id),r.length>1&&r.sort(d||Id)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function sy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Pd,i.set(n,[o])):r>=s.length?(o=new Pd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ly=0;function cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uy(i){let e=new oy,t=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let r=new D,s=new tt,o=new tt;function a(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,T=0,S=0,y=0,b=0,R=0,A=0;c.sort(cy);for(let U=0,H=c.length;U<H;U++){let C=c[U],N=C.color,B=C.intensity,k=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===hr?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*B,f+=N.g*B,h+=N.b*B;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],B);A++}else if(C.isSunLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,W=t.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=Z;let ee=$.getViewportCount();for(let pe=0;pe<ee;pe++)n.sunShadowMatrix[x+pe]=$.getMatrix(pe),n.sunShadowCascade[x+pe]=$._cascadeData[pe];x+=ee,p++}n.sun[d]=O,d++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,W=t.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=O,m++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(N).multiplyScalar(B),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[_]=O;let $=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,$.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=$.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,y++}_++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(N).multiplyScalar(B),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=O,M++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let $=C.shadow,W=t.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(B),O.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[v]=O,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==b||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=b,P.numLightProbes=A,n.version=ly++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Ld(i){let e=new uy(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hy(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ld(i),e.set(r,[a])):s>=o.length?(a=new Ld(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`,py=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],my=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Dd=new tt,Wo=new D,th=new D;function gy(i,e,t){let n=new $n,r=new Me,s=new Me,o=new gt,a=new Cs,l=new cl,c={},u=t.maxTextureSize,f={[ur]:hn,[hn]:ur,[bt]:bt},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:fy,fragmentShader:dy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new st;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(S,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===wf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==this.type;H&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=S.length;C<N;C++){let B=S[C],k=B.shadow;if(k===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let Z=k.getFrameExtents();r.multiply(Z),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,k.mapSize.y=s.y));let O=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ls){if(B.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jt(r.x,r.y,{format:hr,type:Vt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Gi(r.x,r.y,Jn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on}else B.isPointLight?(k.map=new Vr(r.x),k.map.depthTexture=new xo(r.x,ci)):(k.map=new Jt(r.x,r.y),k.map.depthTexture=new Gi(r.x,r.y,ci)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=zi,this.type===Br?(k.map.depthTexture.compareFunction=O?Gu:ku,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,b);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ee=0;ee<$;ee++){let pe=k.getCamera(ee);if(B.isPointLight){let j=k.camera,ie=k.matrix,ye=B.distance||j.far;ye!==j.far&&(j.far=ye,j.updateProjectionMatrix()),Wo.setFromMatrixPosition(B.matrixWorld),j.position.copy(Wo),th.copy(j.position),th.add(py[ee]),j.up.copy(my[ee]),j.lookAt(th),j.updateMatrixWorld(),ie.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Dd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Dd,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(ee);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),U.viewport(o)}n=k.getFrustum(ee),v(y,b,pe,B,W,this.type)}k.isPointLightShadow!==!0&&this.type===Ls&&_(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,P)};function _(S,y){let b=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Jt(r.x,r.y,{format:hr,type:Vt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,b,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,b,d,x,null)}function M(S,y,b,R){let A=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let N=C[H];N===void 0&&(N=A.clone(),C[H]=N,y.addEventListener("dispose",T)),A=N}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Ls?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=b}return A}function v(S,y,b,R,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let C=e.update(S),N=S.material;if(Array.isArray(N)){let B=C.groups;for(let k=0,Z=B.length;k<Z;k++){let O=B[k],$=N[O.materialIndex];if($&&$.visible){let W=M(S,$,R,P);S.onBeforeShadow(i,S,y,b,C,W,O),i.renderBufferDirect(b,null,C,W,S,O),S.onAfterShadow(i,S,y,b,C,W,O)}}}else if(N.visible){let B=M(S,N,R,P);S.onBeforeShadow(i,S,y,b,C,B,null),i.renderBufferDirect(b,null,C,B,S,null),S.onAfterShadow(i,S,y,b,C,B,null)}}let H=S.children;for(let C=0,N=H.length;C<N;C++)v(H[C],y,b,R,A,P)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function xy(i,e){function t(){let G=!1,me=new gt,ae=null,Fe=new gt(0,0,0,0);return{setMask:function(Ue){ae!==Ue&&!G&&(i.colorMask(Ue,Ue,Ue,Ue),ae=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,Be,$e,at,De){De===!0&&(Ue*=at,Be*=at,$e*=at),me.set(Ue,Be,$e,at),Fe.equals(me)===!1&&(i.clearColor(Ue,Be,$e,at),Fe.copy(me))},reset:function(){G=!1,ae=null,Fe.set(-1,0,0,0)}}}function n(){let G=!1,me=!1,ae=null,Fe=null,Ue=null;return{setReversed:function(Be){if(me!==Be){let $e=e.get("EXT_clip_control");Be?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),me=Be;let at=Ue;Ue=null,this.setClear(at)}},getReversed:function(){return me},setTest:function(Be){Be?re(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Be){ae!==Be&&!G&&(i.depthMask(Be),ae=Be)},setFunc:function(Be){if(me&&(Be=rd[Be]),Fe!==Be){switch(Be){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=Be}},setLocked:function(Be){G=Be},setClear:function(Be){Ue!==Be&&(Ue=Be,me&&(Be=1-Be),i.clearDepth(Be))},reset:function(){G=!1,ae=null,Fe=null,Ue=null,me=!1}}}function r(){let G=!1,me=null,ae=null,Fe=null,Ue=null,Be=null,$e=null,at=null,De=null;return{setTest:function(Ke){G||(Ke?re(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ke){me!==Ke&&!G&&(i.stencilMask(Ke),me=Ke)},setFunc:function(Ke,lt,Re){(ae!==Ke||Fe!==lt||Ue!==Re)&&(i.stencilFunc(Ke,lt,Re),ae=Ke,Fe=lt,Ue=Re)},setOp:function(Ke,lt,Re){(Be!==Ke||$e!==lt||at!==Re)&&(i.stencilOp(Ke,lt,Re),Be=Ke,$e=lt,at=Re)},setLocked:function(Ke){G=Ke},setClear:function(Ke){De!==Ke&&(i.clearStencil(Ke),De=Ke)},reset:function(){G=!1,me=null,ae=null,Fe=null,Ue=null,Be=null,$e=null,at=null,De=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,T=null,S=null,y=null,b=new Ze(0,0,0),R=0,A=!1,P=null,U=null,H=null,C=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=Z>=2);let $=null,W={},ee=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),j=new gt().fromArray(ee),ie=new gt().fromArray(pe);function ye(G,me,ae,Fe){let Ue=new Uint8Array(4),Be=i.createTexture();i.bindTexture(G,Be),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ae;$e++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(me+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Be}let te={};te[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(xs),Pe(!1),xe(yu),re(i.CULL_FACE),de(Hi);function re(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function fe(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function ce(G,me){return h[G]!==me?(i.bindFramebuffer(G,me),h[G]=me,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ue(G,me){let ae=p,Fe=!1;if(G){ae=d.get(me),ae===void 0&&(ae=[],d.set(me,ae));let Ue=G.textures;if(ae.length!==Ue.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,$e=Ue.length;Be<$e;Be++)ae[Be]=i.COLOR_ATTACHMENT0+Be;ae.length=Ue.length,Fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(ae)}function Ie(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let ke={[Or]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};ke[Cf]=i.MIN,ke[If]=i.MAX;let J={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function de(G,me,ae,Fe,Ue,Be,$e,at,De,Ke){if(G===Hi){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),G!==Ef){if(G!==g||Ke!==A){if((_!==Or||T!==Or)&&(i.blendEquation(i.FUNC_ADD),_=Or,T=Or),Ke)switch(G){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",G);break}else switch(G){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",G);break}M=null,v=null,S=null,y=null,b.set(0,0,0),R=0,g=G,A=Ke}return}Ue=Ue||me,Be=Be||ae,$e=$e||Fe,(me!==_||Ue!==T)&&(i.blendEquationSeparate(ke[me],ke[Ue]),_=me,T=Ue),(ae!==M||Fe!==v||Be!==S||$e!==y)&&(i.blendFuncSeparate(J[ae],J[Fe],J[Be],J[$e]),M=ae,v=Fe,S=Be,y=$e),(at.equals(b)===!1||De!==R)&&(i.blendColor(at.r,at.g,at.b,De),b.copy(at),R=De),g=G,A=!1}function Ee(G,me){G.side===bt?fe(i.CULL_FACE):re(i.CULL_FACE);let ae=G.side===hn;me&&(ae=!ae),Pe(ae),G.blending===Ds&&G.transparent===!1?de(Hi):de(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Fe=G.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ve(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(G){P!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),P=G)}function xe(G){G!==bf?(re(i.CULL_FACE),G!==U&&(G===yu?i.cullFace(i.BACK):G===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),U=G}function ge(G){G!==H&&(k&&i.lineWidth(G),H=G)}function ve(G,me,ae){G?(re(i.POLYGON_OFFSET_FILL),(C!==me||N!==ae)&&(C=me,N=ae,o.getReversed()&&(me=-me,ae=-ae),i.polygonOffset(me,ae))):fe(i.POLYGON_OFFSET_FILL)}function He(G){G?re(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ge(G){G===void 0&&(G=i.TEXTURE0+B-1),$!==G&&(i.activeTexture(G),$=G)}function Je(G,me,ae){ae===void 0&&($===null?ae=i.TEXTURE0+B-1:ae=$);let Fe=W[ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},W[ae]=Fe),(Fe.type!==G||Fe.texture!==me)&&($!==ae&&(i.activeTexture(ae),$=ae),i.bindTexture(G,me||te[G]),Fe.type=G,Fe.texture=me)}function F(){let G=W[$];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(G){et("WebGLState:",G)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(G){et("WebGLState:",G)}}function _e(){try{i.texSubImage2D(...arguments)}catch(G){et("WebGLState:",G)}}function ne(){try{i.texSubImage3D(...arguments)}catch(G){et("WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(G){et("WebGLState:",G)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(G){et("WebGLState:",G)}}function Te(){try{i.texStorage2D(...arguments)}catch(G){et("WebGLState:",G)}}function I(){try{i.texStorage3D(...arguments)}catch(G){et("WebGLState:",G)}}function E(){try{i.texImage2D(...arguments)}catch(G){et("WebGLState:",G)}}function X(){try{i.texImage3D(...arguments)}catch(G){et("WebGLState:",G)}}function oe(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function Q(G,me){f[G]!==me&&(i.pixelStorei(G,me),f[G]=me)}function we(G){j.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),j.copy(G))}function be(G){ie.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function le(G,me){let ae=c.get(me);ae===void 0&&(ae=new WeakMap,c.set(me,ae));let Fe=ae.get(G);Fe===void 0&&(Fe=i.getUniformBlockIndex(me,G.name),i.uniformBlockBinding(me,Fe,Fe),ae.set(G,Fe))}function he(G,me,ae){let Ue=c.get(me).get(G);l[Ue]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,ae),l[Ue]=ae)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,W={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,T=null,S=null,y=null,b=new Ze(0,0,0),R=0,A=!1,P=null,U=null,H=null,C=null,N=null,j.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:fe,bindFramebuffer:ce,drawBuffers:ue,useProgram:Ie,setBlending:de,setMaterial:Ee,setFlipSided:Pe,setCullFace:xe,setLineWidth:ge,setPolygonOffset:ve,setScissorTest:He,activeTexture:Ge,bindTexture:Je,unbindTexture:F,compressedTexImage2D:it,compressedTexImage3D:se,texImage2D:E,texImage3D:X,pixelStorei:Q,getParameter:oe,updateUBOMapping:le,uniformBlockBinding:he,texStorage2D:Te,texStorage3D:I,texSubImage2D:_e,texSubImage3D:ne,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Se,scissor:we,viewport:be,reset:Ne}}function vy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):ys("canvas")}function _(I,E,X){let oe=1,Q=Te(I);if((Q.width>X||Q.height>X)&&(oe=X/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(oe*Q.width),be=Math.floor(oe*Q.height);h===void 0&&(h=g(we,be));let le=E?g(we,be):h;return le.width=we,le.height=be,le.getContext("2d").drawImage(I,0,0,we,be),je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+we+"x"+be+")."),le}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,X,oe,Q,we=!1){if(I!==null){if(i[I]!==void 0)return i[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;oe&&(be=e.get("EXT_texture_norm16"),be||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=E;if(E===i.RED&&(X===i.FLOAT&&(le=i.R32F),X===i.HALF_FLOAT&&(le=i.R16F),X===i.UNSIGNED_BYTE&&(le=i.R8),X===i.UNSIGNED_SHORT&&be&&(le=be.R16_EXT),X===i.SHORT&&be&&(le=be.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(le=i.R8UI),X===i.UNSIGNED_SHORT&&(le=i.R16UI),X===i.UNSIGNED_INT&&(le=i.R32UI),X===i.BYTE&&(le=i.R8I),X===i.SHORT&&(le=i.R16I),X===i.INT&&(le=i.R32I)),E===i.RG&&(X===i.FLOAT&&(le=i.RG32F),X===i.HALF_FLOAT&&(le=i.RG16F),X===i.UNSIGNED_BYTE&&(le=i.RG8),X===i.UNSIGNED_SHORT&&be&&(le=be.RG16_EXT),X===i.SHORT&&be&&(le=be.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(le=i.RG8UI),X===i.UNSIGNED_SHORT&&(le=i.RG16UI),X===i.UNSIGNED_INT&&(le=i.RG32UI),X===i.BYTE&&(le=i.RG8I),X===i.SHORT&&(le=i.RG16I),X===i.INT&&(le=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(le=i.RGB8UI),X===i.UNSIGNED_SHORT&&(le=i.RGB16UI),X===i.UNSIGNED_INT&&(le=i.RGB32UI),X===i.BYTE&&(le=i.RGB8I),X===i.SHORT&&(le=i.RGB16I),X===i.INT&&(le=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),X===i.UNSIGNED_INT&&(le=i.RGBA32UI),X===i.BYTE&&(le=i.RGBA8I),X===i.SHORT&&(le=i.RGBA16I),X===i.INT&&(le=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&be&&(le=be.RGB16_EXT),X===i.SHORT&&be&&(le=be.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),E===i.RGBA){let he=we?lo:mt.getTransfer(Q);X===i.FLOAT&&(le=i.RGBA32F),X===i.HALF_FLOAT&&(le=i.RGBA16F),X===i.UNSIGNED_BYTE&&(le=he===Tt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&be&&(le=be.RGBA16_EXT),X===i.SHORT&&be&&(le=be.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(I,E){let X;return I?E===null||E===ci||E===kr?X=i.DEPTH24_STENCIL8:E===Jn?X=i.DEPTH32F_STENCIL8:E===Us&&(X=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===kr?X=i.DEPTH_COMPONENT24:E===Jn?X=i.DEPTH_COMPONENT32F:E===Us&&(X=i.DEPTH_COMPONENT16),X}function b(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==Pt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),x.register(I,E,E)}function A(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function P(I){H(I.target)}function U(I){C(I.target)}function H(I){I.removeEventListener("dispose",P),A(I),B(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function C(I){I.removeEventListener("dispose",U),A(I),Z(I)}function N(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):H(E))}p.clear(),f.clear()}function B(I){let E=n.get(I);if(E.__webglInit===void 0)return;let X=I.source,oe=d.get(X);if(oe){let Q=oe[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(I),Object.keys(oe).length===0&&d.delete(X)}n.remove(I)}function k(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let X=I.source,oe=d.get(X);delete oe[E.__cacheKey],o.memory.textures--}function Z(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&H(X),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let we=0;we<E.__webglFramebuffer[Q].length;we++)i.deleteFramebuffer(E.__webglFramebuffer[Q][we]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=I.textures;for(let Q=0,we=oe.length;Q<we;Q++){let be=n.get(oe[Q]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(oe[Q])}n.remove(I)}let O=0;function $(){O=0}function W(){return O}function ee(I){O=I}function pe(){let I=O;return I>=r.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,I}function j(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ie(I,E){let X=n.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let oe=I.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(X,I,E);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function ye(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ee(X,I,E);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function te(I,E){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ee(X,I,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function re(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Pe(X,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let fe={[wn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[vs]:i.MIRRORED_REPEAT},ce={[on]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},ue={[Kf]:i.NEVER,[Vu]:i.ALWAYS,[Jf]:i.LESS,[ku]:i.LEQUAL,[jf]:i.EQUAL,[Gu]:i.GEQUAL,[Qf]:i.GREATER,[ed]:i.NOTEQUAL};function Ie(I,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Pt||E.magFilter===bl||E.magFilter===Bo||E.magFilter===an||E.minFilter===Pt||E.minFilter===bl||E.minFilter===Bo||E.minFilter===an)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,fe[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,fe[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,fe[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ce[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==Bo&&E.minFilter!==an||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ke(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),R(E));let oe=E.source,Q=d.get(oe);Q===void 0&&(Q={},d.set(oe,Q));let we=j(E);if(we!==I.__cacheKey){Q[we]===void 0&&(Q[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[we].usedTimes++;let be=Q[I.__cacheKey];be!==void 0&&(Q[I.__cacheKey].usedTimes--,be.usedTimes===0&&k(E)),I.__cacheKey=we,I.__webglTexture=Q[we].texture}return X}function J(I,E,X){return Math.floor(Math.floor(I/X)/E)}function de(I,E,X,oe){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,oe,E.data);else{we.sort((G,me)=>G.start-me.start);let be=0;for(let G=1;G<we.length;G++){let me=we[be],ae=we[G],Fe=me.start+me.count,Ue=J(ae.start,E.width,4),Be=J(me.start,E.width,4);ae.start<=Fe+1&&Ue===Be&&J(ae.start+ae.count-1,E.width,4)===Ue?me.count=Math.max(me.count,ae.start+ae.count-me.start):(++be,we[be]=ae)}we.length=be+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,me=we.length;G<me;G++){let ae=we[G],Fe=Math.floor(ae.start/4),Ue=Math.ceil(ae.count/4),Be=Fe%E.width,$e=Math.floor(Fe/E.width),at=Ue,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Be,$e,at,De,X,oe,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Ee(I,E,X){let oe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=i.TEXTURE_3D);let Q=ke(I,E),we=E.source;t.bindTexture(oe,I.__webglTexture,i.TEXTURE0+X);let be=n.get(we);if(we.version!==be.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let De=mt.getPrimaries(mt.workingColorSpace),Ke=E.colorSpace===_n?null:mt.getPrimaries(E.colorSpace),lt=E.colorSpace===_n||De===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let he=_(E.image,!1,r.maxTextureSize);he=Se(E,he);let Ne=s.convert(E.format,E.colorSpace),G=s.convert(E.type),me=S(E.internalFormat,Ne,G,E.normalized,E.colorSpace,E.isVideoTexture);Ie(oe,E);let ae,Fe=E.mipmaps,Ue=E.isVideoTexture!==!0,Be=be.__version===void 0||Q===!0,$e=we.dataReady,at=b(E,he);if(E.isDepthTexture)me=y(E.format===Wi,E.type),Be&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,me,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,me,he.width,he.height,0,Ne,G,null));else if(E.isDataTexture)if(Fe.length>0){Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,at,me,Fe[0].width,Fe[0].height);for(let De=0,Ke=Fe.length;De<Ke;De++)ae=Fe[De],Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ae.width,ae.height,Ne,G,ae.data):t.texImage2D(i.TEXTURE_2D,De,me,ae.width,ae.height,0,Ne,G,ae.data);E.generateMipmaps=!1}else Ue?(Be&&t.texStorage2D(i.TEXTURE_2D,at,me,he.width,he.height),$e&&de(E,he,Ne,G)):t.texImage2D(i.TEXTURE_2D,0,me,he.width,he.height,0,Ne,G,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ue&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,me,Fe[0].width,Fe[0].height,he.depth);for(let De=0,Ke=Fe.length;De<Ke;De++)if(ae=Fe[De],E.format!==In)if(Ne!==null)if(Ue){if($e)if(E.layerUpdates.size>0){let lt=Qu(ae.width,ae.height,E.format,E.type);for(let Re of E.layerUpdates){let ht=ae.data.subarray(Re*lt/ae.data.BYTES_PER_ELEMENT,(Re+1)*lt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,Re,ae.width,ae.height,1,Ne,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ae.width,ae.height,he.depth,Ne,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,me,ae.width,ae.height,he.depth,0,ae.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ae.width,ae.height,he.depth,Ne,G,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,me,ae.width,ae.height,he.depth,0,Ne,G,ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,at,me,Fe[0].width,Fe[0].height);for(let De=0,Ke=Fe.length;De<Ke;De++)ae=Fe[De],E.format!==In?Ne!==null?Ue?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,ae.width,ae.height,Ne,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,De,me,ae.width,ae.height,0,ae.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ae.width,ae.height,Ne,G,ae.data):t.texImage2D(i.TEXTURE_2D,De,me,ae.width,ae.height,0,Ne,G,ae.data)}else if(E.isDataArrayTexture)if(Ue){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,me,he.width,he.height,he.depth),$e)if(E.layerUpdates.size>0){let De=Qu(he.width,he.height,E.format,E.type);for(let Ke of E.layerUpdates){let lt=he.data.subarray(Ke*De/he.data.BYTES_PER_ELEMENT,(Ke+1)*De/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,he.width,he.height,1,Ne,G,lt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ne,G,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,he.width,he.height,he.depth,0,Ne,G,he.data);else if(E.isData3DTexture)Ue?(Be&&t.texStorage3D(i.TEXTURE_3D,at,me,he.width,he.height,he.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ne,G,he.data)):t.texImage3D(i.TEXTURE_3D,0,me,he.width,he.height,he.depth,0,Ne,G,he.data);else if(E.isFramebufferTexture){if(Be)if(Ue)t.texStorage2D(i.TEXTURE_2D,at,me,he.width,he.height);else{let De=he.width,Ke=he.height;for(let lt=0;lt<at;lt++)t.texImage2D(i.TEXTURE_2D,lt,me,De,Ke,0,Ne,G,null),De>>=1,Ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let De=i.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),he.parentNode!==De){De.appendChild(he),f.add(E),De.onpaint=Ke=>{let lt=Ke.changedElements;for(let Re of f)lt.includes(Re.image)&&(Re.needsUpdate=!0)},De.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let lt=i.RGBA,Re=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,Re,ht,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Ue&&Be){let De=Te(Fe[0]);t.texStorage2D(i.TEXTURE_2D,at,me,De.width,De.height)}for(let De=0,Ke=Fe.length;De<Ke;De++)ae=Fe[De],Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Ne,G,ae):t.texImage2D(i.TEXTURE_2D,De,me,Ne,G,ae);E.generateMipmaps=!1}else if(Ue){if(Be){let De=Te(he);t.texStorage2D(i.TEXTURE_2D,at,me,De.width,De.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,G,he)}else t.texImage2D(i.TEXTURE_2D,0,me,Ne,G,he);M(E)&&E.mipmapsAutoUpdate===!0&&v(oe),be.__version=we.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Pe(I,E,X){if(E.image.length!==6)return;let oe=ke(I,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let we=n.get(Q);if(Q.version!==we.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let be=mt.getPrimaries(mt.workingColorSpace),le=E.colorSpace===_n?null:mt.getPrimaries(E.colorSpace),he=E.colorSpace===_n||be===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,me=[];for(let Re=0;Re<6;Re++)!Ne&&!G?me[Re]=_(E.image[Re],!0,r.maxCubemapSize):me[Re]=G?E.image[Re].image:E.image[Re],me[Re]=Se(E,me[Re]);let ae=me[0],Fe=s.convert(E.format,E.colorSpace),Ue=s.convert(E.type),Be=S(E.internalFormat,Fe,Ue,E.normalized,E.colorSpace),$e=E.isVideoTexture!==!0,at=we.__version===void 0||oe===!0,De=Q.dataReady,Ke=b(E,ae);Ie(i.TEXTURE_CUBE_MAP,E);let lt;if(E.isDepthTexture){if(Be=y(E.format===Wi,E.type),at)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,ae.width,ae.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Be,ae.width,ae.height,0,Fe,Ue,null)}else if(Ne){$e&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Be,ae.width,ae.height);for(let Re=0;Re<6;Re++){lt=me[Re].mipmaps;for(let ht=0;ht<lt.length;ht++){let Gt=lt[ht];E.format!==In?Fe!==null?$e?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,0,0,Gt.width,Gt.height,Fe,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,Be,Gt.width,Gt.height,0,Gt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,0,0,Gt.width,Gt.height,Fe,Ue,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,Be,Gt.width,Gt.height,0,Fe,Ue,Gt.data)}}}else{if(lt=E.mipmaps,$e&&at){lt.length>0&&Ke++;let Re=Te(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Be,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(G){$e?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,me[Re].width,me[Re].height,Fe,Ue,me[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Be,me[Re].width,me[Re].height,0,Fe,Ue,me[Re].data);for(let ht=0;ht<lt.length;ht++){let dn=lt[ht].image[Re].image;$e?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,0,0,dn.width,dn.height,Fe,Ue,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,Be,dn.width,dn.height,0,Fe,Ue,dn.data)}}else{$e?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Fe,Ue,me[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Be,Fe,Ue,me[Re]);for(let ht=0;ht<lt.length;ht++){let Gt=lt[ht];$e?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,0,0,Fe,Ue,Gt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,Be,Fe,Ue,Gt.image[Re])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),we.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xe(I,E,X,oe,Q,we){let be=s.convert(X.format,X.colorSpace),le=s.convert(X.type),he=S(X.internalFormat,be,le,X.normalized,X.colorSpace),Ne=n.get(E),G=n.get(X);if(G.__renderTarget=E,!Ne.__hasExternalTextures){let me=Math.max(1,E.width>>we),ae=Math.max(1,E.height>>we);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,we,he,me,ae,E.depth,0,be,le,null):t.texImage2D(Q,we,he,me,ae,0,be,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,G.__webglTexture,0,_e(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,G.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let oe=E.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,we=y(E.stencilBuffer,Q),be=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(E),we,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(E),we,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,we,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let oe=E.textures;for(let Q=0;Q<oe.length;Q++){let we=oe[Q],be=s.convert(we.format,we.colorSpace),le=s.convert(we.type),he=S(we.internalFormat,be,le,we.normalized,we.colorSpace);ne(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(E),he,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(I,E,X){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let we=oe?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||we.width!==E.width||we.height!==E.height)&&(we.width=E.width,we.height=E.height,E.depthTexture.needsUpdate=!0),oe?re(E.depthTexture,0):ie(E.depthTexture,0);let be=Q.__webglTexture,le=_e(E),he=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ne=E.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===zi)ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,be,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,be,0);else if(E.depthTexture.format===Wi)ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,be,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(I){let E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=oe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)ve(E.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?ve(E.__webglFramebuffer[0],I,0):ve(E.__webglFramebuffer,I,0);else if(X){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=i.createRenderbuffer(),ge(E.__webglDepthbuffer[oe],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ge(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(I,E,X){let oe=n.get(I);E!==void 0&&xe(oe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&He(I)}function Je(I){let E=I.texture,X=n.get(I),oe=n.get(E);I.addEventListener("dispose",U),R(I);let Q=I.textures,we=I.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=E.version,o.memory.textures++),we){X.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps.length>0){X.__webglFramebuffer[le]=[];for(let he=0;he<E.mipmaps.length;he++)X.__webglFramebuffer[le][he]=i.createFramebuffer()}else X.__webglFramebuffer[le]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)X.__webglFramebuffer[le]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(be)for(let le=0,he=Q.length;le<he;le++){let Ne=n.get(Q[le]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let he=Q[le];X.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[le]);let Ne=s.convert(he.format,he.colorSpace),G=s.convert(he.type),me=S(he.internalFormat,Ne,G,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),ae=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,X.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)xe(X.__webglFramebuffer[le][he],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else xe(X.__webglFramebuffer[le],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(be){for(let le=0,he=Q.length;le<he;le++){let Ne=Q[le],G=n.get(Ne),me=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,G.__webglTexture),Ie(me,Ne),xe(X.__webglFramebuffer,I,Ne,i.COLOR_ATTACHMENT0+le,me,0),M(Ne)&&v(me)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,oe.__webglTexture),Ie(le,E),E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)xe(X.__webglFramebuffer[he],I,E,i.COLOR_ATTACHMENT0,le,he);else xe(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,le,0);M(E)?v(le):E.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&He(I)}function F(I){let E=I.textures;for(let X=0,oe=E.length;X<oe;X++){let Q=E[X];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let we=T(I),be=n.get(Q).__webglTexture;t.bindTexture(we,be),v(we),t.unbindTexture()}}}let it=[];function se(I){if(I.samples>0){if(ne(I)===!1){let E=I.textures,X=I.width,oe=I.height,Q=i.COLOR_BUFFER_BIT,we=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),le=E.length>1;if(le)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let G=n.get(E[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,Q,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&it.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let G=n.get(E[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function _e(I){return Math.min(r.maxSamples,I.samples)}function ne(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Se(I,E){let X=I.colorSpace,oe=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ao&&X!==_n&&(mt.getTransfer(X)===Tt?(oe!==In||Q!==Cn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",X)),E}function Te(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=$,this.getTextureUnits=W,this.setTextureUnits=ee,this.setTexture2D=ie,this.setTexture2DArray=ye,this.setTexture3D=te,this.setTextureCube=re,this.rebindTextures=Ge,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ne,this.dispose=N}function _y(i,e){function t(n,r=_n){let s,o=mt.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===In)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===Fs)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===hr)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Oo||n===zo||n===ko||n===Go)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Bl||n===Ol||n===Vo||n===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nl||n===Ul)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return s.COMPRESSED_R11_EAC;if(n===Ol)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return s.COMPRESSED_RG11_EAC;if(n===zl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Kl||n===Jl||n===jl||n===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===kl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===rc||n===Ho||n===sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:yy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends vi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new lh,g={},_=t.getContextAttributes(),M=null,v=null,T=[],S=[],y=new Me,b=null,R=null,A=new Bt;A.viewport=new gt;let P=new Bt;P.viewport=new gt;let U=[A,P],H=new yl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=T[j];return ie===void 0&&(ie=new Ts,T[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=T[j];return ie===void 0&&(ie=new Ts,T[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=T[j];return ie===void 0&&(ie=new Ts,T[j]=ie),ie.getHandSpace()};function B(j){let ie=S.indexOf(j.inputSource);if(ie===-1)return;let ye=T[ie];ye!==void 0&&(ye.update(j.inputSource,j.frame,c||o),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){let ie=S[j];ie!==null&&(S[j]=null,T[j].disconnect(ie))}C=null,N=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(M),d=null,h=null,f=null,r=null,v=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,te=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Wi:zi,te=_.stencil?kr:ci);let fe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Jt(h.textureWidth,h.textureHeight,{format:In,type:Cn,depthTexture:new Gi(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Jt(d.framebufferWidth,d.framebufferHeight,{format:In,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let ie=0;ie<j.removed.length;ie++){let ye=j.removed[ie],te=S.indexOf(ye);te>=0&&(S[te]=null,T[te].disconnect(ye))}for(let ie=0;ie<j.added.length;ie++){let ye=j.added[ie],te=S.indexOf(ye);if(te===-1){for(let fe=0;fe<T.length;fe++)if(fe>=S.length){S.push(ye),te=fe;break}else if(S[fe]===null){S[fe]=ye,te=fe;break}if(te===-1)break}let re=T[te];re&&re.connect(ye)}}function O(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ie=j.near,ye=j.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),H.near=P.near=A.near=ie,H.far=P.far=A.far=ye,(C!==H.near||N!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,N=H.far),H.layers.mask=j.layers.mask|6,A.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let te=j.parent,re=H.cameras;O(H,te);for(let fe=0;fe<re.length;fe++)O(re[fe],te);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),$(j,H,te)};function $(j,ie,ye){ye===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ar*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return g[j]};let W=null;function ee(j,ie){if(u=ie.getViewerPose(c||o),p=ie,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let te=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,te=!0);for(let ue=0;ue<ye.length;ue++){let Ie=ye[ue],ke=null;if(d!==null)ke=d.getViewport(Ie);else{let de=f.getViewSubImage(h,Ie);ke=de.viewport,ue===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let J=U[ue];J===void 0&&(J=new Bt,J.layers.enable(ue),J.viewport=new gt,U[ue]=J),J.matrix.fromArray(Ie.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ie.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ke.x,ke.y,ke.width,ke.height),ue===0&&(H.matrix.copy(J.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),te===!0&&H.cameras.push(J)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ue=f.getDepthInformation(ye[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,r.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ue=0;ue<ye.length;ue++){let Ie=ye[ue].camera;if(Ie){let ke=g[Ie];ke||(ke=new vo,g[Ie]=ke);let J=f.getCameraImage(Ie);ke.sourceTexture=J}}}}for(let ye=0;ye<T.length;ye++){let te=S[ye],re=T[ye];te!==null&&re!==void 0&&re.update(te,ie,c||o)}W&&W(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let pe=new Nd;pe.setAnimationLoop(ee),this.setAnimationLoop=function(j){W=j},this.dispose=function(){}}},Sy=new tt,Wd=new nt;Wd.set(-1,0,0,0,1,0,0,0,1);function by(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ku(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ty(i,e,t,n){let r={},s={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,r[_.id])}function a(_,M){let v=r[_.id];v===void 0&&(p(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(_,T);let S=e.render.frame;s[_.id]!==S&&(c(_),s[_.id]=S)}function l(_){let M=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=r[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let b=v[S];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)u(b[R],S,R,T);else u(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,v,T){if(h(_,M,v,T)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let R=0;R<y.length;R++){let A=y[R],P=x(A,!0);f(A,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function h(_,M,v,T){let S=_.value,y=M+"_"+v;if(Array.isArray(S)){T[y]===void 0&&(T[y]=[]);let b=T[y],R=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(R=!0);return R}return d(S,T,y)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let T=M[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,T=16;for(let y=0,b=M.length;y<b;y++){let R=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,P=R.length;A<P;A++){let U=R[A],H=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(M[y])||Array.isArray(U.value),N=v;for(let k=0,Z=H.length;k<Z;k++){let O=H[k],$=x(O,C),W=v%T,ee=W%$.boundary,pe=W+ee;v+=ee,pe!==0&&T-pe<$.storage&&(v+=T-pe),k===0&&(N=v),v+=$.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((v-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let S=v%T;return S>0&&(v+=T-S),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Ey(){return Ti===null&&(Ti=new vn(wy,16,16,hr,Vt),Ti.name="DFG_LUT",Ti.minFilter=Pt,Ti.magFilter=Pt,Ti.wrapS=qn,Ti.wrapT=qn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Os=class{constructor(e={}){let{canvas:t=td(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Cl,Rl,Al]),g=new Set([Cn,ci,Us,kr,wl,El]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,y=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,H=null,C=null,N=null;this._outputColorSpace=_t;let B=0,k=0,Z=null,O=-1,$=null,W=new gt,ee=new gt,pe=null,j=new Ze(0),ie=0,ye=t.width,te=t.height,re=1,fe=null,ce=null,ue=new gt(0,0,ye,te),Ie=new gt(0,0,ye,te),ke=!1,J=new $n,de=new ja,Ee=!1,Pe=!1,xe=new tt,ge=new D,ve=new gt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Je(){return Z===null?re:1}let F=n;function it(w,L){return t.getContext(w,L)}let se,_e,ne,Oe,Se,Te,I,E,X,oe,Q,we,be,le,he,Ne,G,me,ae,Fe,Ue,Be,$e;try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let L="webgl2";if(F=it(L,w),F===null)throw it(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(w){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),et("WebGLRenderer: "+w.message),w}function at(){se=new Bv(F),se.init(),Ue=new _y(F,se),_e=new Ev(F,se,e,Ue),ne=new xy(F,se),_e.reversedDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),H=F.createFramebuffer(),C=F.createFramebuffer(),N=F.createFramebuffer(),Oe=new kv(F),Se=new iy,Te=new vy(F,se,ne,Se,_e,Ue,Oe),I=new Fv(A),E=new V0(F),Be=new Tv(F,E),X=new Ov(F,E,Oe,Be),oe=new Vv(F,X,E,Be,Oe),me=new Gv(F,_e,Te),he=new Av(Se),Q=new ny(A,I,se,_e,Be,he),we=new by(A,Se),be=new sy,le=new hy(se),G=new bv(A,I,ne,oe,p,l),Ne=new gy(A,oe,_e),$e=new Ty(F,Oe,_e,ne),ae=new wv(F,se,Oe),Fe=new zv(F,se,Oe),Oe.programs=Q.programs,A.capabilities=_e,A.extensions=se,A.properties=Se,A.renderLists=be,A.shadowMap=Ne,A.state=ne,A.info=Oe}x!==Cn&&(R=new Wv(x,t.width,t.height,a,r,s));let De=new ch(A,F);this.xr=De,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(w){w!==void 0&&(re=w,this.setSize(ye,te,!1))},this.getSize=function(w){return w.set(ye,te)},this.setSize=function(w,L,z=!0){if(De.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,te=L,t.width=Math.floor(w*re),t.height=Math.floor(L*re),z===!0&&(t.style.width=w+"px",t.style.height=L+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(ye*re,te*re).floor()},this.setDrawingBufferSize=function(w,L,z){ye=w,te=L,re=z,t.width=Math.floor(w*z),t.height=Math.floor(L*z),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(x===Cn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(ue)},this.setViewport=function(w,L,z,V){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,L,z,V),ne.viewport(W.copy(ue).multiplyScalar(Je()).round())},this.getScissor=function(w){return w.copy(Ie)},this.setScissor=function(w,L,z,V){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,L,z,V),ne.scissor(ee.copy(Ie).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(w){ne.setScissorTest(ke=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){ce=w},this.getClearColor=function(w){return w.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,z=!0){let V=0;if(w){let Y=!1;if(Z!==null){let Ae=Z.texture.format;Y=m.has(Ae)}if(Y){let Ae=Z.texture.type,Le=g.has(Ae),Ce=G.getClearColor(),ze=G.getClearAlpha(),Xe=Ce.r,rt=Ce.g,dt=Ce.b;Le?(_[0]=Xe,_[1]=rt,_[2]=dt,_[3]=ze,F.clearBufferuiv(F.COLOR,0,_)):(M[0]=Xe,M[1]=rt,M[2]=dt,M[3]=ze,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}L&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),G.dispose(),be.dispose(),le.dispose(),Te.dispose(),Se.dispose(),I.dispose(),oe.dispose(),X.dispose(),Be.dispose(),$e.dispose(),Q.dispose(),De.dispose(),De.removeEventListener("sessionstart",di),De.removeEventListener("sessionend",ra),pi.stop()};function Ke(w){w.preventDefault(),co("WebGLRenderer: Context Lost."),P=!0}function lt(){co("WebGLRenderer: Context Restored."),P=!1;let w=Oe.autoReset,L=Ne.enabled,z=Ne.autoUpdate,V=Ne.needsUpdate,Y=Ne.type;at(),Oe.autoReset=w,Ne.enabled=L,Ne.autoUpdate=z,Ne.needsUpdate=V,Ne.type=Y}function Re(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let L=w.target;L.removeEventListener("dispose",ht),Gt(L)}function Gt(w){dn(w),Se.remove(w)}function dn(w){let L=Se.get(w).programs;L!==void 0&&(L.forEach(function(z){Q.releaseProgram(z)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,z,V,Y,Ae){L===null&&(L=He);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=Nc(w,L,z,V,Y);ne.setMaterial(V,Le);let ze=z.index,Xe=1;if(V.wireframe===!0){if(ze=X.getWireframeAttribute(z),ze===void 0)return;Xe=2}let rt=z.drawRange,dt=z.attributes.position,qe=rt.start*Xe,pt=(rt.start+rt.count)*Xe;Ae!==null&&(qe=Math.max(qe,Ae.start*Xe),pt=Math.min(pt,(Ae.start+Ae.count)*Xe)),ze!==null?(qe=Math.max(qe,0),pt=Math.min(pt,ze.count)):dt!=null&&(qe=Math.max(qe,0),pt=Math.min(pt,dt.count));let Xt=pt-qe;if(Xt<0||Xt===1/0)return;Be.setup(Y,V,Ce,z,ze);let Rt,Et=ae;if(ze!==null&&(Rt=E.get(ze),Et=Fe,Et.setIndex(Rt)),Y.isMesh)V.wireframe===!0?(ne.setLineWidth(V.wireframeLinewidth*Je()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(Y.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),ne.setLineWidth(pn*Je()),Y.isLineSegments?Et.setMode(F.LINES):Y.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else Y.isPoints?Et.setMode(F.POINTS):Y.isSprite&&Et.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Et.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let pn=Y._multiDrawStarts,Ye=Y._multiDrawCounts,Sn=Y._multiDrawCount,St=ze?E.get(ze).bytesPerElement:1,yr=Se.get(V).currentProgram.getUniforms();for(let mn=0;mn<Sn;mn++)yr.setValue(F,"_gl_DrawID",mn),Et.render(pn[mn]/St,Ye[mn])}else if(Y.isInstancedMesh)Et.renderInstances(qe,Xt,Y.count);else if(z.isInstancedBufferGeometry){let pn=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ye=Math.min(z.instanceCount,pn);Et.renderInstances(qe,Xt,Ye)}else Et.render(qe,Xt)};function qs(w,L,z,V){U!==null&&w.isNodeMaterial&&U.setObject(V,w),Ee===!0&&he.setState(w,z,!1),w.transparent===!0&&w.side===bt&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,mi(w,L,V),w.side=ur,w.needsUpdate=!0,mi(w,L,V),w.side=bt):mi(w,L,V)}this.compile=function(w,L,z=null){z===null&&(z=w),U!==null&&U.renderStart(w,L,z),S=le.get(z),S.init(L),b.push(S),z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),w!==z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Pe=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Pe),Ee===!0&&he.setGlobalState(this.clippingPlanes,L),U!==null&&Ne.render(S.state.shadowsArray,z,L);let V=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Le=0;Le<Ae.length;Le++){let Ce=Ae[Le];qs(Ce,z,L,Y),V.add(Ce)}else qs(Ae,z,L,Y),V.add(Ae)}),S=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(w,L,z=null){let V=this.compile(w,L,z);return new Promise(Y=>{function Ae(){if(V.forEach(function(Le){let ze=Se.get(Le).currentProgram;(ze===void 0||ze.isReady())&&V.delete(Le)}),V.size===0){Y(w);return}setTimeout(Ae,10)}se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Jr=null;function Ii(w){Jr&&Jr(w)}function di(){pi.stop()}function ra(){pi.start()}let pi=new Nd;pi.setAnimationLoop(Ii),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){Jr=w,De.setAnimationLoop(w),w===null?pi.stop():pi.start()},De.addEventListener("sessionstart",di),De.addEventListener("sessionend",ra),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(w,L);let z=De.enabled===!0&&De.isPresenting===!0,V=R!==null&&(Z===null||z)&&R.begin(A,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(L),L=De.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,L,Z),S=le.get(w,b.length),S.init(L),S.state.textureUnits=Te.getTextureUnits(),b.push(S),xe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?de.setFromArrayCamera(L):J.setFromProjectionMatrix(xe,Yn,L.reversedDepth),Pe=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Pe),T=be.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&jr(Le,L,-1/0,A.sortObjects)}jr(w,L,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(fe,ce),Ge=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,Ge&&G.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&he.beginShadows();let Y=S.state.shadowsArray;if(Ne.render(Y,w,L),Ee===!0&&he.endShadows(),(V&&R.hasRenderPass())===!1){let Le=T.opaque,Ce=T.transmissive;if(S.setupLights(),L.isArrayCamera){let ze=L.cameras;if(Ce.length>0)for(let Xe=0,rt=ze.length;Xe<rt;Xe++){let dt=ze[Xe];oa(Le,Ce,w,dt)}Ge&&G.render(w);for(let Xe=0,rt=ze.length;Xe<rt;Xe++){let dt=ze[Xe];sa(T,w,dt,dt.viewport)}}else Ce.length>0&&oa(Le,Ce,w,L),Ge&&G.render(w),sa(T,w,L)}Z!==null&&k===0&&(Te.updateMultisampleRenderTarget(Z),Te.updateRenderTargetMipmap(Z)),V&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,L),Be.resetDefaultState(),O=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Te.setTextureUnits(S.state.textureUnits),Ee===!0&&he.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,U!==null&&U.renderEnd()};function jr(w,L,z,V){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Le=L.isArrayCamera?de:J;if(!w.frustumCulled||w.intersectsFrustum(Le)){V&&ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let Ce=oe.update(w),ze=w.material;ze.visible&&T.push(w,Ce,ze,z,ve.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=L.isArrayCamera?de:J;if(!w.frustumCulled||w.intersectsFrustum(Le)){let Ce=oe.update(w),ze=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ve.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ve.copy(Ce.boundingSphere.center)),ve.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(ze)){let Xe=Ce.groups;for(let rt=0,dt=Xe.length;rt<dt;rt++){let qe=Xe[rt],pt=ze[qe.materialIndex];pt&&pt.visible&&T.push(w,Ce,pt,z,ve.z,qe,L)}}else ze.visible&&T.push(w,Ce,ze,z,ve.z,null,L)}}}let Ae=w.children;for(let Le=0,Ce=Ae.length;Le<Ce;Le++)jr(Ae[Le],L,z,V)}function sa(w,L,z,V){let{opaque:Y,transmissive:Ae,transparent:Le}=w;S.setupLightsView(z),Ee===!0&&he.setGlobalState(A.clippingPlanes,z),V&&ne.viewport(W.copy(V)),Y.length>0&&Qr(Y,L,z),Ae.length>0&&Qr(Ae,L,z),Le.length>0&&Qr(Le,L,z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function oa(w,L,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let qe=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Jt(1,1,{generateMipmaps:!0,type:qe?Vt:Cn,minFilter:an,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[V.id],Le=V.viewport||W;Ae.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let Ce=A.getRenderTarget(),ze=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(Ae),A.getClearColor(j),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),Ge&&G.render(z);let rt=A.toneMapping;A.toneMapping=Kn;let dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Ee===!0&&he.setGlobalState(A.clippingPlanes,V),Qr(w,z,V),Te.updateMultisampleRenderTarget(Ae),Te.updateRenderTargetMipmap(Ae),se.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let pt=0,Xt=L.length;pt<Xt;pt++){let Rt=L[pt],{object:Et,geometry:pn,material:Ye,group:Sn}=Rt;if(Ye.side===bt&&Et.layers.test(V.layers)){let St=Ye.side;Ye.side=hn,Ye.needsUpdate=!0,es(Et,z,V,pn,Ye,Sn),Ye.side=St,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(Te.updateMultisampleRenderTarget(Ae),Te.updateRenderTargetMipmap(Ae))}A.setRenderTarget(Ce,ze,Xe),A.setClearColor(j,ie),dt!==void 0&&(V.viewport=dt),A.toneMapping=rt}function Qr(w,L,z){let V=L.isScene===!0?L.overrideMaterial:null;for(let Y=0,Ae=w.length;Y<Ae;Y++){let Le=w[Y],{object:Ce,geometry:ze,group:Xe}=Le,rt=Le.material;rt.allowOverride===!0&&V!==null&&(rt=V),Ce.layers.test(z.layers)&&es(Ce,L,z,ze,rt,Xe)}}function es(w,L,z,V,Y,Ae){U!==null&&Y.isNodeMaterial&&U.setObject(w,Y),w.onBeforeRender(A,L,z,V,Y,Ae),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,L,z,V,w,Ae),Y.transparent===!0&&Y.side===bt&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,A.renderBufferDirect(z,L,V,Y,w,Ae),Y.side=ur,Y.needsUpdate=!0,A.renderBufferDirect(z,L,V,Y,w,Ae),Y.side=bt):A.renderBufferDirect(z,L,V,Y,w,Ae),w.onAfterRender(A,L,z,V,Y,Ae)}function aa(w){let L=0;for(let z of w)z.texture!==null&&L++;return L}function mi(w,L,z){L.isScene!==!0&&(L=He);let V=Se.get(w),Y=S.state.lights,Ae=S.state.shadowsArray,Le=Y.state.version,Ce=Q.getParameters(w,Y.state,Ae,L,z,S.state.lightProbeGridArray),ze=Q.getProgramCacheKey(Ce),Xe=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=I.get(w.envMap||V.environment,rt),V.envMapRotation=V.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",ht),Xe=new Map,V.programs=Xe,V.programVariants=new Map);let dt=Xe.get(ze);if(dt!==void 0){if(V.currentProgram===dt&&V.lightsStateVersion===Le)return ca(w,Ce),dt}else Ce.uniforms=Q.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,z,Ce),w.onBeforeCompile(Ce,A),dt=Q.acquireProgram(Ce,ze),Xe.set(ze,dt),V.uniforms=Ce.uniforms;let qe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=he.uniform),ca(w,Ce),V.needsLights=q(w),V.lightsStateVersion=Le,V.needsLights&&(qe.ambientLightColor.value=Y.state.ambient,qe.lightProbe.value=Y.state.probe,qe.sunLights.value=Y.state.sun,qe.sunLightShadows.value=Y.state.sunShadow,qe.directionalLights.value=Y.state.directional,qe.directionalLightShadows.value=Y.state.directionalShadow,qe.spotLights.value=Y.state.spot,qe.spotLightShadows.value=Y.state.spotShadow,qe.rectAreaLights.value=Y.state.rectArea,qe.ltc_1.value=Y.state.rectAreaLTC1,qe.ltc_2.value=Y.state.rectAreaLTC2,qe.pointLights.value=Y.state.point,qe.pointLightShadows.value=Y.state.pointShadow,qe.hemisphereLights.value=Y.state.hemi,qe.sunShadowMatrix.value=Y.state.sunShadowMatrix,qe.sunShadowCascade.value=Y.state.sunShadowCascade,qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qe.spotLightMatrix.value=Y.state.spotLightMatrix,qe.spotLightMap.value=Y.state.spotLightMap,qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=aa(S.state.lightProbeGridArray),V.currentProgram=dt,V.uniformsList=null,dt}function la(w,L,z,V,Y){let Ae=Se.get(w),Le=Ae.currentProgram.id+","+V+","+Y,Ce=Ae.programVariants.get(Le);return Ce===void 0?(Ce=mi(w,L,z),Ae.programVariants.set(Le,Ce)):(Ae.currentProgram=Ce,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=Y),Ce}function Ys(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Bs.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function ca(w,L){let z=Se.get(w);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function Nc(w,L,z,V,Y){L.isScene!==!0&&(L=He),Te.resetTextureUnits();let Ae=L.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,Ce=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:mt.workingColorSpace,ze=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Xe=I.get(V.envMap||Le,ze),rt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,dt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),qe=!!z.morphAttributes.position,pt=!!z.morphAttributes.normal,Xt=!!z.morphAttributes.color,Rt=Kn;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Rt=A.toneMapping);let Et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pn=Et!==void 0?Et.length:0,Ye=Se.get(V),Sn=S.state.lights;if(Ee===!0&&(Pe===!0||w!==$)){let Ft=w===$&&V.id===O;he.setState(V,w,Ft)}let St=!1,yr=!1;V.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Sn.state.version||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==Xe||V.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==he.numPlanes||Ye.numIntersection!==he.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==dt||Ye.morphTargets!==qe||Ye.morphNormals!==pt||Ye.morphColors!==Xt||Ye.morphTargetsCount!==pn||Ye.numLightProbeGrids!==aa(S.state.lightProbeGridArray)?St=!0:(Ye.outputColorSpace!==Ce||Ye.toneMapping!==Rt)&&(yr=!0):(St=!0,Ye.__version=V.version);let mn=Ye.currentProgram;(St===!0||yr===!0)&&(mn=yr===!0?la(V,L,Y,Ce,Rt):mi(V,L,Y),U&&V.isNodeMaterial&&U.onUpdateProgram(V,mn,Ye));let ua=!1,Ji=!1,Mr=!1,vt=mn.getUniforms(),ln=Ye.uniforms;if(ne.useProgram(mn.program)&&(ua=!0,Ji=!0,Mr=!0),V.id!==O&&(O=V.id,Ji=!0),ua||$!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",w.projectionMatrix),vt.setValue(F,"viewMatrix",w.matrixWorldInverse);let rn=vt.map.cameraPosition;rn!==void 0&&rn.setValue(F,ge.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&vt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Ji=!0,Mr=!0)}if(Ye.needsLights&&(Sn.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",Sn.state.sunShadowMap,Te),Sn.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",Sn.state.directionalShadowMap,Te),Sn.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",Sn.state.spotShadowMap,Te),Sn.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",Sn.state.pointShadowMap,Te)),Y.isSkinnedMesh){vt.setOptional(F,Y,"bindMatrix"),vt.setOptional(F,Y,"bindMatrixInverse");let Ft=Y.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(F,"boneTexture",Ft.boneTexture,Te))}Y.isBatchedMesh&&(vt.setOptional(F,Y,"batchingTexture"),vt.setValue(F,"batchingTexture",Y._matricesTexture,Te),vt.setOptional(F,Y,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",Y._indirectTexture,Te),vt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",Y._colorsTexture,Te));let ti=z.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&me.update(Y,z,mn),(Ji||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,vt.setValue(F,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(ln.envMapIntensity.value=L.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Ey()),Ji){if(vt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&Uc(ln,Mr),Ae&&V.fog===!0&&we.refreshFogUniforms(ln,Ae),we.refreshMaterialUniforms(ln,V,re,te,S.state.transmissionRenderTarget[w.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Ft=v,rn=0;for(let Pi of S.state.lightProbeGridArray)Pi.texture!==null&&(Ft.textures[rn]=Pi.texture,Ft.min[rn]=Pi.boundingBox.min,Ft.max[rn]=Pi.boundingBox.max,Ft.resolution[rn]=Pi.resolution,rn++);for(let Pi in Ft)Ft[Pi].length=rn;ln.probesSH.value=Ft.textures,ln.probesMin.value=Ft.min,ln.probesMax.value=Ft.max,ln.probesResolution.value=Ft.resolution}Bs.upload(F,Ys(Ye),ln,Te)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Bs.upload(F,Ys(Ye),ln,Te),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&vt.setValue(F,"center",Y.center),vt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(F,"normalMatrix",Y.normalMatrix),vt.setValue(F,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let Ft=V.uniformsGroups;for(let rn=0,Pi=Ft.length;rn<Pi;rn++){let Lh=Ft[rn];$e.update(Lh,mn),$e.bind(Lh,mn)}}return mn}function Uc(w,L){w.ambientLightColor.needsUpdate=L,w.lightProbe.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function q(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,L,z){let V=Se.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Se.get(w.texture).__webglTexture=L,Se.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let z=Se.get(w);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,z=0){Z=w,B=L,k=z;let V=null,Y=!1,Ae=!1;if(w){let Ce=Se.get(w);if(Ce.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),W.copy(w.viewport),ee.copy(w.scissor),pe=w.scissorTest,ne.viewport(W),ne.scissor(ee),ne.setScissorTest(pe),O=-1;return}else if(Ce.__webglFramebuffer===void 0)Te.setupRenderTarget(w);else if(Ce.__hasExternalTextures)Te.rebindTextures(w,Se.get(w.texture).__webglTexture,Se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(Ce.__boundDepthTexture!==rt){if(rt!==null&&Se.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ae=!0);let Xe=Se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[L])?V=Xe[L][z]:V=Xe[L],Y=!0):w.samples>0&&Te.useMultisampledRTT(w)===!1?V=Se.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?V=Xe[z]:V=Xe,W.copy(w.viewport),ee.copy(w.scissor),pe=w.scissorTest}else W.copy(ue).multiplyScalar(re).floor(),ee.copy(Ie).multiplyScalar(re).floor(),pe=ke;if(z!==0&&(V=H),ne.bindFramebuffer(F.FRAMEBUFFER,V)&&ne.drawBuffers(w,V),ne.viewport(W),ne.scissor(ee),ne.setScissorTest(pe),Y){let Ce=Se.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ce.__webglTexture,z)}else if(Ae){let Ce=L;for(let ze=0;ze<w.textures.length;ze++){let Xe=Se.get(w.textures[ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ze,Xe.__webglTexture,z,Ce)}}else if(w!==null&&z!==0){let Ce=Se.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,z)}O=-1};function K(w){let L=Se.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=_e.textureFormatReadable(w.format),L.__typeReadable=_e.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,z,V,Y,Ae,Le,Ce=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le],Array.isArray(ze)&&(ze=ze[0])),ze){ne.bindFramebuffer(F.FRAMEBUFFER,ze);try{let Xe=w.textures[Ce],rt=Xe.format,dt=Xe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let qe=K(Xe);if(qe.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-V&&z>=0&&z<=w.height-Y&&F.readPixels(L,z,V,Y,Ue.convert(rt),Ue.convert(dt),Ae)}finally{let Xe=Z!==null?Se.get(Z).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,L,z,V,Y,Ae,Le,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le],Array.isArray(ze)&&(ze=ze[0])),ze)if(L>=0&&L<=w.width-V&&z>=0&&z<=w.height-Y){ne.bindFramebuffer(F.FRAMEBUFFER,ze);let Xe=w.textures[Ce],rt=Xe.format,dt=Xe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let qe=K(Xe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.bufferData(F.PIXEL_PACK_BUFFER,Ae.byteLength,F.STREAM_READ),F.readPixels(L,z,V,Y,Ue.convert(rt),Ue.convert(dt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Xt=Z!==null?Se.get(Z).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Xt);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await id(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ae),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pt),F.deleteSync(Rt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,z=0){let V=Math.pow(2,-z),Y=Math.floor(w.image.width*V),Ae=Math.floor(w.image.height*V),Le=L!==null?L.x:0,Ce=L!==null?L.y:0;Te.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,Le,Ce,Y,Ae),ne.unbindTexture()},this.copyTextureToTexture=function(w,L,z=null,V=null,Y=0,Ae=0){let Le,Ce,ze,Xe,rt,dt,qe,pt,Xt,Rt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(z!==null)Le=z.max.x-z.min.x,Ce=z.max.y-z.min.y,ze=z.isBox3?z.max.z-z.min.z:1,Xe=z.min.x,rt=z.min.y,dt=z.isBox3?z.min.z:0;else{let vt=Math.pow(2,-Y);Le=Math.floor(Rt.width*vt),Ce=Math.floor(Rt.height*vt),w.isDataArrayTexture?ze=Rt.depth:w.isData3DTexture?ze=Math.floor(Rt.depth*vt):ze=1,Xe=0,rt=0,dt=0}V!==null?(qe=V.x,pt=V.y,Xt=V.z):(qe=0,pt=0,Xt=0);let Et=Ue.convert(L.format),pn=Ue.convert(L.type),Ye;L.isData3DTexture?(Te.setTexture3D(L,0),Ye=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Te.setTexture2DArray(L,0),Ye=F.TEXTURE_2D_ARRAY):(Te.setTexture2D(L,0),Ye=F.TEXTURE_2D),ne.activeTexture(F.TEXTURE0),ne.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ne.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ne.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let Sn=ne.getParameter(F.UNPACK_ROW_LENGTH),St=ne.getParameter(F.UNPACK_IMAGE_HEIGHT),yr=ne.getParameter(F.UNPACK_SKIP_PIXELS),mn=ne.getParameter(F.UNPACK_SKIP_ROWS),ua=ne.getParameter(F.UNPACK_SKIP_IMAGES);ne.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),ne.pixelStorei(F.UNPACK_SKIP_ROWS,rt),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);let Ji=w.isDataArrayTexture||w.isData3DTexture,Mr=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let vt=Se.get(w),ln=Se.get(L),ti=Se.get(vt.__renderTarget),Ft=Se.get(ln.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,ti.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let rn=0;rn<ze;rn++)Ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(w).__webglTexture,Y,dt+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(L).__webglTexture,Ae,Xt+rn)),F.blitFramebuffer(Xe,rt,Xe+Le,rt+Ce,qe,pt,qe+Le,pt+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Se.has(w)){let vt=Se.get(w),ln=Se.get(L);ne.bindFramebuffer(F.READ_FRAMEBUFFER,C),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let ti=0;ti<ze;ti++)Ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,Y,dt+ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,Y),Mr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ln.__webglTexture,Ae,Xt+ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ln.__webglTexture,Ae),Y!==0?F.blitFramebuffer(Xe,rt,Xe+Le,rt+Ce,qe,pt,qe+Le,pt+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):Mr?F.copyTexSubImage3D(Ye,Ae,qe,pt,Xt+ti,Xe,rt,Le,Ce):F.copyTexSubImage2D(Ye,Ae,qe,pt,Xe,rt,Le,Ce);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Mr?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ye,Ae,qe,pt,Xt,Le,Ce,ze,Et,pn,Rt.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Ye,Ae,qe,pt,Xt,Le,Ce,ze,Et,Rt.data):F.texSubImage3D(Ye,Ae,qe,pt,Xt,Le,Ce,ze,Et,pn,Rt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ae,qe,pt,Le,Ce,Et,pn,Rt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ae,qe,pt,Rt.width,Rt.height,Et,Rt.data):F.texSubImage2D(F.TEXTURE_2D,Ae,qe,pt,Le,Ce,Et,pn,Rt);ne.pixelStorei(F.UNPACK_ROW_LENGTH,Sn),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,yr),ne.pixelStorei(F.UNPACK_SKIP_ROWS,mn),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,ua),Ae===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Ye),ne.unbindTexture()},this.initRenderTarget=function(w){Se.get(w).__webglFramebuffer===void 0&&Te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Te.setTextureCube(w,0):w.isData3DTexture?Te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Te.setTexture2DArray(w,0):Te.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){B=0,k=0,Z=null,ne.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Ay={"tee-blanc":"vec3(.798,.783,.754)","deb-blanc":"vec3(.798,.783,.754)","tee-noir":"vec3(.0152,.0152,.0176)","tee-noir-avant":"vec3(.0152,.0152,.0176)"},Xd={"tee-blanc":{dos:[0,-.19,.272,.4528],face:[0,-.218,.13,.0726]},"tee-noir":{dos:[0,-.19,.272,.4528]},"tee-noir-avant":{face:[0,-.218,.13,.0726]},"deb-blanc":{face:[0,-.187,.125,.0641]}},qd={"tee-blanc":{l:1568,h:1737,dos:[16,16,1024,1705],face:[1072,16,480,268]},"tee-noir":{l:1056,h:1737,dos:[16,16,1024,1705]},"tee-noir-avant":{l:512,h:300,face:[16,16,480,268]},"deb-blanc":{l:672,h:360,face:[16,16,640,328]}},Ry=i=>Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Cy=new WeakMap,uh=new Map;function Yd(i){if(uh.has(i))return uh.get(i);let e=Ry(i),t=new DataView(e.buffer,e.byteOffset),n=t.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),s=4+n,o=(g,_)=>{let M=new g(e.buffer.slice(e.byteOffset+s,e.byteOffset+s+_*g.BYTES_PER_ELEMENT));return s+=Math.ceil(_*g.BYTES_PER_ELEMENT/4)*4,M},a=r.sommets,l=o(Int16Array,3*a),c=o(Int8Array,3*a),u=o(Uint16Array,2*a),f=o(Uint8Array,4*a),h=o(Uint16Array,3*r.triangles),d=new Float32Array(3*a),p=r.echelle/32767;for(let g=0;g<d.length;g++)d[g]=l[g]*p;let x=new Int8Array(4*a);for(let g=0;g<a;g++)x[4*g]=c[3*g],x[4*g+1]=c[3*g+1],x[4*g+2]=c[3*g+2];let m=new st;return m.setAttribute("position",new xt(d,3)),m.setAttribute("normal",new Es(new ws(x,4),3,0,!0)),m.setAttribute("uv",new xt(u,2,!0)),m.setAttribute("color",new xt(f,4,!0)),m.setIndex(new xt(h,1)),m.userData.confection=!0,m.userData.tete=r,r.modele==="deb"&&Iy(m),m.computeBoundingBox(),m.computeBoundingSphere(),uh.set(i,m),Cy.set(m,r),m}function Iy(i){let[e,t,,n]=Xd["deb-blanc"].face,r=t-n/2,s=i.attributes.position,o=i.attributes.uv,a=i.attributes.color,l=new Float32Array(2*s.count),c=0,u=0,f=0;for(let h=0;h<s.count;h++){if(a.getZ(h)<.5)continue;let d=(o.getX(h)-.5-e)**2+(o.getY(h)-.8-r)**2;if(d>9e-4)continue;let p=1/(d+2e-5);c+=p*s.getX(h),u+=p*s.getY(h),f+=p}for(let h=0;h<s.count;h++)l[2*h]=s.getX(h)-c/f,l[2*h+1]=s.getY(h)-u/f;i.setAttribute("plan",new xt(l,2))}function dc(i,e={}){let t=document.createElement("canvas");t.width=i.width,t.height=i.height,t.getContext("2d",{willReadFrequently:!1}).drawImage(i,0,0);let r=new Cr(t),s=[t],o=t;for(;o.width>1||o.height>1;){let a=document.createElement("canvas");a.width=Math.max(1,o.width>>1),a.height=Math.max(1,o.height>>1);let l=a.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(o,0,0,a.width,a.height),s.push(a),o=a}return r.mipmaps=s,r.generateMipmaps=!1,r.minFilter=an,r.magFilter=Pt,r.colorSpace=e.srgb===!1?_n:_t,r.anisotropy=e.aniso||8,r.needsUpdate=!0,r}var Py,Zd={value:null};function Ly(){return Py??=(async()=>{let i=new Image;i.src=window.BKvetements.coton,await i.decode();let e=512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,e,e);let r=n.getImageData(0,0,e,e).data,s=new Uint8Array(4*e*e),o=(l,c)=>r[4*((c+e)%e*e+(l+e)%e)];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=4*((e-1-l)*e+c);s[u]=Math.max(0,Math.min(255,128+(o(c+1,l)-o(c-1,l))*1.15)),s[u+1]=Math.max(0,Math.min(255,128+(o(c,l-1)-o(c,l+1))*1.15)),s[u+2]=o(c,l),s[u+3]=255}let a=new vn(s,e,e);a.wrapS=a.wrapT=wn,a.generateMipmaps=!0,a.minFilter=an,a.magFilter=Pt,a.anisotropy=8,a.needsUpdate=!0,Zd.value=a})()}function ks(i,e){let t=i==="deb-blanc",n=i.startsWith("tee-noir"),r=Xd[i],s=qd[i],o=new Io({map:e,roughness:1,metalness:0,diffuseRoughness:1,specularIntensity:n?.16:.06,envMapIntensity:n?1.05:.74,side:bt,vertexColors:!0});o.userData.vetement=i,o.name=i;let a=(l,c)=>{if(!r[l])return"";let[u,f,h,d]=r[l],[p,x,m,g]=s[l];return t?`{vec2 q=vec2(vPlan.x/${h.toFixed(5)}+.5,.5-vPlan.y/${d.toFixed(5)}),k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)}),dx=dFdx(q)*k,dy=dFdy(q)*k,b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`:`{vec2 q=vec2(${c?"-":""}(plat.x-${u.toFixed(4)})/${h.toFixed(5)}+.5,(${f.toFixed(4)}-plat.y)/${d.toFixed(5)});
    vec2 k=vec2(${(m/s.l).toFixed(6)},${(-g/s.h).toFixed(6)});
    vec2 dx=vec2(${c?"-":""}ex.x/${h.toFixed(5)},-ex.y/${d.toFixed(5)})*k,dy=vec2(${c?"-":""}ey.x/${h.toFixed(5)},-ey.y/${d.toFixed(5)})*k;
    vec2 b=vec2(.012);
    if(all(greaterThan(q,-b))&&all(lessThan(q,1.+b))){encre=textureGrad(map,vec2(${(p/s.l).toFixed(6)},${(1-x/s.h).toFixed(6)})+q*k,dx*.72,dy*.72).rgb;imprime=1.;}}`};return o.customProgramCacheKey=()=>"coton16-"+i,o.onBeforeCompile=l=>{t&&(l.vertexShader=`attribute vec2 plan;varying vec2 vPlan;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPlan=plan;`),l.fragmentShader=`varying vec2 vPlan;
`+l.fragmentShader),l.uniforms.trame=Zd,l.fragmentShader=`uniform sampler2D trame;
`+l.fragmentShader.replace("#include <map_fragment>",`
   vec2 plat=vMapUv-vec2(.5,.8),ex=dFdx(vMapUv),ey=dFdy(vMapUv);
   bool envers=!gl_FrontFacing,devant=vColor.b>.5;
   float col=vColor.a*.051,ourlet=vColor.g*.051,maille=max(length(ex),length(ey));
   vec3 teinte=${Ay[i]};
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
   #include <opaque_fragment>`)},o}async function Dy(i,e){let t=window.editionBK&&window.BKfacade?.portrait,n=qd[i].dos;if(!t||!n)return e;let r=new Image;r.src=t,await r.decode();let s=document.createElement("canvas");s.width=e.width,s.height=e.height;let o=s.getContext("2d");return o.drawImage(e,0,0),o.imageSmoothingQuality="high",o.drawImage(r,...n),s}var fc=new Map;async function Yo(i){if(fc.has(i))return fc.get(i);let e=(async()=>{let t=new Image;return t.src=window.BKvetements.imprimes[i],await Promise.all([t.decode(),Ly()]),ks(i,dc(await Dy(i,t)))})();return fc.set(i,e),e.catch(()=>fc.delete(i)),e}var pc=i=>i==="deb-blanc"?"deb":"tee";async function dr(i,e="mur"){let t=pc(i),n=e!=="mur";n&&!window.BKvetementsHD&&await window.script("visite/vetements-hd");let r=n?window.BKvetementsHD[t==="deb"?"deb":"tee-"+e]:window.BKvetements[t];if(!r)throw Error("Forme absente : "+i+" "+e);let s=new ot(Yd(r),await Yo(i)),o=new ct;return s.name=i+" "+e,o.add(s),o}function Ny(i,e){let t=new _i,n=new fr(e);t.background=new Ze(.35,.38,.43);for(let[r,s,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let u=new ot(new yt(a,l),new jt({color:new Ze(c,c,c)}));u.position.set(r,s,o),u.lookAt(0,0,0),t.add(u)}i.add(new bi(16776442,14080226,1.03));for(let[r,s,o,a]of[[3,5,4,2],[-3,1,2,.64],[-2,3,-2,1.85]]){let l=new lr(16776699,a);l.position.set(r,s,o),i.add(l)}try{let r=n.fromScene(t,.04);return i.environment=r.texture,i.environmentIntensity=.46,r}finally{n.dispose();for(let r of t.children)r.geometry.dispose(),r.material.dispose()}}window.viewer=async function(i,e,t,n,r=!1){let s=(await dr(e,"porte")).children[0],o=s.material.map.clone();o.needsUpdate=!0;let a=ks(e,o),l=s.geometry.clone(),c=new ct;c.add(new ot(l,a));let u=()=>{l.dispose(),o.dispose(),a.dispose()};if(n.aborted){u();return}let f,h,d;function p(){d?.disconnect(),u(),h?.dispose(),f?.dispose()}try{let b=function(){n.aborted||S===i.clientWidth&&y===i.clientHeight||(S=Math.max(2,i.clientWidth),y=Math.max(2,i.clientHeight),f.setPixelRatio(r?2:Math.min(2,Math.max(1.5,devicePixelRatio))),f.setSize(S,y,!1),g.aspect=S/y,r||(g.position.z=Math.max(v.y,v.x/g.aspect)*2.34+.055),g.updateProjectionMatrix(),f.render(m,g))},x=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!x||x.isContextLost())throw Error("WebGL 2 indisponible");f=new Os({canvas:i,context:x,alpha:!0,antialias:!0});let m=new _i,g=new Bt(r?22.62:29,1,.02,30),_=new ct;m.add(_),_.add(c);let M=new It().setFromObject(c,!0),v=M.getSize(new D);if(c.position.sub(M.getCenter(new D)),r)h=Ny(m,f),g.position.z=2.5,_.position.set(0,.019,.079),_.scale.setScalar(.8*.968/Math.max(v.y,v.x));else{m.add(new bi(16775927,12634073,1.67));for(let[R,A,P,U]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let H=new lr(16777215,U);H.position.set(R,A,P),m.add(H)}}let T=(R,A=0)=>{n.aborted||(_.rotation.set(A-(r?.031:0),R,0,"YXZ"),f.render(m,g))};_.rotation.set(r?-.031:0,t,0,"YXZ");let S=0,y=0;return d=new ResizeObserver(b),d.observe(i),b(),n.addEventListener("abort",p,{once:!0}),T}catch(x){throw p(),x}};var Qe={x:2.35,bas:3.25,fosse:-3.5,haut:7,fond:-9.6,mur:4.6,ciel:-6.4,dehors:2.6,rideau:2.3,bande:2.64,leve:3.05},qi=[-3.45,-4.95,-6.45].map((i,e)=>({z:i,demi:.56,y0:.36,y1:2.4,prof:.5,n:3-e})),Hr={x:1.62,h:1.02,z0:-8.35,z1:-7.55},ui={z0:-6.9,z1:-5,y0:.32,y1:2.62},Gs={x0:-5.68,x1:-4.58,y0:.12,y1:2.1,z:-.06,z1:-.6},Zo={k:1.34,cols:9,rangs:22,pas:.205,z:-9.46},Pn={table:[-6.75,.95],tabouret:[-6.25,.42]},zn={x0:2.6,x1:4.35,z:-.16,z1:-1.25,h:3.9,bande:3.24},On={z:-4.2,demi:.56,y0:.16,y1:2.1,h:2.4,x0:-2.56,x1:-2.05,e:.05,etages:5},hi={z:-2.35,demi:.56,y0:.16,y1:2.1,h:2.4,x0:-2.56,x1:-2.05,e:.05,etages:4},hh={x0:.76,x1:1.54,y0:.13,y1:.9,prof:.36,etages:3},Uy=.28,$t=Uy,$d=[-8.6,5.4,-9,4.2],Kd=[[-Qe.dehors-$t,-Qe.x+$t,-20,$t],[On.x0,On.x1+$t,On.z-On.demi-$t,hi.z+hi.demi+$t],[Gs.x0-$t,-Qe.dehors,zn.z1-$t,Gs.z+$t],[Qe.dehors,zn.x1+$t,zn.z1-$t,zn.z+$t],[Qe.x-$t,Qe.dehors+$t,-20,$t],[-Qe.x-.4,Qe.x+.4,-20,Hr.z1+$t],[Pn.table[0]-.36-$t,Pn.tabouret[0]+.2+$t,Pn.tabouret[1]-.2-$t,Pn.table[1]+.36+$t]],Jd=[],Ut=(i,e,t,n,r,s=70,o={})=>Jd.push({mat:i,p:[e,t,n,r],d:s,...o}),Ht=(i,e,t,n,r,s,o,a)=>Ut(i,[e,t,s],[e,t,r],[e,n,r],[e,n,s],o,a),jn=(i,e,t,n,r,s,o,a)=>Ut(i,[e,t,r],[e,t,s],[e,n,s],[e,n,r],o,a),Kt=(i,e,t,n,r,s,o,a)=>Ut(i,[t,r,e],[n,r,e],[n,s,e],[t,s,e],o,a),pr=(i,e,t,n,r,s,o,a)=>Ut(i,[n,r,e],[t,r,e],[t,s,e],[n,s,e],o,a),kn=(i,e,t,n,r,s,o,a)=>Ut(i,[t,e,s],[n,e,s],[n,e,r],[t,e,r],o,a),Qn=(i,e,t,n,r,s,o,a)=>Ut(i,[t,e,r],[n,e,r],[n,e,s],[t,e,s],o,a),Ei=(i,e,t,n,r,s,o,a="xXyYzZ",l=70,c)=>{a.includes("X")&&Ht(i,t,n,r,s,o,l,c),a.includes("x")&&jn(i,e,n,r,s,o,l,c),a.includes("Y")&&kn(i,r,e,t,s,o,l,c),a.includes("y")&&Qn(i,n,e,t,s,o,l,c),a.includes("Z")&&Kt(i,o,e,t,n,r,l,c),a.includes("z")&&pr(i,s,e,t,n,r,l,c)};{let{x:i,bas:e,fosse:t,haut:n,fond:r,mur:s,ciel:o}=Qe,a=.12;kn("sol",0,-i,i,r,0,74),Ht("noir",-i,0,a,r,0,46),jn("noir",i,0,a,r,0,46);{let h=[hi.z-hi.demi,hi.z+hi.demi],d=[On.z-On.demi,On.z+On.demi],p=On.h;Ht("rouge",-i,a,e,h[1],0,84),Ht("rouge",-i,p,e,h[0],h[1],84),Ht("rouge",-i,a,e,t,h[0],84),Ht("rouge",-i,a,n,d[1],t,78),Ht("rouge",-i,p,n,d[0],d[1],78),Ht("rouge",-i,a,n,r,d[0],78)}let l=qi,c=l[0].y0,u=l[0].y1,f=[0,...l.flatMap(h=>[h.z+h.demi,h.z-h.demi]),r];jn("rouge",i,a,c,r,0,60),jn("rouge",i,u,e,t,0,84),jn("rouge",i,u,n,r,t,78);for(let h=0;h<f.length;h+=2)jn("rouge",i,c,u,f[h+1],f[h],88);Qn("rouge",e,-i,i,t,0,66),pr("rouge",t,-i,i,e,n,40),Qn("rouge",n,-i,i,o,t,36),Kt("noir",r,-i,i,0,s,20),Kt("rouge",r,-i,i,s,s+.14,50),Kt("rouge",r,-i,i,n-.12,n,40),Kt("cartons",Zo.z+.05,-i,i,0,s,40,{cache:1}),kn("rouge",s,-i,i,r,Zo.z+.1,40),Kt("rouge",Zo.z+.1,-i,i,s-.05,s,60)}for(let{z:i,demi:e,y0:t,y1:n,prof:r}of qi){let s=Qe.x,o=s+r,a=i-e,l=i+e,c=.034,u=.012;jn("nuit",o,t,n,a,l,96),Kt("nuit",a,s,o,t,n,72),pr("nuit",l,s,o,t,n,72),Qn("lampe",n-.004,s+.05,o-.05,a+.08,l-.08,8,{lampe:1}),Qn("nuit",n,s,o,a,l,20),Ei("noir",s+.03,o,t,t+.2,a+.05,l-.05,"xYzZ",90),kn("noir",t,s,o,a,l,40);for(let[M,v]of[[a,a+c],[l-c,l]])Ei("creme",s-u,s+.02,t,n,M,v,"xzZ",70);Ei("creme",s-u,s+.02,t-c,t,a,l,"xyY",70);let f=n+.02,h=n+.42,d=n+.38,p=n+.15,x=s-.38,m=a-.025,g=l+.025;Ut("rouge",[x,d,m],[x,d,g],[s,h,g],[s,h,m],80),Ut("rouge",[x-.03,p,m],[x-.03,p,g],[x,d,g],[x,d,m],90),Ut("rouge",[s,f,g],[s,h,g],[x,d,g],[x-.03,p,g],70),Ut("rouge",[s,f,m],[x-.03,p,m],[x,d,m],[s,h,m],70);let _=.016;Ut("rouge",[x+_,d-_,m+_],[s,h-_,m+_],[s,h-_,g-_],[x+_,d-_,g-_],60),Ut("rouge",[x-.03+_,p,g-_],[x-.03+_,p,m+_],[x+_,d-_,m+_],[x+_,d-_,g-_],60),Ut("rouge",[s,f,g-_],[x-.03+_,p,g-_],[x+_,d-_,g-_],[s,h-_,g-_],50),Ut("rouge",[s,f,m+_],[s,h-_,m+_],[x+_,d-_,m+_],[x-.03+_,p,m+_],50)}for(let[i,e]of[[On,"froid"],[hi,"nuit"]]){let{z:t,demi:n,y0:r,y1:s,h:o,x0:a,x1:l,e:c,etages:u}=i,f=t-n,h=t+n,d=f+c,p=h-c,x=-Qe.x;if(pr("noir",f,x,l,0,o,60),Kt("noir",h,x,l,0,o,60),kn("noir",o,x,l,f,h,40),Ht("noir",l,0,r,f,h,70),Ht("noir",l,s,o,f,h,70),Ht("noir",l,r,s,f,d,60),Ht("noir",l,r,s,p,h,60),Ht(e,a,r,s,d,p,60),Kt(e,d,a,l,r,s,60),pr(e,p,a,l,r,s,60),kn(e,r,a,l,d,p,80),Qn(e,s,a,l,d,p,40),i===On)for(let m of[0,1])(m?pr:Kt)("lampe",m?p-.004:d+.004,l-.075,l-.045,r+.05,s-.05,30,{lampe:1});for(let m=1;m<u;m++){let g=r+(s-r)*m/u,_=l-.075;kn(e,g,a,_,d,p,80),Qn(e,g-.016,a,_,d,p,30),Ht("creme",_,g-.026,g+.008,d,p,60),i===hi&&Qn("lampe",g-.0165,_-.05,_-.02,d+.04,p-.04,12,{lampe:1})}i===hi&&Qn("lampe",s-.004,l-.11,l-.08,d+.04,p-.04,12,{lampe:1}),Ht("creme",l-.004,r-.012,r+.012,d,p,60)}{let{x:i,h:e,z0:t,z1:n}=Hr,r=hh,s=e-.05;Ei("laque",-i,i,0,s,t,n,"xXz",88),Kt("laque",n,-r.x0,r.x0,0,s,88);for(let o of[-1,1]){let a=o<0?-r.x1:r.x0,l=o<0?-r.x0:r.x1,c=o<0?-i:r.x1,u=o<0?-r.x1:i,f=n-r.prof,h=r.etages;Kt("laque",n,c,u,0,s,60),Kt("laque",n,a,l,0,r.y0,60),Kt("laque",n,a,l,r.y1,s,60),Kt("nuit",f,a,l,r.y0,r.y1,70),Ht("nuit",a,r.y0,r.y1,f,n,60),jn("nuit",l,r.y0,r.y1,f,n,60),Qn("nuit",r.y1,a,l,f,n,40),Qn("lampe",r.y1-.004,a+.04,l-.04,n-.055,n-.025,12,{lampe:1});for(let d=0;d<h;d++){let p=r.y0+(r.y1-r.y0)*d/h,x=n-.02-d*.085;kn("nuit",p+.004,a,l,f,x,80),d&&Qn("nuit",p-.012,a,l,f,x,30),Kt("creme",x,a,l,p-.012,p+.03,70),pr("creme",x-.006,a,l,p+.004,p+.03,30),kn("creme",p+.03,a,l,x-.006,x,40)}}Ei("creme",-i-.025,i+.025,e-.05,e-.02,t-.02,n+.025,"xXyzZ",70),Ei("laque",-i-.025,i+.025,e-.02,e,t-.02,n+.025,"xXYzZ",110)}Ht("mire",-Qe.x+.02,ui.y0,ui.y1,ui.z0,ui.z1,90);{let i=Qe.dehors,e=Qe.rideau,t=Qe.bande,n=Qe.haut,r=7.55,s=-9.9;for(let p of[-1,1]){let x=p<0?-i:e,m=p<0?-e:i;Kt("noir",0,x,m,0,t,60),Kt("rouge",0,x,m,t,n,46),(p<0?Ht:jn)("noir",p*e,0,n,-.25,0,50),(p<0?jn:Ht)("noir",p*i,0,t,s,0,44),(p<0?jn:Ht)("rouge",p*i,t,r,s,0,34)}let o=18,a=p=>{let x=Math.abs(p);return x>.86?8.35:x<.68?r:r+.8*(.5-.5*Math.cos(Math.PI*(x-.68)/.18))};for(let p=0;p<o;p++){let x=-1+2*p/o,m=-1+2*(p+1)/o;Ut("rouge",[x*i,n,.004],[m*i,n,.004],[m*i,a(m),.004],[x*i,a(x),.004],36)}let l=7.6,c=10.05,u=-2.7,f=-3.15,h=-1.5,d=.09;Ut("rouge",[-i,l,u+h],[i,l,u+h],[i,c,f+h],[-i,c,f+h],36);for(let p of[-1,1]){let x=[[p*i,l,u],[p*i,l,u+h],[p*i,c,f+h],[p*i,c,f]],m=x.map(_=>[_[0]-p*d,_[1],_[2]]);p>0?(Ut("rouge",x[0],x[1],x[2],x[3],30),Ut("rouge",m[1],m[0],m[3],m[2],36)):(Ut("rouge",x[1],x[0],x[3],x[2],30),Ut("rouge",m[0],m[1],m[2],m[3],36));let g=p<0?[-i,-i+d]:[i-d,i];Ut("rouge",[g[0],l,u],[g[1],l,u],[g[1],c,f],[g[0],c,f],40)}Ut("rouge",[-i,c-d,f+.02],[i,c-d,f+.02],[i,c,f],[-i,c,f],40),Ut("rouge",[-i,c-d,f+h],[i,c-d,f+h],[i,c-d,f],[-i,c-d,f],30),Ut("rouge",[-i,c,f],[i,c,f],[i,c,f+h],[-i,c,f+h],24)}{let{x0:i,x1:e,z:t,z1:n,h:r}=zn;for(let s of[-1,1]){let o=s<0?-e:i,a=s<0?-i:e;Kt("noir",t,o,a,0,r,24),pr("noir",n,o,a,0,r,24),kn("noir",r,o,a,n,t,24),(s<0?jn:Ht)("noir",s*e,0,r,n,t,40),Ei("creme",o,a,r-.03,r+.02,t,t+.06,"xXYyZ",40)}}{let{x0:i,x1:e,y0:t,y1:n,z:r,z1:s}=Gs;Ei("rouge",i,e,t,n,s,r,"xXyYz",60),Kt("automate",r,i,e,t,n,150),Ei("noir",i+.05,e-.05,0,t,s+.04,r-.04,"xXzZ",40)}kn("quai",0,-16,16,0,15,22);kn("quai",0,-16,-Qe.dehors,-11,0,30);kn("quai",0,Qe.dehors,16,-11,0,16);for(let i of[-1,1])Ei("pierre",i<0?-16:Qe.dehors,i<0?-Qe.dehors:16,0,.24,-11,-10.6,"YZ",16);var $o=2560;function fh(){let e=Jd.map((o,a)=>{let[l,c,u,f]=o.p,h=(d,p)=>Math.hypot(d[0]-p[0],d[1]-p[1],d[2]-p[2]);return{...o,i:a,w:Math.max(4,Math.round(Math.max(h(l,c),h(f,u))*o.d*1.34)),h:Math.max(4,Math.round(Math.max(h(l,f),h(c,u))*o.d*1.34))}}),t=3,n=0,r=0,s=0;for(let o of[...e].sort((a,l)=>l.h-a.h||l.w-a.w||a.i-l.i))n+o.w+t>$o&&(n=0,r+=s,s=0),o.r=[n+1,r+1,o.w,o.h],n+=o.w+t,s=Math.max(s,o.h+t);if(r+s>$o)throw Error("Planche de lumi\xE8re trop pleine : "+(r+s));return e}var Qd=[],Gn=1e-8,[dh,ph,mh,gh]=$d,Ko=Kd,mc=(i,e,t)=>Math.max(e,Math.min(i,t)),ep=([i,e,t,n],r,s)=>r>i+Gn&&r<e-Gn&&s>t+Gn&&s<n-Gn;function Jo(i,e){return i>=dh-Gn&&i<=ph+Gn&&e>=mh-Gn&&e<=gh+Gn&&!Ko.some(t=>ep(t,i,e))}function tp(i,e){if(i=mc(i,dh,ph),e=mc(e,mh,gh),Jo(i,e))return[i,e];let t=null,n=1/0,r=(s,o)=>{if(!Jo(s,o))return;let a=Math.hypot(s-i,o-e);a<n&&(n=a,t=[s,o])};for(let s of Ko)if(ep(s,i,e)){let[o,a,l,c]=s;r(o,e),r(a,e),r(i,l),r(i,c)}if(!t)for(let[s,o,a,l]of Ko)for(let c of[s,o,i])for(let u of[a,l,e])r(mc(c,dh,ph),mc(u,mh,gh));return t||[0,1]}function mr([i,e],[t,n]){if(!Jo(i,e)||!Jo(t,n))return!1;for(let[r,s,o,a]of Ko){if(Math.max(i,t)<=r+Gn||Math.min(i,t)>=s-Gn||Math.max(e,n)<=o+Gn||Math.min(e,n)>=a-Gn)continue;if(t===i||e===n)return!1;let l=(r-i)/(t-i),c=(s-i)/(t-i),u=(o-e)/(n-e),f=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(u,f))>Math.max(0,Math.min(l,c),Math.min(u,f))+Gn)return!1}return!0}var Wr=Ko.flatMap(([i,e,t,n])=>[[i,t],[i,n],[e,t],[e,n]]).filter(i=>Jo(...i)),gc=([i,e],[t,n])=>Math.hypot(i-t,e-n),jd=Wr.map(i=>Wr.map(e=>mr(i,e)?gc(i,e):1/0));function np(i,e){if(mr(i,e))return[i,e];let t=Wr.length,n=Wr.map(c=>mr(i,c)?gc(i,c):1/0),r=Array(t).fill(-1),s=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let u=-1;for(let h=0;h<t;h++)!s[h]&&n[h]<o&&(u===-1||n[h]<n[u])&&(u=h);if(u<0)break;s[u]=!0;let f=n[u]+gc(Wr[u],e);f<o&&mr(Wr[u],e)&&(o=f,a=u);for(let h=0;h<t;h++)n[u]+jd[u][h]<n[h]&&(n[h]=n[u]+jd[u][h],r[h]=u)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=r[c])l.unshift(Wr[c]);return l.unshift(i),l}function ip(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e.at(-1)+gc(i[n-1],i[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return i.at(-1);let r=t*n,s=1;for(;s<e.length-1&&e[s]<r;)s++;let o=(r-e[s-1])/(e[s]-e[s-1]||1);return i[s-1].map((a,l)=>a+(i[s][l]-a)*o)}}}var{smoothstep:zt,lerp:Wt}=Nt;function _h(i,e=!1){let t={value:new gt(0,0,0,0)};i.traverse(s=>{if(!s.isMesh)return;s.frustumCulled=!1;let o=s.material,a=s.material=o.clone(),l=o.onBeforeCompile,c=a.userData.vetement==="deb-blanc"?".268":".225";if(a.customProgramCacheKey=()=>"pli-16-"+a.userData.vetement,a.onBeforeCompile=(u,f)=>{u.uniforms.bkProfondeur||l(u,f),u.uniforms.mouvement=t;let h=`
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
   `;if(u.uniforms.bkProfondeur){u.vertexShader=h+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 nBK=normal;plier(transformed,nBK);`),u.uniforms.patron=r;return}u.vertexShader=h+u.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 drape=position;
     plier(drape,objectNormal);
   `).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=drape;`),u.uniforms.patron=r},e){let u=new Cs({depthPacking:zu});u.customProgramCacheKey=()=>"pli-profondeur-16-"+a.userData.vetement,u.onBeforeCompile=(f,h)=>{f.uniforms.bkProfondeur={value:1},a.onBeforeCompile(f,h)},s.customDepthMaterial=u}});let n=new It().setFromObject(i,!0).getSize(new D),r={value:new D(n.x,n.y,1)};return{taille:n,preparer(s,o,a){r.value.z=o?-1:1;let l=zt(s,.53,.802),c=l*l*(3-2*l),u=Math.acos(2*c-1)/Math.PI;t.value.set(u,1-zt(s,.515,.89),1-zt(s,.614,.905),1-zt(s,a?.446:.47,a?.641:.665))}}}var vh=new D,xc=new wt,vc=new wt,_c=new Yt,Fy=(i,e,t,n,r)=>r.position.set(i*(1-t*n),e*(1-t*n),t),yc=new D,Mc=new D;function lp({objet:i,type:e,t,angle:n,tilt:r,profondeur:s}){let o=e==="can",a=e==="case",l=i.root,c=zt(t,.013,.285),u=zt(t,.057,.327),f=zt(t,.321,.652);i.animer(c*(1-zt(t,.728,.902)));let h=a?2.3:o?4.7:2.12,d=a?2.05:o?4.13:1.88,p=a?.93:o?1.38:1.02,x=a?-.372:o?-.321:-.292,g=Wt(Wt(0,a?-.385:o?-.055:0,u),a?.006:o?.31:0,zt(t,.38,.769)),M=Wt(Wt(-.006,a?-.039:o?-.283:-.183,u),x,f)-Math.sin(Math.PI*f)*(a?.064:o?.086:.07),v=Wt(0,-.139,f);Fy(g,M,v,s,l),l.scale.setScalar(Wt(Wt(d,h,u),p,f)*(1-v*s));let T=Wt(a?.315:o?.169:.117,a?1.098:o?.453:.246,c);l.rotation.set(Wt(T,a?.271:o?.106:.119,f)+r*(1-c),Wt(Wt(-.43,a?-.084:o?-.29:-.16,c),-.265,f)+n*(1-c),Wt(Wt(a?.053:o?.018:.019,a?.04:o?.101:.067,u),a?.024:o?-.047:-.069,f)),i.ancrage.getWorldPosition(vh),l.parent&&l.parent.worldToLocal(vh)}var cp=(i,e,t,n,r)=>e.set(t,n,r).multiplyScalar(i.scale.x).applyQuaternion(i.quaternion).add(vh);function up({objet:i,stickers:e,rangs:t=[-1,0,1],t:n,angle:r=0,tilt:s=0,profondeur:o=.4}){lp({objet:i,type:"pack",t:n,angle:r,tilt:s,profondeur:o});let a=i.root,l=1;for(let c=0;c<3;c++){let u=e[c],f=t[c],h=Math.abs(f),d=n-.02*h,p=[-.008,.008,0][c];if(u.visible=n>.2,!u.visible)continue;let x=zt(d,.241,.46),m=zt(d,.4,.67),g=zt(d,.53,.87),_=Math.sin(Math.PI*zt(d,.7,.98));cp(a,yc,0,Wt(-.12,.052,x),p);let M=Wt(.12,.085,g)-.052*h*g+p*(.6+.4*(1-g)),v=1-M*o;Mc.set(f*.272*g*v,(.118-.028*h*g+.012*_)*v,M),u.position.copy(yc).lerp(Mc,m),u.scale.setScalar(Wt(.255*a.scale.x,(.7-.075*h*g)*v,m)/l),xc.copy(a.quaternion),vc.setFromEuler(_c.set(-.03+s*g,r*g+f*-.16*g,-f*.115*g+.02*_*(c-1),"YXZ")),u.quaternion.copy(xc).slerp(vc,m)}}var rp=new D,sp=new D,op=new wt,ap=new wt,xh=new wt,By=new wt().setFromEuler(new Yt(0,Math.PI/2,0));function Oy({root:i,cadeau:e,tiroir:t},n,r){let s=zt(n,.36,.56),o=zt(n,.47,.84),a=Math.sin(Math.PI*zt(n,.7,.97)),l=i.scale.x,c=.135,u=1-c*r;rp.set(.158,-.01+.15*s,0).add(t.position).multiplyScalar(l).applyQuaternion(i.quaternion).add(i.position),sp.set(.318*u,(-.232+.01*a)*u,c),op.copy(i.quaternion).multiply(By),ap.setFromEuler(_c.set(.05,-.4,-.075+.03*a,"YXZ")),xh.copy(i.quaternion).invert(),e.position.copy(rp).lerp(sp,o).sub(i.position).applyQuaternion(xh).divideScalar(l),e.quaternion.copy(xh).multiply(op.slerp(ap,o)),e.scale.setScalar(Wt(.27,.66*u/l,o))}function hp({objet:i,type:e,piece:t,pli:n,dos:r,t:s,angle:o=0,tilt:a=0,profondeur:l=.4}){let c=e==="can",u=e==="case",f=i.root;lp({objet:i,type:e,t:s,angle:o,tilt:a,profondeur:l});let h=zt(s,c?.218:.241,.448),d=zt(s,.38,.609),p=zt(s,.487,.872),x=n.taille,m=x.x,g=x.y,_=Math.min(u?.647:c?.686:.637,.76*g/m),M=u?.112:c?.097:.125,v=u?.3:c?.266:.288;cp(f,yc,0,Wt(c?-.061:u?.002:-.027,c?.072:u?.088:.132,h),0);let y=Math.sin(Math.PI*zt(s,.398,.83)),b=Math.sin(Math.PI*zt(s,.761,.956)),R=Wt(.177,.079,p),A=1-R*l,P=(c?-.035:u?0:-.029)+y*(u?.018:c?-.012:-.029),U=zt(s,.672,1),H=Math.sin(U*Math.PI*2)*(1-U),C=M+y*.014-b*.009+H*.009;Mc.set(P*A,C*A,R);let N=Wt(u?.708:c?.707:.704,_,p),B=v*f.scale.x;t.visible=!0,t.scale.setScalar(Wt(B,N*A,d)/g),t.position.copy(yc).lerp(Mc,d);let k=zt(s,.351,.598);xc.setFromEuler(_c.set(0,r?Math.PI:0,u?-Math.PI/2:0,"ZYX")).premultiply(f.quaternion),vc.setFromEuler(_c.set(-.031+(u?-.095:.065)*(1-p)+a*p,(r?Math.PI:0)+o*p+(u?.24:-.233)*(1-p)+(u?-.117:.12)*b,(u?-.11:.106)*(1-p)+(u?.021:-.021)*b+H*.019,"YXZ")),t.quaternion.copy(xc).slerp(vc,k),n.preparer(s,r,c),i.cadeau&&Oy(i,s,l)}var zy=new Proxy({},{get:(i,e)=>window.BKdata[e+".webp"]}),fp="#d0121a",Mn="#100f10",fn="#f0ebe0",Vn={},yh=new Map;async function dp(){if(Vn.portrait)return;let i=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","couronne"].map(async e=>{Vn[e]=await i(zy[e])}));for(let[e,t]of Object.entries(window.BKemballages||{}))Vn[e]=await i(t);for(let e of["noir","blanc"]){let t=window.BKvetements?.imprimes?.["tee-"+e];t&&(Vn["dos-"+e]=await i(t))}await Promise.all(Object.entries(window.BKphotos||{}).map(async([e,t])=>{Vn["photo-"+e]=await i(t)}));for(let e of[Mn,fn]){let t=En(1200,600),n=t.getContext("2d");n.drawImage(Vn.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),Vn["lettres"+e]=t}}var Hn=i=>Vn[i];function En(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Yi(i,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let r=new Cr(i);return r.colorSpace=e?_t:_n,r.anisotropy=n,t&&(r.wrapS=r.wrapT=wn,r.repeat.set(...t)),r}function ky(i){return()=>((i=i*16807%2147483647)-1)/2147483646}function bc(i,e,t,n,{inverse:r=!1,h:s=n/1.9}={}){let o=r?fn:Mn,a=r?Mn:fn,l=n*.056;i.fillStyle=o,i.fillRect(e,t,n,s),i.fillStyle=a,i.fillRect(e+l,t+l,n-2*l,s-2*l);let c=Math.min((n-2*l)*.88,(s-2*l)*1.76),u=c/2;i.drawImage(Vn["lettres"+o],e+(n-c)/2,t+(s-u)/2,c,u)}function Mh(i,e,t,n){i.drawImage(Vn.portrait,e,t,n,n*1.162)}function Tc(i,e,t,n,r){let s=n/899,o=Math.min(1600-r/s,262),a=f=>t+(f-o)*s,l=t+r-a(1083),c=Math.min(.056*n,(l-.463*n)/2),u=.762*n;i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle="#d00f06",i.fillRect(e,t,n,r),i.drawImage(Vn.portrait,e,a(39),n,1044*s),i.fillStyle=Mn,i.fillRect(e,a(1083),n,l+1),i.fillStyle="#fdf9f0",i.fillRect(e+.073*n,a(1083)+c,.867*n,.463*n),i.drawImage(Vn["lettres"+Mn],e+.52*n-u/2,a(1083)+c+.2255*n-u/4,u,u/2),i.restore()}var Gy=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function Vy(i,e,t,n,r){i.save(),i.translate(e,t),i.fillStyle=fn,i.fillRect(0,0,n,r),i.fillStyle=Mn,i.textBaseline="alphabetic",i.font=`italic 700 ${n*.17}px "BK"`,i.fillText("COMPOSITION",n*.06,r*.13),i.fillText("BADDIE",n*.06,r*.245),i.font=`700 ${n*.07}px "BK"`,i.fillText("\xAE",n*.47,r*.18),Sc(i,n*.56,r*.165,n*.3,r*.08,Mn),i.fillRect(n*.06,r*.28,n*.88,r*.008),i.font=`600 ${n*.096}px "BK"`,Gy.forEach(([s,o],a)=>{let l=r*(.36+a*.085);i.textAlign="left",i.fillText(s,n*.06,l),i.textAlign="right",i.fillText(o+" %",n*.94,l),i.textAlign="left";let c=n*.09+i.measureText(s).width,u=n*.78;for(let f=c;f<u;f+=n*.025)i.fillRect(f,l-2,n*.01,2)}),i.fillRect(n*.06,r*.8,n*.88,r*.14),i.fillStyle=fn,i.font=`italic 700 ${n*.115}px "BK"`,i.fillText("100 % BADDIE",n*.1,r*.9),Sc(i,n*.74,r*.83,n*.16,r*.08,fn),i.restore()}function Sc(i,e,t,n,r,s,o=4){i.fillStyle=s;let a=n/o;for(let l=0;l<o;l++)i.beginPath(),i.moveTo(e+l*a+r*.5,t),i.lineTo(e+l*a+r*.5+a*.55,t),i.lineTo(e+l*a+a*.55,t+r),i.lineTo(e+l*a,t+r),i.fill()}function Hy(i,e,t,n,r){i.fillStyle=fn,i.fillRect(e,t,n,r),i.fillStyle=Mn;let s=ky(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+s()*n*.022;i.fillRect(o,t+r*.1,a,r*.8),o+=a+1.5+s()*n*.02}}var Wy={rouge:fp,noir:"#171516",denim:"#5f7f9c",creme:fn};function pp(i){return qy("can"+Xy(i),()=>{let n=En(1792,1024),r=n.getContext("2d"),s=Wy[i.fond]||i.fond||fp,o=622;r.fillStyle=s,r.fillRect(0,0,1792,1024),r.fillStyle=Mn,r.fillRect(0,o,1792,1024-o),r.textBaseline="alphabetic";let a=448;if(i.image){let c=i._img,u=Math.min(600/c.width,560/c.height);r.drawImage(c,a-c.width*u/2,o-c.height*u,c.width*u,c.height*u)}else r.save(),r.beginPath(),r.rect(0,0,1792,o),r.clip(),Mh(r,a-282,o-655,564),r.restore();r.fillStyle=fn,r.fillRect(a-262,o+26,524,266),r.drawImage(Vn["lettres"+Mn],a-240,o+39,480,240),r.fillStyle=Mn,r.font='600 26px "BK"',r.fillText("\xAE",a+230,o+64),Vy(r,1100,84,374,500),r.save(),r.translate(1287,o+24),r.scale(1.12,1.12),r.translate(-1287,-o-24);let l=1115;r.strokeStyle=fn,r.lineWidth=3,r.strokeRect(l-14,o+20,372,214),r.fillStyle=fn,r.fillRect(l-8,o+72,360,156),r.font='italic 700 34px "BK"',r.fillText("EFFETS SECONDAIRES*",l+32,o+58),Sc(r,l+290,o+32,56,26,fn,3),r.beginPath(),r.moveTo(l+18,o+28),r.lineTo(l+2,o+50),r.lineTo(l+11,o+50),r.lineTo(l+6,o+64),r.lineTo(l+22,o+43),r.lineTo(l+13,o+43),r.fill(),r.fillStyle=Mn,r.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,u)=>{r.fillRect(l,o+84+u*25,9,9),r.fillText(c,l+16,o+94+u*25)}),r.fillRect(l+234,o+80,2,94),r.textAlign="center",r.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,u)=>r.fillText(c,l+294,o+136+u*18)),r.strokeStyle=Mn,r.lineWidth=3,r.beginPath(),r.moveTo(l+294,o+82),r.lineTo(l+316,o+116),r.lineTo(l+272,o+116),r.closePath(),r.stroke(),r.fillText("!",l+294,o+112),r.textAlign="left",r.fillRect(l,o+182,344,2),r.font='600 16px "BK"',r.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),r.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),r.fillStyle=fn,r.font='600 42px "BK"',r.fillText("330 ml \u212E",l-8,o+306),Hy(r,l+180,o+248,176,92),r.restore();for(let c of[0,896]){let u=c+(c?72:1674);r.save(),r.translate(u,0),r.fillStyle=fn,r.fillRect(-58,142,116,556),r.translate(0,698),r.rotate(-Math.PI/2),r.fillStyle=Mn,r.textBaseline="middle",r.font='600 106px "BK"',r.fillText("BADDIES KILL",20,4,478),r.font='600 34px "BK"',r.fillText("\xAE",508,-34),r.restore(),r.save(),r.translate(u,714),Sc(r,-76,0,112,100,fn,3),r.restore()}return Yi(n)})}var Xy=i=>i.id+"|"+i.fond+"|"+i.nom+"|"+(i.court||"")+"|"+(i.image?i.image.length:0);function qy(i,e){return yh.has(i)||yh.set(i,e()),yh.get(i)}function mp(){let i=En(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Yi(i)}var Sh=["violet","rouge","bleu"];async function gp(){if(!window.stickerBK)throw Error("Stickers indisponibles");let i=await Promise.all(Sh.map(_=>window.stickerBK(_))),e=i[0].width/i[0].height,t=1,n=.032,r=new Fn,s=e/2,o=t/2;r.moveTo(-s+n,-o),r.lineTo(s-n,-o),r.quadraticCurveTo(s,-o,s,-o+n),r.lineTo(s,o-n),r.quadraticCurveTo(s,o,s-n,o),r.lineTo(-s+n,o),r.quadraticCurveTo(-s,o,-s,o-n),r.lineTo(-s,-o+n),r.quadraticCurveTo(-s,-o,-s+n,-o);let a=new Ro(r,8),{position:l,uv:c}=a.attributes;for(let _=0;_<l.count;_++)c.setXY(_,l.getX(_)/e+.5,l.getY(_)/t+.5);let u=a.clone().rotateY(Math.PI);a.translate(0,0,.0012),u.translate(0,0,-.0012);let f=840,h=Math.round(f/e),d=[["SUR LE FRIGO","DE TON EX."],["L\xC0 O\xD9 C\u2019EST","INTERDIT."],["DANS LE DOS","DE TON CHEF."]],p=["#8a2a94","#d40a12","#0a5fa6"],x=Sh.map((_,M)=>{let v=En(f,h),T=v.getContext("2d"),S=(R,A,P,U,H,C,N="left",B="BK")=>{T.fillStyle=H,T.textAlign=N,T.font="700 "+U+'px "'+B+'"',T.fillText(R,A,P,C)};T.fillStyle="#f4f0e6",T.fillRect(0,0,f,h),T.save(),T.rotate(-.42),T.globalAlpha=.13;for(let R=-4;R<26;R++)for(let A=-3;A<6;A++)S("BADDIES KILL  971200",A*330+R%2*165,R*62,34,"#17131a");T.restore(),T.fillStyle="#121014",T.fillRect(46,h*.055,f-92,h*.4),T.fillStyle="#f4f0e6",T.fillRect(64,h*.055+18,f-128,h*.4-36);let y=h*.055;S("\xC0 COLLER",f/2,y+h*.128,h*.098,"#121014",f-170,"center"),S(d[M][0],f/2,y+h*.236,h*.098,"#121014",f-170,"center"),S(d[M][1],f/2,y+h*.344,h*.098,p[M],f-170,"center"),T.strokeStyle="#a9a294",T.lineWidth=3,T.beginPath(),T.moveTo(0,h*.535),T.bezierCurveTo(f*.3,h*.505,f*.62,h*.565,f,h*.53),T.stroke(),T.strokeStyle="#ffffff",T.lineWidth=2,T.beginPath(),T.moveTo(0,h*.535+4),T.bezierCurveTo(f*.3,h*.505+4,f*.62,h*.565+4,f,h*.53+4),T.stroke(),S("MODE D\u2019EMPLOI",60,h*.628,h*.043,p[M],f*.7),["1.  Choisis le mauvais endroit.","2.  Colle.","3.  Nie tout."].forEach((R,A)=>S(R,60,h*.682+A*h*.047,h*.036,"#121014",f-240,"left","Arial"));let b=Hn("couronne");if(b){let R=En(150,238),A=R.getContext("2d");A.drawImage(b,0,0,150,238),A.globalCompositeOperation="source-in",A.fillStyle=p[M],A.fillRect(0,0,150,238),T.drawImage(R,f-196,h*.605,h*.105,h*.105*238/150)}T.fillStyle="#121014",T.fillRect(60,h*.835,f-120,3);for(let R=60,A=M*7+3;R<330;){A=(A*37+11)%101;let P=2+A%6;T.fillRect(R,h*.858,P,h*.072),R+=P+2+A%5}return S("N\xB0 971200",f-60,h*.892,h*.04,"#121014",300,"right"),S("GEN\xC8VE  \xB7  NON REMBOURSABLE",f-60,h*.928,h*.024,"#121014",360,"right"),new At({map:Yi(v),roughness:.62,envMapIntensity:.6})}),m=new ct,g=i.map((_,M)=>{let v=Yi(_),T=new ct;return T.name="Sticker "+Sh[M],T.add(new ot(a,new At({map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.16,roughness:.33})),new ot(u,x[M])),m.add(T),T});return{groupe:m,liste:g}}var xp={id:"chips",pose:"face"};function Qo(i=46,e=48){let t=window.BKchips,n=t.larg.length,r=(f,h)=>{let d=h*(n-1),p=Math.min(n-2,Math.floor(d)),x=d-p;return f[p]*(1-x)+f[p+1]*x},s=[],o=[],a=[],l=[];for(let f=0;f<=i;f++){let h=f/i;l.push(.5-.5*Math.cos(Math.PI*h)*(1-.24*Math.sin(Math.PI*h)**2))}let c=(f,h)=>Math.sin(f*12.7+h*7.1)*Math.sin(f*5.3-h*11.9+1.3);for(let f=0;f<=i;f++){let h=l[f],d=(.5-h)*t.h/923,p=r(t.larg,h),x=r(t.ep,h),m=Math.min(1,Math.max(0,(Math.min(h,1-h)-.052)/.05));for(let g=0;g<e;g++){let _=2*Math.PI*g/e,M=Math.cos(_),v=Math.sin(_),S=p*Math.sign(M)*Math.abs(M)**.8,y=x*Math.sign(v)*Math.abs(v)**.86;o.push(S,d,Math.sign(v)*(Math.abs(v)<.02?0:1));let b=1-Math.min(1,Math.min(h,1-h)/.34),R=Math.sin(S*58+Math.sign(d)*3)*.0075+Math.sin(S*31-d*22)*.006;y+=Math.sign(v)*Math.abs(v)**.5*m*(b**1.5*R+.0045*c(S*2.2,d*1.6)),y+=(1-m)*.006*Math.sin(S*21+(h<.5?0:2)),s.push(S,d,y)}}for(let f=0;f<i;f++)for(let h=0;h<e;h++){let d=f*e+h,p=f*e+(h+1)%e;a.push(d,p,d+e,p,p+e,d+e)}let u=new st;return u.setAttribute("position",new We(s,3)),u.setAttribute("plat",new We(o,3)),u.setIndex(a),u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere(),u}var jo,Xr,vp={value:0},_p={value:0};async function bh(i=!1){let e=window.BKchips;jo||(jo=new Image,jo.src=e.atlas,await jo.decode()),Xr||(Xr=new Lt(jo),Xr.colorSpace=_t,Xr.anisotropy=8,Xr.needsUpdate=!0);let t=new At({map:Xr,...i?{}:{emissive:16777215,emissiveMap:Xr,emissiveIntensity:.17},roughness:.3,metalness:.1,envMapIntensity:i?.95:.7}),n=r=>{let[s,o,a]=e.zones[r];return"vec3("+[(s+a)/e.l,923/e.l,r==="dos"?299/304:1].map(l=>l.toFixed(6)).join(",")+")"};return t.customProgramCacheKey=()=>"sachet-"+i,t.onBeforeCompile=r=>{r.uniforms.irreel=vp,r.uniforms.temps=_p,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
    if(irreel>.001){float b=fract(sin(dot(floor(vPo.xy*vec2(74.,58.)),vec2(12.9898,78.233)))*43758.5453),s=irreel*1.25-.25*(vPo.y+.5);if(b<s)discard;diffuseColor.rgb+=vec3(1.1,.05,.02)*smoothstep(.10,.0,b-s);}`:""}}`)},t}async function yp(){let i=new ct,e=Qo(92,88),t=new ot(e,await bh(!0)),n=new ki(new Co(Qo(30,30)),new rr({color:16722456,transparent:!0,opacity:0,depthWrite:!1}));n.scale.setScalar(.997),n.visible=!1,t.frustumCulled=!1,i.add(t,n);let r=new It().setFromObject(t).getSize(new D);return{m:i,pli:{taille:r,preparer(){}},concept(s,o){vp.value=s,_p.value=o,n.visible=s>.01,n.material.opacity=Math.min(1,s*1.6)*.9,t.visible=s<.995}}}function Ln(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new st;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in s){let f=Mp(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let p=Mp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Mp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Wn={l:.2,h:.317,p:.072},nn={l:.364,h:.1175,p:.0728};var ta={devant:.735,dos:.655},Sp={rouge:"#da080a",bleu:"#0a74c4",violet:"#a236ac"},Vs=2048,ea={face:[0,0,2048,662],dessus:[0,672,2048,410],bout:[0,1094,410,662],uniEtui:[8,1772,392,96],paquet:[424,1094,592,938],droite:[1030,1094,213,938],gauche:[1256,1094,213,938],fond:[1484,1094,556,200],uni:[1484,1310,556,200],interieur:[1484,1526,556,240],collerette:[1484,1782,556,240]},wc=(i,e,t)=>{let[n,r,s,o]=ea[i];return[(n+1.5+e*(s-3))/Vs,1-(r+1.5+(1-t)*(o-3))/Vs]};function bp(i,e,t,n,r){let s=[],o=[],a=[],l=i/2,c=e/2,u=t/2,f=[[[1,0,0],[0,0,-1],[0,1,0],t,e],[[-1,0,0],[0,0,1],[0,1,0],t,e],[[0,1,0],[1,0,0],[0,0,-1],i,t],[[0,-1,0],[1,0,0],[0,0,1],i,t],[[0,0,1],[1,0,0],[0,1,0],i,e],[[0,0,-1],[-1,0,0],[0,1,0],i,e]],h=[];f.forEach(([p,x,m,g,_],M)=>{let v=s.length/3,T=p[0]?l:p[1]?c:u,S=[-1,-1,1,1],y=[0,1,1,0];for(let b=0;b<4;b++)for(let R=0;R<4;R++){let A=S[R],P=S[b],U=1-y[R],H=1-y[b],C=A*(g/2-(U?n*.293:n)),N=P*(_/2-(H?n*.293:n)),B=T-(U||H?n*.293:0);for(let O=0;O<3;O++)s.push(p[O]*B+x[O]*C+m[O]*N);let k=[0,1,2].map(O=>p[O]+x[O]*A*(U?1:0)+m[O]*P*(H?1:0)),Z=Math.hypot(...k);h.push(k[0]/Z,k[1]/Z,k[2]/Z),o.push(...wc(r[M],C/g+.5,N/_+.5))}for(let b=0;b<3;b++)for(let R=0;R<3;R++){let A=v+b*4+R;a.push(A,A+1,A+5,A,A+5,A+4)}});let d=new st;return d.setAttribute("position",new We(s,3)),d.setAttribute("normal",new We(h,3)),d.setAttribute("uv",new We(o,2)),d.setIndex(a),d.userData.emballage=!0,d}var Tp=()=>bp(nn.l,nn.h,nn.p,.0022,["bout","bout","dessus","uniEtui","face","face"]),wp=()=>bp(Wn.l,Wn.h,Wn.p,.0035,["droite","gauche","uni","fond","paquet","paquet"]);function Ec(){let{l:i,h:e,p:t}=nn,n=(s,o,a,l,c,u,f,h=1)=>{let d=new yt(c,u),p=new tt().makeBasis(new D(...o),new D(...a),new D(...s));p.setPosition(...l);let x=d.attributes.uv;for(let m=0;m<4;m++)x.setXY(m,...wc(f,x.getX(m),x.getY(m)));return d.applyMatrix4(p)},r={gauche:n([-1,0,0],[0,0,1],[0,1,0],[-i/2,0,0],t,e,"bout"),dessus:n([0,1,0],[1,0,0],[0,0,-1],[0,e/2,0],i,t,"dessus"),dessous:n([0,-1,0],[1,0,0],[0,0,1],[0,-e/2,0],i,t,"uniEtui"),avant:n([0,0,1],[1,0,0],[0,1,0],[0,0,t/2],i,e,"face"),dos:n([0,0,-1],[-1,0,0],[0,1,0],[0,0,-t/2],i,e,"face"),droite:n([1,0,0],[0,0,-1],[0,1,0],[i/2,0,0],t,e,"bout")};return{fourreau:Ln([r.gauche,r.dessus,r.dessous,r.avant,r.dos]),bout:r.droite}}function Ep(){let{l:i,h:e,p:t}=Wn,n=i/2,r=e/2,s=t/2,o=e*(ta.devant-.5),a=e*(ta.dos-.5),l=()=>{let C=[],N=[],B=[];return{poly(k,Z,O){let $=C.length/3;k.forEach((W,ee)=>{C.push(...W),N.push(...wc(Z,...O[ee]))});for(let W=1;W<k.length-1;W++)B.push($,$+W,$+W+1)},fin(){let k=new st;return k.setAttribute("position",new We(C,3)),k.setAttribute("uv",new We(N,2)),k.setIndex(B),k.computeVertexNormals(),k}}},c=C=>C/e+.5,u=C=>C/t+.5;function f(C){let N=l(),B=C?-r:o,k=C?o:r,Z=C?-r:a,O=C?a:r;N.poly([[-n,B,s],[n,B,s],[n,k,s],[-n,k,s]],"paquet",[[0,c(B)],[1,c(B)],[1,c(k)],[0,c(k)]]),N.poly([[n,Z,-s],[-n,Z,-s],[-n,O,-s],[n,O,-s]],"paquet",[[0,c(Z)],[1,c(Z)],[1,c(O)],[0,c(O)]]),N.poly([[n,B,s],[n,Z,-s],[n,O,-s],[n,k,s]],"droite",[[0,c(B)],[1,c(Z)],[1,c(O)],[0,c(k)]]),N.poly([[-n,Z,-s],[-n,B,s],[-n,k,s],[-n,O,-s]],"gauche",[[0,c(Z)],[1,c(B)],[1,c(k)],[0,c(O)]]),C?N.poly([[-n,-r,-s],[n,-r,-s],[n,-r,s],[-n,-r,s]],"fond",[[0,1],[1,1],[1,0],[0,0]].map(([Ie,ke])=>[Ie,1-ke])):N.poly([[-n,r,s],[n,r,s],[n,r,-s],[-n,r,-s]],"uni",[[0,0],[1,0],[1,1],[0,1]]);let $=.0022,W=n-$,ee=s-$,pe=[[0,0],[1,0],[1,1],[0,1]],j=C?-r+$:0,ie=C?-r+$:o,ye=C?o:r-$,te=C?-r+$:a,re=C?a:r-$;N.poly([[W,ie,ee],[-W,ie,ee],[-W,ye,ee],[W,ye,ee]],"interieur",pe),N.poly([[-W,te,-ee],[W,te,-ee],[W,re,-ee],[-W,re,-ee]],"interieur",pe),N.poly([[W,te,-ee],[W,ie,ee],[W,ye,ee],[W,re,-ee]],"interieur",pe),N.poly([[-W,ie,ee],[-W,te,-ee],[-W,re,-ee],[-W,ye,ee]],"interieur",pe),C||N.poly([[-W,r-$,-ee],[W,r-$,-ee],[W,r-$,ee],[-W,r-$,ee]],"interieur",pe);let fe=(Ie,ke,J,de)=>N.poly(C?[Ie,ke,J,de]:[de,J,ke,Ie],"interieur",pe),ce=C?k:B,ue=C?O:Z;return fe([-n,ce,s],[n,ce,s],[W,ce,ee],[-W,ce,ee]),fe([n,ce,s],[n,ue,-s],[W,ue,-ee],[W,ce,ee]),fe([n,ue,-s],[-n,ue,-s],[-W,ue,-ee],[W,ue,-ee]),fe([-n,ue,-s],[-n,ce,s],[-W,ce,ee],[-W,ue,-ee]),N.fin()}let h=f(!0),d=f(!1).translate(0,-a,s),p=l(),x=.0048,m=n-x,g=s-x,_=r-.017,M=o+e*.028,v=i*.135,T=e*.022,S=o-e*.12,y=[[0,0],[1,0],[1,1],[0,1]],b=[[-m,S],[m,S],[m,_-T],[m-T,_],[m-v+T*.6,_],[m-v,_-T],[m-v,M+T],[m-v-T,M],[-m+v+T,M],[-m+v,M+T],[-m+v,_-T],[-m+v-T*.6,_],[-m+T,_],[-m,_-T]],R=new Fn(b.map(C=>new Me(...C))),A=new Vi(R,{depth:.0016,bevelEnabled:!1});A.clearGroups();let P=A.attributes.uv;for(let C=0;C<P.count;C++)P.setXY(C,...wc("collerette",.5,.5));A.translate(0,0,g-.0016);let U=C=>C.index?C.toNonIndexed():C,H=Ln([U(A)]);for(let C of[-1,1])for(let N of[1,-1]){let B=m-(N<0?.0016:0),k=[[C*B,S,g],[C*B,S,-g],[C*B,_-.012,-g],[C*B,_-T,g]];p.poly(C*N>0?k:k.slice().reverse(),"collerette",y)}return{corps:h,couvercle:d,collerette:Ln([H,U(p.fin())]),charniere:[0,a,-s],lignes:{yf:o,yb:a,creux:M}}}var Yy={bleu:[0,.655],violet:[.022,.735]},Zy={bleu:"#0075c9",violet:"#af37af"},$y=(i,e)=>e&&Zy[i]||Sp[i];function Ap(i,e){let t=i==="rouge"&&!matchMedia("(pointer:coarse)").matches?1:.5,n=En(Vs*t,Vs*t),r=n.getContext("2d");r.scale(t,t),r.imageSmoothingQuality="high";let s=$y(i,e),o="#0d0b0c",a=(x,m,g,_,M)=>{r.fillStyle=M,r.fillRect(x,m,g,_)};a(0,0,Vs,Vs,s);let l=(x,m)=>{let[g,_,M,v]=ea[x];r.save(),r.translate(g,_),r.beginPath(),r.rect(0,0,M,v),r.clip(),a(0,0,M,v,s),m?.(M,v),r.restore()};function c(x,m,g,_,M,v=.3){if(r.save(),r.beginPath(),r.rect(x,m,g,_),r.clip(),i==="rouge"||!e){let T=Hn("portrait"),S=g*T.height/T.width;r.drawImage(T,x,m+M-S*.23,g,S)}else{let[T,S]=Yy[i],y=(S-T)*e.height,b=g*y/e.width;r.drawImage(e,0,T*e.height,e.width,y,x,m+Math.min(0,(_-b)*v),g,b)}r.restore()}function u(x,m,g,_,M){a(x,m,g,_,o),a(x+M,m+M,g-2*M,_-2*M,fn);let v=Math.min((g-2*M)*.88,(_-2*M)*.86*2);r.drawImage(Hn("lettres"+Mn),x+(g-v)/2,m+(_-v/2)/2,v,v/2)}let f=Hn("cartouche"),h=Hn("cartouche-bout"),d=.4455;l("face",(x,m)=>{f?r.drawImage(f,0,0,x,m):(c(0,0,x*d,m,20),u(x*d,0,x*(1-d),m,26)),i!=="rouge"&&e&&(a(0,0,x*d,m,s),c(0,0,x*d,m,0,.22))}),l("bout",(x,m)=>{h?r.drawImage(h,0,0,x,m):(c(0,0,x,m*.63,16),u(0,m*.63,x,m*.37,12)),i!=="rouge"&&e&&(a(0,0,x,m*.63,s),c(0,0,x,m*.63,0,.3))}),l("dessus",(x,m)=>{let g=x*.272,_=m*.76;if(f?(a((x-g)/2,(m-_)/2,g,_,o),r.drawImage(f,f.width*.4635,f.height*.045,f.width*.522,f.height*.91,(x-g)/2+9,(m-_)/2+9,g-18,_-18)):u((x-g)/2,(m-_)/2,g,_,9),i==="rouge"){let M=Hn("portrait"),v=x*.375,T=v*M.height/M.width;r.save(),r.beginPath(),r.rect(0,m-36,x*d,36),r.clip(),r.drawImage(M,x*.055,m-36-T*.188,v,T),r.restore()}}),l("uniEtui"),l("uni"),l("paquet",(x,m)=>{i!=="rouge"&&e?r.drawImage(e,0,e.height*.045,e.width,e.height*.955,0,0,x,m):Tc(r,0,0,x,m);let g=m*(1-ta.devant);a(0,g-1.4,x,2.2,"#0009"),a(0,g+.8,x,1.4,"#ffffff3d")});for(let[x,m]of[["droite",["Une seule baddie","peut mener \xE0 une","addiction s\xE9v\xE8re"]],["gauche",["Fr\xE9quenter une baddie","peut d\xE9clencher une","calvitie pr\xE9coce"]]])l(x,(g,_)=>{let M=_*.7;a(0,M,g,_-M,o),a(8,M+13,g-16,_-M-26,"#f8f6f0"),r.save(),r.translate(g/2,M+(_-M)/2),r.rotate(-Math.PI/2),r.fillStyle=o,r.textAlign="center",r.textBaseline="middle",r.font="700 45px BK",m.forEach((S,y)=>r.fillText(S,0,(y-1)*51,_-M-50)),r.restore(),r.strokeStyle="#0008",r.lineWidth=2,r.beginPath();let v=_*(1-ta.devant),T=_*(1-ta.dos);x==="droite"?(r.moveTo(0,v),r.lineTo(g,T)):(r.moveTo(0,T),r.lineTo(g,v)),r.stroke()});l("fond",(x,m)=>{a(0,0,x,m,o),r.fillStyle="#fff",r.textAlign="center",r.font="700 47px BK",r.fillText("World Kultur\u2122",x*.32,74),r.font="700 34px BK",r.fillText("x",x*.32,112),r.font="700 45px BK",r.fillText("oSe",x*.32,158);let g=Hn("couronne");if(g){let _=En(g.width,g.height),M=_.getContext("2d");M.drawImage(g,0,0),M.globalCompositeOperation="source-in",M.fillStyle=Sp.rouge,M.fillRect(0,0,_.width,_.height);let v=m*.7;r.drawImage(_,x*.72,m*.15,v*g.width/g.height,v)}});{let[x,m,g,_]=ea.interieur;a(x,m,g,_,"#ece6da")}{let[x,m,g,_]=ea.collerette;a(x,m,g,_,i==="rouge"?"#c40a0d":s)}r.globalAlpha=.24;for(let x of["paquet","droite","gauche","uni","fond"]){let[m,g,_,M]=ea[x];r.strokeStyle="#fff",r.lineWidth=2.2,r.strokeRect(m+2,g+2,_-4,M-4)}r.globalAlpha=1;let p=dc(n,{aniso:8});return new At({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.16,roughness:.42,metalness:0,envMapIntensity:.7})}function Rp(){let t=En(1024,256),n=t.getContext("2d");n.fillStyle="#f3c91a",n.fillRect(0,0,1024,256),n.fillStyle="#100e0f",n.save(),n.beginPath(),n.rect(0,0,1024,256),n.clip();for(let s of[0,222])for(let o=-60;o<1084;o+=64)n.beginPath(),n.moveTo(o,s+34),n.lineTo(o+32,s+34),n.lineTo(o+66,s),n.lineTo(o+34,s),n.fill();n.restore(),n.font="700 176px BK",n.textAlign="center",n.textBaseline="middle";for(let s of[1024*.25,1024*.75])n.fillText("SOON",s,256/2+6,430);let r=dc(t,{aniso:8});return r.wrapS=wn,new At({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.2,roughness:.5,side:bt})}var fi={r:.036,h:.15};function Ac(i=16){let{r:e,h:t}=fi,n=u=>u*t,r=new Qt([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([u,f])=>new Me(u,n(f))),i),s=r.attributes.uv,o=r.attributes.position;for(let u=0;u<s.count;u++)s.setXY(u,s.getX(u),Nt.clamp((o.getY(u)/t-.045)/.9,0,1));let a=u=>new Qt(u.map(([f,h])=>new Me(f,n(h))),i),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:r,metal:Ln([l,c])}}var Cp=i=>{let e=pp(i);return new At({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var Hs=Math.PI/2,Zi=Nt.smoothstep;function Ai(i,e=0,t=0,n=0){let r=new ct;return r.position.set(e,t,n),i.add(r),r}function ei(i,e,t,n=0,r=0,s=0){let o=new ot(e,t);return o.position.set(n,r,s),i.add(o),o}var Zr=(i,e=.65,t=0,n={})=>new At({color:i,roughness:e,metalness:t,...n}),Rc;function Ky(){if(Rc)return Rc;let i=345,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let s=0;s<n.length;s++)n[s]=238+17*e();for(let s=0;s<16384;s++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let r=new vn(n,t,t,Fs);return r.generateMipmaps=!0,r.minFilter=an,r.magFilter=Pt,r.wrapS=r.wrapT=wn,r.needsUpdate=!0,Rc=Zr(16777215,.82,.018,{vertexColors:!0,bumpMap:r,bumpScale:.0026,side:bt}),Rc}function wh(i){let e=[];function t(s,o,a=0){let l=new Ze(o),c=s.attributes.position,u=s.attributes.uv,f=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-u.getY(h));f[3*h]=d*l.r,f[3*h+1]=d*l.g,f[3*h+2]=d*l.b}s.setAttribute("color",new xt(f,3)),e.push(s)}function n(s,o,a,l,c,u,f,h=0,d=0,p=0,x=0){let m=new Zt(l,c,u);m.rotateX(d),m.rotateY(p),m.rotateZ(x),m.translate(s,o,a),t(m,f,h)}function r(){ei(i,Ln(e),Ky())}return{ajouterPli:t,panneau:n,terminer:r}}var qr;function Eh(i){qr??=Ep();let e=new ct,{l:t,h:n,p:r}=Wn,[s,o,a]=qr.charniere;ei(e,qr.corps,i.mat),ei(e,qr.collerette,i.mat);let l=Ai(e,s,o,a);ei(l,qr.couvercle,i.mat);let c=wh(e);c.panneau(0,o,a+4e-4,t-.006,.0024,.0012,15986146,.1),c.terminer();let u=ei(e,new yt(t-.012,r-.012).rotateX(-Hs),Zr(1774098,.95),0,qr.lignes.yf-n*.3,0);u.name="fond";let f=Ai(e,0,qr.lignes.creux-.012,0);return{root:e,largeur:t,hauteur:n,ancrage:f,animer(h){l.rotation.x=-1.93*Zi(h,0,.88)+.07*Zi(h,.87,1)}}}var Th;function Ip(i){Th??=Ec();let e=new ct,{l:t,h:n,p:r}=nn,s=r/2,o=n/2,a=Ai(e),l=Ai(e);ei(a,Th.fourreau,i.mat),ei(l,Th.bout,i.mat);let c=wh(a),u=wh(l),f=13286823,h=15327697;for(let _ of[-1,1]){c.panneau(0,0,_*(s-.0013),t-9e-4,n-.001,.0018,f,.56),c.panneau(0,_*(o-.0013),0,t-9e-4,.0018,r-.0044,f,.6),u.panneau(0,-.006,_*(s-.0052),.354,.096,.0034,h,.21),u.panneau(0,.0424,_*(s-.006),.353,.0022,.0046,16183260);for(let M of[-.169,.169])u.panneau(M,-.007,_*(s-.0073),.012,.09,.0011,13813685,.32)}u.panneau(0,-o+.0045,0,.357,.0045,r-.01,13682871),u.panneau(-.174,-.006,0,.004,.096,r-.012,12827042,.36),u.panneau(.179,0,0,.005,n-.006,r-.006,15195594,.22);let d=r-.016,p=new yt(.349,d+.05,70,22),x=p.attributes.position;for(let _=0;_<x.count;_++){let M=x.getX(_),v=-x.getY(_),T=Math.abs(v),S=d/2,y=Math.sign(v)*Math.min(T,S),b=Math.max(0,T-S),R=.0016*Math.sin(171*M+63*v)+.0011*Math.sin(365*M-165*v)+9e-4*Math.sin(97*M+240*v);x.setXYZ(_,M,-o+.0085+b*1.5+R*(b>0?.5:1)+.004*Math.max(0,Math.abs(M)-.155)*30,y*(1-.05*b*20)+(b>0?-Math.sign(v)*(.0014+Math.abs(R)):0))}p.computeVertexNormals(),ei(l,p,Zr(1512730,.62,.02,{side:bt,envMapIntensity:.8})),c.terminer(),u.terminer();let m=Ai(l,-.022,-.004,0),g=Eh(i).root;return g.name="cadeau",e.add(g),{root:e,largeur:t,hauteur:n,ancrage:m,cadeau:g,tiroir:l,animer(_){let M=Zi(_,0,1);a.position.x=-.182*M,l.position.x=.166*M}}}function Jy(i,e,t){let n=new Vi(i,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-Hs),n}function na(i,e=80){return new Qt(i.map(([t,n])=>new Me(.001*t,.001*n)),e)}function gr(i,e,t){return new un(i*.001,e*.001,7,80).rotateX(-Hs).translate(0,t*.001,0)}function xr(i,e,...t){let n=Ln(t);n.clearGroups(),ei(i,n,e)}function jy(){let i=new Fn;i.moveTo(-.0038,6e-4),i.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),i.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),i.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),i.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),i.closePath();let e=new Mi;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new Mi;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),i.holes.push(e,t),Jy(i,74e-5,39e-5)}function Yr(i,e,t,n,r,s=24){return new cn(.001*i,.001*i,.001*e,s).rotateZ(Hs).translate(.001*t,.001*n,.001*r)}function Pp(i){let e=new ct,t=Ac(80),n=-fi.h/2,r=fi.h*.955+n,s=Zr(12172997,.37,.67),o=Zr(15000806,.23,.69),a=Zr(4737361,.37,.62);ei(e,t.corps,i.mat,0,n,0).rotation.y=-Hs;let l=na([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=na([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),u=na([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),f=u.attributes.position,h=[];for(let T=0;T<f.count;T++){let S=.032+.37*Zi(f.getY(T),.029,.07);h.push(.85*S,.93*S,S)}u.setAttribute("color",new We(h,3)),ei(e,u,Zr(10921901,.53,.42,{vertexColors:!0})),xr(e,s,c,l),xr(e,o,gr(29.72,.14,71.98),gr(27.91,.09,73.46)),xr(e,a,gr(29.64,.15,70.26),gr(25.97,.265,69.87));let d=Ai(e);d.rotation.y=-.94,xr(d,o,Yr(.89,9,0,73.78,-27.58),Yr(1.13,2,-3.45,73.78,-27.58),Yr(1.13,2,3.45,73.78,-27.58));let p=Ai(d,0,.07378,-.02758),x=Ai(p,0,-.00285,.02758),m=new Zt(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);xr(p,s,m,Yr(1.08,4.76,0,0,0));let g=na([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);xr(x,s,g),xr(x,o,gr(25.41,.2,-.01),gr(20.64,.09,.13),gr(15.82,.14,-.59),gr(13.13,.14,-.59),na([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),Yr(.97,7.53,0,1.59,15.9));let _=Ai(x,0,.00159,.0159);ei(_,jy(),o);let M=new un(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-Hs).translate(0,77e-5,-.0169);xr(_,s,M,Yr(1.08,1.72,-2.61,0,0),Yr(1.08,1.72,2.61,0,0));let v=Ai(e,0,r,0);return{root:e,largeur:fi.r*2,hauteur:fi.h,ancrage:v,animer(T){_.rotation.x=1.025*Zi(T,0,.264)-.936*Zi(T,.31,.89),p.rotation.x=-.088*Zi(T,.115,.22)-2.483*Zi(T,.205,.917)+.062*Zi(T,.905,1)}}}var{smoothstep:Lp,lerp:Ws}=Nt,Qy={pack:Eh,case:Ip,can:Pp};function ia(i,e){let t=new _i,n=new Bt(42,1,.012,70);t.environment=i.scene.environment,t.environmentIntensity=.49,t.add(new bi(16775927,13751520,.74));for(let[b,R,A,P]of[[3,3.1,5.2,1.72],[-3,1,2,.6],[-2,3,-2,1.75]]){let U=new lr(16776699,P);U.position.set(b,R,A),t.add(U)}let r=new ct;t.add(r);let s=new Map,o=new Map,a=new Map,l,c,u,f,h=null,d=null,p=b=>b.type==="mur"||b.type==="chips",x=new ct,m=new D,g=new wt,_=new D,M=new wt,v=new Yt,T=b=>{let R=b.produit.modele||b.produit.id;return R==="stickers"||R==="chips"?R:R+(b.type==="mur"?"/cintre":"/porte")};async function S(b){let[R,A]=b.split("/"),P=await dr(R,A);o.set(b,{m:P,pli:_h(P)})}let y={scene:t,camera:n,voile:0,neuf:!1,foyer:new D(.35,.5,1.7),haute(b){let R=T(b);return a.has(R)||a.set(R,(R==="stickers"?gp().then(A=>{h=A}):R==="chips"?yp().then(A=>{d=A,o.set(R,A)}):S(R)).then(()=>{y.neuf=!0}).catch(()=>a.delete(R))),a.get(R)},installer(b){l=b;let R=b.type+"/"+b.style+"/"+b.code;if(c=null,r.position.set(0,0,0),r.scale.setScalar(1),r.quaternion.identity(),p(b)||(s.has(R)||s.set(R,Qy[b.type](b,i)),c=s.get(R),r.add(c.root)),b.type==="pack"){f=null,u=h?.groupe||x,u.visible=!0,r.add(u),y.cadrer();return}if(b.type==="chips"){({m:u,pli:f}=d||{m:x,pli:{taille:new D(1,1,1),preparer(){}}}),d?.concept(0,0),r.add(u),y.cadrer();return}let A=T(b);if(!o.has(A)&&!o.has(b.modele)){let P=b.modele.clone();P.position.set(0,0,0),P.rotation.set(0,0,0),P.scale.setScalar(1),P.traverse(U=>{U.isMesh&&(U.material=i.portant.matieres[b.produit.modele])}),o.set(b.modele,{m:P,pli:_h(P)})}({m:u,pli:f}=o.get(A)||o.get(b.modele)),r.add(u),y.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let b=new tt().multiplyMatrices(e.matrixWorldInverse,l.matrice);l.type==="can"&&b.multiply(new tt().makeRotationY(Math.PI*.5)),b.decompose(m,g,_)},rendre({vol:b,geste:R,angle:A,tilt:P,zone:U,sansBoite:H=0,rangs:C,lecture:N=0,concept:B=0,secousse:k=0,modele:Z=null,pose:O=null}){let $=2*Math.tan(e.fov*Math.PI/360),W=(U.x+U.width*.5)/innerWidth-.5,ee=.5-(U.y+U.height*.5)/innerHeight,pe=Lp(b,0,1),j=(O||l.produit.pose)==="dos",ie=Ws($,.43,pe),ye=ie*n.aspect,te=ie*U.height/innerHeight,re=ye*U.width/innerWidth;n.fov=Math.atan(ie*.5)*360/Math.PI,n.updateProjectionMatrix();let fe=Math.max(.01,-m.z)*$/ie;if(y.voile=pe*.995,y.foyer.set(W+.5,ee+.5,n.aspect),p(l)){l.type==="chips"&&d&&u!==d.m&&(r.remove(u),{m:u,pli:f}=d,r.add(u)),l.type==="chips"&&d?.concept(B,performance.now()/1e3);let ue=Math.min(te*(U.width<U.height?.71:.758)/f.taille.y,re*.839/f.taille.x);if(u.visible=!0,f.preparer(1,j,!1),u.position.set(Ws(m.x/fe,W*ye,pe),Ws(m.y/fe,ee*ie+.035*te,pe)+.042*ie*Math.sin(pe*Math.PI),-1),u.scale.setScalar(Ws(_.x/fe,ue,pe)*(1+N*.72)*(1-k*.025)),N){let Ie=ue*1.72*N;u.position.x+=.118*Ie,u.position.y-=.165*Ie}M.setFromEuler(v.set(-.04+P,(j?Math.PI:0)+A,k*.07*Math.sin(performance.now()*.045),"YXZ")),u.quaternion.copy(g).slerp(M,pe);return}if(l.type==="pack"&&h&&u!==h.groupe&&(r.remove(u),u=h.groupe,u.visible=!0,r.add(u)),R<.2&&l.type!=="pack"){let ue=T(l);o.has(ue)&&u!==o.get(ue).m&&(r.remove(u),{m:u,pli:f}=o.get(ue),r.add(u))}if(l.type==="case"&&Z&&R>=.2){let ue=Z+"/porte";a.has(ue)||a.set(ue,S(ue).then(()=>{y.neuf=!0}).catch(()=>a.delete(ue))),o.has(ue)&&u!==o.get(ue).m&&(r.remove(u),{m:u,pli:f}=o.get(ue),r.add(u))}let ce=Math.min(re*.972,te*.915);if(r.position.set(W*ye,ee*ie+.022*te,-1),r.scale.setScalar(ce),r.quaternion.identity(),c.root.visible=H<1,l.type!=="pack"?hp({objet:c,type:l.type,piece:u,pli:f,dos:j,t:R,angle:A,tilt:P,profondeur:ce}):h&&up({objet:c,stickers:h.liste,rangs:C,t:R,angle:A,tilt:P,profondeur:ce}),H>0){let ue=Lp(H,0,1);c.root.scale.multiplyScalar(Math.max(.001,1-ue)),c.root.position.y-=ue*.068,u.position.x*=1-ue,u.position.y=Ws(u.position.y,.021,ue),u.scale.lerp(_.clone().setScalar(.782*(1-u.position.z*ce)/Math.max(f.taille.x,f.taille.y)),ue)}if(pe<1){let ue=c.root,Ie=_.x/fe/ue.scale.x;M.copy(ue.quaternion).invert().premultiply(g);let ke=m.clone().divideScalar(fe);ke.z=-1,ke.sub(ue.position.clone().multiplyScalar(Ie).applyQuaternion(M)),r.quaternion.slerp(M,1-pe),r.position.lerp(ke,1-pe),r.position.y+=Math.sin(Math.PI*pe)*.047*ie,r.scale.setScalar(Ws(Ie,ce,pe))}},preparer(){u.visible=!0;for(let b of h?.liste||[])b.visible=!0},textures(){let b=new Set;return r.traverse(R=>{for(let A of Object.values(R.material||{}))A?.isTexture&&b.add(A)}),b},ranger(){l&&(c&&r.remove(c.root),r.remove(u),l=null,y.voile=0)}};return y}function Dp(i){let e=new ct;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new ot(new Ao(o-a,o,48),new jt({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),r=t(.094,.012,16773598),s=0;return e.visible=!1,i.add(e),{placer(o,a){s=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}s+=o;let l=s*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,r.material.opacity=.88}}}var e1=new Ur(-1,1,1,-1,0,1),Ah=class extends st{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},t1=new Ah,Cc=class{constructor(e){this._mesh=new ot(t1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function Np(i,e,t,n){let r=new Jt(1,1,{type:Vt,samples:n?0:2}),s=()=>new Jt(1,1,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),o=s(),a=s(),l=s(),c=s(),u=new Cc(null),f={value:new Me},h={value:1},d=(S,y)=>new Dt({uniforms:S,fragmentShader:y,depthTest:!1,depthWrite:!1,blending:Hi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:r.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),x=d({src:{value:null},stepUV:{value:new Me}},`
  uniform sampler2D src;uniform vec2 stepUV;varying vec2 v;
  void main(){
   vec2 s=stepUV;
   vec3 c=texture2D(src,v).rgb*.25;
   c+=(texture2D(src,v+s).rgb+texture2D(src,v-s).rgb
      +texture2D(src,v+vec2(s.x,-s.y)).rgb+texture2D(src,v+vec2(-s.x,s.y)).rgb)*.1875;
   gl_FragColor=vec4(c,1.);
  }`),m=d({src:{value:r.texture},soft:{value:a.texture},halo:{value:c.texture},pixel:f,reveal:h},`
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
  }`),g=null,_=0,M=d({src:{value:null},intensite:{value:0},foyer:{value:new D(.35,.5,1.7)}},`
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
  }`);function v(S,y){u.material=S,i.setRenderTarget(y),u.render(i)}function T(S,y,b,R){x.uniforms.src.value=S.texture,x.uniforms.stepUV.value.set(b/S.width,R/S.height),v(x,y)}return{target:r,reveal:h,setSize(S,y){r.setSize(S,y),f.value.set(1/S,1/y);for(let[b,R]of[[o,2],[a,4],[l,8],[c,8]])b.setSize(Math.ceil(S/R),Math.ceil(y/R))},render(S=null,y=!1){if(S){if(_&&(clearTimeout(_),_=0),!g||y){g||(g=new Jt(1,1,{type:Vt}));let A=Math.min(1,1280/r.width,1080/r.height);g.setSize(Math.round(r.width*A),Math.round(r.height*A)),i.setRenderTarget(g),i.render(e,t),M.uniforms.src.value=g.texture}M.uniforms.intensite.value=S.voile,S.foyer&&M.uniforms.foyer.value.copy(S.foyer),v(M,r);let R=i.autoClear;i.autoClear=!1,i.clearDepth(),i.render(S.scene,S.camera),i.autoClear=R}else g&&!_&&(_=setTimeout(()=>{g.dispose(),g=null,M.uniforms.src.value=null,_=0},5500)),i.setRenderTarget(r),i.render(e,t);let b=i.autoClear;i.autoClear=!1,v(p,o),T(o,a,1.17,1.05),T(a,l,1.65,1.25),T(l,c,1.75,1.35),v(m,null),i.autoClear=b}}}function Up(i){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,r={x:1,y:1,gain:1,bords:!i.matches},s=0,o=0;try{let u=JSON.parse(localStorage.getItem(t));if(u){for(let f of["x","y"])u[f]===-1&&(r[f]=-1);u.gain>=.5&&u.gain<=1.8&&(r.gain=Number(u.gain)),typeof u.bords=="boolean"&&(r.bords=u.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(r))}catch{}},l=(u,f)=>{let h=Math.max(0,Math.min(1,(Math.abs(u)-f)/(1-f)));return Math.sign(u)*h*h*(3-2*h)},c=()=>{s=o=0,n=0};return{stop:c,parametres:()=>({...r}),modifier(u){c(),Object.assign(r,u),a()},glisser(u,f,h,d){let p=u.pointerType==="touch",x=r.gain*(u.buttons===2?-1:1),m=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*f*m*(p?r.x:1),x*h*m*(p?r.y:1)]},avancer(u,f,h){if(!f||!r.bords){c();return}let d=-l(2*f.x/innerWidth-1,.705)*1.76,p=-l(2*f.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-u*13);s+=(d-s)*x,o+=(p-o)*x,h(s*u*r.gain,o*u*r.gain)}}}var n1={pack:[Wn.l,Wn.h,Wn.p],can:[fi.r*2,fi.h,fi.r*2],case:[nn.l,nn.h,nn.p],chips:[.66,1.01,.18]},i1=new D,$r=new D,Ic=new si,Pc=new D,r1={id:"stickers",pose:"face"};async function Fp({serie:i,produits:e,espace:t,models:n}){let r=v=>!window.editionsDisponibles||window.editionsDisponibles.includes(v),s=[],o=new Map,a=wp(),l={},c={},u=await Promise.all(Object.entries(window.BKportraits||{}).map(async([v,T])=>{let S=new Image;return S.src=T,await S.decode(),[v,S]}));for(let[v,T]of u){let S=new Lt(T);S.colorSpace=_t,S.needsUpdate=!0,S.anisotropy=4,l[v]=S}for(let v of["rouge","bleu","violet"])c[v]=Ap(v,l[v]?.image);let f=c.rouge,h=Tp();function d(v,T,S,y="rouge"){let b=v.replace(/[0-9]+$/,""),R=Number(v.slice(b.length)),A=(b==="can"?t.canettes:t.comptoir)[R],P=T[0].clone();b==="can"&&P.multiply(new tt().makeTranslation(0,fi.h/2,0));let U=n1[b],H=b==="pack",C=b==="chips",N={uid:v+"-"+s.length,code:v,type:b,style:y,mat:S,matrices:T,matrice:P,produit:H?r1:C?xp:e[A],modele:H||C?null:n[A],disponible:r(y),inv:P.clone().invert(),centre:new D().setFromMatrixPosition(P),box:new It().setFromCenterAndSize(i1,new D(...U))};return s.push(N),o.has(v)||o.set(v,[]),o.get(v).push(N),N}function p(v,T,S,y,b,R,A,P="rouge"){let U=c[P]||f;return d(T,[i(v,a,U,S,y,b,R,R,R,0,A)],U,P)}function x(v,T,S="rouge",y=null){let b=c[S]||f;return d("case"+T,[i(v,h,y||b,0,0,0)],b,S)}function m(v,T,S,y,b){let R=null,A=1/0,P=null,U=1/0;for(let H of o.get(v)||[]){if(!H.disponible||b&&H.style!==b)continue;$r.copy(H.centre).project(S);let C=(($r.x-y.x)*S.aspect)**2+($r.y-y.y)**2;if($r.z>=-1&&$r.z<=1&&C<A&&Math.abs($r.x)<=1&&Math.abs($r.y)<=1&&(R=H,A=C),Ic.copy(T).applyMatrix4(H.inv),Ic.intersectBox(H.box,Pc)){let N=Pc.applyMatrix4(H.matrice).distanceToSquared(T.origin);N<U&&(U=N,P=H)}}return P||R}function g(v,T){let S=1/0,y=null;for(let b of o.get(v)||[]){if(Ic.copy(T).applyMatrix4(b.inv),!Ic.intersectBox(b.box,Pc))continue;let R=Pc.applyMatrix4(b.matrice).distanceToSquared(T.origin);R<S&&(S=R,y=b)}return!!y&&!y.disponible}let _=new D;function M(v,T,S){let y=e.findIndex(P=>P.id===v);if(y<0)return null;let b=(t.expositions||[]).filter(P=>P.id===v&&P.modele.visible).sort((P,U)=>T?P.modele.getWorldPosition(_).distanceTo(T)-U.modele.getWorldPosition(_).distanceTo(T):0),R=(b.find(P=>P.cle===S)||b[0])?.modele||n[y];R.updateWorldMatrix(!0,!1);let A=R.matrixWorld.clone();return{uid:"mur-"+v,type:"mur",style:"gen\xE8ve",modele:R,matrice:A,produit:e[y],centre:new D().setFromMatrixPosition(A)}}return{units:s,portraits:l,variantes:c,paquet:p,etui:x,ajouter:d,chercher:m,indisponible:g,pack:f,simple:a,portant:M}}async function s1(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i.src):Uint8Array.from(atob(i.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),r=Uint16Array.from({length:256},(l,c)=>ho.toHalfFloat((c/255)**2*6)),s=0;function o(l){let c=[];for(let u=0;u<6;u++){let f=new Uint16Array(l*l*4);for(let h=0;h<f.length;h+=4)f[h]=r[n[s++]],f[h+1]=r[n[s++]],f[h+2]=r[n[s++]],f[h+3]=15360;c.push(new vn(f,l,l,In,Vt))}return c}let a=new Rr(o(i.w));a.type=Vt,a.format=In,a.minFilter=an,a.magFilter=Pt,a.generateMipmaps=!1;for(let l=1;l<i.count;l++)a.mipmaps.push({image:o(i.w>>l)});if(s!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function Bp(i,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await s1(window.BKenv)}catch(a){console.warn(a.message)}let n=new Vr(128,{type:Vt}),r=new cr(.08,26,n);t.mesh.visible=!1,t.autres.forEach(a=>a.visible=!1),r.position.set(0,1.52,-5.3),r.update(i,e),t.mesh.visible=!0,t.autres.forEach(a=>a.visible=!0);let s=new fr(i),o=s.fromCubemap(n.texture);if(s.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=i.getContext(),u="",f=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),m=new Uint8Array(p*p*3);i.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let g=0,_=0;g<x.length;g+=4,_+=3)for(let M=0;M<3;M++)m[_+M]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[g+M])/6)));for(let g=0;g<m.length;g+=16384)u+=String.fromCharCode(...m.subarray(g,g+16384));f+=m.length}i.setRenderTarget(null),window.sondePrete={w:a,count:l,size:f,src:btoa(u)}}return o.texture}var Rh=Math.PI,Jb=Rh/2,Op=(i,e,t)=>{let n=new st;return n.setAttribute("position",new We(i,3)),t&&n.setAttribute("uv",new We(t,2)),n.setIndex(e),n.computeVertexNormals(),n};function zp(i=33,e=10){let t=[],n=[],r=[];for(let s=0;s<i;s++){let o=2*s/(i-1)-1,a=Math.abs(o),l=.212*o,c=-.012-.052*a**1.45-.004*a**6,u=-.016*a**2,f=.0075+.0115*a**2.2,h=.0125-.002*a;for(let d=0;d<e;d++){let p=2*Rh*d/e;t.push(l,c+h*Math.sin(p),-(u+f*Math.cos(p))),r.push(o*2,d/e*.4)}if(s<i-1)for(let d=0;d<e;d++){let p=s*e+d,x=s*e+(d+1)%e;n.push(p,p+e,x,x,p+e,x+e)}}for(let[s,o]of[[0,1],[(i-1)*e,-1]])for(let a=1;a<e-1;a++)o>0?n.push(s,s+a,s+a+1):n.push(s,s+a+1,s+a);return Op(t,n,r)}var o1=[[.08,.047,.05,.004],[.03,.048,.051,.007],[.004,.058,.055,.01],[-.018,.088,.058,.012],[-.036,.124,.063,.012],[-.06,.15,.07,.01],[-.1,.156,.08,.006],[-.15,.152,.09,.002],[-.205,.146,.095,0],[-.26,.136,.09,.002],[-.32,.124,.083,.004],[-.37,.119,.08,.006],[-.42,.128,.086,.008],[-.48,.146,.097,.01],[-.56,.164,.108,.014],[-.64,.17,.112,.016]];function a1(i,e){let t=[];for(let n=0;n<=(i.length-1)*e;n++){let r=n/e,s=Math.min(Math.floor(r),i.length-2),o=r-s,a=[i[Math.max(s-1,0)],i[s],i[s+1],i[Math.min(s+2,i.length-1)]];t.push(i[0].map((l,c)=>.5*(2*a[1][c]+(a[2][c]-a[0][c])*o+(2*a[0][c]-5*a[1][c]+4*a[2][c]-a[3][c])*o*o+(-a[0][c]+3*a[1][c]-3*a[2][c]+a[3][c])*o**3)))}return t}function kp(i=.003,e=3,t=44){let n=a1(o1,e),r=[],s=[],o=[],a=(p,x,m,g,_=1)=>{for(let M=0;M<t;M++){let v=2*Rh*M/t,T=Math.cos(v),S=Math.sin(v),y=.88,b=(x*_-i)*Math.sign(T)*Math.abs(T)**y,R=g-(m*_-i)*Math.sign(S)*Math.abs(S)**y;if(S>0){let A=0;for(let P of[-.068,.068]){let U=(p+.188)/(p>-.188?.05:.04);A+=Math.exp(-(((b-P)/.05)**2)-U*U)}R-=.04*A*Math.min(1,S*2.2)}r.push(b,p,-R),o.push(M/t*3,p*3)}};for(let[p,x,m,g]of n)a(p,x,m,g);let[l,c,u,f]=n.at(-1);a(l-.012,c,u,f,.965),a(l-.018,c,u,f,.86);let h=n.length+2;for(let p=0;p<h-1;p++)for(let x=0;x<t;x++){let m=p*t+x,g=p*t+(x+1)%t;s.push(m,m+t,g,g,m+t,g+t)}let d=r.length/3;r.push(0,l-.018,-f),o.push(0,0);for(let p=0;p<t;p++)s.push(d,(h-1)*t+(p+1)%t,(h-1)*t+p);return Op(r,s,o)}function Gp(i,e){let t=new D,n=new D,r=new D,s=!1,o=0,a=0,l=new Map(i.actifs.map(f=>[f.id,f])),c=matchMedia("(prefers-reduced-motion: reduce)");return{get nombre(){return i.actifs.length},pousser:(f,h=0,d=0,p=0)=>{let x=l.get(f)||i.actifs.find(g=>g.id.startsWith(f+"@"));if(!x||c.matches)return;let m=x.etat;m[1]+=h,m[3]+=d,m[5]+=p,o=1},etat:()=>i.actifs.map(f=>[f.id,...f.etat].map(h=>typeof h=="number"?+h.toFixed(4):h)),charger:()=>Promise.resolve(i.actifs.length),avancer(f,h,d,p){let x=p?0:1;o+=(x-o)*Math.min(1,f*3),a+=f,d.getWorldPosition(t);let m=s?n.subVectors(t,n).divideScalar(Math.max(f,.001)):n.set(0,0,0),g=m.x,_=m.z,M=Math.hypot(g,_);n.copy(t),s=!0;for(let v of i.actifs){let T=v.etat,S=Math.min(6,Math.ceil(f/.012)),y=f/S;v.g.getWorldPosition(r);let b=Math.hypot(r.x-t.x,r.z-t.z),R=Math.max(0,1-b/2.1)**2,A=(M>4?0:1)*(v.face?.6:1),P=x*(.1*Math.sin(h*.43+v.phase)*Math.sin(h*.19+v.phase*2)+.05*Math.sin(h*1.13+v.phase*3)),U=A*R*_*1.7,H=A*R*(g*1.2+Math.abs(_)*.5)+P*.35,C=A*R*_*3.4+P*1.1;for(let B=0;B<S;B++)T[1]+=y*(U-21*T[0]-1.5*T[1]),T[0]+=y*T[1],T[3]+=y*(H-19*T[2]-1.7*T[3]),T[2]+=y*T[3],T[5]+=y*(C-5.2*T[4]-1.05*T[5]),T[4]+=y*T[5],T[7]+=y*(-(T[6]+T[0]*.3)*62-T[7]*4.6),T[6]+=y*T[7],T[9]+=y*(-(T[8]+T[2]*.34)*54-T[9]*4.2),T[8]+=y*T[9];let N=(B,k)=>k*Math.tanh(B/k);v.buste?v.g.rotation.y=v.axe+N(T[4]*.1,.05):v.g.rotation.set(N(-T[2],.22),v.axe+N(T[4],.42),N(T[0],.2),"YXZ"),v.retard.value.set(N(T[6]*(v.buste?.35:.9),.09),N(T[8]*(v.buste?.5:1),.1),N(-T[5]*(v.buste?.03:.085),.22),N(T[9]*.02+P*.012,.014))}}}}var Vp=Math.PI,l1=Vp/2;async function Hp(i,e){let{groupe:t,mesh:n,std:r,cible:s,rond:o,sphere:a,scene:l}=i,c=r(1184019,.38,.15),u=r(10132640,.25,.9),f=r(1315351,.62,.06,{envMapIntensity:.7}),h=zp(),d=new oi([[-.019,.15,0],[-.0215,.166,0],[-.012,.183,0],[.004,.1865,0],[.0185,.177,0],[.0215,.16,0],[.012,.143,0],[.001,.128,0],[0,.1,0],[0,.012,0]].map(M=>new D(...M))),p=new Si(d,34,.0022,7,!1),x=.1865-.0022,m=[],g=[],_={};for(let[M,v]of e.entries()){let T=v.k||1.16,S=await dr(v.id,"mur");S.scale.setScalar(T);let y=S.children[0],b=y.geometry.userData.tete,[R,A,P]=b.centre,U=pc(v.id)==="deb";_[v.id]??=await Yo(v.id);let H=ks(v.id,(await Yo(v.id)).map),C={value:new gt},N=H.onBeforeCompile;H.customProgramCacheKey=()=>"coton17-pend-"+v.id,H.onBeforeCompile=(W,ee)=>{N(W,ee),W.uniforms.retard=C,W.vertexShader=`uniform vec4 retard;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    {float ch=clamp((${(b.taille[1]/2-.05).toFixed(4)}-position.y)/${b.taille[1].toFixed(4)},0.,1.),c2=ch*ch;
     float bras=smoothstep(.17,.30,abs(position.x));
     transformed.x+=retard.x*c2;transformed.z+=retard.y*(c2+bras*.35)+retard.w*sin(position.x*9.+ch*5.)*c2;
     float a=retard.z*c2,co=cos(a),si=sin(a);transformed.xz=mat2(co,-si,si,co)*transformed.xz;}`)},y.material=H,y.frustumCulled=!0;let B=t(v.x,v.y,v.z,v.ry||0),k=v.id+(v.entree?"@entree":""),Z=new Float32Array(10),O=v.dos?Vp:0;if(U){let W=new ct;W.position.y=-.09,B.add(W),n(W,kp(),f,0,0,0,T,T,T).name="buste",S.position.set(R*T,A*T,P*T),W.add(S);for(let j of[-1,1]){let ie=new ct;ie.position.set(j*.14*T,-.062*T,-.01*T),ie.rotation.z=-j*(l1-.55),W.add(ie),n(ie,a,f,0,0,0,.0445*T,.05*T,.0445*T),n(ie,o,f,0,.02*T,0,.0405*T,.045*T,.0405*T),n(ie,o,c,0,.0445*T,0,.0375*T,.006*T,.0375*T)}n(W,o,c,0,.0885*T,-.006*T,.0485*T,.018*T,.0485*T);let ee=-.66*T,pe=v.sol-v.y+.09;n(W,o,u,0,(ee+pe)/2,-.016*T,.011,ee-pe,.011),n(W,o,c,0,pe+.01,-.016*T,.13,.02,.13),m.push({id:k,g:W,axe:0,retard:C,buste:!0,etat:Z,phase:M*2.1})}else{n(B,o,u,0,v.cable/2,0,.0016,v.cable,.0016),n(B,o,c,0,v.cable-.012,0,.022,.024,.022);let W=new ct;B.add(W);let ee=new ct;ee.position.y=-x*T,ee.rotation.y=O,W.add(ee),n(ee,p,u,0,0,0,T,T,T),n(ee,h,c,0,0,0,T,T,T).name="cintre",S.position.set(R*T,A*T,P*T),ee.add(S),m.push({id:k,g:W,axe:0,retard:C,etat:Z,phase:M*2.1,face:!!v.entree})}let $=s(B,v.id,0,(U?-.26:-.43)*T,0,.74*T,(U?.62:.84)*T,.34,v.nom,v.entree?4.6:7);$.userData.rack=!v.entree,$.userData.expo=k,g.push({id:v.id,cle:k,modele:S})}return{actifs:m,expositions:g,matieres:_}}var Lc=class{constructor(e,t,n){this.rt=new Jt(512,512,{type:Vt,generateMipmaps:!0,minFilter:an,samples:0}),this.cam=new Bt,this.mat4={value:new tt},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new D,this.pose=new wt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.volume=new It(new D(-14,0,-9),new D(14,.004,12)),this.clip=new $n,this.vp=new tt,this.autres=[],this.brancher=r=>{let s=r.onBeforeCompile;r.onBeforeCompile=(o,a)=>{s?.call(r,o,a),o.uniforms.tMiroir={value:this.rt.texture},o.uniforms.mMiroir=this.mat4,o.uniforms.fMiroir=this.force,o.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMiroir=mMiroir*modelMatrix*vec4(position,1.);vSol=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`uniform sampler2D tMiroir;uniform float fMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        { vec2 m=vMiroir.xy/vMiroir.w; vec3 vue=normalize(cameraPosition-vSol); float fr=.046+.42*pow(1.-max(vue.y,0.),3.2);
          float d=clamp(roughnessFactor,.115,.86);
          vec3 n=inverseTransformDirection(normal,viewMatrix);
          vec2 o=n.xz*(.018+d*.047)+vec2(sin(vSol.x*9.+vSol.z*4.),cos(vSol.z*8.-vSol.x*3.))*.00095;
          float L=.63+d*2.83;
          vec2 e=vec2(.00061,.0032+d*.015);
          vec3 r=textureLod(tMiroir,m+o,L).rgb*.38;
          r+=textureLod(tMiroir,m+o+e,L).rgb*.23;
          r+=textureLod(tMiroir,m+o-e,L).rgb*.23;
          r+=textureLod(tMiroir,m+o+2.42*e,L+.5).rgb*.08;
          r+=textureLod(tMiroir,m+o-2.42*e,L+.5).rgb*.08;
          outgoingLight+=min(r,vec3(5.))*fr*(1.09-d*.79)*fMiroir; }
        #include <opaque_fragment>`)}},this.brancher(t),this.mesh=new ot(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,r){if(!this.visible(e))return this.epoque=-1,!1;let s=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(r||s<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&s<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,r){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let s=this.cam;n.updateMatrixWorld(),s.copy(n,!1),s.layers.set(0);let o=new D().setFromMatrixPosition(n.matrixWorld),a=new D(0,0,-1).transformDirection(n.matrixWorld);s.position.set(o.x,-o.y,o.z),s.up.set(0,1,0),s.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),s.updateMatrixWorld(),s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrix.elements[0]*=.925,s.projectionMatrix.elements[5]*=.925;let l=new Tn(new D(0,1,0),-.004).applyMatrix4(s.matrixWorldInverse),c=new gt(l.normal.x,l.normal.y,l.normal.z,l.constant),u=s.projectionMatrix.elements,f=new gt((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),c.multiplyScalar(2/c.dot(f)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,this.trier?.(s,!0);let h=r.map(x=>x.visible);r.forEach(x=>{x.visible=!1}),this.mesh.visible=!1,this.autres.forEach(x=>{x.visible=!1});let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=Kn,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,s),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,this.autres.forEach(x=>{x.visible=!0}),r.forEach((x,m)=>{x.visible=h[m]})}};var c1=(i,e)=>{let t=i.fragmentShader,n=ut.lights_fragment_begin,r=n.indexOf("#if ( NUM_POINT_LIGHTS"),s=n.indexOf("#if defined( RE_IndirectDiffuse )");if(r<0||s<0)throw Error("Nuanceur de lumi\xE8re inattendu");t=t.replace("#include <lights_fragment_begin>",n.slice(0,r)+n.slice(s).replace(/#if \( NUM_HEMI_LIGHTS > 0 \)[\s\S]*?#pragma unroll_loop_end\s*#endif/,"")),t=t.replace("#include <lights_fragment_maps>",ut.lights_fragment_maps.replace("lightMapTexel.rgb * lightMapIntensity","lightMapTexel.rgb*lightMapTexel.rgb*lightMapIntensity").replace("iblIrradiance += getIBLIrradiance( geometryNormal );","")),i.fragmentShader=t};async function u1(){let i=window.BKlumiere,e;return i?e=await new li().loadAsync(i.src):(e=new vn(new Uint8Array([90,90,90,255]),1,1),e.needsUpdate=!0),e.colorSpace=_n,e.channel=1,e.generateMipmaps=!1,e.minFilter=e.magFilter=Pt,{t:e,echelle:i?.echelle||6}}function Ri(i,e){let t=new At({lightMap:i.t,lightMapIntensity:i.echelle*Math.PI,...e});return t.onBeforeCompile=n=>c1(n),t.customProgramCacheKey=()=>"bk-plan",t}function Wp(i,e,t=16777215){let n=fh().find(c=>c.mat==="cartons"),[r,s,o,a]=n.r,l=$o;return new Dt({uniforms:{map:{value:e},planche:{value:i.t},teinte:{value:new Ze(t)},zone:{value:new gt(r/l,1-(s+a)/l,o/l,a/l)},echelle:{value:i.echelle},gain:{value:1}},vertexShader:`varying vec2 u;varying vec3 p,n;varying float g;
   void main(){u=uv;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);p=q.xyz;n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
    g=.93+.12*fract(sin(dot(instanceMatrix[3].xy,vec2(12.98,78.23)))*4375.5);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform sampler2D map,planche;uniform vec4 zone;uniform vec3 teinte;uniform float echelle,gain;varying vec2 u;varying vec3 p,n;varying float g;
   void main(){vec2 l=clamp(vec2((p.x+${Qe.x.toFixed(3)})/${(2*Qe.x).toFixed(3)},p.y/${Qe.mur.toFixed(3)}),vec2(.004),vec2(.996));
    vec3 e=texture2D(planche,zone.xy+l*zone.zw).rgb;e*=e*echelle*g*gain;
    float f=mix(.30,1.,smoothstep(.0,.8,n.z))+max(n.y,0.)*.62;vec3 v=normalize(cameraPosition-p);
    vec3 c=texture2D(map,u).rgb*teinte*e*f+e*.035*pow(clamp(1.-dot(v,n),0.,1.),4.);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})}async function Xp(i,e){let{scene:t,print:n,std:r}=i,s=await u1(),o=fh(),a=(()=>{let M=77;return()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296})(),l=(M,v,T,S,y)=>n(M,v,b=>{b.fillStyle=T,b.fillRect(0,0,M,v);for(let R=0;R<y;R++){let A=a();b.fillStyle=(A>.5?"rgba(255,255,255,":"rgba(0,0,0,")+(S*a()).toFixed(3)+")";let P=1+a()**3*26;b.beginPath(),b.ellipse(a()*M,a()*v,P,P*(.4+a()),a()*3,0,7),b.fill()}}),c=(M,v=1)=>(M.wrapS=M.wrapT=wn,M.repeat.set(v,v),M),u=c(l(512,512,"#f6f6f6",.02,700),.38),f=n(1024,1024,(M,v)=>{M.fillStyle="#8f8b8d",M.fillRect(0,0,v,v);for(let T=0;T<2;T++)for(let S=0;S<2;S++){let y=118+a()*34|0;M.fillStyle=`rgb(${y},${y-3},${y-1})`,M.fillRect(S*512+3,T*512+3,506,506),M.save(),M.beginPath(),M.rect(S*512+3,T*512+3,506,506),M.clip();for(let b=0;b<26;b++){M.strokeStyle="rgba(235,228,226,"+(.02+a()*.1).toFixed(3)+")",M.lineWidth=.6+a()*2,M.beginPath();let R=S*512+a()*512,A=T*512+a()*512;M.moveTo(R,A);for(let P=0;P<7;P++)R+=(a()-.5)*190,A+=(a()-.5)*150,M.lineTo(R,A);M.stroke()}M.restore()}M.strokeStyle="#1c1a1b",M.lineWidth=6,M.strokeRect(0,0,512,512),M.strokeRect(512,512,512,512),M.strokeRect(0,0,1024,1024)});c(f,.42);let h=n(1024,1024,(M,v)=>{M.fillStyle="#262628",M.fillRect(0,0,v,v);let T=6;for(let S=0;S<T;S++)for(let y=-1;y<4;y++){let b=112+a()*78|0;M.fillStyle=`rgb(${b},${b},${b+3})`;let R=(y+S%2*.5)*v/3.5*1.1667,A=S*v/T;M.fillRect(R+3,A+3,v/3-6,v/T-6)}for(let S=0;S<5200;S++)M.fillStyle=a()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.11)",M.fillRect(a()*v,a()*v,1+a()*3,1+a()*3)});c(h,.36);let d=n(512,512,(M,v)=>{M.fillStyle="#8c8c8c",M.fillRect(0,0,v,v);for(let T=0;T<70;T++){let S=20+a()*74,y=a()*v,b=a()*v;for(let R of[-v,0,v])for(let A of[-v,0,v]){let P=M.createRadialGradient(y+R,b+A,0,y+R,b+A,S);P.addColorStop(0,"rgba(38,38,38,.75)"),P.addColorStop(.7,"rgba(48,48,48,.4)"),P.addColorStop(1,"rgba(48,48,48,0)"),M.fillStyle=P,M.fillRect(y+R-S,b+A-S,2*S,2*S)}}});d.colorSpace=_n,c(d,.13);let p=n(1024,1240,(M,v,T)=>{let S="#efe6d2",y="#0e0c0e";M.fillStyle=S,M.fillRect(0,0,v,T);let b=ui,R=A=>T*(1-(A-b.y0)/(b.y1-b.y0));M.textBaseline="middle";for(let A=.5;A<=2.51;A+=.1){let P=Math.round(A*10)%5===0,U=R(A);if(M.fillStyle=y,M.fillRect(0,U-(P?4:1.6),v,P?8:3.2),P||Math.round(A*10)%2===0){M.font="700 "+(P?64:42)+"px BK";let H=String(Math.round(A*100/1.3/5)*5);for(let C of[66,v-66]){let N=M.measureText(H).width;M.fillStyle=S,M.fillRect(C-N/2-12,U-34,N+24,68),M.fillStyle=y,M.textAlign="center",M.fillText(H,C,U+3)}}}M.fillStyle=y,M.fillRect(0,0,v,10),M.fillRect(0,T-10,v,10),M.fillRect(0,0,10,T),M.fillRect(v-10,0,10,T)}),x={rouge:Ri(s,{color:e.mur,map:u,roughness:.58,envMapIntensity:.2}),noir:Ri(s,{color:855053,roughness:.5,envMapIntensity:.35}),nuit:Ri(s,{color:1118227,roughness:.7,envMapIntensity:.12}),froid:Ri(s,{color:13226712,roughness:.4,envMapIntensity:.25}),laque:Ri(s,{color:657931,roughness:.17,envMapIntensity:1.15}),creme:Ri(s,{color:e.papier,roughness:.6,envMapIntensity:.2}),mire:Ri(s,{map:p,roughness:.55,envMapIntensity:.2}),pierre:Ri(s,{color:5921374,map:h,roughness:.6,envMapIntensity:.3}),quai:Ri(s,{color:10131354,map:h,roughnessMap:d,roughness:.95,envMapIntensity:.25}),sol:Ri(s,{color:2828586,map:f,roughness:.3,envMapIntensity:.3}),lampe:new jt({color:new Ze(16773855).multiplyScalar(3.2)})},m={},g={mire:1};for(let M of o){if(M.cache||M.mat==="automate")continue;let v=m[M.mat]??={p:[],n:[],u:[],l:[],i:[]},T=v.p.length/3,[S,y,b,R]=M.p.map(ee=>new D(...ee)),A=y.clone().sub(S).cross(R.clone().sub(S));A.length()<1e-8&&A.copy(b.clone().sub(y).cross(S.clone().sub(y))),A.normalize();for(let ee of M.p)v.p.push(...ee),v.n.push(A.x,A.y,A.z);let P=S.distanceTo(y),U=S.distanceTo(R);if(g[M.mat])v.u.push(0,0,1,0,1,1,0,1);else if(Math.abs(A.y)>.9)for(let ee of M.p)v.u.push(ee[0],-ee[2]);else for(let ee of M.p)v.u.push(Math.abs(A.x)>.7?ee[2]:ee[0],ee[1]);let[H,C,N,B]=M.r,k=$o,Z=(H+.5)/k,O=(H+N-.5)/k,$=1-(C+B-.5)/k,W=1-(C+.5)/k;v.l.push(Z,$,O,$,O,W,Z,W),v.i.push(T,T+1,T+2,T,T+2,T+3)}let _={};for(let[M,v]of Object.entries(m)){let T=new st;for(let[y,b,R]of[["position",v.p,3],["normal",v.n,3],["uv",v.u,2],["uv1",v.l,2]])T.setAttribute(y,new We(b,R));if(T.setIndex(v.i),M==="sol"){_.sol=new Lc(T,x.sol,2),_.sol.mesh.receiveShadow=!1,t.add(_.sol.mesh);continue}let S=new ot(T,x[M]);S.name="lieu-"+M,t.add(S),_[M]=S}return _.sol.brancher(x.quai),_.sol.autres.push(_.quai),x.sol.customProgramCacheKey=()=>"bk-plan-sol",x.quai.customProgramCacheKey=()=>"bk-plan-sol",{P:s,M:x,objets:_,sol:_.sol}}function qp(i,e,t,n){let{groupe:r,b:s,cible:o}=i,{k:a,cols:l,rangs:c,pas:u,z:f}=Zo,h=2*Qe.x/l,d=new vn(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;let p={};for(let M of["rouge","bleu","violet"])t.variantes[M]&&(p[M]=Wp(e,t.variantes[M].map));let x=Wp(e,d,n.mur),m=0,g=null,_=r(0,0,0);for(let M=0;M<c;M++){let v=.055+M*u;s(_,x,0,v-.011,f-.045,2*Qe.x,.022,.13);for(let T=0;T<l;T++){let S=-Qe.x+h*(T+.5),y=r(S+(i.reel()-.5)*.012,v+.079,f-.052+(i.reel()-.5)*.012,(i.reel()-.5)*.02,_);y.scale.setScalar(a);let b=M===9&&T===2&&n.nom==="rouge"?"bleu":M===13&&T===6&&n.nom==="rouge"?"violet":n.nom;if(t.etui(y,T<l/2?1:0,b,p[b]),m++,b!==n.nom){g??=new jt({map:Rp().map,color:new Ze(.82,.82,.82)});let R=new yt(1,1),A=R.attributes.uv;for(let U=0;U<A.count;U++)A.setX(U,A.getX(U)*1.05);let P=i.mesh(y,R,g,0,-.004,nn.p/2+.0024,nn.l*1.01,nn.h*.36,1,0,0,.09);P.name="soon"}}}for(let[M,v]of[[-1,1],[1,0]])o(_,"case"+v,M*Qe.x/2,1.6,f+.01,Qe.x-.05,3.1,.06,"",9).userData.mur=!0;return m}function Yp(i,e,{x:t=0,y:n=-1.6,z:r=-232,penche:s=1}={}){let o=new ct;i.add(o);let a=`
  vec4 auLoin(vec3 p){
   p.x*=${(-s).toFixed(1)};vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(${t.toFixed(1)},${n.toFixed(1)},${r.toFixed(1)}),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function l(x,m,g,_=!1){let M=new Dt({uniforms:{temps:e},transparent:!0,blending:Uo,depthWrite:!1,depthTest:!0,side:bt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+a+m,fragmentShader:`uniform float temps;
`+g}),v=_?new go(x,M):new ot(x,M);v.renderOrder=3,v.frustumCulled=!1,v.layers.set(2),o.add(v)}let c=new cn(2.4,.62,140,12,30,!0);l(c,`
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
  }`);let u=147,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,h=new st,d=matchMedia("(pointer:coarse)").matches?4600:8900,p=new Float32Array(d*3);for(let x=0;x<d;x++)p.set([f(),f(),f()],x*3);return h.setAttribute("position",new xt(p,3)),l(h,`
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
   float gain=clamp(1280./max(100.,length(vec3(${t.toFixed(1)},0.,${r.toFixed(1)})-cameraPosition)),1.,4.);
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
  }`,!0),{actualiser(x){o.visible=!!x&&Math.cos(x.rotation.y)>-.2}}}function Zp(i,e){let{scene:t,groupe:n,mesh:r,std:s,rond:o,sphere:a,ombre:l,pl:c,print:u,cible:f}=i,h={value:0},d=new vn(new Uint8Array([4,7,16,255]),1,1);d.colorSpace=_t,d.needsUpdate=!0;let p={value:d},x={value:new Ze(...e.lueur)},m=`uniform sampler2D fond;
  // Direction vers couleur de la rade. L'horizon est \xE0 9 % de la hauteur de l'image.
  vec3 rade(vec3 d){float a=atan(d.x,-d.z)*.25+.5,e=max(d.y,0.)/max(.001,length(d.xz));return texture2D(fond,vec2(a,clamp(.094+e*.78,.02,.985))).rgb;}`,g=new ot(new ai(48,40,20,0,Math.PI*2,0,Math.PI*.56),new Dt({side:hn,depthWrite:!1,uniforms:{fond:p},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);p.z=p.w*.99998;gl_Position=p;}",fragmentShader:m+`varying vec3 d;void main(){vec3 c=rade(normalize(d));float pic=max(c.r,max(c.g,c.b));c*=.9+2.4*smoothstep(.22,.8,pic);gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));g.renderOrder=-5,g.frustumCulled=!1,g.name="ciel",t.add(g);let _=new ot(new yt(420,400).rotateX(-Math.PI/2).translate(0,-1.15,-209.6),new Dt({uniforms:{fond:p,temps:h,lueur:x},vertexShader:"varying vec3 p;void main(){vec4 m=modelMatrix*vec4(position,1.);p=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;gl_Position.z=min(gl_Position.z,.99996*gl_Position.w);}",fragmentShader:m+`varying vec3 p;uniform float temps;uniform vec3 lueur;
   float v(vec2 q){return sin(q.x*1.7+temps*1.1+sin(q.y*.9))*sin(q.y*2.3-temps*1.4)+.55*sin(q.x*4.1-temps*2.1+q.y*3.3)*sin(q.y*5.7+temps*1.7);}
   void main(){vec3 d=normalize(p-cameraPosition);float l=length(p.xz-cameraPosition.xz),k=1./(1.+l*.035);
    vec2 q=p.xz*vec2(.55,1.6),e=vec2(.09,0.);vec2 n=vec2(v(q+e)-v(q-e),v(q+e.yx)-v(q-e.yx))*(.085*k+.012);
    vec3 r=reflect(d,normalize(vec3(n.x,1.,n.y)));r.y=abs(r.y);
    float fr=.035+.90*pow(1.-abs(d.y),4.5);vec3 c=rade(r);float pic=max(c.r,max(c.g,c.b));c*=1.+2.2*smoothstep(.2,.8,pic);
    vec3 s=c*fr*1.25+vec3(.0035,.0065,.013);
    // Tra\xEEn\xE9e du jet : le rayon r\xE9fl\xE9chi passe pr\xE8s de son axe.
    float t=(-232.-p.z)/min(r.z,-.001),x=p.x+r.x*t,h=r.y*t;float jet=exp(-pow(abs(x-h*.05)/(7.+h*.10),1.6))*step(0.,t)*(1.-smoothstep(96.,150.,h));
    s+=vec3(.55,.66,.80)*jet*fr*1.5;
    s+=lueur*.10*exp(-abs(p.x)*.32)*exp(-(-9.6-p.z)*.16);
    gl_FragColor=vec4(s,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));_.name="lac",t.add(_);let M=Yp(t,h,{x:0,y:-1.15,z:-232,penche:1}),v=matchMedia("(pointer:coarse)").matches?420:900,T=new Float32Array(v*6),S=new Float32Array(v*2),y=311,b=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;for(let Z=0;Z<v;Z++){let O,$;do O=(b()-.5)*26,$=-14+b()*24;while(Math.abs(O)<Qe.dehors+.05&&$<.05&&$>-8.4||O>-5.8&&O<4.5&&$<.02&&$>-1.35);let W=b();T.set([O,W,$,O,W,$],Z*6),S.set([0,1],Z*2)}let R=new st;R.setAttribute("position",new xt(T,3)),R.setAttribute("bout",new xt(S,1));let A=new ki(R,new Dt({transparent:!0,depthWrite:!1,uniforms:{temps:h},vertexShader:"attribute float bout;uniform float temps;varying float f;void main(){vec3 p=position;float v=7.5+fract(p.x*7.3)*3.;p.y=mod(p.y*9.-temps*v,9.);p.y+=bout*.16;p.x+=bout*.012;f=.5+.5*bout;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float f;void main(){gl_FragColor=vec4(.62,.72,.90,.13*f);}"}));A.frustumCulled=!1,A.layers.set(2),t.add(A);let P=s(1315862,.42,.55),U=s(15920352,.22,.02),[H,C]=Pn.table,N=n(H,0,C),B=new cn(1,1,1,72);for(let[Z,O,$]of[[1.043,.33,.024],[1.024,.3,.014],[.02,.21,.024],[.045,.075,.05]])r(N,B,P,0,Z,0,O,$,O);r(N,o,P,0,.53,0,.021,.98,.021),Ch(i,N,.07,1.055,.06,U,.9);let k=n(Pn.tabouret[0],0,Pn.tabouret[1],.3);h1(i,k,P);for(let[Z,O]of[[H,C],Pn.tabouret])c(t,l,Z,.006,O,.95,.95,-Math.PI/2);return f(N,"terrasse",0,1.08,0,.6,.24,.6),{temps:h,async chargerVille(){let Z=window.villeBK;if(!Z?.fond)throw Error("D\xE9cor incomplet");let O=await new li().loadAsync(Z.fond);O.colorSpace=_t,O.wrapS=vs,O.anisotropy=4,p.value=O,performance.mark("rue")},maj(Z,O){h.value=Z,M.actualiser(O),A.visible=O.position.z>-3.2}}}function h1({mesh:i,rond:e},t,n){i(t,e,n,0,.718,0,.172,.03,.172),i(t,e,n,0,.698,0,.15,.022,.15);for(let r of[-1,1])for(let s of[-1,1])i(t,e,n,r*.142,.345,s*.142,.0115,.7,.0115).rotation.set(-s*.085,0,r*.085);for(let r of[.25])for(let[s,o,a]of[[0,.165,0],[0,-.165,0],[.165,0,Math.PI/2],[-.165,0,Math.PI/2]])i(t,e,n,s,r,o,.008,.33,.008).rotation.set(0,a,Math.PI/2,"YXZ")}function Ch({mesh:i,std:e,print:t},n,r,s,o,a,l=0,c=1){let u=new ct;u.position.set(r,s,o),u.rotation.y=l,u.scale.setScalar(c),n.add(u);let f=p=>new Qt(p.map(x=>new Me(...x)),36);i(u,f([[0,.004],[.026,.004],[.03,.006],[.036,.022],[.0425,.046],[.0445,.058],[.0435,.06],[.0415,.058],[.039,.046],[.033,.022],[.027,.011],[0,.01]]),a,0,.006,0),i(u,f([[0,0],[.045,0],[.062,.006],[.074,.011],[.0735,.0125],[.06,.009],[.044,.0045],[0,.0045]]),a,0,0,0),i(u,new un(.0165,.0042,8,22,Math.PI*1.25),a,-.046,.04,0,1,1,1,0,0,Math.PI*.38),i(u,new Ir(.0385,30),e(1904392,.12,0),0,.05,0,1,1,1,-Math.PI/2);let h=t(128,64,(p,x,m)=>{p.clearRect(0,0,x,m);for(let g=0;g<46;g++){p.strokeStyle="rgba(190,14,44,"+(.35+.5*Math.random()).toFixed(2)+")",p.lineWidth=1.6;let _=8+g*2.5,M=Math.sin((_-8)/112*Math.PI)*20*(Math.abs(_-64)<9?.72:1);p.beginPath(),p.moveTo(_,12+Math.random()*3),p.lineTo(_+(Math.random()-.5)*3,16+M),p.stroke()}}),d=new cn(.0449,.0437,.021,18,1,!0,-.42,.84);return i(u,d,e(16777215,.5,0,{map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0,.0535,0),u}function f1(i){let e=[],t=(n,r,s,o,a,l,c=0,u=0,f=0,h=0,d=1)=>{let p=new ai(1,22,13),x=p.attributes.position,m=p.attributes.uv,g=[];for(let _=0;_<x.count;_++)m.setXY(_,(m.getX(_)*5+h)*d,m.getY(_)*2.6*d+h),g.push(1);p.scale(o,a,l),p.rotateX(c),p.rotateY(u),p.rotateZ(f),p.translate(n,r,s),e.push(p)};return i?(t(0,.128,.098,.122,.05,.026,-.22,0,0,3.1),t(-.186,.092,.05,.086,.02,.052,0,.42,.1,5.7),t(.19,.09,.03,.082,.019,.05,0,-.62,-.08,8.3),t(-.108,.112,.04,.036,.04,.056,0,0,.1,13.3),t(.108,.112,.04,.036,.04,.056,0,0,-.1,17.7),t(0,.112,-.106,.112,.04,.024,.2,0,0,11.9),Ln(e)):(t(0,.128,.098,.122,.05,.024,-.22,0,0,3.1),t(-.118,.036,.012,.022,.112,.062,.05,0,-.13,5.7),t(.118,.036,.012,.022,.112,.062,.05,0,.13,8.3),t(-.098,.108,.052,.034,.04,.05,0,0,.2,13.3),t(.098,.108,.052,.034,.04,.05,0,0,-.2,17.7),t(0,.098,-.106,.112,.046,.022,.2,0,0,11.9),Ln(e))}function $p({groupe:i,mesh:e,cible:t,chrome:n,std:r,lit:s,print:o,black:a,ombre:l,pl:c,rond:u,sphere:f,b:h},d,{x:p,y:x,z:m,ry:g=.18,leger:_=!1,nue:M=!1}){let v=i(p,x,m,g,d),T=_?12:M?26:18,S=f1(M),y=new Float32Array(T);for(let ie=0;ie<T;ie++)y[ie]=ie/(T-1);let b=new Fr;b.index=S.index,b.setAttribute("position",S.attributes.position),b.setAttribute("normal",S.attributes.normal),b.setAttribute("uv",S.attributes.uv),b.setAttribute("couche",new yi(y,1)),b.instanceCount=T,b.boundingSphere=new Rn(new D(0,.09,0),.34);let R={value:0},A={value:0},P=new Dt({uniforms:{temps:R,niveau:A},vertexShader:`
  attribute float couche;varying float vC;varying vec2 vU;varying vec3 vN,vV,vP;uniform float temps;
  void main(){vC=couche;vU=uv;float l=${M?".031":".026"}*couche;
   vec3 n=normalize(normal),q=position+n*l;
   // Le poil retombe sous son poids et fr\xE9mit tr\xE8s l\xE9g\xE8rement.
   q.y-=.012*couche*couche;q.x+=.0022*couche*couche*sin(temps*1.3+position.y*31.+position.x*17.);
   vN=normalize(mat3(modelMatrix)*n);vec4 w=modelMatrix*vec4(q,1.);vP=position;vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`
  varying float vC;varying vec2 vU;varying vec3 vN,vV,vP;uniform float niveau;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  // Une passe de poils \xE0 l'\xE9chelle k : positif dans le poil, n\xE9gatif \xE0 c\xF4t\xE9. Et la part de blanc du dessin.
  float passe(float k,out float blanc){
   vec2 q=vU*${M?"52.":"38."}*k;q.y+=vC*1.35;vec2 c=floor(q),f=fract(q)-.5;float r=h(c),e=h(c+7.3);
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
   float rase=pow(clamp(1.-dot(vN,vV),0.,1.),2.6);
   vec3 lum=vec3(.24,.25,.30)*haut+vec3(1.02,.92,.80)*cle;
   vec3 o=col*lum*occ+vec3(.060,.056,.060)*rase*occ;
   gl_FragColor=vec4(o,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),U=new ot(b,P);U.position.y=.115,U.scale.setScalar(1.16),v.add(U);let H=new D,C=new D;U.onBeforeRender=(ie,ye,te)=>{let re=ie.getRenderTarget()?.height??ie.domElement.height,fe=C.setFromMatrixPosition(te.matrixWorld).distanceTo(H.setFromMatrixPosition(U.matrixWorld));A.value=Math.min(3,Math.max(0,Math.log2(4.2*2*fe/(.003*re*te.projectionMatrix.elements[5])))),P.uniformsNeedUpdate=!0};let N=r(854797,.4,.06,{envMapIntensity:1.1}),B=r(3813686,.6);e(v,f,N,0,.115+.128*1.16,-.006,.112*1.16,.092*1.16,.118*1.16);for(let ie of[Math.PI/4,-Math.PI/4]){let ye=e(v,new un(1,.0085,5,40,Math.PI),B,0,.26348,-.006,.1305,.10729999999999999,.13745999999999997);ye.rotation.y=ie}if(e(v,f,N,0,.115+.222*1.16,-.006,.013,.008,.013),!M)for(let ie of[-1,1])e(v,new Si(new oi([[ie*.136,.045,.02],[ie*.142,.02,.03],[ie*.132,-.004,.035]].map(ye=>new D(ye[0],ye[1]+.012,ye[2]))),12,.0022,5),N,0,.02,0);if(M)return v.children.forEach(ie=>ie.position.y-=.196),c(v,l,0,.003,0,.52,.42,-Math.PI/2),t(v,"chapka",0,.1,0,.52,.24,.34),{objet:v,maj:ie=>{R.value=ie%600}};let k=r(7027230,.34,.04),Z=r(1313035,.22,.2),O=r(13211982,.26,.88),$=(ie,ye=30)=>new Qt(ie.map(te=>new Me(...te)),ye);e(v,$([[0,.012],[.075,.012],[.078,.022],[.03,.036],[.016,.06],[.015,.105],[.024,.122],[.046,.15],[.055,.2],[.047,.24],[.026,.262],[0,.268]]),k,0,0,0),e(v,$([[0,0],[.215,0],[.22,.006],[.216,.013],[0,.013]],44),Z,0,0,0),e(v,new un(.2055,.0034,8,56),O,0,.0145,0,1,1,1,Math.PI/2);let W=new At({color:14674666,roughness:.05,metalness:.05,transparent:!0,opacity:.085,depthWrite:!1,envMapIntensity:2.6,side:bt}),ee=e(v,$([[.2,.014],[.2,.27],[.194,.318],[.176,.36],[.144,.394],[.098,.418],[.048,.43],[0,.433]],46),W,0,0,0);ee.renderOrder=5,e(v,f,O,0,.449,0,.015,.017,.015),e(v,u,O,0,.434,0,.01,.006,.01);let pe=o(420,150,ie=>{ie.fillStyle="#f5ecd9",ie.fillRect(0,0,420,150),ie.fillStyle="#da080a",ie.fillRect(0,0,420,12),ie.textAlign="center",ie.fillStyle="#121014",ie.font="700 62px BK",ie.fillText("NE PAS TOUCHER.",210,80,390),ie.fillStyle="#da080a",ie.font="700 48px BK",ie.fillText("ELLE MORD.",210,130,380)}),j=i(0,.03,.236,0,v);return j.rotation.x=-.42,h(j,a,0,0,-.004,.152,.058,.005),e(j,new yt(.146,.052),r(16777215,.7,0,{map:pe}),0,0,0),c(v,l,0,-.002,0,.62,.62,-Math.PI/2),t(v,"chapka",0,.22,0,.42,.46,.42),{maj:ie=>{R.value=ie%600}}}var Dc=class extends Zt{constructor(e,t,n,r,s){let o=r*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new D(e/2,t/2,n/2),c=new D,u=c.clone(),f=l.clone().addScalar(-s),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),u.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),m=5/o;c[p]=Math.sign(c[p])*(x<m?x*f[p]/m:f[p]+s*(x-m)/(1-m))}u.copy(c).clamp(f.clone().negate(),f),c.sub(u).normalize(),h.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,s),a.setXYZ(d,u.x,u.y,u.z)}}};function Kp({groupe:i,b:e,pl:t,mesh:n,cible:r,serie:s,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,red:h,rouge:d,glace:p,ombre:x,sign:m,print:g,lit:_,std:M,reel:v}){let T=Math.PI/2,S=Math.PI,b=["S","M","L"].map((te,re)=>_(16777215,.94,g(256,96,fe=>{fe.fillStyle="#efe7d5",fe.fillRect(0,0,256,96),fe.fillStyle=re===1?"#151419":"#bd0c1e",fe.fillRect(166,0,90,96),bc(fe,9,10,148,{h:76}),fe.fillStyle="#fff9eb",fe.font="700 75px BK",fe.textAlign="center",fe.fillText(te,211,74)}))),R=_(16777215,.91,g(512,256,te=>bc(te,0,0,512,{h:256}))),A=_(16777215,1,g(256,256,(te,re,fe)=>{te.fillStyle="#e41224",te.beginPath();for(let ce=0;ce<36;ce++){let ue=ce*S/18,Ie=ce%2?109:126;te.lineTo(128+Math.cos(ue)*Ie,128+Math.sin(ue)*Ie)}te.fill(),te.save(),te.translate(128,128),te.textAlign="center",te.fillStyle="#fff4dc",te.font="700 127px BK",te.fillText("BK",0,36),te.font="700 22px BK",te.fillText("GEN\xC8VE",0,68),te.restore()}),{alphaTest:.55}),P=M(1184020,.86),U=M(14209476,.9),H=M(3880755,.95),C=new Map;function N(te,re,fe,ce,ue){let Ie=re.tas[fe],ke=fe==="deb-blanc",J=fe==="tee-noir",de=ke?5+(ce===2?1:0):4+(ce===1?1:0),Ee=re.matieres[fe],Pe=J?P:U,xe=1;C.has(fe)||C.set(fe,re.encolurePliee(...ke?[.058,.042,.006]:[.085,.045,.0095]));let ge=.81;for(let ve=0;ve<de;ve++){let He=Ie[(ce+ve)%Ie.length],Ge=He.userData.h,Je=ve===de-1,F=i(ue+(v()-.5)*.016,ge,.055+(v()-.5)*.014,(v()-.5)*.07,te);if(s(F,He,Ee,0,0,0),ge+=Ge*.97,Je){let it=-He.userData.p/2+(ke?.047:.05);s(F,C.get(fe),Pe,0,Ge*1.03,it),s(F,B,H,0,Ge*1.028,it,ke?.054:.079,1,ke?.038:.04),t(F,b[ce],0,Ge*1.05,it-.016,.04,.015,-T)}s(F,k,b[ce],He.userData.l*.3,Ge*.52,He.userData.p/2+.0035,.034,.016,1)}t(te,x,ue,.8125,.055,.5,.56,-T),e(te,a,ue,.779,.383,.357,.066,.029),t(te,b[ce],ue,.78,.401,.117,.045)}let B=new cn(1,1,.001,28),k=new yt,Z=(te,re=18)=>new Qt(te.map(fe=>new Me(...fe)),re),O=Z([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),$=new cn(.0379,.0379,.108,16,1,!0),W=Z([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);O.userData.loin=Z([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),W.userData.loin=Z([[.018,.233],[.018,.246],[0,.246]],9),$.userData.loin=new cn(.0379,.0379,.108,10,1,!0);let pe=[4787480,2712715,2763052].map(te=>M(te,.12,.43,{envMapIntensity:1.55,emissive:te,emissiveIntensity:.21})),j=["BK","ICE","OZ"].map((te,re)=>{let fe=g(768,352,(ce,ue,Ie)=>{let ke=["#b10a19","#d3eaf4","#191820"][re],J=re===1?"#102230":"#fff4db";ce.fillStyle=ke,ce.fillRect(0,0,ue,Ie),ce.fillStyle=J;for(let de of[6,336])ce.fillRect(0,de,ue,7);ce.textAlign="center",ce.font="700 32px BK",ce.fillText("BADDIES KILL",384,52),ce.save(),ce.translate(384,236),ce.font="700 197px BK",ce.fillText(te,0,0,225),ce.restore(),ce.font="700 27px BK",ce.fillText("R O U G E   /   0 1",384,304);for(let de of[57,579])Mh(ce,de,59,132),bc(ce,de,209,132,{h:68});ce.fillRect(264,268,236,4)});return M(16777215,.36,.19,{map:fe,emissiveMap:fe,emissive:16777215,emissiveIntensity:.28})});function ie(te,re,fe,ce,ue){s(te,O,pe[ue],re,fe,ce),s(te,$,j[ue],re,fe+.084,ce,1,1,1,0,S+(v()-.5)*.37),s(te,W,[d,l,c][ue],re,fe,ce),o(te,[d,p,d][ue],re,fe+.201,ce,.018,.009),o(te,l,re,fe+.019,ce,.0394,.0024)}function ye(te){let re=639,fe=()=>(re=Math.imul(re,1664525)+1013904223>>>0)/4294967296,ce=g(512,256,(ge,ve,He)=>{let Ge=ge.createLinearGradient(0,0,0,He);Ge.addColorStop(0,"#472216"),Ge.addColorStop(.22,"#aa653e"),Ge.addColorStop(.76,"#773c23"),Ge.addColorStop(1,"#391e15"),ge.fillStyle=Ge,ge.fillRect(0,0,ve,He);for(let Je=0;Je<640;Je++){let F=He*fe(),it=-ve*fe()*.45;ge.beginPath(),ge.moveTo(it,F),ge.bezierCurveTo(150,F+Math.sin(F*.08)*10,330,F+Math.cos(F*.11)*17,ve,F+4*fe()),ge.lineWidth=.2+fe()**3*1.9,ge.strokeStyle=fe()>.61?"#fff5b92b":"#250d041e",ge.stroke()}}),ue=M(16777215,.42,.04,{map:ce,bumpMap:ce,bumpScale:.0012}),Ie=M(13674348,.39,.61),ke=M(15325619,.42,.07),J=g(1200,448,(ge,ve,He)=>{let Ge=(F,it,se,_e,ne)=>{ge.fillStyle=ne,ge.fillRect(F,it,se,_e)};Ge(0,0,ve,He,"#251f19");for(let F of[279,914])ge.beginPath(),ge.arc(F,133,126,0,2*S),ge.fillStyle="#090706",ge.fill();for(let F=0;F<150;F++){Ge(8*F,0,3,259,"#c7ab7b"),Ge(8*F,0,1.3,259,"#f3d9a8");for(let it=0;it<32;it++)Ge(8*F,8*it+4*(F%2),8,3,"#9b7955")}for(let F=0;F<64;F++)Ge(0,4*F,ve,1.3,"#efdaa88a");Ge(0,260,ve,188,"#211d19"),Ge(0,262,ve,5,"#c7a364"),Ge(0,422,ve,3,"#a5895a");let Je=ge.createLinearGradient(0,280,0,414);Je.addColorStop(0,"#30211b"),Je.addColorStop(.58,"#59422b"),Je.addColorStop(1,"#1b140c"),Ge(211,279,778,131,Je),Ge(221,336,758,2,"#d7b371"),ge.textAlign="center",ge.font="500 18px Code",ge.fillStyle="#f8c677",ge.fillText("FM",181,333),ge.fillText("AM",181,365),ge.fillText("MHz",1024,333),ge.fillText("kHz",1024,365);for(let F=0;F<=100;F++){let it=232+7.35*F;Ge(it,338,F%5?1:2,F%5?9:17,"#eed899"),F%10===0&&(ge.fillText(88+F/5,it,328),ge.fillText(550+10*F,it,379))}ge.font="700 18px Georgia",ge.fillStyle="#ffda99";for(let[F,it]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())ge.fillText(it,303+F*148,402);Ge(774,283,4,126,"#ff4322"),Ge(776,283,1,126,"#ffe9b9"),Ge(0,273,ve,22,"#ffffff0d"),Ge(483,77,234,86,"#ac8c55"),Ge(486,80,228,80,"#3b261b"),ge.font="700 70px BK",ge.fillStyle="#ffe2a2",ge.fillText("97.1",600,144)}),de=M(16777215,.59,.07,{map:J,emissiveMap:J,emissive:16777215,emissiveIntensity:.13});s(te,new Dc(.662,.267,.195,2,.024),ue,0,.018,0),e(te,Ie,0,.018,.099,.612,.234,.008),e(te,u,0,.018,.104,.606,.228,.006),t(te,de,0,.018,.108,.598,.223),e(te,Ie,0,-.001,.109,.6,.003,.003);for(let ge of[-1,1]){e(te,u,ge*.241,-.121,0,.081,.017,.138);let ve=.257*ge;o(te,u,ve,-.043,.11,.041,.009,"z"),o(te,Ie,ve,-.043,.117,.039,.008,"z"),o(te,ke,ve,-.043,.131,.034,.023,"z"),o(te,Ie,ve,-.043,.143,.025,.004,"z"),o(te,ke,ve,-.043,.146,.022,.003,"z"),e(te,f,ve+ge*.009,-.026,.148,.0025,.013,.002,0,0,-ge*.45);for(let He of[-.09,.124])o(te,Ie,ge*.292,He,.109,.003,.002,"z")}e(te,u,0,-.093,.109,.269,.024,.015);for(let ge=0;ge<7;ge++)e(te,ke,(ge-3)*.036,-.092,ge===5?.117:.126,.034,.014,.038,-.16);o(te,Ie,-.242,.156,-.051,.017,.016);let Ee=i(-.242,.163,-.051,0,te);Ee.rotation.z=-.88,o(Ee,l,0,.083,0,.005,.166),o(Ee,c,0,.257,0,.003,.184),o(Ee,f,0,.35,0,.005,.011);let Pe=_(16225597,.32);o(te,Pe,.282,.112,.111,.005,.003,"z");let xe=!1;return()=>{let ge=!!window.BKradio?.playing;ge!==xe&&(xe=ge,Pe.color.setHex(16225597).multiplyScalar(ge?1.8:.32),de.emissiveIntensity=ge?.29:.13)}}return{plier:N,bouteille:ie,poste:ye,badge:R,embleme:A}}async function Jp(i,e,{x:t,y:n,z:r,ry:s=0,taille:o=.5,leger:a=!1}){let l=window.BKchat;if(!l?.photo)return null;let{groupe:c,mesh:u,cible:f,pl:h,ombre:d,std:p,rond:x}=i,m=atob(l.maille),g=Uint8Array.from(m,E=>E.charCodeAt(0)),_=new DataView(g.buffer).getUint32(0,!0),M=JSON.parse(new TextDecoder().decode(g.subarray(4,4+_))),v=4+_,T=(E,X)=>{let oe=new E(g.buffer.slice(v,v+X*E.BYTES_PER_ELEMENT));return v+=Math.ceil(X*E.BYTES_PER_ELEMENT/4)*4,oe},S=M.sommets,y=T(Int16Array,3*S),b=T(Int8Array,3*S),R=T(Int8Array,3*S),A=T(Uint8Array,4*S),P=T(Uint16Array,3*M.triangles),U=new Float32Array(3*S),H=new Float32Array(3*S),C=new Float32Array(3*S);for(let E=0;E<3*S;E++)U[E]=y[E]*M.echelle/32767,H[E]=b[E]/127,C[E]=R[E]/127;let N=a?8:16,B=new Float32Array(N);{let E=[0,N-1],X=new Set(E);for(let oe=N;oe>1;oe/=2)for(let Q=oe/2;Q<N;Q+=oe){let we=Math.round(Q);!X.has(we)&&we<N&&(X.add(we),E.push(we))}for(let oe=0;oe<N;oe++)X.has(oe)||E.push(oe);E.forEach((oe,Q)=>B[Q]=oe/(N-1))}let k=new Fr;k.setAttribute("position",new xt(U,3)),k.setAttribute("normal",new xt(H,3)),k.setAttribute("sens",new xt(C,3)),k.setAttribute("mesure",new xt(A,4,!0)),k.setIndex(new xt(P,1)),k.setAttribute("couche",new yi(B,1)),k.instanceCount=N,k.boundingSphere=new Rn(new D(0,.28,0),.75);let Z=await new li().loadAsync(l.photo);Z.colorSpace=_t,Z.anisotropy=8,Z.wrapS=Z.wrapT=qn;let O=E=>new D(...E),$=O(M.cou),W=O(M.axe).normalize(),ee=M.photo,pe=E=>new gt(...E),j={photo:{value:Z},tourne:{value:new nt},cou:{value:$},axe:{value:W},temps:{value:0},ouvre:{value:0},cligne:{value:0},fremit:{value:new Me},pr:{value:pe(ee.r)},pu:{value:pe(ee.u)},pv:{value:pe(ee.v)},optique:{value:pe([ee.dist,ee.f,ee.cx,ee.cy])},cadre:{value:pe([ee.cadre[0]/1280,(ee.cadre[1]-360)/1280,1280/ee.cadre[2],1280/ee.cadre[3]])},oeil:{value:pe([...M.yeux[0],...M.yeux[1]])},brins:{value:a?190:250}},ie=new Dt({uniforms:j,vertexShader:`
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
  }`}),ye=c(t,n,r,s-M.face,e);ye.scale.setScalar(o);let te=new ot(k,ie);te.name="chat",ye.add(te);let re=p(11013394,.42,.03),fe=p(14725202,.3,.75,{emissive:7030546,emissiveIntensity:.35}),ce=M.collier.map(O),ue=new oi(ce,!0),Ie=new ct;Ie.position.copy($),ye.add(Ie);let ke=new Si(ue,72,.0125,7,!0).translate(-$.x,-$.y,-$.z);u(Ie,ke,re,0,0,0);let J=ce.reduce((E,X)=>X.y<E.y?X:E),de=J.clone().sub($).setY(0).normalize(),Ee=J.clone().sub($).addScaledVector(de,.02).add(new D(0,-.046,0)),Pe=new ct;Pe.position.copy(Ee),Pe.rotation.set(0,Math.atan2(de.x,de.z),0),Ie.add(Pe),u(Pe,x,fe,0,0,0,.03,.005,.03,Math.PI/2-.12),u(Pe,new un(.0085,.0022,6,16),fe,0,.036,0);let xe=new ct;xe.position.copy($),ye.add(xe);let ge=[];M.moustaches.forEach((E,X)=>{let oe=O(E.p).sub($),Q=O(E.n),we=X%4,be=new D(Math.cos(M.face),0,-Math.sin(M.face)).multiplyScalar(E.c),le=oe.clone().addScaledVector(be,.075).addScaledVector(Q,.03).add(new D(0,.022-.012*we,0)),he=oe.clone().addScaledVector(be,.165-.012*we).addScaledVector(Q,.012).add(new D(0,.012-.03*we,0)),Ne=new Pr(oe,le,he).getPoints(9);for(let G=0;G<9;G++)ge.push(Ne[G],Ne[G+1])}),xe.add(new ki(new st().setFromPoints(ge),new rr({color:14276045,transparent:!0,opacity:.34,depthWrite:!1}))),h(ye,d,0,.004,-.02,1.05,1.35,-Math.PI/2),f(ye,"chat",0,.27,0,.66,.6,1);let ve=ye.getWorldPosition(new D),He=0,Ge=0,Je=0,F=0,it=0,se=0,_e=2.5,ne=4,Oe=new tt,Se=new Yt(0,0,0,"YXZ"),Te=new D;function I(){xe.setRotationFromEuler(Se.set(Je,Ge,0)),Oe.makeRotationFromEuler(Se),j.tourne.value.setFromMatrix4(Oe),Ie.rotation.y=Ge*.35}return I(),{objet:ye,reveiller(){He=1,se=0,ne=0,_e=1e9},maj(E,X,oe,Q){{let he=oe.getWorldPosition(Te).distanceTo(ve);k.instanceCount=Math.max(3,Math.round(N*(he<1.9?1:he<3.2?.62:he<5?.38:.25)))}if(Q){j.ouvre.value+=((He>.45?1:0)-j.ouvre.value)*Math.min(1,E*9),He>0&&(He=Math.max(0,He-E*.5));return}if(j.temps.value=X%4e3,X>se){se=X+1.4+2.3*Math.abs(Math.sin(X*3.7)),oe.getWorldPosition(Te),ye.worldToLocal(Te);let he=Math.hypot(Te.x,Te.z),Ne=He<.5&&Math.sin(X*1.31)>.62;if(he*o<5.5&&!Ne){let G=Math.atan2(Te.x,Te.z)-M.face;F=Math.max(-.55,Math.min(.5,Math.atan2(Math.sin(G),Math.cos(G))*.8)),it=Math.max(-.12,Math.min(.1,-Math.atan2(Te.y-.42,he)*.45+.05))}else F=-.2*Math.sin(X*.7),it=.06}_e>1e8&&He<.3&&(_e=X+1.5),X>_e+.26&&(_e=X+2.6+4.2*Math.abs(Math.sin(X*2.3)));let we=(X-_e)/.26;j.cligne.value=we>0&&we<1?Math.sin(Math.PI*we):0,ne===0&&(ne=X),X>ne+.42&&(ne=X+3.5+6*Math.abs(Math.sin(X*1.9)));let be=X-ne;j.fremit.value.set(be>0&&be<.42?Math.sin(be*46)*(1-be/.42):0,be>.08&&be<.42?Math.sin(be*39)*(1-be/.42)*.7:0);let le=1-Math.exp(-E*2.4);Ge+=(F-Ge)*le,Je+=(it-Je)*le,j.ouvre.value+=((He>.3?1:0)-j.ouvre.value)*(1-Math.exp(-E*(He>.3?12:1.8))),He>0&&(He=Math.max(0,He-E*.34)),I()}}}function jp(i,e){let t=[],n=[],r=[],s=new Map,o=new $n,a=new tt,l=new D;for(let{geo:u,mat:f,list:h}of e.values()){let d=new mo(u,f,h.length);h.forEach((M,v)=>d.setMatrixAt(v,M)),i.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(u.index?.count||u.attributes.position.count)/3,m=u.userData.loin,g={inst:d,box:p,geo:u,detail:m,mat:f,list:h};for(let M of h)s.set(M,g);let _=p.getSize(l);if(h.length>9&&_.length()>2.2&&x*h.length>1600){let M=new Map;for(let v=0;v<h.length;v++){let T=h[v],S=T.elements,y=Math.floor(S[12]/1.23)+","+Math.floor(S[14]/1.38)+","+Math.floor(S[13]/1.34);M.has(y)||M.set(y,{box:new It,members:[]});let b=M.get(y);b.box.union(u.boundingBox.clone().applyMatrix4(T)),b.members.push(T)}g.cells=[...M.values()],g.mask=Array(g.cells.length).fill(!0),r.push(g)}else(x*h.length>=100||h.length>=6)&&n.push(g);m&&t.push(g),(_.length()<.255||u.userData.sansReflet)&&d.layers.set(2)}function c(u,f){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=f?p:d;for(let h of r){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let m=o.intersectsBox(h.cells[x].box);m!==h.mask[x]&&(p=!0,h.mask[x]=m)}if(p){let x=0;for(let m=0;m<h.cells.length;m++)if(h.mask[m]){let g=h.cells[m].members;for(let _=0;_<g.length;_++)g[_].sorti||d.setMatrixAt(x++,g[_])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(u,f)=>{if(u.type==="mur"){u.modele.visible=!f;return}if(u.exposee){u.exposee.visible=!f;return}for(let h of u.matrices){h.sorti=f;let d=s.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}function Qp(i){let e=new Nr(16773342,0,1.52,1.5);i.add(e);let t=new wt,n=new D,r=null;return(s,o,a)=>{if(r&&s!==r&&e.intensity>.004){e.intensity=Nt.damp(e.intensity,0,32,a);return}if(s&&r!==s){r=s,e.intensity=0;let c=s.o,{frigo:u}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(u?.24:0,u?.48:.35,u?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(u?12641023:16773346)}let l=s?o*(s.o.userData.frigo?.115:.39):0;e.intensity=Nt.damp(e.intensity,l,s?10:14,a),!s&&e.intensity<.001&&(e.intensity=0)}}function em(i){let e=new Set,t=new Map;i.traverse(r=>{if(r.isInstancedMesh)for(let s of[r.material].flat())e.add(s)});let n=r=>{if(!e.has(r)||r.transparent&&r.side===bt)return r;if(!t.has(r)){let s=new Zn;t.set(r,Object.create(r,{id:{value:s.id},uuid:{value:s.uuid}}))}return t.get(r)};return i.traverse(r=>{!r.isMesh||r.isInstancedMesh||(r.material=Array.isArray(r.material)?r.material.map(n):n(r.material))}),t.size}var tm=300,{smoothstep:vr,lerp:Ih}=Nt;async function nm(i,{caisse:e,cles:t,calme:n,reveiller:r}){let{mesh:s,groupe:o,std:a,cible:l}=i,c=window.BKmots||{},u=new li,f=async te=>{if(!te)return null;let re=await u.loadAsync(te);return re.colorSpace=_t,re.anisotropy=8,re},[h,d,p]=await Promise.all([f(c.attente),f(c.encore),f(c.bras)]),x=new yt(.3,.207,12,6),m=x.attributes.position;for(let te=0;te<m.count;te++){let re=m.getX(te),fe=m.getY(te);m.setZ(te,.01*Math.sin(re*11+.6)+.006*Math.cos(fe*16)*re*4)}x.computeVertexNormals();let g=o(.02,.03,.285,-.1,e),_=-1.24;g.rotation.order="YXZ",g.rotation.x=_;let M=a(16777215,.8,0,{map:h,transparent:!0,alphaTest:.4,side:bt}),v=s(g,x,M,0,0,0);l(g,"mot",0,0,0,.3,.2,.05);let T=Yi((()=>{let te=En(512,512),re=te.getContext("2d"),fe=re.createLinearGradient(0,0,512,512);for(let[ue,Ie]of[[0,"#f7dd8f"],[.32,"#c8922f"],[.5,"#fff0b8"],[.7,"#b87f22"],[1,"#f0cf7a"]])fe.addColorStop(ue,Ie);re.beginPath(),re.arc(256,256,250,0,7),re.fillStyle="#f8f1df",re.fill(),re.beginPath(),re.arc(256,256,232,0,7),re.fillStyle=fe,re.fill();let ce=Hn("couronne");if(ce){let ue=En(ce.width,ce.height),Ie=ue.getContext("2d");Ie.drawImage(ce,0,0),Ie.globalCompositeOperation="source-in",Ie.fillStyle="#17120a",Ie.fillRect(0,0,ue.width,ue.height);let ke=236;re.drawImage(ue,256-ke*ce.width/ce.height/2,72,ke*ce.width/ce.height,ke)}return re.fillStyle="#17120a",re.textAlign="center",re.font="700 62px BK",re.fillText("5 MINUTES",256,372),re.font="700 38px BK",re.fillText("J\u2019AI ATTENDU",256,416),te})()),S=s(e,new Ir(.062,40),a(16777215,.24,.55,{map:T,transparent:!0}),.64,.0035,.27,1,1,1,-Math.PI/2,0,.22);S.visible=!1;let y=l(e,"sticker-or",.64,.02,.27,.15,.05,.15);y.userData.absent=!0;let b=.36*(c.hauteur||1),R=b*(c.ratio||2.6),[A,P]=c.pince||[.06,.02],U=o(0,0,0,0,e),H=null;p&&(H=s(U,new yt(R,b).translate(R*(.5-A),b*(.5-P),0),new jt({map:p,transparent:!0,depthWrite:!1,color:new Ze(1.18,1.1,1.04)}),0,0,0),H.renderOrder=6),U.visible=!1;let C=t.position.clone(),N=t.rotation.clone(),B=new D(C.x,.012,C.z+.012),k=0,Z=-1,O=!1,$=!1,W=!1,ee=new D,pe=new D;function j(te){e.getWorldPosition(ee),ee.x+=.4;let re=ee.distanceTo(te.position);return te.getWorldDirection(pe),re<4.2&&ee.sub(te.position).normalize().dot(pe)>.8}let ie=(te,re={})=>dispatchEvent(new CustomEvent("son-bk",{detail:{nom:te,...re}}));function ye(){Z=-1,O=!0,U.visible=t.visible=!1,S.visible=!0,M.map=d||h,g.rotation.x=_,y.userData.absent=!1,dispatchEvent(new CustomEvent("patronne-bk"))}return{papier:v,delai:tm,mobiles:[g,U,S],etat:()=>({passee:O,enCours:Z>=0,compte:Math.round(k),annonce:$}),avancer(te){k+=te},maj(te,re,fe){if(O)return;if(Z<0){if(k+=Math.min(te,1),k<tm)return;if(!j(fe)){$||($=!0,dispatchEvent(new CustomEvent("patronne-bk",{detail:"pas"})));return}if(n.matches||!H){ye();return}Z=re,W=!1,U.visible=!0,ie("tissu",{volume:1.3,vitesse:.8,mini:0})}let ce=re-Z,ue=vr(ce,0,.85),Ie=vr(ce,1.55,2.5),ke=vr(ce,.92,1.12);U.position.set(B.x+Ih(1.9,0,ue)+1.9*Ie,B.y+Ih(.3,.05,ue)-.05*vr(ce,.8,1)+.13*vr(ce,1.12,1.5)+.22*Ie,B.z+.02),U.rotation.set(0,Math.atan2(fe.position.x-B.x-e.position.x,fe.position.z-e.position.z-B.z)*.6,Ih(.16,0,ue)+.05*Math.sin(ce*7)*(1-ke)*ue+.1*Ie),ce>.98&&!W&&(W=!0,ie("cran",{volume:1.6,vitesse:1.9,mini:0}),r?.()),ce>1&&(t.position.set(U.position.x-.004,U.position.y-.01,U.position.z-.012),t.rotation.set(N.x+1.25*vr(ce,1.1,1.6),N.y,.25*Math.sin(ce*9)*vr(ce,1.15,1.6))),ce>1.25&&!S.visible&&(S.visible=!0);let J=vr(ce,2.35,2.85);g.rotation.x=_+Math.PI*2*J,g.position.y=.03+.1*Math.sin(Math.PI*J),J>.45&&M.map!==d&&d&&(M.map=d,ie("paquet",{volume:.7,vitesse:1.4,mini:0})),ce>2.95&&(g.position.y=.03,ye())}}}function im(i,e,t){let n=new Set;for(let l of e)l?.traverse?.(c=>n.add(c));let r=new Set(t),s=new Map,o=[];i.updateMatrixWorld(!0),i.traverse(l=>{if(n.has(l)||(!l.isLight&&!l.isCamera&&l!==i&&(l.updateMatrix(),l.matrixAutoUpdate=!1),!l.isMesh||l.isInstancedMesh||r.has(l)||!l.visible||Array.isArray(l.material)||l.onBeforeRender!==kt.prototype.onBeforeRender))return;let c=l.material,u=l.geometry;if(c.transparent||c.isShaderMaterial||!c.visible||l.renderOrder||l.name.startsWith("lieu-")||u.attributes.uv1||!u.attributes.normal||!u.attributes.uv||l.children.length)return;let f=c.uuid+"/"+l.layers.mask;s.has(f)||s.set(f,[]),s.get(f).push(l)});let a=0;for(let l of s.values()){if(l.length<2)continue;let c=l.map(h=>{let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone(),p=new st;for(let x of["position","normal","uv"])p.setAttribute(x,d.attributes[x]);if(p.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0)for(let x of["position","normal","uv"]){let m=p.attributes[x],g=m.itemSize;for(let _=0;_<m.count;_+=3)for(let M=0;M<g;M++){let v=m.array[(_+1)*g+M];m.array[(_+1)*g+M]=m.array[(_+2)*g+M],m.array[(_+2)*g+M]=v}}return p}),u=Ln(c);if(!u)continue;u.computeBoundingSphere();let f=new ot(u,l[0].material);f.name="fusion",f.layers.mask=l[0].layers.mask,f.matrixAutoUpdate=!1,i.add(f);for(let h of l)h.removeFromParent(),o.push(h);a++}return{pieces:a,retires:o.length}}var $i=Math.PI/2;function rm(i,e,t){let n=e*i.l/i.h/2,r=[[0,0],...i.profil.map(([l,c])=>[c*n*.985,l*e]),[0,e]].map(l=>new Me(...l)),s=new Qt(r,t),o=s.attributes.position,a=s.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,.5+o.getX(l)/n*.475,Math.min(.995,Math.max(.005,o.getY(l)/e)));return s.userData.rayon=n,s}function sm(i,e,t=14,n=16){let r=e*i.l/i.h,s=[],o=[],a=[];for(let c of[1,-1]){let u=s.length/3;for(let f=0;f<=n;f++)for(let h=0;h<=t;h++){let d=h/t,p=f/n,x=Math.sin(Math.PI*d)**.62,m=Math.min(1,Math.max(0,(Math.min(p,1-p)-.045)/.24)),g=Math.sin(m*$i)**.8,_=.0045*Math.sin(d*23+p*5)*(1-m)+.003*Math.sin(d*9-p*14);s.push((d-.5)*r*(1-.035*g),p*e,c*(.0015+.052*x*g+_*x)),o.push(c>0?d:1-d,p)}for(let f=0;f<n;f++)for(let h=0;h<t;h++){let d=u+f*(t+1)+h;c>0?a.push(d,d+1,d+t+2,d,d+t+2,d+t+1):a.push(d,d+t+2,d+1,d,d+t+1,d+t+2)}}let l=new st;return l.setAttribute("position",new We(s,3)),l.setAttribute("uv",new We(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function om(i,e,t,n){let r=new Zt(i,e,t).translate(0,e/2,0),s=r.attributes.uv;for(let o=0;o<s.count;o++)(o<16||o>19)&&s.setXY(o,n[0]+(s.getX(o)-.5)*.012,n[1]+(s.getY(o)-.5)*.02);return r}function d1(i,e,t){let n=e*Math.sin(Math.PI/3),r=i/2,s=e/2,o=[],a=[],l=(u,f)=>{for(let h of[0,1,2,0,2,3]){let d=Math.min(h,u.length-1);o.push(...u[d]),a.push(...f?f[d]:[t[0]+.004*h,t[1]])}};l([[-r,0,s],[r,0,s],[r,n,0],[-r,n,0]],[[0,0],[1,0],[1,1],[0,1]]),l([[r,0,-s],[-r,0,-s],[-r,n,0],[r,n,0]],[[0,0],[1,0],[1,1],[0,1]]);for(let u of[-1,1])l(u<0?[[-r,0,-s],[-r,0,s],[-r,n,0]]:[[r,0,s],[r,0,-s],[r,n,0]]);let c=new st;return c.setAttribute("position",new We(o,3)),c.setAttribute("uv",new We(a,2)),c.computeVertexNormals(),c.userData.haut=n,c}async function am(i,{leger:e,style:t}){let{scene:n,groupe:r,mesh:s,serie:o,print:a,std:l,lit:c,cible:u,rond:f,sphere:h,reel:d}=i,p=window.BKproduits;if(!p)return null;let x={};await Promise.all(Object.entries(p).map(async([v,T])=>{let S=new Image;S.src=T.src,await S.decode();let y=new Lt(S);y.colorSpace=_t,y.anisotropy=8,y.needsUpdate=!0;let b=/^bad(vella|cola|dose)$/.test(v);x[v]=new At({map:y,emissive:16777215,emissiveMap:y,emissiveIntensity:/chips|paprika|nature|vinegar/.test(v)?.34:T.profil?.46:.3,roughness:b?.16:.42,envMapIntensity:b?.8:.45,alphaTest:T.profil||v==="badlerone"||v==="badgusa"||v==="badwaves"?0:.5})}));let m=l(12172224,.22,.9),g=l(986640,.42,.2),_=(v,T)=>(v.userData.loin=T,v),M=e?2:3;{let v=On,T=(v.y1-v.y0)/v.etages,S=2*(v.demi-v.e)-.02,y=v.x1-.075,b=(N,B)=>_(rm(p[N],B,e?14:20),rm(p[N],B,7)),R={badcola:b("badcola",.312),badvella:b("badvella",.312),baddose:b("baddose",.212),cappuccino:b("cappuccino",.205),macchiato:b("macchiato",.205)};[["badvella","badcola"],["badvella"],["badcola"],["baddose"],["cappuccino","macchiato"]].forEach((N,B)=>{let k=v.y0+T*B+.0015,Z=Math.max(...N.map(W=>R[W].userData.rayon)),O=Math.floor(S/(2*Z+.006)),$=S/O;for(let W=0;W<O;W++){let ee=N[Math.floor(W/O*N.length)];for(let pe=0;pe<M;pe++)pe===0&&d()<.07||o(n,R[ee],x[ee],y-.012-Z-pe*(2*Z+.008),k,v.z-S/2+$*(W+.5)+(d()-.5)*.004,1,1,1,0,$i+(d()-.5)*.16)}});let P=new At({color:10469580,transparent:!0,opacity:.075,roughness:.04,metalness:.1,envMapIntensity:1.5,depthWrite:!1}),U=s(n,new yt(S+.05,v.y1-v.y0),P,v.x1-.006,(v.y0+v.y1)/2,v.z,1,1,1,0,$i);U.renderOrder=3,U.layers.set(2);let H=r(v.x1+.028,1.15,v.z-v.demi+.062);s(H,f,m,0,0,0,.0105,.62,.0105);for(let N of[-1,1])s(H,f,m,-.014,N*.26,0,.008,.03,.008,0,0,$i);let C=a(1120,288,(N,B,k)=>{N.fillStyle="#0c0a0b",N.fillRect(0,0,B,k),N.fillStyle="#f6ead2",N.textAlign="center",N.textBaseline="middle",N.font="700 104px BK",N.fillText("CHANGE D\u2019ADDICTION,",B/2,92,B-70),N.fillText("PRENDS TA DOSE D\u2019ART.",B/2,200,B-70)});s(n,new yt(2*v.demi-.02,v.h-v.y1-.03),c(16777215,1.05,C),v.x1+.003,(v.y1+v.h)/2,v.z,1,1,1,0,$i),u(n,"frigo",(v.x0+v.x1)/2,1.2,v.z,v.x1-v.x0+.06,2.3,2*v.demi,"",5)}{let v=hi,T=(v.y1-v.y0)/v.etages,S=2*(v.demi-v.e)-.03,y=v.x1-.075,b=.392,R={};for(let C of["paprika","nature","vinegar"])R[C]=_(sm(p[C],b),sm(p[C],b,5,6));let A=b*p.nature.l/p.nature.h,P=Math.floor(S/(A*.97)),U=S/P;[["vinegar","paprika","nature","vinegar"],["nature"],["vinegar"],["paprika"]].forEach((C,N)=>{let B=v.y0+T*N+.002;for(let k=0;k<P;k++)for(let Z=0;Z<(e?2:3);Z++){let O=C[k%C.length];o(n,R[O],x[O],y-.062-Z*.105,B,v.z-S/2+U*(k+.5)+(d()-.5)*.008,1,1,1,0,$i+(d()-.5)*.09,.05+d()*.03)}});let H=a(1120,288,(C,N,B)=>{C.fillStyle="#0c0a0b",C.fillRect(0,0,N,B),C.fillStyle="#f6ead2",C.textAlign="center",C.textBaseline="middle",C.font="700 190px BK",C.fillText("100 % ADDICTIVE",N/2,154,N-70)});s(n,new yt(2*v.demi-.02,v.h-v.y1-.03),c(16777215,1.05,H),v.x1+.003,(v.y1+v.h)/2,v.z,1,1,1,0,$i),u(n,"rayon",(v.x0+v.x1)/2,1.2,v.z,v.x1-v.x0+.06,2.3,2*v.demi,"",5)}{let v=hh,T=Hr.z1,S=v.x1-v.x0,y=(v.y1-v.y0)/v.etages,b=d1(.365,.07,[.3,.93]),R=om(.36,.066,.05,[.7,.1]),A=om(.236,.064,.04,[.03,.94]),P=new ai(.0165,12,9),U=new _o(.0125,.02,8,1,!0).rotateZ($i),H=[t.mur,15985107,1709849,t.mur,15985107].map(Z=>new At({color:Z,roughness:.22,envMapIntensity:.9,emissive:Z,emissiveIntensity:.22,side:bt})),C=(Z,O,$,W,ee,pe)=>{for(let j=0;j<pe;j++)for(let ie=0;ie<Math.floor(W/.04)-j;ie++)for(let ye=0;ye<Math.floor(ee/.036)-(j>1?1:0);ye++){let te=H[Math.floor(d()*H.length)],re=Z-W/2+.022+ie*.04+j*.018+(d()-.5)*.012,fe=$-ee/2+.018+ye*.036+(d()-.5)*.012,ce=O+.015+j*.022+(d()-.5)*.006,ue=d()*3;if(o(n,P,te,re,ce,fe),!e||j===pe-1)for(let Ie of[-1,1])o(n,U,te,re+Ie*.0225*Math.cos(ue),ce,fe-Ie*.0225*Math.sin(ue),1,1,1,0,ue+(Ie<0?Math.PI:0),0)}};for(let Z of[-1,1]){let O=Z*(v.x0+v.x1)/2;for(let $=0;$<v.etages;$++){let W=v.y0+y*$+.0055,ee=T-.02-$*.085,pe=(Z<0?["lerone","gusa","waves"]:["vrac","waves","lerone"])[$];if(pe==="vrac"){C(O,W,ee-.1,S-.03,.17,3);continue}let j=pe==="waves"?3:2,ie=(S-.02)/j,ye={lerone:b,gusa:R,waves:A}[pe],te=x["bad"+pe],re=pe==="lerone"?.0615:pe==="gusa"?.067:.065;for(let fe=0;fe<j;fe++)for(let ce=0;ce<2;ce++){let ue=O-(S-.02)/2+ie*(fe+.5),Ie=ee-.045-ce*.066,ke=pe==="lerone"?2:3-(ce===0&&d()<.4?1:0);for(let J=0;J<ke;J++)o(n,ye,te,ue+(d()-.5)*.006,W+J*re,Ie-(pe==="lerone"?0:J*.004)+(d()-.5)*.004,1,1,1,pe==="lerone"?0:-.04,(d()-.5)*.03)}}u(n,"bonbons",O,(v.y0+v.y1)/2,T-.08,S,v.y1-v.y0,.22,"",4)}let N=new At({color:13623524,transparent:!0,opacity:.16,roughness:.03,envMapIntensity:1.7,depthWrite:!1,side:bt}),B=Hr.h,k=new Qt([[0,.004],[.066,.004],[.072,.012],[.072,.128],[.062,.146],[.062,.16]].map(Z=>new Me(...Z)),28);for(let[Z,O]of[[-1.47,-7.735],[1.47,-7.735]]){let $=s(n,k,N,Z,B,O);if($.renderOrder=4,$.layers.set(2),s(n,new un(.062,.0035,6,28).rotateX($i),g,Z,B+.16,O),Z>0)for(let W=0;W<5;W++)for(let ee=0;ee<8;ee++){let pe=ee<1?0:.042+.006*d(),j=ee*.9+W*.45;o(n,P,H[Math.floor(d()*5)],Z+pe*Math.cos(j),B+.02+W*.0225,O+pe*Math.sin(j),.98,.98,.98)}else for(let W=0;W<11;W++){let ee=W*2.4,pe=.01+.0042*W,j=.1+.03*W,ie=Z+pe*Math.cos(ee),ye=O+pe*Math.sin(ee),te=H[W%5],re=.165+.03*d(),fe=Math.cos(ee)*Math.sin(j)*re,ce=Math.sin(ee)*Math.sin(j)*re,ue=Math.cos(j)*re,Ie=new wt().setFromUnitVectors(new D(0,1,0),new D(fe,ue,ce).normalize()),ke=new Yt().setFromQuaternion(Ie);o(n,f,H[1],ie+fe/2,B+.012+ue/2,ye+ce/2,.0021,re,.0021,ke.x,ke.y,ke.z),o(n,P,te,ie+fe,B+.012+ue+.008,ye+ce,1.12,1.12,1.12)}}}return{}}var p1=Math.PI,An=p1/2,_r=D,cm=(i,e=1)=>new Ze(i).multiplyScalar(e),Ci=(i,e=.45,t=0,n={})=>new At({color:i,roughness:e,metalness:t,...n}),Ki=(i,e=1,t=null,n={})=>new jt({color:cm(i,e),map:t,...n}),Xs=(i,e,t)=>{let n=En(i,e);return t(n.getContext("2d"),i,e),Yi(n)},Kr=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>setTimeout(i,0)),lm={rouge:{nom:"rouge",mur:11408653,papier:15985107,lueur:[1,.16,.05]},bleu:{nom:"bleu",mur:815037,papier:16052974,lueur:[.08,.36,1]},violet:{nom:"violet",mur:10104998,papier:16052466,lueur:[.7,.12,.85]}};async function um(i,e,t){let n=412,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=lm[window.editionBK]||lm.rouge,o=matchMedia("(pointer:coarse)").matches,a=matchMedia("(prefers-reduced-motion: reduce)"),l=new _i,c=[],u=new Map;l.background=cm(132106);let[f]=await Promise.all([Promise.all(e.map(se=>dr(se.modele,"mur").then(_e=>(_e.scale.setScalar(1.16),_e)))),dp()]),h=new Zt,d=new yt,p=new cn(1,1,1,28),x=new ai(1,20,14);function m(se,_e,ne,Oe=0,Se=l){let Te=new ct;return Te.position.set(se,_e,ne),Te.rotation.y=Oe,Se.add(Te),Te}function g(se,_e,ne,Oe,Se,Te,I=1,E=1,X=1,oe=0,Q=0,we=0){let be=new ot(_e,ne);return be.position.set(Oe,Se,Te),be.scale.set(I,E,X),be.rotation.set(oe,Q,we),se.add(be),window.auditBK?.(se,_e,ne,be),be}function _(se,_e,ne,Oe,Se,Te,I=1,E=1,X=1,oe=0,Q=0,we=0){let be=_e.uuid+ne.uuid;u.has(be)||u.set(be,{geo:_e,mat:ne,list:[]});let le=new tt().compose(new _r(Oe,Se,Te),new wt().setFromEuler(new Yt(oe,Q,we)),new _r(I,E,X));return se.updateWorldMatrix(!0,!1),u.get(be).list.push(le.premultiply(se.matrixWorld)),window.auditBK?.(se,_e,ne,le),le}let M=(se,_e,...ne)=>_(se,h,_e,...ne),v=(se,_e,ne,Oe,Se,Te,I,E=0,X=0,oe=0)=>_(se,d,_e,ne,Oe,Se,Te,I,1,E,X,oe),T=new jt({visible:!1}),S=Ki(0,1,mp(),{transparent:!0,depthWrite:!1,opacity:.8});function y(se,_e,ne,Oe,Se,Te,I,E,X="",oe=10){let Q=g(se,h,T,ne,Oe,Se,Te,I,E);return c.push({id:_e,o:Q,label:X,max:oe}),Q}let b=Ci(986640,.42,.2),R=Ci(12159557,.24,.92),A=Ci(11843258,.22,.92),P=Ci(15920352,.2,.02),U={scene:l,groupe:m,mesh:g,serie:_,b:M,pl:v,cible:y,print:Xs,std:Ci,lit:Ki,rond:p,sphere:x,ombre:S,reel:r,noir:b},H=await Xp(U,s),C=H.sol;await Kr();let N=(se,_e,ne,Oe,Se,Te,I,E,X=16773342)=>{let oe=new Do(X,I,9,E,.7,1.6);return oe.position.set(se,_e,ne),oe.target.position.set(Oe,Se,Te),l.add(oe,oe.target),oe},B=(se,_e,ne,Oe,Se,Te=16772829)=>{let I=new Nr(Te,Oe,Se,1.7);return I.position.set(se,_e,ne),l.add(I),I};l.add(new bi(16767436,5903376,.34)),N(0,4.6,-6,0,1,-7.95,38,.46);for(let se of qi)N(-.5,3.3,se.z,Qe.x+.2,1.45,se.z,26,.3);for(let se of qi)B(Qe.x+.06,se.y1-.14,se.z,2.6,2.2);B(Pn.table[0]+.45,2.5,Pn.table[1]+.85,7,4.2,16767421);for(let se of[-1,1]){M(l,b,se*.85,Qe.bas-.02,-1.75,.035,.035,3.2);for(let[_e,ne,Oe]of[[0,-1,1.27],[-1.55,-1.9,2.3],[-3.2,-9,1.1]]){let Se=m(se*(_e===0?.55:.85),Qe.bas-.13,_e),Te=new _r(se*(Oe-.85),-1.6,ne-_e).normalize();Se.quaternion.setFromUnitVectors(new _r(0,-1,0),Te),g(Se,p,b,0,-.02,0,.04,.15,.04),g(Se,p,Ki(16773340,2.6),0,-.0965,0,.032,.004,.032)}M(l,b,se*.55,Qe.bas-.02,0,.035,.035,.5)}let k=await Fp({serie:_,produits:e,espace:t,models:f});qp(U,H.P,k,s),await Kr();let Z=Hr,O=m(0,Z.h,(Z.z0+Z.z1)/2);{let _e=m(-.2,nn.h*1.92/2+.001,-.02,.13,O);_e.scale.setScalar(1.92);let ne=null;s.nom!=="rouge"&&window.BKfacade?.portrait&&(ne=new Image,ne.src=window.BKfacade.portrait,await ne.decode()),m1(U,_e,k.variantes[s.nom],ne);let Oe=k.ajouter("case1",[new tt().multiplyMatrices(_e.matrixWorld,new tt)],k.variantes[s.nom],s.nom);Oe.exposee=_e;let Se=y(_e,"case1",.05,0,0,.5,.13,.09,"T-shirt",6.6);Se.userData.etui=!0,Se.userData.tarif="T-shirt",v(O,S,-.12,.0015,0,1.15,.42,-An)}{let _e=innerWidth/innerHeight<.82?m(-.4,nn.h*1.92+Wn.h*.42/2+.001,-.06,.22,O):m(1.27,Wn.h*.42/2,.02,-.3,O);k.paquet(_e,"pack0",0,0,0,.42,0,s.nom);let ne=y(_e,"pack0",0,0,0,.11,.15,.06,"Stickers",6.6);ne.userData.etui=!0,ne.userData.tarif="Stickers"}{let se=Ac(28),_e=e.find(E=>E.type==="debardeur"),ne=Cp(_e),Oe=qi.find(E=>E.n===3),Se=m(Qe.x+.11,Oe.y0+.2,Oe.z+.3,-An-.35),Te=1.35;k.ajouter("can1",[_(Se,se.corps,ne,0,0,0,Te,Te,Te,0,-An),_(Se,se.metal,A,0,0,0,Te,Te,Te)],ne);let I=y(Se,"can1",0,.1,0,.17,.24,.17,"",5);I.userData.frigo=!0}for(let[se,_e]of qi.filter(ne=>ne.n<3).map(ne=>[ne,ne.n-1])){let ne=m(Qe.x+.1,se.y0+.2+nn.h*.55,se.z,-An+.14,l);ne.scale.setScalar(1.1),k.etui(ne,_e,s.nom),y(ne,"case"+_e,0,0,0,.38,.13,.1)}await Kr();let $=se=>e.find(_e=>_e.modele===se)?.court||"",W=innerWidth/innerHeight<.82,[ee,pe]=W?[.8,-2.65]:[1.27,-1],j=[{id:"tee-blanc",nom:$("tee-blanc"),x:-ee,y:2.17,z:pe,cable:Qe.bas-2.17,dos:!0,entree:!0},{id:"tee-noir",nom:$("tee-noir"),x:ee,y:2.17,z:pe,cable:Qe.bas-2.17,dos:!0,entree:!0},...["tee-noir","tee-blanc","deb-blanc"].map((se,_e)=>{let ne=qi.find(Oe=>Oe.n===_e+1);return{id:se,nom:$(se),k:1.3,x:Qe.x+.22,y:2.27,z:ne.z,ry:-An,cable:ne.y1-2.27,dos:se!=="deb-blanc",sol:ne.y0+.2}})];for(let se of[-1,1])N(se*.55,3.16,pe+1.35,se*ee,1.4,pe,14,.52);let ie=await Hp(U,j);t.expositions=ie.expositions,await Kr();for(let se of qi){let _e=m(Qe.x-.012,se.y1+.6,se.z,-An),ne=Xs(256,160,(Oe,Se,Te)=>{Oe.fillStyle="#f4ead4",Oe.fillRect(0,0,Se,Te),Oe.strokeStyle="#2a0a08",Oe.lineWidth=5,Oe.strokeRect(10,10,Se-20,Te-20),Oe.fillStyle="#1a0807",Oe.font="700 128px BK",Oe.textAlign="center",Oe.textBaseline="middle",Oe.fillText("0"+se.n,Se/2,Te/2+7);for(let I of[24,Se-24])for(let E of[24,Te-24])Oe.beginPath(),Oe.arc(I,E,5,0,7),Oe.fill()});g(_e,h,Ki(16777215,.78,ne),0,0,0,.225,.14,.012)}let ye=m(0,0,0,0,O),te=m(-1.4,.156,-.17,.42,O),re=Kp({groupe:m,b:M,pl:v,mesh:g,cible:y,serie:_,tube:(se,_e,ne,Oe,Se,Te,I,E="y")=>_(se,p,_e,ne,Oe,Se,Te,I,Te,E==="z"?An:0,0,E==="x"?An:0),metal:b,chrome:A,acier:A,black:b,joint:Ci(328966,.8),red:Ci(11538450,.4),rouge:Ci(11538450,.4),glace:Ci(10466493,.1,0,{transparent:!0,opacity:.2}),ombre:S,sign:Ki,print:Xs,lit:Ki,std:Ci,reel:r});te.scale.setScalar(.8);let fe=re.poste(te);y(te,"radio",0,.02,.01,.69,.31,.24);let ce=te.getWorldPosition(new _r),ue=new _r,Ie=-1,ke=$p(U,O,{x:-.93,y:0,z:-.06,ry:.3,leger:o,nue:!0});Ch(U,ye,-.86,0,.24,P,.55,1.35),v(O,S,-.86,.002,.24,.28,.26,-An),y(ye,"tasse",-.86,.05,.24,.19,.12,.19);let J=await Jp({...U,pl:v},O,{x:.7,y:0,z:-.12,ry:-.1,taille:.56,leger:o}),de=m(1.02,0,.14,0,O),Ee=new Qt([[.057,.011],[.06,.012],[.056,.022],[.049,.04],[.036,.054],[.018,.061],[0,.062]].map(se=>new Me(...se)),36);g(de,p,R,0,.006,0,.066,.012,.066),g(de,Ee,R,0,.012,0),g(de,p,R,0,.08,0,.0035,.018,.0035),g(de,x,R,0,.091,0,.008,.0055,.008),v(O,S,1.02,.002,.14,.24,.22,-An),y(de,"cart",0,.05,0,.17,.14,.17,"Payer",5);let{objet:Pe}=x1(U,ye,{x:.66,z:.27,acier:A,style:s}),xe=await nm(U,{caisse:O,cles:Pe,calme:a,reveiller:()=>J?.reveiller()});try{let se=m(Pn.table[0]-.09,1.2329999999999999,Pn.table[1]-.1,.35),_e=Qo(24,28),ne=await bh();_e.userData.loin=Qo(12,14);let Oe=.355;k.ajouter("chips0",[_(se,_e,ne,0,0,0,Oe,Oe,Oe,-.06)],ne),y(se,"chips0",0,0,0,.25,.36,.12)}catch(se){console.info("Sachet absent",se.message)}try{await am(U,{leger:o,style:s})}catch(se){console.info("Produits absents",se.message)}await Kr();for(let[se,_e]of[[.7,.86],[-.93,.62]])v(O,S,se,.0015,-.08,_e,.34,-An);for(let se=0;se<6;se++){let _e=Hn("photo-c"+se);if(!_e)continue;let ne=m(-Qe.x+.022,2.36-(se/3|0)*.66,-7.45-se%3*.54,An),Oe=Xs(300,380,(Se,Te,I)=>{Se.fillStyle="#f4ead4",Se.fillRect(0,0,Te,I);let E=Te-36,X=I-84,oe=Math.max(E/_e.width,X/_e.height);Se.save(),Se.beginPath(),Se.rect(18,18,E,X),Se.clip(),Se.filter="grayscale(1) contrast(1.16)",Se.drawImage(_e,18+(E-_e.width*oe)/2,18+(X-_e.height*oe)*.25,_e.width*oe,_e.height*oe),Se.restore(),Se.fillStyle="#0f0d0f",Se.font="700 40px BK",Se.textAlign="center",Se.fillText(["TOUJOURS \xC0 L\u2019HEURE","NE PREND PAS LE SAC","A SA PLACE","PAIE EN SOURIRES","D\xC9J\xC0 VU\xB7E","INTERDIT\xB7E DE SOLDES"][se],Te/2,I-24,Te-40)});g(ne,h,Ki(16777215,.62,Oe),0,0,0,.4,.506,.014)}{let se=m(-Qe.x+.022,2.8,-7.99,An),_e=Xs(1500,210,(ne,Oe,Se)=>{ne.fillStyle="#f4ead4",ne.fillRect(0,0,Oe,Se),ne.fillStyle="#0f0d0f",ne.textAlign="center",ne.textBaseline="middle",ne.font="700 158px BK",ne.fillText("CLIENT\xB7E\xB7S FID\xC8LES",Oe/2,Se/2+8,Oe-60)});g(se,h,Ki(16777215,.66,_e),0,0,0,1.48,.207,.014)}{let se=m(-Qe.x+.05,1.45,(ui.z0+ui.z1)/2,An);y(se,"mugshot",0,0,0,ui.z1-ui.z0,2.2,.08,"",5)}for(let[se,_e,ne]of[[-1,["FR\xC9QUENTER UNE BADDIE","PEUT D\xC9CLENCHER UNE","CALVITIE PR\xC9COCE"],-6.35],[1,["UNE SEULE BADDIE","PEUT MENER \xC0 UNE","ADDICTION S\xC9V\xC8RE"],-4.95]]){let Oe=se<0?6.1:8.6,Se=Xs(1536,Math.round(1536*1.98/Oe),(Te,I,E)=>{Te.fillStyle="#f3ead6",Te.fillRect(0,0,I,E),Te.fillStyle="#0e0c0e",Te.textAlign="center",Te.textBaseline="middle";let X=E/3.35;Te.font="700 "+Math.round(X*.98)+"px BK",_e.forEach((oe,Q)=>Te.fillText(oe,I/2,E/2+(Q-1)*X+X*.06,I*.94))});g(l,d,Ki(16777215,.42,Se),se*(Qe.dehors+.004),.33+.99,ne,Oe,1.98,1,0,se*An)}let ge=Zp(U,s);await v1(U,s,H);{let se=Gs,_e=m((se.x0+se.x1)/2,(se.y0+se.y1)/2,se.z+.02);y(_e,"automate",0,0,0,se.x1-se.x0,se.y1-se.y0,.06,"Le distributeur",9)}await Kr();let ve=k.units.find(se=>se.exposee)?.exposee;im(l,[...ie.actifs.map(se=>se.g),Pe,...xe.mobiles,te,J?.objet,ke.objet,ve],c.map(se=>se.o));let He=jp(l,u);C.trier=He,performance.mark("geometrie"),l.environment=await Bp(i,l,C),l.environmentIntensity=.42,await Kr();let Ge=Qp(l);em(l);let Je=Gp(ie,l);function F(se,_e,ne){if(ge.maj(_e,ne),Je.avancer(se,_e,ne,a.matches),ke.maj(_e),J?.maj(se,_e,ne,a.matches),xe.maj(se,_e,ne),fe?.(_e,a.matches),window.BKradio?.playing){ne.getWorldPosition(ue);let Oe=Math.round(20/(1+.34*Math.max(0,ue.distanceTo(ce)-1.1)**1.45))/20;Oe!==Ie&&(Ie=Oe,dispatchEvent(new CustomEvent("oreille-bk",{detail:Oe})))}else Ie=-1}let it={touche:()=>null,viser(){},frapper(){},etat:()=>null,forcer(){}};return{servir(){},portant:ie,scene:l,sol:C,trier:He,stock:k,tissus:null,focus:c,maj:F,afficheur(){},clips:[],signal:Ge,chargerVille:ge.chargerVille,souffle:Je,fanion:it,patronne:xe,eclair:()=>{},reveiller:()=>J?.reveiller()}}function m1({mesh:i,groupe:e,std:t,print:n},r,s,o){let{fourreau:a,bout:l}=Ec(),{l:c,h:u,p:f}=nn,h=.15,d=t(15327437,.8,0,{side:bt}),p=new Zt(1,1,1),x=.0016,m=s.clone();m.side=bt,i(r,a,m,-h*.5,0,0);let g=e(h*.5,0,0,0,r);i(g,l,s,0,0,0);let _=c-.004,M=0;i(g,p,d,M,-u/2+.0035,0,_,x,f-.005);for(let b of[-1,1])i(g,p,d,M,b<0?-.006:-u/2+.0135,b*(f/2-.0034),_,b<0?u-.018:.022,x);i(g,p,d,c/2-.0015,0,0,x,u-.004,f-.005);let v=n(1024,420,(b,R,A)=>{b.fillStyle="#f3f1ec",b.fillRect(0,0,R,A),b.save(),b.translate(R*.79,A*.5),o?b.drawImage(o,-A*.36,-A*.44,A*.72,A*.72*o.height/o.width):Tc(b,-A*.36,-A*.44,A*.72,A*1.14),b.restore();for(let P=0;P<9;P++){let U=A*(.06+P*.115),H=b.createLinearGradient(0,U-9,0,U+9);H.addColorStop(0,"rgba(60,50,45,0)"),H.addColorStop(.5,"rgba(60,50,45,.05)"),H.addColorStop(1,"rgba(60,50,45,0)"),b.fillStyle=H,b.fillRect(0,U-9,R,18)}}),T=g1(_-.012,u-.016,f-.014,.013),S=T.attributes.uv,y=T.attributes.position;for(let b=0;b<y.count;b++){let R=y.getX(b),A=y.getY(b);S.setXY(b,R/(_-.012)+.5,A/(u-.016)+.5),y.setY(b,A+(A>0?.0045*Math.sin(R*46+1)*(1-Math.abs(y.getZ(b))/.04):0))}T.computeVertexNormals(),i(g,T,t(16777215,.92,0,{map:v}),-.002,.0045,0)}function g1(i,e,t,n){let r=new Zt(i,e,t,28,8,6),s=r.attributes.position,o=new _r,a=new _r;for(let l=0;l<s.count;l++)o.fromBufferAttribute(s,l),a.set(Math.max(-i/2+n,Math.min(i/2-n,o.x)),Math.max(-e/2+n,Math.min(e/2-n,o.y)),Math.max(-t/2+n,Math.min(t/2-n,o.z))),o.sub(a),o.lengthSq()>1e-12&&o.normalize().multiplyScalar(n),o.add(a),s.setXYZ(l,o.x,o.y,o.z);return r}function x1({mesh:i,groupe:e,std:t,pl:n,ombre:r,rond:s},o,{x:a,z:l,acier:c,style:u}){let f=e(a,0,l,-.5,o),h=t(u.mur,.3,.05),d=(x,m)=>{let g=e(0,.004,0,x,f),_=new Fn;_.absarc(0,-.018,.0135,-1.2,Math.PI+1.2,!1),_.lineTo(-.0038,-.036),_.lineTo(-.0038,-.078),_.lineTo(0,-.082),_.lineTo(.0038,-.076);for(let v=0;v<5;v++)_.lineTo(.0038+(v%2?.0028:0),-.072+v*.006),_.lineTo(.0038+(v%2?0:.0024),-.069+v*.006);_.lineTo(.0038,-.036);let M=new Mi;M.absarc(0,-.013,.0034,0,7,!0),_.holes.push(M),i(g,new Vi(_,{depth:.0022,bevelEnabled:!1}),c,0,m*.003,0,1.25,1.25,1,-Math.PI/2)};d(.35,0),d(-.45,1),i(f,new un(.017,.0011,6,26),c,0,.007,.006,1,1,1,Math.PI/2-.12);let p=e(.032,.004,.026,.9,f);return i(p,s,h,0,0,0,.017,.006,.017),i(p,new Zt(.034,.006,.052),h,0,0,.026),i(p,new Zt(.024,8e-4,.034),t(15985107,.6),0,.0034,.028),n(o,r,a,.0012,l,.2,.18,-Math.PI/2),{objet:f}}async function v1({scene:i,mesh:e,print:t},n,r){let s=async f=>{let h=new Image;return h.src=f,await h.decode(),h},o=window.BKfacade;if(!o)return;let a=await s(o.rideau),l=Ph(a),c=Qe.haut-Qe.leve,u=new jt({map:l,color:new Ze(.8,.8,.8)});if(l.offset.set(0,0),l.repeat.set(1,c/Qe.haut),e(i,new yt(2*Qe.rideau,c),u,0,Qe.leve+c/2,-.06),o.automate){let f=Ph(await s(o.automate)),h=Gs;e(i,new yt(h.x1-h.x0,h.y1-h.y0),new jt({map:f,color:new Ze(1.15,1.15,1.15)}),(h.x0+h.x1)/2,(h.y0+h.y1)/2,h.z+.004)}for(let[f,h]of[[-1,"gauche"],[1,"droit"]])if(o["volet-"+h]){let d=Ph(await s(o["volet-"+h]));e(i,new yt(zn.x1-zn.x0,zn.h),new jt({map:d,color:new Ze(1.05,1.05,1.05)}),f*(zn.x0+zn.x1)/2,zn.h/2,zn.z+.004)}}function Ph(i){let e=new Lt(i);return e.colorSpace=_t,e.anisotropy=8,e.needsUpdate=!0,e}function hm(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}var _1={x:1.95,y:3.35,z:-6.9,yaw:.36+Math.PI,pitch:-.42};window.creerBoutique=async({canvas:i,plateau:e,stick:t,spots:n,items:r,rayons:s,selectThing:o,highlight:a,help:l,reduced:c,perdu:u,basketState:f,held:h})=>{let d=i.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new Os({canvas:i,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=Br,p.toneMapping=Fo,p.toneMappingExposure=1.06;let x=new Bt(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let m=new Map(hm().produits.map(q=>[q.id,q])),g=s.portants.map(q=>{let K=r.get(q),w=m.get(K?.modele||q);if(!w)throw Error("Mod\xE8le du portant absent");return{...w,id:q,modele:w.id,court:K?.nom||"Indisponible",prix:K?.prix??0,tarif:K?K.statut==="archive"?"Archive":K.statut==="bientot"?"Bient\xF4t":K.prix+" \u20AC":"Indisponible"}}),_=q=>q.map(K=>{let w=g.findIndex(L=>L.id===K);if(w<0)throw Error("Emplacement 3D sans mod\xE8le");return w}),M={comptoir:_(s.cartouches),canettes:_(s.canettes)},v=document.querySelector("#pack-pin"),T=document.querySelector("#cam-pin");T.onclick=()=>o("cam04"),performance.mark("moteur");let S=await um(p,g,M);if(u())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let y=Dp(S.scene),b=null,R=null,A=null,P={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:S.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let U=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,H=Np(p,S.scene,x,U),C=H.target,N=null,B=null,k=null,Z=!0,O=0,$=52,W=62,ee=U?89e4:177e4,pe=ee,j=0,ie=0,ye=0,te=0,re=!0,fe=.03,ce=!0;function ue(){let q=innerWidth,K=innerHeight,w=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(pe/(q*K)));p.setSize(Math.round(q*w),Math.round(K*w),!1),H.setSize(i.width,i.height),S.sol.taille(i.width,i.height),x.aspect=q/K,$=Pe(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),W=Math.max($,x.aspect>1.45?76:x.aspect<.59?92:65);let L=x.aspect,z=L<.82;x.fov=Nt.lerp($,W,O);let V=Ae=>W===$?1:Pe((Ae-$)/(W-$),0,1),Y=(Ae,Le)=>Math.atan(Ae/Le/L)*360/Ee;xe.home[1]=z?1.05:.95,xe.home[3]=z?.02:.015,xe.home[5]=V(z?70:58),xe.counter[1]=z?-6.1:Pe(-7.72+1.72/(L*Math.tan(.5)),-6.05,-5.2),xe.counter[3]=z?-.15:-.29,xe.counter[5]=V(z?74:56),xe.rack[0]=-1.72,xe.rack[5]=V(Pe(Y(2.3,Qe.x+1.72),50,104)),xe.rack[3]=z?.02:.025,xe.door[0]=z?-4.3:-3.1,xe.door[1]=4.15,xe.door[2]=z?.06:.13,xe.door[3]=z?.12:.14,xe.door[5]=V(z?84:66),N?ne():!R&&B&&xe[B]&&!ge.length&&F(xe[B]),x.updateProjectionMatrix(),R&&b.cadrer(),ce=!0}let Ie=new AbortController,ke={signal:Ie.signal};addEventListener("resize",()=>{re||ue()},ke);let J=x.position,de=x.rotation,Ee=Math.PI,Pe=Nt.clamp,xe={counter:[0,-5.6,0,-.075,1.58,0],home:[0,.95,0,.015,1.58,1],rack:[-1.9,-4.95,-Ee/2,-.035,1.6,1],door:[-3.55,4,.1,.13,1.58,1]},ge=[],ve=null,He=null,Ge=0,Je=0;function F([q,K,w,L,z,V=1]){O!==V&&(O=V,x.fov=Nt.lerp($,W,V),x.updateProjectionMatrix()),J.set(q,z,K),de.set(L,w,0),ce=!0}function it(q,K=!1){let w=np([J.x,J.z],q.slice(0,2));if(!w)return!1;let L=ip(w),z=[J.x,J.z,de.y,de.x,J.y,O],V=q.slice();V[5]??=1,V[2]=z[2]+Math.atan2(Math.sin(V[2]-z[2]),Math.cos(V[2]-z[2]));let Y=K?Math.max(.22,L.longueur/2.65):Pe(.42+L.longueur*.141+Math.abs(V[2]-z[2])*.095,.49,1.73);return ge=[{from:z,to:V,duration:Y,age:0,guide:L}],K&&y.placer(V[0],V[1]),!0}function se(){He=null,Ge=Je=0,t.firstElementChild.style.transform=""}function _e(){Re=null,ht=null,ge=[],y.effacer(),ve=null,se(),h.clear()}function ne(){let q=x.aspect<.82;if(N.numero===4){let{x:K,y:w,z:L,yaw:z,pitch:V}=_1;J.set(K,w,L),de.set(V,z,0),x.fov=Pe(Math.atan(.958/x.aspect)*360/Ee,69,101)}else J.set(-2.05,2.95,-.45),de.set(q?-.3:-.33,q?-.3:-.34,0),x.fov=q?Pe(Math.atan(.431/x.aspect)*360/Ee,70,91):54;x.updateProjectionMatrix(),ce=!0}function Oe(q,K=4){if(q&&N&&K!==N.numero){N.numero=K,ne(),S.sol.epoque=-1;return}if(q!==!!N){if(Ii.stop(),_e(),Re=ht=null,Z=!1,q)N={pose:[J.x,J.z,de.y,de.x,J.y,O],anchor:B,numero:K},B=null,e(!1),v.hidden=!0,ne();else{let w=N;N=null,B=w.anchor,F(w.pose),a(B),x.fov=Nt.lerp($,W,O),x.updateProjectionMatrix(),S.sol.epoque=-1,ce=!0}S.signal(null,0,1)}}function Se(q){if(!(N||R)&&Object.hasOwn(xe,q)){if(Ii.stop(),_e(),Z=!1,Re=null,ht=null,B=q,a(q),c.matches){F(xe[q]);return}it(xe[q])||(B=null,a(null))}}function Te(q,K){let w=J.x,L=J.z;mr([w,L],[w+q,L+K])?(J.x+=q,J.z+=K):(mr([w,L],[w+q,L])&&(J.x+=q),mr([J.x,L],[J.x,L+K])&&(J.z+=K)),ce=!0}let I=(...q)=>Number(q.some(K=>h.has(K)));function E(q){let K=Ge+I("d")-I("q","a"),w=Je+I("z","w","arrowup")-I("s","arrowdown"),L=I("arrowleft")-I("arrowright"),z=q*2.15;if((K||w)&&(J.y>1.82||O>1.01)){let V=c.matches?1:1-Math.exp(-9*q);F([J.x,J.z,de.y,de.x,Nt.lerp(J.y,1.58,V),Nt.lerp(O,1,V)])}if(L||K||w){B&&(B=null,a(null)),Z=!1,ge=[],y.effacer(),de.y+=L*q*1.72;let V=Math.cos(de.y),Y=Math.sin(de.y),Ae=z/Math.max(1,Math.hypot(K,w));Te((K*V-w*Y)*Ae,(-w*V-K*Y)*Ae);return}if(!ge.length&&!Z&&!ve&&!ht&&!A&&Ii.avancer(q,Re&&Be(Re.x,Re.y,6)?null:Re,Jr),ge.length){let V=ge[0],Y=Math.min(1,(V.age+=q)/V.duration),Ae=Y*Y*(3-2*Y),Le=V.from.map((Ce,ze)=>Nt.lerp(Ce,V.to[ze],Ae));[Le[0],Le[1]]=V.guide.position(Ae),Y>=1?(ge.shift(),B&&xe[B]?F(xe[B]):F(Le)):F(Le)}}let X=new No,oe=new Me,Q=new D,we=new Tn(new D(0,1,0),0),be=new si,le=new D,he=new It(new D(-.5,-.5,-.5),new D(.5,.5,.5));for(let q of S.focus)q.o.updateWorldMatrix(!0,!1),q.inv=q.o.matrixWorld.clone().invert(),q.centre=new D().setFromMatrixPosition(q.o.matrixWorld);let Ne=Qd.map(({x:q,z:K,demiX:w,demiZ:L,h:z})=>new It(new D(q-w,0,K-L),new D(q+w,z,K+L))),G=new D,me=!1;function ae(q,K){X.setFromCamera(oe.set(q/innerWidth*2-1,1-K/innerHeight*2),x);let w=1/0,L=null;for(let z of S.focus)if(!z.o.userData.absent&&(be.copy(X.ray).applyMatrix4(z.inv),be.intersectBox(he,le))){let V=le.applyMatrix4(z.o.matrixWorld).distanceToSquared(J);V<w&&(w=V,L=z)}me=!1;for(let z of Ne)if(X.ray.intersectBox(z,G)){let V=L?.id.startsWith("souvenir")?.17:.001;if(G.distanceTo(J)+V<Math.sqrt(w))return me=!0,null}return L&&(L.recul=Math.sqrt(w)),L}let Fe=q=>!!q&&/^(pack|case)\d+$/.test(q.id)&&S.stock.indisponible(q.id,X.ray);function Ue(){let q=new Map;for(let K of S.stock.units)!K.disponible&&!q.has(K.code)&&(Q.copy(K.centre).project(x),Q.z>0&&Q.z<1&&Math.abs(Q.x)<.95&&Math.abs(Q.y)<.9&&q.set(K.code,[Math.round((Q.x+1)*innerWidth/2),Math.round((1-Q.y)*innerHeight/2)]));return[...q.values()]}function Be(q,K,w=0){let L=S.fanion.touche(q,K,x);if(!(L||w&&S.fanion.touche(q,K,x,w)))return!1;let V=ae(q,K);return!V||!!L&&L<V.recul}let $e=[0,.07,-.07,.14,-.14,.22,-.22,.3,-.3,.38,-.38];function at(){if(re||ge.length||R||A||N)return null;x.updateMatrixWorld();for(let q of[0,-.06,.06,-.12,.12])for(let K of $e){let w=innerWidth*(.5+q),L=innerHeight*(.5+K),z=ae(w,L);if(z&&z.id!=="door"&&!Fe(z)&&z.recul<2.5)return{f:z,x:w,y:L}}return null}function De(q,K,w){o(q.id,{x:K,y:w,edition:q.o.userData.edition})}function Ke(q,K){return X.setFromCamera(oe.set(q/innerWidth*2-1,1-K/innerHeight*2),x),X.ray}for(let q of S.focus)if(q.label&&!q.id.startsWith("film")){let K=document.createElement("button");if(K.dataset.id=q.id,K.hidden=!0,K.textContent=q.id==="door"?"\u2197":"+",q.o.userData.tarif){K.className="tarif",K.dataset.p=q.id,K.textContent=q.o.userData.tarif;let L=document.createElement("i");L.textContent="+",K.append(L)}q.o.userData.expo&&(K.className="article-3d",K.setAttribute("title",q.label));let w=document.createElement("span");w.textContent=q.label,K.append(w),K.setAttribute("aria-label",q.label+(q.o.userData.piece?", voir le paquet":"")),q.o.userData.etui&&(K.title=q.label),K.onclick=()=>{let L=K.getBoundingClientRect();o(q.id,{x:L.x+L.width/2,y:L.y+L.height/2})},n.append(K),q.el=K}function lt(){v.hidden=!!N||B!=="counter"||!!ge.length||x.aspect>=.82,x.updateMatrixWorld();let q=[];T.hidden=!0,v.hidden||(Q.set(0,.86,-7.5).project(x),v.style.top=Math.round((1-Q.y)*innerHeight/2+(x.aspect<.82?11:0))+"px"),n.dataset.vue=B||"";for(let K of S.focus)if(K.el){let w=K.el;if(K.shown=!1,ge.length||K.o.userData.etui&&B!=="counter"||K.o.userData.expo&&!K.o.userData.rack&&B!=="home"&&B||B==="home"&&(!K.o.userData.expo||K.o.userData.rack)||B==="counter"&&K.o.userData.expo||B==="door"&&K.id!=="automate"||B==="rack"&&!K.o.userData.rack||(Q.copy(K.centre),Q.distanceTo(J)>K.max))continue;if(K.o.userData.piece){if(B!=="counter"&&Q.distanceTo(J)>8)continue;Q.y=2.5}else K.o.userData.expo?Q.y-=K.o.userData.rack?K.id==="deb-blanc"?.6:.74:.62:K.o.userData.etui?Q.y+=K.id==="pack0"?.125:.185:K.id.startsWith("film")?Q.y+=.49:K.id==="cart"?Q.y+=.13:K.id==="automate"&&(Q.y-=innerHeight<520?.12:.62);Q.project(x);let L=(Q.x+1)*innerWidth/2,z=(1-Q.y)*innerHeight/2,V=K.o.userData.piece?innerWidth<670?33:45:22;if(Q.z>1||Q.z<0||L<V||L>innerWidth-V||z<(innerHeight<480?52:81)||z>innerHeight-90||K.o.userData.piece&&B!=="counter"&&(q.some(Y=>Math.abs(Y.x-L)<74&&Math.abs(Y.y-z)<40)||Math.cos(de.y)<.4)||!K.o.userData.piece&&(q.some(Y=>Math.abs(Y.x-L)<(Y.tag?65:44)&&Math.abs(Y.y-z)<39)||!K.o.userData.expo&&!K.o.userData.etui&&K.id!=="automate"&&ae(L,z)?.id!==K.id))continue;w.style.transform="translate3d("+Math.round(L)+"px,"+Math.round(z)+"px,0) translate(-50%,-50%)",K.shown=!0,q.push({x:L,y:z,tag:K.o.userData.piece})}for(let K of S.focus)K.el&&K.el.hidden===K.shown&&(K.el.hidden=!K.shown)}let Re=null,ht=null,Gt=!1,dn=null,qs=S.focus.filter(q=>{let K=q.o.userData;return K.piece||K.expo||K.frigo});function Jr(q,K){B&&(B=null,a(null)),Z=!1,y.effacer(),ge=[],de.y+=q,de.x=Pe(de.x+K,-1.09,1.07),ce=!0}let Ii=Up(c);for(let q of S.focus)if(q.el){let K=()=>{ht=q,Re=null},w=()=>{ht===q&&(ht=null)};q.el.onpointerenter=K,q.el.onpointerleave=w,q.el.onfocus=K,q.el.onblur=w}let di=null;function ra(q){x.updateMatrixWorld();let K=J.z<-4.9&&Math.abs(J.x)<1.7&&Math.cos(de.y)>.69&&de.x>-.845&&de.x<.42&&!ge.length,w=K&&e.selection(),L=w&&qs.find(Le=>Le.o.userData.piece&&Le.id===w)||ht||!ve&&Re&&ae(Re.x,Re.y);if(L?.o?.userData.expo&&Re&&!ve){let Le=di?.id===L.id?Re.x-di.x:0,Ce=di?.id===L.id?Re.y-di.y:0;di?.id!==L.id?(S.souffle.pousser(L.o.userData.expo,0,-.16,.5),dispatchEvent(new CustomEvent("son-bk",{detail:{nom:"cintre",volume:.4,vitesse:.95+.1*Math.random(),mini:420}}))):(Le||Ce)&&S.souffle.pousser(L.o.userData.expo,Pe(-Le*.0042,-.35,.35),Pe(-Ce*.0015,-.2,.2),Pe(-Le*.017,-1.3,1.3)),di={id:L.id,x:Re.x,y:Re.y}}else di=null;let z=null,V=0,Y=100;if(!ge.length&&!Z)for(let Le of qs){Q.copy(Le.centre);let Ce=Q.distanceTo(J);if(Q.project(x),Q.z<0||Q.z>1||Math.abs(Q.x)>1.05||Math.abs(Q.y)>1.08)continue;let ze=L===Le,Xe=Le.o.userData.piece?3.7:Le.o.userData.frigo?2.36:2.08;if(!ze&&(Ce>Xe||Math.abs(Q.x)>.72||Math.abs(Q.y)>.77))continue;let rt=ze?-1:Math.hypot(Q.x,Q.y*.62)+Ce*.102-(Le===dn?.035:0);rt>=Y||!ze&&ae((1+Q.x)*innerWidth/2,(1-Q.y)*innerHeight/2)!==Le||(Y=rt,z=Le,V=ze?1:Nt.smoothstep(Xe-Ce,0,.92))}dn!==z&&(dn?.el?.classList.remove("lit"),z?.el?.classList.add("lit"),dn=z),S.signal(dn,V,q);let Ae=K;(Ae||Gt!==Ae)&&e(Ae,dn?.o.userData.piece?dn.id:null),Gt=Ae}i.onpointerdown=q=>{q.button!==0&&q.button!==2||ve||(Re=ht=null,i.setPointerCapture(q.pointerId),ve={id:q.pointerId,x:q.clientX,y:q.clientY,d:0,button:q.button},q.button===0&&!R&&!A&&!N&&Be(q.clientX,q.clientY,q.pointerType==="mouse"?0:16)&&(ve.tissu=!0,S.fanion.frapper(Ke(q.clientX,q.clientY))))},i.oncontextmenu=q=>q.preventDefault(),i.onpointerleave=()=>{Re=null},i.onpointermove=q=>{let K=q.clientX,w=q.clientY;if(!ve){Re=q.pointerType==="mouse"&&!re&&!ge.length&&!R&&!A?{x:K,y:w}:null;let V=ae(K,w);i.style.cursor=V&&!Fe(V)?"pointer":"grab";return}if(q.pointerId!==ve.id)return;if(ve.tissu){ve.x=K,ve.y=w;return}let L=K-ve.x,z=w-ve.y;ve.x=K,ve.y=w,ve.d+=Math.abs(L)+Math.abs(z),!(ve.d<5)&&Jr(...Ii.glisser(q,L,z,x.fov))},i.onpointerup=q=>{if(!ve||ve.id!==q.pointerId)return;if(ve.tissu){ve=null;return}let K=ve.d<5&&ve.button===0;if(ve=null,!K)return;let w=ae(q.clientX,q.clientY);if(Fe(w))return;if(w){De(w,q.clientX,q.clientY);return}if(me)return;let L=X.ray.intersectPlane(we,new D);if(L&&L.distanceTo(J)<12){let[z,V]=tp(L.x,L.z);if(Math.hypot(z-J.x,V-J.z)<.06)return;B=null,Z=!1,a(null);let Y=[z,V,de.y,de.x,1.58,1];c.matches?F(Y):it(Y,!0)}},i.onpointercancel=()=>ve=null;function pi(q){if(q.pointerId!==He)return;let K=t.getBoundingClientRect(),w=q.clientX-K.left-K.width/2,L=q.clientY-K.top-K.height/2,z=K.width*.33,V=Math.max(z,Math.hypot(w,L));Ge=w/V,Je=-L/V,t.firstElementChild.style.transform="translate("+Ge*z+"px,"+-Je*z+"px)"}t.onpointerdown=q=>{He=q.pointerId,t.setPointerCapture(He),pi(q)},t.onpointermove=pi,t.onlostpointercapture=se,addEventListener("blur",_e,ke);function jr(q,K){if(q.startsWith("mur:")){let w=K?.x!=null&&ae(K.x,K.y);return S.stock.portant(q.slice(4),J,w?.o?.userData.expo)}return x.updateMatrixWorld(),oe.set(K?.x!=null?K.x/innerWidth*2-1:0,K?.y!=null?1-K.y/innerHeight*2:0),X.setFromCamera(oe,x),S.stock.chercher(q,X.ray,x,oe,K?.edition)||(q.startsWith("chips")?S.stock.units.find(w=>w.code===q):null)}function sa(q,K,w){if(R||A||N)return!1;Ii.stop(),_e(),Re=ht=null,Z=!1,e(!1),l("");let L=q.startsWith("mur:")||q.startsWith("can")?"rack":"counter";K?.x==null&&!q.startsWith("chips")&&(B!==L||!jr(q,K))&&Se(L);let z=A={code:q,point:K,animation:w,debut:performance.now()},V=q.startsWith("mur:")?S.stock.portant(q.slice(4)):S.stock.units.find(Y=>Y.code===q);return V&&(b??=ia(S,x),z.charge=!0,b.haute(V).finally(()=>{z.charge=!1})),!0}function oa(){let{code:q,point:K,animation:w}=A;A=null;let L=performance.now(),z=jr(q,K);if(!z){w.absent();return}b??=ia(S,x),b.installer(z),R={u:z,animation:w,debut:L},P.uid=z.uid,P.angle=0,P.depart=z.centre.toArray(),P.style=z.style,S.trier.retrait(z,!0),S.sol.epoque=-1,ce=!0,S.clips.forEach(V=>V.pause()),w.pret(z.uid,z.style)}function Qr(){A=null,R?(R.u.type==="mur"&&S.souffle.pousser(R.u.produit.id,.42,.55,1.9),S.trier.retrait(R.u,!1),b.ranger(),R=null,P.uid=null,S.sol.epoque=-1,ce=!0):ge.length&&(_e(),B=null,a(null),ce=!0),h.clear(),ie=0}let es=0,aa=()=>{es=performance.now()};for(let q of["pointermove","pointerdown","keydown","focusin"])addEventListener(q,aa,{passive:!0,...ke});function mi(q){if(re)return;(!ie||ce||Z||ve||He||h.size||ge.length||R||A||N)&&(es=q);let K=q-es>2100,w=P.repos&&!K;P.repos=K;let L=K?c.matches?5:U?15:24:60;if(ie&&!w&&q-ie<1e3/L-.65){te=requestAnimationFrame(mi);return}let z=ie&&!w?Pe((q-ie)/1e3,0,K?.22:.11):1/60;ye+=z,ie=q,j++,k===null&&j>1&&(k=q);let V=Z&&!c.matches?Pe((q-(k??q))/790,0,1):1;if(Z&&V<1){let Le=(1-V)**3;J.z=xe[B][1]+.23*Le,J.y=xe[B][4]-.046*Le,ce=!0}else Z&&(Z=!1,B&&F(xe[B]));if(H.reveal.value=V,p.info.reset(),!N&&!R){if(E(z),!K&&j%90===0&&!ge.length&&!ve&&!He&&!h.size){let Le=Math.min(ee,Math.max(46e4,innerWidth*innerHeight*.61)),Ce=fe>.029?Math.max(Le,pe*.85):fe<.019?Math.min(ee,pe*1.14):pe;Ce!==pe&&(pe=Ce,ue())}A&&!ge.length&&(!A.charge||performance.now()-A.debut>450)&&oa(),!R&&!A&&ra(z),y.avancer(z,!!ge.length)}if(R){let Le=R.animation.update(z);if(R&&Le){let Ce=ce;Ce&&(S.sol.actualiser(x,ye,!0,!0),S.sol.rendre(p,S.scene,x,[]),S.trier(x,!1),ce=!1),(Ce||Le.change||b.neuf)&&(b.neuf=!1,P.imagesPrise++,P.angle=Le.angle,b.rendre(Le),H.render(b,Ce),la(),R.debut!==null&&(P.premiereImage={cpuMs:Math.round((performance.now()-R.debut)*10)/10,appels:P.appels,programmes:P.programmes},R.debut=null)),te=requestAnimationFrame(mi);return}}let Y=ve?.tissu?ve:!ve&&!ht&&Re;S.fanion.viser(Y&&!N?Ke(Y.x,Y.y):null),S.maj(z,c.matches?0:ye,x,!!N||navigator.connection?.saveData||V<.7,!1,.45+.55*V,!K),j===1&&performance.mark("avantSol");let Ae=S.sol.actualiser(x,ye,ce,c.matches);Ae&&S.sol.rendre(p,S.scene,x,[]),(Ae||ce)&&S.trier(x,!1),j===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=j===1,P.imagesMonde++,H.render(),la(),ce&&(N||lt(),ce=!1),K||(fe=.9*fe+.1*z),te=requestAnimationFrame(mi)}function la(){let{render:q,memory:K}=p.info;P.programmes=p.info.programs?.length,P.appels=q.calls,P.triangles=q.triangles,P.textures=K.textures,P.geometries=K.geometries}function Ys(q){if(q===re)return;if(re=q,re){Ii.stop(),Re=ht=null,cancelAnimationFrame(te),A?(ve=null,se(),h.clear()):(ge.length&&(B=null,a(null)),_e()),S.clips.forEach(L=>L.pause());return}ie=0;let[K,w]=f();S.afficheur(K,K?w:""),ue(),mi(performance.now())}function ca(q,K=0){ue();let w=xe[q].slice();w[2]+=K,F(w),B=q,a(q),Z=(q==="counter"||q==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let q=xe.counter;F(q),x.updateMatrixWorld(),S.scene.updateMatrixWorld(),b=ia(S,x),b.installer(S.stock.units.find(z=>z.code==="case0"&&z.disponible)||S.stock.units.find(z=>z.type==="case")),b.preparer(),p.setRenderTarget(C);try{await Promise.all([p.compileAsync(S.scene,x),p.compileAsync(b.scene,b.camera)])}finally{b.ranger(),p.setRenderTarget(null)}let K=new Set,w=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(z=>setTimeout(z,0)),L=performance.now();S.scene.traverse(z=>{for(let V of[z.material].flat())if(V){for(let Y of Object.values(V))Y?.isTexture&&Y.image&&K.add(Y);for(let Y of Object.values(V.uniforms||{}))Y?.value?.isTexture&&Y.value.image&&K.add(Y.value)}});for(let z of K){if(u())break;p.initTexture(z),performance.now()-L>9&&(await w(),L=performance.now())}u()||(S.scene.updateMatrixWorld(),await w(),S.sol.rendre(p,S.scene,x,[]),p.setRenderTarget(null),await w())}window.cuireCameras&&window.cuireCameras((q,K,w,L,z,V,Y=1.12)=>(J.set(q,K,w),x.lookAt(L,Y,z),x.fov=V,x.updateProjectionMatrix(),x.updateMatrixWorld(),S.maj(0,0,x,!0,!1),S.sol.rendre(p,S.scene,x,[]),S.trier(x,!1),H.render(),i));async function Nc(){let q=async()=>{do await new Promise(K=>setTimeout(K,60));while((R||A||re||ve||ge.length)&&!u())};b??=ia(S,x);for(let K of["pack0","case0","can1","case1","chips0"]){if(await q(),u())return;let w=S.stock.units.find(Y=>Y.code===K&&Y.disponible);if(!w)continue;if(await b.haute(w),await q(),u())return;b.installer(w),b.preparer();let L=b.textures(),z=p.getRenderTarget();p.setRenderTarget(C);let V=p.compileAsync(b.scene,b.camera);p.setRenderTarget(z),b.ranger(),await V;for(let Y of L){if(await q(),u())return;p.initTexture(Y)}}performance.mark("articles")}if(performance.mark("shaders"),u())throw Error("Contexte perdu pendant la compilation");function Uc(){Ys(!0),Ie.abort(),cancelAnimationFrame(te);for(let q of["onpointerdown","onpointermove","onpointerup","onpointercancel","onpointerleave","oncontextmenu"])i[q]=null;for(let q of[S.scene,b?.scene])q?.traverse(K=>{K.geometry?.dispose();for(let w of[K.material].flat())w?.dispose?.()});b?.scene.clear(),S.scene.clear();try{p.dispose()}catch{}}return{start:ca,go:Se,suspend:Ys,prechauffer:Nc,liberer:Uc,devant:()=>{let q=at();return q&&{id:q.f.id,x:q.x,y:q.y}},toucher(){let q=at();return q&&De(q.f,q.x,q.y),!!q},camera04:Oe,regard:Ii,prendre:sa,reposer:Qr,mesures:()=>({...P,aVenir:Ue(),tissus:S.souffle.nombre,fanion:S.fanion.etat(x)}),capturer(q){if(!N||re)return;let K=x.aspect;function w(){x.updateMatrixWorld(),S.sol.rendre(p,S.scene,x,[]),S.trier(x,!1),H.render()}try{x.aspect=9/16,ne(),w(),q(i)}finally{x.aspect=K,ne(),w(),S.sol.epoque=-1}},chargerVille:S.chargerVille,projeter(q,K,w){x.updateMatrixWorld();let L=new D(q,K,w).project(x);return L.z<1?[(L.x+1)*innerWidth/2,(1-L.y)*innerHeight/2]:null},patronne:S.patronne,eclair:S.eclair,reveiller:S.reveiller,pousser:S.souffle.pousser,balancement:S.souffle.etat,pose:()=>[J.x,J.z,de.y,de.x,J.y,O],finish(){Z&&(Z=!1,B&&F(xe[B]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
