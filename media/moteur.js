(()=>{var yd=0,Fu=1,vd=2;var or=1,Md=2,no=3,fi=0,Hn=1,Kt=2,xs=0,io=1,fa=2,Ou=3,Bu=4,Sd=5;var ar=100,bd=101,Td=102,wd=103,Ad=104,Ed=200,Rd=201,Cd=202,Id=203,zu=204,ku=205,Pd=206,Ld=207,Dd=208,Nd=209,Ud=210,Fd=211,Od=212,Bd=213,zd=214,hl=0,dl=1,pl=2,Ur=3,ml=4,gl=5,xl=6,_l=7,Gu=0,kd=1,Gd=2,hi=0,Vu=1,Hu=2,Wu=3,ha=4,Xu=5,qu=6,Yu=7,Mu="attached",Vd="detached",Ku=300,lr=301,so=302,zl=303,kl=304,mn=1e3,oi=1001,Fr=1002,ln=1003,Gl=1004;var cr=1005;var Pt=1006,ro=1007;var Jt=1008;var Zn=1009,Zu=1010,ju=1011,oo=1012,Vl=1013,Mi=1014,ni=1015,un=1016,Hl=1017,Wl=1018,ur=1020,Ju=35902,$u=35899,Qu=1021,ef=1022,Cn=1023,rs=1026,_s=1027,Gi=1028,Xl=1029,Ns=1030,ql=1031;var Yl=1033,da=33776,pa=33777,ma=33778,ga=33779,Kl=35840,Zl=35841,jl=35842,Jl=35843,$l=36196,Ql=37492,ec=37496,tc=37488,nc=37489,xa=37490,ic=37491,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,uc=37814,fc=37815,hc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,yc=36494,vc=36495,Mc=36283,Sc=36284,_a=36285,bc=36286;var $s=2300,Qs=2301,ul=2302,Su=2303,bu=2400,Tu=2401,Or=2402,Hd=2500;var tf=0,ya=1,ao=2,Wd=3200,nf=3201;var Tc=0,Xd=1,Si="",Ot="srgb",kn="srgb-linear",Uo="linear",Bt="srgb";var fl=7680;var qd=519,Yd=512,Kd=513,Zd=514,sf=515,jd=516,Jd=517,rf=518,of=519,af=35044,wc=35048;var lf="300 es",ai=2e3,Br=2001;function zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=zr("canvas");return i.style.display="block",i}var wh={},kr=null;function Fo(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function Qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Qd(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=Qd(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Js(...i){let e=i.join(" ");e in wh||(wh[e]=!0,rt(...i))}function ep(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tp={[hl]:hl,[pl]:xl,[ml]:ml,[Ur]:gl,[dl]:dl,[xl]:pl,[_l]:_l,[gl]:Ur},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Po=Math.PI/180,er=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function Gm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Wm(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function Zm(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(Ah=i);let e=Ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(i){return i*Po}function $m(i){return i*er}function Qm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(i,e){if(e.constructor===Float32Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hf(i,e){if(e.constructor===Float32Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _t={DEG2RAD:Po,RAD2DEG:er,generateUUID:bi,clamp:Mt,euclideanModulo:cf,mapLinear:Gm,inverseLerp:Vm,lerp:Lo,damp:Hm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:Km,randFloatSpread:Zm,seededRandom:jm,degToRad:Jm,radToDeg:$m,isPowerOfTwo:Qm,ceilPowerOfTwo:e1,floorPowerOfTwo:uf,setQuaternionFromProperEuler:t1,normalize:hf,denormalize:ff},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a}else{l=l*m+h*a,c=c*m+d*a,u=u*m+p*a,f=f*m+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new O,Eh=new Yt,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],S=s[4],M=s[7],b=s[2],y=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*g+a*S+l*y,r[6]=o*m+a*M+l*_,r[1]=c*x+u*v+f*b,r[4]=c*g+u*S+f*y,r[7]=c*m+u*M+f*_,r[2]=h*x+d*v+p*b,r[5]=h*g+d*S+p*y,r[8]=h*m+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new mt,Rh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var bt=n1();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=zr("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i1=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jc(s[o].image)):r.push(jc(s[o]))}else r=jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var s1=0,Jc=new O,on=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=Pt,o=Jt,a=Cn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=bi(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ku;on.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,b=(m+1)/2,y=(u+h)/4,_=(f+x)/4,T=(p+g)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r1,e,o1)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ws.crossVectors(n,Qn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ws.crossVectors(n,Qn)),ws.normalize(),Oa.crossVectors(Qn,ws),s[0]=ws.x,s[4]=Oa.x,s[8]=Qn.x,s[1]=ws.y,s[5]=Oa.y,s[9]=Qn.y,s[2]=ws.z,s[6]=Oa.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],S=n[7],M=n[11],b=n[15],y=s[0],_=s[4],T=s[8],R=s[12],w=s[1],C=s[5],D=s[9],A=s[13],E=s[2],I=s[6],L=s[10],N=s[14],H=s[3],U=s[7],z=s[11],G=s[15];return r[0]=o*y+a*w+l*E+c*H,r[4]=o*_+a*C+l*I+c*U,r[8]=o*T+a*D+l*L+c*z,r[12]=o*R+a*A+l*N+c*G,r[1]=u*y+f*w+h*E+d*H,r[5]=u*_+f*C+h*I+d*U,r[9]=u*T+f*D+h*L+d*z,r[13]=u*R+f*A+h*N+d*G,r[2]=p*y+x*w+g*E+m*H,r[6]=p*_+x*C+g*I+m*U,r[10]=p*T+x*D+g*L+m*z,r[14]=p*R+x*A+g*N+m*G,r[3]=v*y+S*w+M*E+b*H,r[7]=v*_+S*C+M*I+b*U,r[11]=v*T+S*D+M*L+b*z,r[15]=v*R+S*A+M*N+b*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*d-c*h,S=a*d-c*f,M=a*h-l*f,b=o*d-c*u,y=o*h-l*u,_=o*f-a*u;return t*(x*v-g*S+m*M)-n*(p*v-g*b+m*y)+s*(p*S-x*b+m*_)-r*(p*M-x*y+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*a-n*o,S=t*l-s*o,M=t*c-r*o,b=n*l-s*a,y=n*c-r*a,_=s*c-r*l,T=u*x-f*p,R=u*g-h*p,w=u*m-d*p,C=f*g-h*x,D=f*m-d*x,A=h*m-d*g,E=v*A-S*D+M*C+b*w-y*R+_*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=(a*A-l*D+c*C)*I,e[1]=(s*D-n*A-r*C)*I,e[2]=(x*_-g*y+m*b)*I,e[3]=(h*y-f*_-d*b)*I,e[4]=(l*w-o*A-c*R)*I,e[5]=(t*A-s*w+r*R)*I,e[6]=(g*M-p*_-m*S)*I,e[7]=(u*_-h*M+d*S)*I,e[8]=(o*D-a*w+c*T)*I,e[9]=(n*w-t*D-r*T)*I,e[10]=(p*y-x*M+m*v)*I,e[11]=(f*M-u*y-d*v)*I,e[12]=(a*R-o*C-l*T)*I,e[13]=(t*C-n*R+s*T)*I,e[14]=(x*S-p*b-g*v)*I,e[15]=(u*b-f*S+h*v)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,x=o*u,g=o*f,m=a*f,v=l*c,S=l*u,M=l*f,b=n.x,y=n.y,_=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(h+m))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(p+S)*_,s[9]=(g-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ai)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new O,xi=new Ze,r1=new O(0,0,0),o1=new O(1,1,1),ws=new O,Oa=new O,Qn=new O,Ih=new Ze,Ph=new Yt,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a1=0,Lh=new O,Sr=new Yt,Ji=new Ze,Ba=new O,Mo=new O,l1=new O,c1=new Yt,Dh=new O(1,0,0),Nh=new O(0,1,0),Uh=new O(0,0,1),Fh={type:"added"},u1={type:"removed"},br={type:"childadded",child:null},$c={type:"childremoved",child:null},jt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new sn,n=new Yt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new mt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Mo,Ba,this.up):Ji.lookAt(Ba,Mo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),br.child=e,this.dispatchEvent(br),br.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,c1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new O(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},za={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=cf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return bt.workingToColorSpace(Dn.copy(this),e),Math.round(Mt(Dn.r*255,0,255))*65536+Math.round(Mt(Dn.g*255,0,255))*256+Math.round(Mt(Dn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ot){bt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(za);let n=Lo(As.h,za.h,t),s=Lo(As.s,za.s,t),r=Lo(As.l,za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new it;it.NAMES=np;var Bo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new O,$i=new O,eu=new O,Qi=new O,Tr=new O,wr=new O,Oh=new O,tu=new O,nu=new O,iu=new O,su=new Ct,ru=new Ct,ou=new Ct,Ps=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),$i.subVectors(n,t),eu.subVectors(e,t);let o=_i.dot(_i),a=_i.dot($i),l=_i.dot(eu),c=$i.dot($i),u=$i.dot(eu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,n),ou.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),$i.subVectors(e,t),_i.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,n),wr.subVectors(r,n),tu.subVectors(e,n);let l=Tr.dot(tu),c=wr.dot(tu);if(l<=0&&c<=0)return t.copy(n);nu.subVectors(e,s);let u=Tr.dot(nu),f=wr.dot(nu);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Tr,o);iu.subVectors(e,r);let d=Tr.dot(iu),p=wr.dot(iu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(wr,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Oh.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Oh,a);let m=1/(g+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ga.subVectors(this.max,So),Ar.subVectors(e.a,So),Er.subVectors(e.b,So),Rr.subVectors(e.c,So),Es.subVectors(Er,Ar),Rs.subVectors(Rr,Er),Ys.subVectors(Ar,Rr);let t=[0,-Es.z,Es.y,0,-Rs.z,Rs.y,0,-Ys.z,Ys.y,Es.z,0,-Es.x,Rs.z,0,-Rs.x,Ys.z,0,-Ys.x,-Es.y,Es.x,0,-Rs.y,Rs.x,0,-Ys.y,Ys.x,0];return!au(t,Ar,Er,Rr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Ar,Er,Rr,Ga))?!1:(Va.crossVectors(Es,Rs),t=[Va.x,Va.y,Va.z],au(t,Ar,Er,Rr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new O,new O,new O,new O,new O,new O,new O,new O],yi=new O,ka=new wt,Ar=new O,Er=new O,Rr=new O,Es=new O,Rs=new O,Ys=new O,So=new O,Ga=new O,Va=new O,Ks=new O;function au(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),u=n.dot(Ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var is=h1();function h1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function d1(i){Math.abs(i)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),i=Mt(i,-65504,65504),is.floatView[0]=i;let e=is.uint32View[0],t=e>>23&511;return is.baseTable[t]+((e&8388607)>>is.shiftTable[t])}function p1(i){let e=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[e]+(i&1023)]+is.exponentTable[e],is.floatView[0]}var zo=class{static toHalfFloat(e){return d1(e)}static fromHalfFloat(e){return p1(e)}},pn=new O,Ha=new Te,m1=0,Ut=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ff(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.array)}};var Wr=class extends Ut{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ko=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},g1=new wt,bo=new O,lu=new O,An=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(lu)),this.expandByPoint(bo.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},x1=0,ri=new Ze,cu=new jt,Cr=new O,ei=new wt,To=new wt,bn=new O,ct=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?Go:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ei.min,To.min),ei.expandByPoint(bn),bn.addVectors(ei.max,To.max),ei.expandByPoint(bn)):(ei.expandByPoint(To.min),ei.expandByPoint(To.max))}ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),bn.add(Cr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;let u=new O,f=new O,h=new O,d=new Te,p=new Te,x=new Te,g=new O,m=new O;function v(R,w,C){c[R]=c[w]=c[C]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,C),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),a[R].add(g),a[w].add(g),a[C].add(g),l[R].add(m),l[w].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,w=S.length;R<w;++R){let C=S[R],D=C.start,A=C.count;for(let E=D,I=D+A;E<I;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new O,b=new O,y=new O,_=new O;function T(R){y.fromBufferAttribute(s,R),_.copy(y);let w=a[R];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),b.crossVectors(_,w);let D=b.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,w=n.count;R<w;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Ut(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=af,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new O,qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ff(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.data.array)}},uu=new O,_1=new O,y1=new mt,zn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uu.subVectors(n,t).cross(_1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y1.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v1=0,Nn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=io,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=ku,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new O,fu=new O,Wa=new O,Xa=new O,li=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fu.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(fu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fu).addScaledVector(Wa,h),d}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(u),_,T,R,w,C,D,A,E,I,L,N,H;if(M>=b&&M>=y?(R=l,D=f,I=p,H=m,l>=0?(_=c,T=u,w=h,C=d,A=x,E=g,L=v,N=S):(_=u,T=c,w=d,C=h,A=g,E=x,L=S,N=v)):b>=y?(R=c,D=h,I=x,H=v,c>=0?(_=u,T=l,w=d,C=f,A=g,E=p,L=S,N=m):(_=l,T=u,w=f,C=d,A=p,E=g,L=m,N=S)):(R=u,D=d,I=g,H=S,u>=0?(_=l,T=c,w=f,C=h,A=p,E=x,L=m,N=v):(_=c,T=l,w=h,C=f,A=x,E=p,L=v,N=m)),R===0)return null;let U=_/R,z=T/R,G=1/R,Q=w-U*D,Y=C-z*D,V=A-U*I,ue=E-z*I,fe=L-U*H,$=N-z*H,J=fe*ue-$*V,Z=Q*$-Y*fe,ae=V*Y-ue*Q;if(s){if(J<0||Z<0||ae<0)return null}else if((J<0||Z<0||ae<0)&&(J>0||Z>0||ae>0))return null;let le=J+Z+ae;if(le===0)return null;let re=G*(J*D+Z*I+ae*H);return(le>0?re<0:re>0)?null:this.at(re/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zh=new Ze,Zs=new li,qa=new An,kh=new O,Ya=new O,Ka=new O,Za=new O,hu=new O,ja=new O,Gh=new O,Ja=new O,pt=class extends jt{constructor(e=new ct,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(hu.fromBufferAttribute(f,e),o?ja.addScaledVector(hu,u):ja.addScaledVector(hu.sub(t),u))}t.add(ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(qa.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(qa,kh)===null||Zs.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let y=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);s=$a(this,m,e,n,c,u,f,y,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=$a(this,o,e,n,c,u,f,v,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let y=M,_=M+1,T=M+2;s=$a(this,m,e,n,c,u,f,y,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,S=g+1,M=g+2;s=$a(this,o,e,n,c,u,f,v,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function M1(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fi,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function $a(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ya),i.getVertexPosition(l,Ka),i.getVertexPosition(c,Za);let u=M1(i,e,t,n,Ya,Ka,Za,Gh);if(u){let f=new O;Ps.getBarycoord(Gh,Ya,Ka,Za,f),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,l,c,f,new Te)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,l,c,f,new Te)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Ps.getNormal(Ya,Ka,Za,h.normal),u.face=h,u.barycoord=f}return u}var wo=new Ct,Vh=new Ct,Hh=new Ct,S1=new Ct,Wh=new Ze,Qa=new O,du=new An,Xh=new Ze,pu=new li,Vo=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(s),e.ray.intersectsSphere(du)!==!1&&(Xh.copy(s).invert(),pu.copy(e.ray).applyMatrix4(Xh),!(this.boundingBox!==null&&pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vh.fromBufferAttribute(s.attributes.skinIndex,e),Hh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hh.getComponent(r);if(o!==0){let a=Vh.getComponent(r);Wh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(S1.copy(wo).applyMatrix4(Wh),o)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,u=ln,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qh=new Ze,b1=new Ze,Ho=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:b1;qh.multiplyMatrices(a,t[r]),qh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yn(t,e,e,Cn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},os=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new Ze,Yh=new Ze,el=[],Kh=new wt,T1=new Ze,Ao=new pt,Eo=new An,as=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Kh.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Eo.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Yh.multiplyMatrices(n,Ir),Ao.matrixWorld=Yh,Ao.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(s*this.count),s,this.count,Gi,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new An,w1=new Te(.5,.5),tl=new O,Rn=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,m-p,b-v).normalize(),s[1].setComponents(c+o,d+u,m+p,b+v).normalize(),s[2].setComponents(c+a,d+f,m+x,b+S).normalize(),s[3].setComponents(c-a,d-f,m-x,b-S).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,d-h,m-g,b-M).normalize();else if(s[4].setComponents(c-l,d-h,m-g,b-M).normalize(),t===ai)s[5].setComponents(c+l,d+h,m+g,b+M).normalize();else if(t===Br)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=w1.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new Ze,Sl=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rn),n[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Kr=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new O,Tl=new O,jh=new Ze,Ro=new li,nl=new An,mu=new O,Jh=new O,tr=class extends jt{constructor(e=new ct,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Tl);e.setAttribute("lineDistance",new Xe(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;jh.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),v=u.getX(x+1),S=il(this,e,Ro,l,m,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=il(this,e,Ro,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=il(this,e,Ro,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=il(this,e,Ro,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),Tl.fromBufferAttribute(a,r),t.distanceSqToSegment(bl,Tl,mu,Jh)>n)return;mu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mu);if(!(c<e.near||c>e.far))return{distance:c,point:Jh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $h=new O,Qh=new O,Wo=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$h.fromBufferAttribute(t,s),Qh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$h.distanceTo(Qh);e.setAttribute("lineDistance",new Xe(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new Ze,wu=new li,sl=new An,rl=new O,nr=class extends jt{constructor(e=new ct,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;ed.copy(s).invert(),wu.copy(e.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);rl.fromBufferAttribute(f,g),td(rl,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)rl.fromBufferAttribute(f,p),td(rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(i,e,t,n,s,r,o){let a=wu.distanceSqToPoint(i);if(a<t){let l=new O;wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends on{constructor(e,t,n,s,r=Pt,o=Pt,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ir=class extends on{constructor(e=[],t=lr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends on{constructor(e,t,n=Mi,s,r,o,a=ln,l=ln,c,u=rs,f=1){if(u!==rs&&u!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ko=class extends ls{constructor(e,t=Mi,n=lr,s,r,o=ln,a=ln,l,c=rs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zo=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function p(x,g,m,v,S,M,b,y,_,T,R){let w=M/_,C=b/T,D=M/2,A=b/2,E=y/2,I=_+1,L=T+1,N=0,H=0,U=new O;for(let z=0;z<L;z++){let G=z*C-A;for(let Q=0;Q<I;Q++){let Y=Q*w-D;U[x]=Y*v,U[g]=G*S,U[m]=E,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=y>0?1:-1,u.push(U.x,U.y,U.z),f.push(Q/_),f.push(1-z/T),N+=1}}for(let z=0;z<T;z++)for(let G=0;G<_;G++){let Q=h+G+I*z,Y=h+G+I*(z+1),V=h+(G+1)+I*(z+1),ue=h+(G+1)+I*z;l.push(Q,Y,ue),l.push(Y,V,ue),H+=6}a.addGroup(d,H,R),d+=H,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cs=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function v(){let M=new O,b=new O,y=0,_=(t-e)/n;for(let T=0;T<=r;T++){let R=[],w=T/r,C=w*(t-e)+e;for(let D=0;D<=s;D++){let A=D/s,E=A*l+a,I=Math.sin(E),L=Math.cos(E);b.x=C*I,b.y=-w*n+g,b.z=C*L,f.push(b.x,b.y,b.z),M.set(I,_,L).normalize(),h.push(M.x,M.y,M.z),d.push(A,1-w),R.push(p++)}x.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let w=x[R][T],C=x[R+1][T],D=x[R+1][T+1],A=x[R][T+1];(e>0||R!==0)&&(u.push(w,C,A),y+=3),(t>0||R!==r-1)&&(u.push(C,D,A),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){let b=p,y=new Te,_=new O,T=0,R=M===!0?e:t,w=M===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let E=D/s*l+a,I=Math.cos(E),L=Math.sin(E);_.x=R*L,_.y=g*w,_.z=R*I,f.push(_.x,_.y,_.z),h.push(0,w,0),y.x=I*.5+.5,y.y=L*.5*w+.5,d.push(y.x,y.y),p++}for(let D=0;D<s;D++){let A=b+D,E=C+D;M===!0?u.push(E,E+1,A):u.push(E+1,E,A),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends jr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nd=new O,id=new O,gu=new df,xu=new df,_u=new df,vi=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(id.subVectors(s[0],s[1]).add(s[0]),c=id);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),gu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),xu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),_u.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),xu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),_u.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(gu.calc(l),xu.calc(l),_u.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function A1(i,e){let t=1-i;return t*t*e}function E1(i,e){return 2*(1-i)*i*e}function R1(i,e){return i*i*e}function Do(i,e,t,n){return A1(i,e)+E1(i,t)+R1(i,n)}function C1(i,e){let t=1-i;return t*t*t*e}function I1(i,e){let t=1-i;return 3*t*t*i*e}function P1(i,e){return 3*(1-i)*i*i*e}function L1(i,e){return i*i*i*e}function No(i,e,t,n,s){return C1(i,e)+I1(i,t)+P1(i,n)+L1(i,s)}var jo=class extends ti{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends ti{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends ti{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ti{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends ti{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends ti{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(sd(a,l.x,c.x,u.x,f.x),sd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:vi,CubicBezierCurve:jo,CubicBezierCurve3:Al,EllipseCurve:jr,LineCurve:Jo,LineCurve3:El,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Qo,SplineCurve:ea}),Cl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ci=class extends Cl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $o(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jo(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new jr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends ci{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ci().fromJSON(s))}return this}};function D1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ip(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=B1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ta(r,o,t,a,l,c,0),o}function ip(i,e,t,n,s){let r;if(s===Z1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=rd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rd(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(ia(r),r=r.next),r}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||nn(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,o){if(!i)return;!o&&r&&H1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?U1(i,n,s,r):N1(i)){e.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=F1(sr(i),e),ta(i,e,t,n,s,r,2)):o===2&&O1(i,e,t,n,s,r):ta(sr(i),e,t,n,s,r,1);break}}}function N1(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Co(s,a,r,l,o,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),g=Math.max(u,f,h),m=Au(d,p,e,t,n),v=Au(x,g,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Co(a,u,l,f,c,h,S.x,S.y)&&nn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Co(a,u,l,f,c,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Co(a,u,l,f,c,h,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Co(a,u,l,f,c,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function F1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Jr(n,s)&&rp(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return sr(t)}function O1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q1(o,a)){let l=op(o,a);o=sr(o,o.next),l=sr(l,l.next),ta(o,e,t,n,s,r,0),ta(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function B1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ip(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(X1(c))}s.sort(z1);for(let r=0;r<s.length;r++)t=k1(s[r],t);return t}function z1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function k1(i,e){let t=G1(i,e);if(!t)return e;let n=op(t,i);return sr(n,n.next),sr(t,t.next)}function G1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&V1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function V1(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function H1(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,W1(s)}function W1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function X1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Co(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sp(i,e,t,n,s,r,o,a)}function q1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Y1(i,e)&&(na(i,e)&&na(e,i)&&K1(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||Jr(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let s=al(nn(i,e,t)),r=al(nn(i,e,n)),o=al(nn(t,n,i)),a=al(nn(t,n,e));return!!(s!==r&&o!==a||s===0&&ol(i,t,e)||r===0&&ol(i,n,e)||o===0&&ol(t,i,n)||a===0&&ol(t,e,n))}function ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function al(i){return i>0?1:i<0?-1:0}function Y1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function K1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=Eu(i.i,i.x,i.y),n=Eu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rd(i,e,t,n){let s=Eu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ru=class{static triangulate(e,t,n=2){return D1(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];od(e),ad(n,e);let o=e.length;t.forEach(od);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ad(n,t[l]);let a=Ru.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ui=class i extends ct{constructor(e=new Gn([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:j1,S,M=!1,b,y,_,T;if(m){S=m.getSpacedPoints(u),M=!0,h=!1;let X=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,X),y=new O,_=new O,T=new O}h||(g=0,d=0,p=0,x=0);let R=a.extractPoints(c),w=R.shape,C=R.holes;if(!Ci.isClockWise(w)){w=w.reverse();for(let X=0,ne=C.length;X<ne;X++){let j=C[X];Ci.isClockWise(j)&&(C[X]=j.reverse())}}function A(X){let j=10000000000000001e-36,ce=X[0];for(let de=1;de<=X.length;de++){let ge=de%X.length,q=X[ge],ee=q.x-ce.x,pe=q.y-ce.y,Ae=ee*ee+pe*pe,k=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(ce.x),Math.abs(ce.y)),qe=j*k*k;if(Ae<=qe){X.splice(ge,1),de--;continue}ce=q}}A(w),C.forEach(A);let E=C.length,I=w;for(let X=0;X<E;X++){let ne=C[X];w=w.concat(ne)}function L(X,ne,j){return ne||dt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ne,j)}let N=w.length;function H(X,ne,j){let ce,de,ge,q=X.x-ne.x,ee=X.y-ne.y,pe=j.x-X.x,Ae=j.y-X.y,k=q*q+ee*ee,qe=q*Ae-ee*pe;if(Math.abs(qe)>Number.EPSILON){let _e=Math.sqrt(k),We=Math.sqrt(pe*pe+Ae*Ae),ye=ne.x-ee/_e,St=ne.y+q/_e,Ke=j.x-Ae/We,at=j.y+pe/We,B=((Ke-ye)*Ae-(at-St)*pe)/(q*Ae-ee*pe);ce=ye+q*B-X.x,de=St+ee*B-X.y;let P=ce*ce+de*de;if(P<=2)return new Te(ce,de);ge=Math.sqrt(P/2)}else{let _e=!1;q>Number.EPSILON?pe>Number.EPSILON&&(_e=!0):q<-Number.EPSILON?pe<-Number.EPSILON&&(_e=!0):Math.sign(ee)===Math.sign(Ae)&&(_e=!0),_e?(ce=-ee,de=q,ge=Math.sqrt(k)):(ce=q,de=ee,ge=Math.sqrt(k/2))}return new Te(ce/ge,de/ge)}let U=[];for(let X=0,ne=I.length,j=ne-1,ce=X+1;X<ne;X++,j++,ce++)j===ne&&(j=0),ce===ne&&(ce=0),U[X]=H(I[X],I[j],I[ce]);let z=[],G,Q=U.concat();for(let X=0,ne=E;X<ne;X++){let j=C[X];G=[];for(let ce=0,de=j.length,ge=de-1,q=ce+1;ce<de;ce++,ge++,q++)ge===de&&(ge=0),q===de&&(q=0),G[ce]=H(j[ce],j[ge],j[q]);z.push(G),Q=Q.concat(G)}let Y;if(g===0)Y=Ci.triangulateShape(I,C);else{let X=[],ne=[];for(let j=0;j<g;j++){let ce=j/g,de=d*Math.cos(ce*Math.PI/2),ge=p*Math.sin(ce*Math.PI/2)+x;for(let q=0,ee=I.length;q<ee;q++){let pe=L(I[q],U[q],ge);Z(pe.x,pe.y,-de),ce===0&&X.push(pe)}for(let q=0,ee=E;q<ee;q++){let pe=C[q];G=z[q];let Ae=[];for(let k=0,qe=pe.length;k<qe;k++){let _e=L(pe[k],G[k],ge);Z(_e.x,_e.y,-de),ce===0&&Ae.push(_e)}ce===0&&ne.push(Ae)}}Y=Ci.triangulateShape(X,ne)}let V=Y.length,ue=p+x;for(let X=0;X<N;X++){let ne=h?L(w[X],Q[X],ue):w[X];M?(_.copy(b.normals[0]).multiplyScalar(ne.x),y.copy(b.binormals[0]).multiplyScalar(ne.y),T.copy(S[0]).add(_).add(y),Z(T.x,T.y,T.z)):Z(ne.x,ne.y,0)}for(let X=1;X<=u;X++)for(let ne=0;ne<N;ne++){let j=h?L(w[ne],Q[ne],ue):w[ne];M?(_.copy(b.normals[X]).multiplyScalar(j.x),y.copy(b.binormals[X]).multiplyScalar(j.y),T.copy(S[X]).add(_).add(y),Z(T.x,T.y,T.z)):Z(j.x,j.y,f/u*X)}for(let X=g-1;X>=0;X--){let ne=X/g,j=d*Math.cos(ne*Math.PI/2),ce=p*Math.sin(ne*Math.PI/2)+x;for(let de=0,ge=I.length;de<ge;de++){let q=L(I[de],U[de],ce);Z(q.x,q.y,f+j)}for(let de=0,ge=C.length;de<ge;de++){let q=C[de];G=z[de];for(let ee=0,pe=q.length;ee<pe;ee++){let Ae=L(q[ee],G[ee],ce);M?Z(Ae.x,Ae.y+S[u-1].y,S[u-1].x+j):Z(Ae.x,Ae.y,f+j)}}}fe(),$();function fe(){let X=s.length/3;if(h){let ne=0,j=N*ne;for(let ce=0;ce<V;ce++){let de=Y[ce];ae(de[2]+j,de[1]+j,de[0]+j)}ne=u+g*2,j=N*ne;for(let ce=0;ce<V;ce++){let de=Y[ce];ae(de[0]+j,de[1]+j,de[2]+j)}}else{for(let ne=0;ne<V;ne++){let j=Y[ne];ae(j[2],j[1],j[0])}for(let ne=0;ne<V;ne++){let j=Y[ne];ae(j[0]+N*u,j[1]+N*u,j[2]+N*u)}}n.addGroup(X,s.length/3-X,0)}function $(){let X=s.length/3,ne=0;J(I,ne),ne+=I.length;for(let j=0,ce=C.length;j<ce;j++){let de=C[j];J(de,ne),ne+=de.length}n.addGroup(X,s.length/3-X,1)}function J(X,ne){let j=X.length;for(;--j>=0;){let ce=j,de=j-1;de<0&&(de=X.length-1);for(let ge=0,q=u+g*2;ge<q;ge++){let ee=N*ge,pe=N*(ge+1),Ae=ne+ce+ee,k=ne+de+ee,qe=ne+de+pe,_e=ne+ce+pe;le(Ae,k,qe,_e)}}}function Z(X,ne,j){l.push(X),l.push(ne),l.push(j)}function ae(X,ne,j){re(X),re(ne),re(j);let ce=s.length/3,de=v.generateTopUV(n,s,ce-3,ce-2,ce-1);W(de[0]),W(de[1]),W(de[2])}function le(X,ne,j,ce){re(X),re(ne),re(ce),re(ne),re(j),re(ce);let de=s.length/3,ge=v.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);W(ge[0]),W(ge[1]),W(ge[3]),W(ge[1]),W(ge[2]),W(ge[3])}function re(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function W(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return J1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rl[s.type]().fromJSON(s)),new i(n,e.options)}},j1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-f),new Te(h,1-p),new Te(x,1-m)]:[new Te(a,1-l),new Te(u,1-f),new Te(d,1-p),new Te(g,1-m)]}};function J1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cn=class i extends ct{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new O,h=new Te,d=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let S=n+v*u*s,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*M,f.y=e[y].y,f.z=e[y].x*b,o.push(f.x,f.y,f.z),h.x=v/t,h.y=y/(e.length-1),a.push(h.x,h.y);let _=l[3*y+0]*M,T=l[3*y+1],R=l[3*y+0]*b;c.push(_,T,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,b=M,y=M+e.length,_=M+e.length+1,T=M+1;r.push(b,y,T),r.push(_,T,y)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var en=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-o;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,M=v+c*(m+1),b=v+1+c*(m+1),y=v+1+c*m;d.push(S,M,y),d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Di=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new O,p=new Te;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,S=v,M=v+n+1,b=v+n+2,y=v+1;a.push(S,M,y),a.push(M,b,y)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sa=class i extends ct{constructor(e=new Gn([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ci.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ci.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],S=v[0]+f,M=v[1]+f,b=v[2]+f;n.push(S,M,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function $1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ni=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,h=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,M=o+S*a,b=e*Math.cos(M),y=Math.sqrt(e*e-b*b),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let R=T/t,w=s+R*r;f.x=-y*Math.cos(w),f.y=b,f.z=y*Math.sin(w),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(R+_,1-S),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=u[m][v+1],M=u[m][v],b=u[m+1][v],y=u[m+1][v+1];(m!==0||o>0)&&d.push(S,M,y),(m!==n-1||l<Math.PI)&&d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var an=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,S=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ui=class i extends ct{constructor(e=new Qo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Te,u=new O,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),v(),m()}function g(S){u=e.getPointAt(S/t,u);let M=o.normals[S],b=o.binormals[S];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,T=Math.sin(_),R=-Math.cos(_);l.x=R*M.x+T*b.x,l.y=R*M.y+T*b.y,l.z=R*M.z+T*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let b=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),_=(s+1)*S+M,T=(s+1)*(S-1)+M;p.push(b,y,T),p.push(y,_,T)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ld(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var ap={clone:fr,merge:Un},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $r=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ng(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function cd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ig(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qr=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-n;break;case Or:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,l=2*n-t;break;case Or:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+v*o[c+b]+S*o[l+b]+M*o[f+b];return r}},Ll=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Dl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*h+p*2,v=f[m],S=f[m+1],M=e*h+p*2,b=u[M],y=u[M+1],_=rg(n,t,v,b,s);r[p]=lp(_,x,S,y,g)}return r}};function lp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=lp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Io(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Io(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Io(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&km(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Qs;var us=class extends Kn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=$s;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="color";var fs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};fs.prototype.ValueTypeName="number";var Ul=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},hs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Kn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=$s;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ls.prototype.ValueTypeName="vector";var oa=class{constructor(e="",t=-1,n=[],s=Hd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ag(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=ng(l);l=cd(l,1,u),c=cd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function og(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fs;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return ra;case"quaternion":return hs;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ag(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=og(i.type);if(i.times===void 0){let n=[],s=[];ig(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Io(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Fl,Oi=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},Cu=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ns[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:S,value:M})=>{if(S)m.close();else{x+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,_=u.length;y<_;y++){let T=u[y];T.onProgress&&T.onProgress(b)}m.enqueue(M),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Cu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ii.add(`file:${e}`,c);let u=ns[e];delete ns[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Ol=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Pr.get(o);f===void 0&&(f=[],Pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=zr("img");function l(){u(),t&&t(this);let f=Pr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Ii.remove(`image:${e}`);let h=Pr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Bi=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new Ol(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rr=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zi=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new Ze,dd=new O,pd=new O,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rn,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new O,cl=new Yt,Ri=new O,aa=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ll,cl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new O,md=new Te,gd=new Te,Qt=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Iu=class extends to{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},la=class extends rr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Pu=class extends to{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},ps=class extends rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ms=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends to{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vu=new WeakMap,ca=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{vu.has(o)===!0?(s&&s(vu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),vu.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Dr=1,Ds=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Lr,Dr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Lr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",lg=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",cg="[^"+mf.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",gf),fg=/(WCOD+)?/.source.replace("WCOD",cg),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),pg=new RegExp("^"+ug+fg+hg+dg+"$"),mg=["material","materials","bones","map"],Du=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Du;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);var xd=new Ze,ua=class{constructor(e,t,n=0,s=1/0){this.ray=new li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,n,t);return n.sort(_d),n}};function _d(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}var Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function xf(i,e,t,n){let s=gg(n);switch(t){case Qu:return i*e;case Gi:return i*e/s.components*s.byteLength;case Xl:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case ql:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case xa:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case yc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case Zn:case Zu:return{byteLength:1,components:1};case oo:case ju:case un:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case Mi:case Vl:case ni:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _g(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Hg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r2=`#ifdef USE_GRADIENTMAP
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
}`,o2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m2=`PhysicalMaterial material;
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
#endif`,g2=`uniform sampler2D dfgLUT;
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
}`,x2=`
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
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
#endif`,y2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R2=`#if defined( USE_POINTS_UV )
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
#endif`,C2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L2=`#if defined( USE_MORPHCOLORS )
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
#endif`,D2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N2=`#ifdef USE_MORPHTARGETS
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
#endif`,U2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G2=`#ifdef USE_NORMALMAP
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
#endif`,V2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:yg,alphahash_pars_fragment:vg,alphamap_fragment:Mg,alphamap_pars_fragment:Sg,alphatest_fragment:bg,alphatest_pars_fragment:Tg,aomap_fragment:wg,aomap_pars_fragment:Ag,batching_pars_vertex:Eg,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Ig,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:kg,color_vertex:Gg,common:Vg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:Kg,colorspace_pars_fragment:Zg,envmap_fragment:jg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:$g,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:u2,envmap_vertex:e2,fog_vertex:t2,fog_pars_vertex:n2,fog_fragment:i2,fog_pars_fragment:s2,gradientmap_pars_fragment:r2,lightmap_pars_fragment:o2,lights_lambert_fragment:a2,lights_lambert_pars_fragment:l2,lights_pars_begin:c2,lights_toon_fragment:f2,lights_toon_pars_fragment:h2,lights_phong_fragment:d2,lights_phong_pars_fragment:p2,lights_physical_fragment:m2,lights_physical_pars_fragment:g2,lights_fragment_begin:x2,lights_fragment_maps:_2,lights_fragment_end:y2,lightprobes_pars_fragment:v2,logdepthbuf_fragment:M2,logdepthbuf_pars_fragment:S2,logdepthbuf_pars_vertex:b2,logdepthbuf_vertex:T2,map_fragment:w2,map_pars_fragment:A2,map_particle_fragment:E2,map_particle_pars_fragment:R2,metalnessmap_fragment:C2,metalnessmap_pars_fragment:I2,morphinstance_vertex:P2,morphcolor_vertex:L2,morphnormal_vertex:D2,morphtarget_pars_vertex:N2,morphtarget_vertex:U2,normal_fragment_begin:F2,normal_fragment_maps:O2,normal_pars_fragment:B2,normal_pars_vertex:z2,normal_vertex:k2,normalmap_pars_fragment:G2,clearcoat_normal_fragment_begin:V2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:W2,iridescence_pars_fragment:X2,opaque_fragment:q2,packing:Y2,premultiplied_alpha_fragment:K2,project_vertex:Z2,dithering_fragment:j2,dithering_pars_fragment:J2,roughnessmap_fragment:$2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:tx,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ox,skinnormal_vertex:ax,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:hx,transmission_pars_fragment:dx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:_x,background_frag:yx,backgroundCube_vert:vx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:bx,depth_vert:Tx,depth_frag:wx,distance_vert:Ax,distance_frag:Ex,equirect_vert:Rx,equirect_frag:Cx,linedashed_vert:Ix,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:kx,meshphong_frag:Gx,meshphysical_vert:Vx,meshphysical_frag:Hx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:Kx,shadow_frag:Zx,sprite_vert:jx,sprite_frag:Jx},Ye={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Un([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Un([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Un([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Un([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Un([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Un([Ye.points,Ye.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Un([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Un([Ye.common,Ye.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Un([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Un([Ye.sprite,Ye.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Un([Ye.common,Ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Un([Ye.lights,Ye.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Ec={r:0,b:0,g:0},$x=new Ze,Lp=new mt;Lp.set(-1,0,0,0,1,0,0,0,1);function Qx(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(v){let S=!1,M=d(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new pt(new kt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:fr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=bt.getTransfer(M.colorSpace)!==Bt,(u!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new en(2,2),new gn({name:"BackgroundMaterial",uniforms:fr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=bt.getTransfer(M.colorSpace)!==Bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Ec,pf(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:x,dispose:m}}function e_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(C,D,A,E,I){let L=!1,N=f(C,E,A,D);r!==N&&(r=N,c(r.object)),L=d(C,E,A,I),L&&p(C,E,A,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,M(C,D,A,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,D,A,E){let I=E.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let N=C.isInstancedMesh===!0?C.id:0,H=L[N];H===void 0&&(H={},L[N]=H);let U=H[A.id];U===void 0&&(U={},H[A.id]=U);let z=U[I];return z===void 0&&(z=h(l()),U[I]=z),z}function h(C){let D=[],A=[],E=[];for(let I=0;I<t;I++)D[I]=0,A[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:A,attributeDivisors:E,object:C,attributes:{},index:null}}function d(C,D,A,E){let I=r.attributes,L=D.attributes,N=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let G=I[U],Q=L[U];if(Q===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),G===void 0||G.attribute!==Q||Q&&G.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==E}function p(C,D,A,E){let I={},L=D.attributes,N=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let G=L[U];G===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let Q={};Q.attribute=G,G&&G.data&&(Q.data=G.data),I[U]=Q,N++}r.attributes=I,r.attributesNum=N,r.index=E}function x(){let C=r.newAttributes;for(let D=0,A=C.length;D<A;D++)C[D]=0}function g(C){m(C,0)}function m(C,D){let A=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;A[C]=1,E[C]===0&&(i.enableVertexAttribArray(C),E[C]=1),I[C]!==D&&(i.vertexAttribDivisor(C,D),I[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let A=0,E=D.length;A<E;A++)D[A]!==C[A]&&(i.disableVertexAttribArray(A),D[A]=0)}function S(C,D,A,E,I,L,N){N===!0?i.vertexAttribIPointer(C,D,A,I,L):i.vertexAttribPointer(C,D,A,E,I,L)}function M(C,D,A,E){x();let I=E.attributes,L=A.getAttributes(),N=D.defaultAttributeValues;for(let H in L){let U=L[H];if(U.location>=0){let z=I[H];if(z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let G=z.normalized,Q=z.itemSize,Y=e.get(z);if(Y===void 0)continue;let V=Y.buffer,ue=Y.type,fe=Y.bytesPerElement,$=ue===i.INT||ue===i.UNSIGNED_INT||z.gpuType===Vl;if(z.isInterleavedBufferAttribute){let J=z.data,Z=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ae=z.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)m(U.location+le,J.meshPerAttribute);C.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let le=0;le<U.locationSize;le++)g(U.location+le);i.bindBuffer(i.ARRAY_BUFFER,V);for(let le=0;le<U.locationSize;le++)S(U.location+le,Q/U.locationSize,ue,G,Z*fe,(ae+Q/U.locationSize*le)*fe,$)}else{if(z.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)m(U.location+J,z.meshPerAttribute);C.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let J=0;J<U.locationSize;J++)g(U.location+J);i.bindBuffer(i.ARRAY_BUFFER,V);for(let J=0;J<U.locationSize;J++)S(U.location+J,Q/U.locationSize,ue,G,Q*fe,Q/U.locationSize*J*fe,$)}}else if(N!==void 0){let G=N[H];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}v()}function b(){R();for(let C in n){let D=n[C];for(let A in D){let E=D[A];for(let I in E){let L=E[I];for(let N in L)u(L[N].object),delete L[N];delete E[I]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let A in D){let E=D[A];for(let I in E){let L=E[I];for(let N in L)u(L[N].object),delete L[N];delete E[I]}}delete n[C.id]}function _(C){for(let D in n){let A=n[D];for(let E in A){let I=A[E];if(I[C.id]===void 0)continue;let L=I[C.id];for(let N in L)u(L[N].object),delete L[N];delete I[C.id]}}}function T(C){for(let D in n){let A=n[D],E=C.isInstancedMesh===!0?C.id:0,I=A[E];if(I!==void 0){for(let L in I){let N=I[L];for(let H in N)u(N[H].object),delete N[H];delete I[L]}delete A[E],Object.keys(A).length===0&&delete n[D]}}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function t_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function n_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==ni&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function i_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;l.value=M,M=u(p,h,S,d);for(let b=0;b!==S;++b)M[b]=t[b];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var hr=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:xs});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Jt&&(t.minFilter=Pt),new Ds(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},up=256,s_=3,r_=20,Dp=256,Np=16,o_=3,a_=new O,l_=new it,Us=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new pt(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=a_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(l_));let g=new Ds(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,uf(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===so?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fp(e,!1,!1),n=Math.log2(e)-s_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lr||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c_(),this._integrationMaterial=u_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-o_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function fp(i,e,t){return new hr(i,{minFilter:Jt,generateMipmaps:e,type:un,colorSpace:kn,depthBuffer:t})}function Sa(i,e,t){return new gn({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Hn,blending:xs,depthTest:!1,depthWrite:!1})}function c_(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function u_(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function f_(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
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
	`)}function hp(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===zl||d===kl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new hr(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===zl||d===kl,x=d===lr||d===so;if(p||x){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Us(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Us(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===zl?h.mapping=lr:d===kl&&(h.mapping=so),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function d_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("WebGLRenderer: "+n+" extension not supported."),s}}}function p_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Go:ko,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,R=0;T<v;T+=3){let w=_[T+0],C=_[T+1],D=_[T+2];b[R++]=w,b[R++]=C,b[R++]=C,b[R++]=D,b[R++]=D,b[R++]=w}}else{m=g.version;for(let _=0,T=0;_<v;_+=3){let R=_+0,w=_+1,C=_+2;b[T++]=R,b[T++]=w,b[T++]=w,b[T++]=C,b[T++]=C,b[T++]=R}}M.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function m_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function g_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*b*4*f),_=new Oo(y,M,b,f);_.type=ni,_.needsUpdate=!0;let T=S*4;for(let w=0;w<f;w++){let C=g[w],D=m[w],A=v[w],E=M*b*4*w;for(let I=0;I<C.count;I++){let L=I*T;d===!0&&(s.fromBufferAttribute(C,I),y[E+L+0]=s.x,y[E+L+1]=s.y,y[E+L+2]=s.z,y[E+L+3]=0),p===!0&&(s.fromBufferAttribute(D,I),y[E+L+4]=s.x,y[E+L+5]=s.y,y[E+L+6]=s.z,y[E+L+7]=0),x===!0&&(s.fromBufferAttribute(A,I),y[E+L+8]=s.x,y[E+L+9]=s.y,y[E+L+10]=s.z,y[E+L+11]=A.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new Te(M,b)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function __(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var y_={[Vu]:"LINEAR_TONE_MAPPING",[Hu]:"REINHARD_TONE_MAPPING",[Wu]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){let o=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ct;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pt(u,f),d=new ms(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,S=[],M=!1;this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let _=0;_<S.length;_++){let T=S[_];T.setSize&&T.setSize(b,y)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let y=o.width,_=o.height;S.length>0&&a===null&&(a=new _n(y,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new _n(y,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(R=>R.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ls(y,_),r===!0&&(c.format=_s,c.type=ur)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let R=0;R<S.length;R++){let w=S[R];w.setSize&&w.setSize(y,_),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,y){if(g||b.toneMapping===hi&&S.length===0)return!1;if(v=y,y!==null){let _=y.width,T=y.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(b,y){b.toneMapping=m,g=!0;let _=o,T=a;for(let R=0;R<S.length;R++){let w=S[R];w.enabled!==!1&&(w.render(b,T,_,y),w.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},bt.getTransfer(p)===Bt&&(f.defines.SRGB_TRANSFER="");let R=y_[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Up=new on,Fp=new ls(1,1),Op=new Ko(1),Bp=new Oo,zp=new Ml,kp=new ir,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),Mn(t,n)}}function A_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),Mn(t,n)}}function E_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Mn(t,n)}}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=of,i.needsUpdate=!0),i}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(Fp):r=Up,t.setTexture2D(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zp,s)}function B_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Op):r=kp,t.setTextureCube(e||r,s)}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bp,s)}function k_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return E_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function G_(i,e){i.uniform1fv(this.addr,e)}function V_(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function X_(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q_(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y_(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function Z_(i,e){i.uniform2iv(this.addr,e)}function j_(i,e){i.uniform3iv(this.addr,e)}function J_(i,e){i.uniform4iv(this.addr,e)}function $_(i,e){i.uniform1uiv(this.addr,e)}function Q_(i,e){i.uniform2uiv(this.addr,e)}function ey(i,e){i.uniform3uiv(this.addr,e)}function ty(i,e){i.uniform4uiv(this.addr,e)}function ny(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ic(Fp):o=Up;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function iy(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zp,r[o])}function sy(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ic(Op):o=kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ry(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bp,r[o])}function oy(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return H_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return K_;case 35667:case 35671:return Z_;case 35668:case 35672:return j_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return Q_;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}var vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k_(t.type)}},Mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_f=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function ay(i,e,t){let n=i.name,s=n.length;for(_f.lastIndex=0;;){let r=_f.exec(n),o=_f.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yp(t,c===void 0?new vf(a,i,e):new Mf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Sf(a),yp(t,f)),t=f}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ay(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ly=37297,cy=0;function uy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mp=new mt;function fy(i){bt._getMatrix(Mp,bt.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(e),a)}else return r}function hy(i,e){let t=fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[Vu]:"Linear",[Hu]:"Reinhard",[Wu]:"Cineon",[ha]:"ACESFilmic",[qu]:"AgX",[Yu]:"Neutral",[Xu]:"Custom"};function py(i,e){let t=dy[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new O;function my(){bt.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function xy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ma(i){return i!==""}function bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(i){return i.replace(yy,vy)}function vy(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bf(t)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(My,Sy)}function Sy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var by={[or]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return by[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wy={[so]:"ENVMAP_MODE_REFRACTION"};function Ay(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[i.combine]||"ENVMAP_BLENDING_NONE"}function Cy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ty(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ay(t),f=Ry(t),h=gy(t),d=xy(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ma).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(x=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?yt.tonemapping_pars_fragment:"",t.toneMapping!==hi?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,hy("linearToOutputTexel",t.outputColorSpace),my(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=bf(o),o=bp(o,t),o=Tp(o,t),a=bf(a),a=bp(a,t),a=Tp(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,S=m+g+a,M=vp(s,s.VERTEX_SHADER,v),b=vp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(b)||"",E=C.trim(),I=D.trim(),L=A.trim(),N=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let U=Sp(s,M,"vertex"),z=Sp(s,b,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+E+`
`+U+`
`+z)}else E!==""?rt("WebGLProgram: Program Info Log:",E):(I===""||L==="")&&(H=!1);H&&(w.diagnostics={runnable:N,programLog:E,vertexShader:{log:I,prefix:x},fragmentShader:{log:L,prefix:g}})}s.deleteShader(M),s.deleteShader(b),_=new lo(s,p),T=_y(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,ly)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var Iy=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wf(e),t.set(e,n)),n}},wf=class{constructor(e){this.id=Iy++,this.code=e,this.usedTimes=0}};function Py(i){return i===Ns||i===xa||i===_a}function Ly(i,e,t,n,s,r){let o=new Vr,a=new Tf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,R,w,C,D){let A=w.fog,E=C.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||I,L),H=h[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let z=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,G=z!==void 0?z.length:0,Q=0;E.morphAttributes.position!==void 0&&(Q=1),E.morphAttributes.normal!==void 0&&(Q=2),E.morphAttributes.color!==void 0&&(Q=3);let Y,V,ue,fe;if(H){let Ve=Hi[H];Y=Ve.vertexShader,V=Ve.fragmentShader}else{Y=_.vertexShader,V=_.fragmentShader;let Ve=a.getVertexShaderStage(_),Rt=a.getFragmentShaderStage(_);a.update(_,Ve,Rt),ue=Ve.id,fe=Rt.id}let $=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Z=C.isInstancedMesh===!0,ae=C.isBatchedMesh===!0,le=!!_.map,re=!!_.matcap,W=!!N,X=W&&N.isPMREMTexture===!0,ne=!!_.aoMap,j=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,ge=!!_.displacementMap,q=!!_.emissiveMap,ee=!!_.metalnessMap,pe=!!_.roughnessMap,Ae=_.anisotropy>0,k=_.clearcoat>0,qe=_.diffuseRoughness>0,_e=_.dispersion>0,We=_.retroreflectivity>0,ye=_.iridescence>0,St=_.sheen>0,Ke=_.transmission>0,at=Ae&&!!_.anisotropyMap,B=k&&!!_.clearcoatMap,P=k&&!!_.clearcoatNormalMap,oe=k&&!!_.clearcoatRoughnessMap,Pe=qe&&!!_.diffuseRoughnessMap,Me=ye&&!!_.iridescenceMap,Ne=ye&&!!_.iridescenceThicknessMap,ze=St&&!!_.sheenColorMap,Se=St&&!!_.sheenRoughnessMap,be=!!_.specularMap,Ue=!!_.specularColorMap,K=!!_.specularIntensityMap,we=Ke&&!!_.transmissionMap,ve=Ke&&!!_.thicknessMap,Oe=!!_.gradientMap,Ce=!!_.alphaMap,Ie=_.alphaTest>0,et=!!_.alphaHash,ut=!!_.extensions,De=hi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(De=i.toneMapping);let ot=X?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ft={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:V,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:ae,batchingColor:ae&&C._colorsTexture!==null,instancing:Z,instancingColor:Z&&C.instanceColor!==null,instancingMorph:Z&&C.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:le,matcap:re,envMap:W,envMapMode:W&&N.mapping,envMapPMREM:X,envMapMaxLod:X?ot.length-1:null,envMapSize:X?ot[0].width:null,aoMap:ne,lightMap:j,bumpMap:ce,normalMap:de,displacementMap:ge,emissiveMap:q,normalMapObjectSpace:de&&_.normalMapType===Xd,normalMapTangentSpace:de&&_.normalMapType===Tc,packedNormalMap:de&&_.normalMapType===Tc&&Py(_.normalMap.format),metalnessMap:ee,roughnessMap:pe,anisotropy:Ae,anisotropyMap:at,clearcoat:k,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:oe,diffuseRoughness:qe,diffuseRoughnessMap:Pe,dispersion:_e,retroreflection:We,iridescence:ye,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:St,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:be,specularColorMap:Ue,specularIntensityMap:K,transmission:Ke,transmissionMap:we,thicknessMap:ve,gradientMap:Oe,opaque:_.transparent===!1&&_.blending===io&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ie,alphaHash:et,combine:_.combine,mapUv:le&&d(_.map.channel),aoMapUv:ne&&d(_.aoMap.channel),lightMapUv:j&&d(_.lightMap.channel),bumpMapUv:ce&&d(_.bumpMap.channel),normalMapUv:de&&d(_.normalMap.channel),displacementMapUv:ge&&d(_.displacementMap.channel),emissiveMapUv:q&&d(_.emissiveMap.channel),metalnessMapUv:ee&&d(_.metalnessMap.channel),roughnessMapUv:pe&&d(_.roughnessMap.channel),anisotropyMapUv:at&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Se&&d(_.sheenRoughnessMap.channel),specularMapUv:be&&d(_.specularMap.channel),specularColorMapUv:Ue&&d(_.specularColorMap.channel),specularIntensityMapUv:K&&d(_.specularIntensityMap.channel),transmissionMapUv:we&&d(_.transmissionMap.channel),thicknessMapUv:ve&&d(_.thicknessMap.channel),alphaMapUv:Ce&&d(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(de||Ae),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!E.attributes.uv&&(le||Ce),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Q,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:le&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===Bt,decodeVideoTextureEmissive:q&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===Bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=h[_.type],R;if(T){let w=Hi[T];R=ap.clone(w.uniforms)}else R=_.uniforms;return R}function S(_,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Cy(i,T,_,s),c.push(R),u.set(T,R)),R}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function Dy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let S=a(h,d,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(h,d,p,x,g,m){let v=a(h,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||Ny),n.length>1&&n.sort(d||Ep),s.length>1&&s.sort(d||Ep)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Uy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rp,i.set(n,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new it};break;case"SpotLight":t={position:new O,direction:new O,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var By=0;function zy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ky(i){let e=new Fy,t=Oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ze,o=new Ze;function a(c){let u=0,f=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,S=0,M=0,b=0,y=0,_=0,T=0,R=0,w=0;c.sort(zy);for(let D=0,A=c.length;D<A;D++){let E=c[D],I=E.color,L=E.intensity,N=E.distance,H=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ns?H=E.shadow.map.texture:H=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=I.r*L,f+=I.g*L,h+=I.b*L;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],L);w++}else if(E.isSunLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,G=t.get(E);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=H;let Q=z.getViewportCount();for(let Y=0;Y<Q;Y++)n.sunShadowMatrix[x+Y]=z.getMatrix(Y),n.sunShadowCascade[x+Y]=z._cascadeData[Y];x+=Q,p++}n.sun[d]=U,d++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,G=t.get(E);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=E.shadow.matrix,b++}n.directional[g]=U,g++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(I).multiplyScalar(L),U.distance=N,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[v]=U;let z=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,z.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[v]=z.matrix,E.castShadow){let G=t.get(E);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=H,_++}v++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(I).multiplyScalar(L),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=U,S++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let z=E.shadow,G=t.get(E);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=E.shadow.matrix,y++}n.point[m]=U,m++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(L),U.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[M]=U,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=w,n.version=By++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Cp(i){let e=new ky(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`,Wy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Xy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ip=new Ze,va=new O,yf=new O;function qy(i,e,t){let n=new Rn,s=new Te,r=new Te,o=new Ct,a=new $r,l=new Pl,c={},u=t.maxTextureSize,f={[fi]:Hn,[Hn]:fi,[Kt]:Kt},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Vy,fragmentShader:Hy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let m=this.type;this.render=function(y,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Md&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let A=m!==this.type;A&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=y.length;E<I;E++){let L=y[E],N=L.shadow;if(N===void 0){rt("WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=U,N.map===null||A===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===no){if(L.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new _n(s.x,s.y,{format:Ns,type:un,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),N.map.texture.name=L.name+".shadowMap",N.map.depthTexture=new ls(s.x,s.y,ni),N.map.depthTexture.name=L.name+".shadowMapDepth",N.map.depthTexture.format=rs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ln,N.map.depthTexture.magFilter=ln}else L.isPointLight?(N.map=new hr(s.x),N.map.depthTexture=new Ko(s.x,Mi)):(N.map=new _n(s.x,s.y),N.map.depthTexture=new ls(s.x,s.y,Mi)),N.map.depthTexture.name=L.name+".shadowMap",N.map.depthTexture.format=rs,this.type===or?(N.map.depthTexture.compareFunction=U?rf:sf,N.map.depthTexture.minFilter=Pt,N.map.depthTexture.magFilter=Pt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ln,N.map.depthTexture.magFilter=ln);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();L.isPointLight!==!0&&N.updateMatrices(L,T);let G=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:T.layers;for(let Q=0;Q<z;Q++){let Y=N.getCamera(Q);if(L.isPointLight){let V=N.camera,ue=N.matrix,fe=L.distance||V.far;fe!==V.far&&(V.far=fe,V.updateProjectionMatrix()),va.setFromMatrixPosition(L.matrixWorld),V.position.copy(va),yf.copy(V.position),yf.add(Wy[Q]),V.up.copy(Xy[Q]),V.lookAt(yf),V.updateMatrixWorld(),ue.makeTranslation(-va.x,-va.y,-va.z),Ip.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ip,V.coordinateSystem,V.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(N.map),i.clear());let V=N.getViewport(Q);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(o)}n=N.getFrustum(Q),M(_,T,Y,L,G,this.type)}N.isPointLightShadow!==!0&&this.type===no&&v(N,T),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,w,C)};function v(y,_){let T=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:Ns,type:un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,T,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,T,d,x,null)}function S(y,_,T,R){let w=null,C=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)w=C;else if(w=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=w.uuid,A=_.uuid,E=c[D];E===void 0&&(E={},c[D]=E);let I=E[A];I===void 0&&(I=w.clone(),E[A]=I,_.addEventListener("dispose",b)),w=I}if(w.visible=_.visible,w.wireframe=_.wireframe,R===no?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=T}return w}function M(y,_,T,R,w,C){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===no)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let E=e.update(y),I=y.material;if(Array.isArray(I)){let L=E.groups;for(let N=0,H=L.length;N<H;N++){let U=L[N],z=I[U.materialIndex];if(z&&z.visible){let G=S(y,z,R,C);y.onBeforeShadow(i,y,_,T,E,G,U),i.renderBufferDirect(T,null,E,G,y,U),y.onAfterShadow(i,y,_,T,E,G,U)}}}else if(I.visible){let L=S(y,I,R,C);y.onBeforeShadow(i,y,_,T,E,L,null),i.renderBufferDirect(T,null,E,L,y,null),y.onAfterShadow(i,y,_,T,E,L,null)}}let A=y.children;for(let E=0,I=A.length;E<I;E++)M(A[E],_,T,R,w,C)}function b(y){y.target.removeEventListener("dispose",b);for(let T in c){let R=c[T],w=y.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function Yy(i,e){function t(){let K=!1,we=new Ct,ve=null,Oe=new Ct(0,0,0,0);return{setMask:function(Ce){ve!==Ce&&!K&&(i.colorMask(Ce,Ce,Ce,Ce),ve=Ce)},setLocked:function(Ce){K=Ce},setClear:function(Ce,Ie,et,ut,De){De===!0&&(Ce*=ut,Ie*=ut,et*=ut),we.set(Ce,Ie,et,ut),Oe.equals(we)===!1&&(i.clearColor(Ce,Ie,et,ut),Oe.copy(we))},reset:function(){K=!1,ve=null,Oe.set(-1,0,0,0)}}}function n(){let K=!1,we=!1,ve=null,Oe=null,Ce=null;return{setReversed:function(Ie){if(we!==Ie){let et=e.get("EXT_clip_control");Ie?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),we=Ie;let ut=Ce;Ce=null,this.setClear(ut)}},getReversed:function(){return we},setTest:function(Ie){Ie?J(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ie){ve!==Ie&&!K&&(i.depthMask(Ie),ve=Ie)},setFunc:function(Ie){if(we&&(Ie=tp[Ie]),Oe!==Ie){switch(Ie){case hl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=Ie}},setLocked:function(Ie){K=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,we&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){K=!1,ve=null,Oe=null,Ce=null,we=!1}}}function s(){let K=!1,we=null,ve=null,Oe=null,Ce=null,Ie=null,et=null,ut=null,De=null;return{setTest:function(ot){K||(ot?J(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ot){we!==ot&&!K&&(i.stencilMask(ot),we=ot)},setFunc:function(ot,ft,Ve){(ve!==ot||Oe!==ft||Ce!==Ve)&&(i.stencilFunc(ot,ft,Ve),ve=ot,Oe=ft,Ce=Ve)},setOp:function(ot,ft,Ve){(Ie!==ot||et!==ft||ut!==Ve)&&(i.stencilOp(ot,ft,Ve),Ie=ot,et=ft,ut=Ve)},setLocked:function(ot){K=ot},setClear:function(ot){De!==ot&&(i.clearStencil(ot),De=ot)},reset:function(){K=!1,we=null,ve=null,Oe=null,Ce=null,Ie=null,et=null,ut=null,De=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,M=null,b=null,y=null,_=null,T=new it(0,0,0),R=0,w=!1,C=null,D=null,A=null,E=null,I=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=H>=2);let z=null,G={},Q=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),V=new Ct().fromArray(Q),ue=new Ct().fromArray(Y);function fe(K,we,ve,Oe){let Ce=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(K,Ie),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ve;et++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(we+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ie}let $={};$[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ur),ce(!1),de(Fu),J(i.CULL_FACE),ne(xs);function J(K){u[K]!==!0&&(i.enable(K),u[K]=!0)}function Z(K){u[K]!==!1&&(i.disable(K),u[K]=!1)}function ae(K,we){return h[K]!==we?(i.bindFramebuffer(K,we),h[K]=we,K===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=we),K===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=we),!0):!1}function le(K,we){let ve=p,Oe=!1;if(K){ve=d.get(we),ve===void 0&&(ve=[],d.set(we,ve));let Ce=K.textures;if(ve.length!==Ce.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,et=Ce.length;Ie<et;Ie++)ve[Ie]=i.COLOR_ATTACHMENT0+Ie;ve.length=Ce.length,Oe=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(ve)}function re(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let W={[ar]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};W[wd]=i.MIN,W[Ad]=i.MAX;let X={[Ed]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[zu]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[ku]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(K,we,ve,Oe,Ce,Ie,et,ut,De,ot){if(K===xs){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),K!==Sd){if(K!==m||ot!==w){if((v!==ar||b!==ar)&&(i.blendEquation(i.FUNC_ADD),v=ar,b=ar),ot)switch(K){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",K);break}else switch(K){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",K);break}S=null,M=null,y=null,_=null,T.set(0,0,0),R=0,m=K,w=ot}return}Ce=Ce||we,Ie=Ie||ve,et=et||Oe,(we!==v||Ce!==b)&&(i.blendEquationSeparate(W[we],W[Ce]),v=we,b=Ce),(ve!==S||Oe!==M||Ie!==y||et!==_)&&(i.blendFuncSeparate(X[ve],X[Oe],X[Ie],X[et]),S=ve,M=Oe,y=Ie,_=et),(ut.equals(T)===!1||De!==R)&&(i.blendColor(ut.r,ut.g,ut.b,De),T.copy(ut),R=De),m=K,w=!1}function j(K,we){K.side===Kt?Z(i.CULL_FACE):J(i.CULL_FACE);let ve=K.side===Hn;we&&(ve=!ve),ce(ve),K.blending===io&&K.transparent===!1?ne(xs):ne(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Oe=K.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),q(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(K){C!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),C=K)}function de(K){K!==yd?(J(i.CULL_FACE),K!==D&&(K===Fu?i.cullFace(i.BACK):K===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),D=K}function ge(K){K!==A&&(N&&i.lineWidth(K),A=K)}function q(K,we,ve){K?(J(i.POLYGON_OFFSET_FILL),(E!==we||I!==ve)&&(E=we,I=ve,o.getReversed()&&(we=-we,ve=-ve),i.polygonOffset(we,ve))):Z(i.POLYGON_OFFSET_FILL)}function ee(K){K?J(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function pe(K){K===void 0&&(K=i.TEXTURE0+L-1),z!==K&&(i.activeTexture(K),z=K)}function Ae(K,we,ve){ve===void 0&&(z===null?ve=i.TEXTURE0+L-1:ve=z);let Oe=G[ve];Oe===void 0&&(Oe={type:void 0,texture:void 0},G[ve]=Oe),(Oe.type!==K||Oe.texture!==we)&&(z!==ve&&(i.activeTexture(ve),z=ve),i.bindTexture(K,we||$[K]),Oe.type=K,Oe.texture=we)}function k(){let K=G[z];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function We(){try{i.texSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function ye(){try{i.texSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function at(){try{i.texStorage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function B(){try{i.texStorage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function P(){try{i.texImage2D(...arguments)}catch(K){dt("WebGLState:",K)}}function oe(){try{i.texImage3D(...arguments)}catch(K){dt("WebGLState:",K)}}function Pe(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Me(K,we){f[K]!==we&&(i.pixelStorei(K,we),f[K]=we)}function Ne(K){V.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),V.copy(K))}function ze(K){ue.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),ue.copy(K))}function Se(K,we){let ve=c.get(we);ve===void 0&&(ve=new WeakMap,c.set(we,ve));let Oe=ve.get(K);Oe===void 0&&(Oe=i.getUniformBlockIndex(we,K.name),i.uniformBlockBinding(we,Oe,Oe),ve.set(K,Oe))}function be(K,we,ve){let Ce=c.get(we).get(K);l[Ce]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,ve),l[Ce]=ve)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},z=null,G={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,M=null,b=null,y=null,_=null,T=new it(0,0,0),R=0,w=!1,C=null,D=null,A=null,E=null,I=null,V.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:Z,bindFramebuffer:ae,drawBuffers:le,useProgram:re,setBlending:ne,setMaterial:j,setFlipSided:ce,setCullFace:de,setLineWidth:ge,setPolygonOffset:q,setScissorTest:ee,activeTexture:pe,bindTexture:Ae,unbindTexture:k,compressedTexImage2D:qe,compressedTexImage3D:_e,texImage2D:P,texImage3D:oe,pixelStorei:Me,getParameter:Pe,updateUBOMapping:Se,uniformBlockBinding:be,texStorage2D:at,texStorage3D:B,texSubImage2D:We,texSubImage3D:ye,compressedTexSubImage2D:St,compressedTexSubImage3D:Ke,scissor:Ne,viewport:ze,reset:Ue}}function Ky(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,P){return g?new OffscreenCanvas(B,P):zr("canvas")}function v(B,P,oe){let Pe=1,Me=at(B);if((Me.width>oe||Me.height>oe)&&(Pe=oe/Math.max(Me.width,Me.height)),Pe<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ne=Math.floor(Pe*Me.width),ze=Math.floor(Pe*Me.height);h===void 0&&(h=m(Ne,ze));let Se=P?m(Ne,ze):h;return Se.width=Ne,Se.height=ze,Se.getContext("2d").drawImage(B,0,0,Ne,ze),rt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Ne+"x"+ze+")."),Se}else return"data"in B&&rt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),B;return B}function S(B){return B.generateMipmaps}function M(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,P,oe,Pe,Me,Ne=!1){if(B!==null){if(i[B]!==void 0)return i[B];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ze;Pe&&(ze=e.get("EXT_texture_norm16"),ze||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Se=P;if(P===i.RED&&(oe===i.FLOAT&&(Se=i.R32F),oe===i.HALF_FLOAT&&(Se=i.R16F),oe===i.UNSIGNED_BYTE&&(Se=i.R8),oe===i.UNSIGNED_SHORT&&ze&&(Se=ze.R16_EXT),oe===i.SHORT&&ze&&(Se=ze.R16_SNORM_EXT)),P===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.R8UI),oe===i.UNSIGNED_SHORT&&(Se=i.R16UI),oe===i.UNSIGNED_INT&&(Se=i.R32UI),oe===i.BYTE&&(Se=i.R8I),oe===i.SHORT&&(Se=i.R16I),oe===i.INT&&(Se=i.R32I)),P===i.RG&&(oe===i.FLOAT&&(Se=i.RG32F),oe===i.HALF_FLOAT&&(Se=i.RG16F),oe===i.UNSIGNED_BYTE&&(Se=i.RG8),oe===i.UNSIGNED_SHORT&&ze&&(Se=ze.RG16_EXT),oe===i.SHORT&&ze&&(Se=ze.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RG8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RG16UI),oe===i.UNSIGNED_INT&&(Se=i.RG32UI),oe===i.BYTE&&(Se=i.RG8I),oe===i.SHORT&&(Se=i.RG16I),oe===i.INT&&(Se=i.RG32I)),P===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RGB16UI),oe===i.UNSIGNED_INT&&(Se=i.RGB32UI),oe===i.BYTE&&(Se=i.RGB8I),oe===i.SHORT&&(Se=i.RGB16I),oe===i.INT&&(Se=i.RGB32I)),P===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RGBA16UI),oe===i.UNSIGNED_INT&&(Se=i.RGBA32UI),oe===i.BYTE&&(Se=i.RGBA8I),oe===i.SHORT&&(Se=i.RGBA16I),oe===i.INT&&(Se=i.RGBA32I)),P===i.RGB&&(oe===i.UNSIGNED_SHORT&&ze&&(Se=ze.RGB16_EXT),oe===i.SHORT&&ze&&(Se=ze.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(Se=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(Se=i.R11F_G11F_B10F)),P===i.RGBA){let be=Ne?Uo:bt.getTransfer(Me);oe===i.FLOAT&&(Se=i.RGBA32F),oe===i.HALF_FLOAT&&(Se=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(Se=be===Bt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&ze&&(Se=ze.RGBA16_EXT),oe===i.SHORT&&ze&&(Se=ze.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(Se=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(Se=i.RGB5_A1)}return(Se===i.R16F||Se===i.R32F||Se===i.RG16F||Se===i.RG32F||Se===i.RGBA16F||Se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function _(B,P){let oe;return B?P===null||P===Mi||P===ur?oe=i.DEPTH24_STENCIL8:P===ni?oe=i.DEPTH32F_STENCIL8:P===oo&&(oe=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Mi||P===ur?oe=i.DEPTH_COMPONENT24:P===ni?oe=i.DEPTH_COMPONENT32F:P===oo&&(oe=i.DEPTH_COMPONENT16),oe}function T(B,P){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==ln&&B.minFilter!==Pt?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function R(B){let P=new WeakRef(B);n.get(B).__ref=P,p.add(P),x.register(B,P,P)}function w(B){let P=n.get(B).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function C(B){A(B.target)}function D(B){E(B.target)}function A(B){B.removeEventListener("dispose",C),w(B),L(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function E(B){B.removeEventListener("dispose",D),w(B),H(B)}function I(){for(let B of p){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?E(P):A(P))}p.clear(),f.clear()}function L(B){let P=n.get(B);if(P.__webglInit===void 0)return;let oe=B.source,Pe=d.get(oe);if(Pe){let Me=Pe[P.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&N(B),Object.keys(Pe).length===0&&d.delete(oe)}n.remove(B)}function N(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let oe=B.source,Pe=d.get(oe);delete Pe[P.__cacheKey],o.memory.textures--}function H(B){let P=n.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let oe=B.depthTexture;if(oe&&oe.renderTarget===B&&A(oe),B.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(P.__webglFramebuffer[Me]))for(let Ne=0;Ne<P.__webglFramebuffer[Me].length;Ne++)i.deleteFramebuffer(P.__webglFramebuffer[Me][Ne]);else i.deleteFramebuffer(P.__webglFramebuffer[Me]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Me])}else{if(Array.isArray(P.__webglFramebuffer))for(let Me=0;Me<P.__webglFramebuffer.length;Me++)i.deleteFramebuffer(P.__webglFramebuffer[Me]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Me=0;Me<P.__webglColorRenderbuffer.length;Me++)P.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Me]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Pe=B.textures;for(let Me=0,Ne=Pe.length;Me<Ne;Me++){let ze=n.get(Pe[Me]);ze.__webglTexture&&(i.deleteTexture(ze.__webglTexture),o.memory.textures--),n.remove(Pe[Me])}n.remove(B)}let U=0;function z(){U=0}function G(){return U}function Q(B){U=B}function Y(){let B=U;return B>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,B}function V(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function ue(B,P){let oe=n.get(B);if(B.isVideoTexture&&St(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&oe.__version!==B.version){let Pe=B.image;if(Pe===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(oe,B,P);return}}else B.isExternalTexture&&(oe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+P)}function fe(B,P){let oe=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&oe.__version!==B.version){j(oe,B,P);return}else B.isExternalTexture&&(oe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+P)}function $(B,P){let oe=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&oe.__version!==B.version){j(oe,B,P);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+P)}function J(B,P){let oe=n.get(B);if(B.version>0&&oe.__version!==B.version){ce(oe,B,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+P)}let Z={[mn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},ae={[ln]:i.NEAREST,[Gl]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[Jt]:i.LINEAR_MIPMAP_LINEAR},le={[Yd]:i.NEVER,[of]:i.ALWAYS,[Kd]:i.LESS,[sf]:i.LEQUAL,[Zd]:i.EQUAL,[rf]:i.GEQUAL,[jd]:i.GREATER,[Jd]:i.NOTEQUAL};function re(B,P){if(P.type===ni&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Pt||P.magFilter===ro||P.magFilter===cr||P.magFilter===Jt||P.minFilter===Pt||P.minFilter===ro||P.minFilter===cr||P.minFilter===Jt)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Z[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Z[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Z[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ae[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ae[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,le[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ln||P.minFilter!==cr&&P.minFilter!==Jt||P.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function W(B,P){let oe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",C),R(P));let Pe=P.source,Me=d.get(Pe);Me===void 0&&(Me={},d.set(Pe,Me));let Ne=V(P);if(Ne!==B.__cacheKey){Me[Ne]===void 0&&(Me[Ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,oe=!0),Me[Ne].usedTimes++;let ze=Me[B.__cacheKey];ze!==void 0&&(Me[B.__cacheKey].usedTimes--,ze.usedTimes===0&&N(P)),B.__cacheKey=Ne,B.__webglTexture=Me[Ne].texture}return oe}function X(B,P,oe){return Math.floor(Math.floor(B/oe)/P)}function ne(B,P,oe,Pe){let Ne=B.updateRanges;if(Ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,oe,Pe,P.data);else{Ne.sort((K,we)=>K.start-we.start);let ze=0;for(let K=1;K<Ne.length;K++){let we=Ne[ze],ve=Ne[K],Oe=we.start+we.count,Ce=X(ve.start,P.width,4),Ie=X(we.start,P.width,4);ve.start<=Oe+1&&Ce===Ie&&X(ve.start+ve.count-1,P.width,4)===Ce?we.count=Math.max(we.count,ve.start+ve.count-we.start):(++ze,Ne[ze]=ve)}Ne.length=ze+1;let Se=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let K=0,we=Ne.length;K<we;K++){let ve=Ne[K],Oe=Math.floor(ve.start/4),Ce=Math.ceil(ve.count/4),Ie=Oe%P.width,et=Math.floor(Oe/P.width),ut=Ce,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,et),t.texSubImage2D(i.TEXTURE_2D,0,Ie,et,ut,De,oe,Pe,P.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function j(B,P,oe){let Pe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Pe=i.TEXTURE_3D);let Me=W(B,P),Ne=P.source;t.bindTexture(Pe,B.__webglTexture,i.TEXTURE0+oe);let ze=n.get(Ne);if(Ne.version!==ze.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let De=bt.getPrimaries(bt.workingColorSpace),ot=P.colorSpace===Si?null:bt.getPrimaries(P.colorSpace),ft=P.colorSpace===Si||De===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let be=v(P.image,!1,s.maxTextureSize);be=Ke(P,be);let Ue=r.convert(P.format,P.colorSpace),K=r.convert(P.type),we=y(P.internalFormat,Ue,K,P.normalized,P.colorSpace,P.isVideoTexture);re(Pe,P);let ve,Oe=P.mipmaps,Ce=P.isVideoTexture!==!0,Ie=ze.__version===void 0||Me===!0,et=Ne.dataReady,ut=T(P,be);if(P.isDepthTexture)we=_(P.format===_s,P.type),Ie&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,we,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,we,be.width,be.height,0,Ue,K,null));else if(P.isDataTexture)if(Oe.length>0){Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,ut,we,Oe[0].width,Oe[0].height);for(let De=0,ot=Oe.length;De<ot;De++)ve=Oe[De],Ce?et&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ve.width,ve.height,Ue,K,ve.data):t.texImage2D(i.TEXTURE_2D,De,we,ve.width,ve.height,0,Ue,K,ve.data);P.generateMipmaps=!1}else Ce?(Ie&&t.texStorage2D(i.TEXTURE_2D,ut,we,be.width,be.height),et&&ne(P,be,Ue,K)):t.texImage2D(i.TEXTURE_2D,0,we,be.width,be.height,0,Ue,K,be.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ce&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,we,Oe[0].width,Oe[0].height,be.depth);for(let De=0,ot=Oe.length;De<ot;De++)if(ve=Oe[De],P.format!==Cn)if(Ue!==null)if(Ce){if(et)if(P.layerUpdates.size>0){let ft=xf(ve.width,ve.height,P.format,P.type);for(let Ve of P.layerUpdates){let Rt=ve.data.subarray(Ve*ft/ve.data.BYTES_PER_ELEMENT,(Ve+1)*ft/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,Ve,ve.width,ve.height,1,Ue,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ve.width,ve.height,be.depth,Ue,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,we,ve.width,ve.height,be.depth,0,ve.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?et&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ve.width,ve.height,be.depth,Ue,K,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,we,ve.width,ve.height,be.depth,0,Ue,K,ve.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,ut,we,Oe[0].width,Oe[0].height);for(let De=0,ot=Oe.length;De<ot;De++)ve=Oe[De],P.format!==Cn?Ue!==null?Ce?et&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,ve.width,ve.height,Ue,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,De,we,ve.width,ve.height,0,ve.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?et&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ve.width,ve.height,Ue,K,ve.data):t.texImage2D(i.TEXTURE_2D,De,we,ve.width,ve.height,0,Ue,K,ve.data)}else if(P.isDataArrayTexture)if(Ce){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,we,be.width,be.height,be.depth),et)if(P.layerUpdates.size>0){let De=xf(be.width,be.height,P.format,P.type);for(let ot of P.layerUpdates){let ft=be.data.subarray(ot*De/be.data.BYTES_PER_ELEMENT,(ot+1)*De/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,be.width,be.height,1,Ue,K,ft)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,K,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,be.width,be.height,be.depth,0,Ue,K,be.data);else if(P.isData3DTexture)Ce?(Ie&&t.texStorage3D(i.TEXTURE_3D,ut,we,be.width,be.height,be.depth),et&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,K,be.data)):t.texImage3D(i.TEXTURE_3D,0,we,be.width,be.height,be.depth,0,Ue,K,be.data);else if(P.isFramebufferTexture){if(Ie)if(Ce)t.texStorage2D(i.TEXTURE_2D,ut,we,be.width,be.height);else{let De=be.width,ot=be.height;for(let ft=0;ft<ut;ft++)t.texImage2D(i.TEXTURE_2D,ft,we,De,ot,0,Ue,K,null),De>>=1,ot>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let De=i.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),be.parentNode!==De){De.appendChild(be),f.add(P),De.onpaint=ot=>{let ft=ot.changedElements;for(let Ve of f)ft.includes(Ve.image)&&(Ve.needsUpdate=!0)},De.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,be);else{let ft=i.RGBA,Ve=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Ve,Rt,be)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ce&&Ie){let De=at(Oe[0]);t.texStorage2D(i.TEXTURE_2D,ut,we,De.width,De.height)}for(let De=0,ot=Oe.length;De<ot;De++)ve=Oe[De],Ce?et&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Ue,K,ve):t.texImage2D(i.TEXTURE_2D,De,we,Ue,K,ve);P.generateMipmaps=!1}else if(Ce){if(Ie){let De=at(be);t.texStorage2D(i.TEXTURE_2D,ut,we,De.width,De.height)}et&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,K,be)}else t.texImage2D(i.TEXTURE_2D,0,we,Ue,K,be);S(P)&&P.mipmapsAutoUpdate===!0&&M(Pe),ze.__version=Ne.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function ce(B,P,oe){if(P.image.length!==6)return;let Pe=W(B,P),Me=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+oe);let Ne=n.get(Me);if(Me.version!==Ne.__version||Pe===!0){t.activeTexture(i.TEXTURE0+oe);let ze=bt.getPrimaries(bt.workingColorSpace),Se=P.colorSpace===Si?null:bt.getPrimaries(P.colorSpace),be=P.colorSpace===Si||ze===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ue=P.isCompressedTexture||P.image[0].isCompressedTexture,K=P.image[0]&&P.image[0].isDataTexture,we=[];for(let Ve=0;Ve<6;Ve++)!Ue&&!K?we[Ve]=v(P.image[Ve],!0,s.maxCubemapSize):we[Ve]=K?P.image[Ve].image:P.image[Ve],we[Ve]=Ke(P,we[Ve]);let ve=we[0],Oe=r.convert(P.format,P.colorSpace),Ce=r.convert(P.type),Ie=y(P.internalFormat,Oe,Ce,P.normalized,P.colorSpace),et=P.isVideoTexture!==!0,ut=Ne.__version===void 0||Pe===!0,De=Me.dataReady,ot=T(P,ve);re(i.TEXTURE_CUBE_MAP,P);let ft;if(P.isDepthTexture){if(Ie=_(P.format===_s,P.type),ut)if(et)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,ve.width,ve.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,ve.width,ve.height,0,Oe,Ce,null)}else if(Ue){et&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ie,ve.width,ve.height);for(let Ve=0;Ve<6;Ve++){ft=we[Ve].mipmaps;for(let Rt=0;Rt<ft.length;Rt++){let Wt=ft[Rt];P.format!==Cn?Oe!==null?et?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt,0,0,Wt.width,Wt.height,Oe,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt,Ie,Wt.width,Wt.height,0,Wt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt,0,0,Wt.width,Wt.height,Oe,Ce,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt,Ie,Wt.width,Wt.height,0,Oe,Ce,Wt.data)}}}else{if(ft=P.mipmaps,et&&ut){ft.length>0&&ot++;let Ve=at(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ie,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(K){et?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,we[Ve].width,we[Ve].height,Oe,Ce,we[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,we[Ve].width,we[Ve].height,0,Oe,Ce,we[Ve].data);for(let Rt=0;Rt<ft.length;Rt++){let $n=ft[Rt].image[Ve].image;et?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt+1,0,0,$n.width,$n.height,Oe,Ce,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt+1,Ie,$n.width,$n.height,0,Oe,Ce,$n.data)}}else{et?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Oe,Ce,we[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,Oe,Ce,we[Ve]);for(let Rt=0;Rt<ft.length;Rt++){let Wt=ft[Rt];et?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt+1,0,0,Oe,Ce,Wt.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Rt+1,Ie,Oe,Ce,Wt.image[Ve])}}}S(P)&&P.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ne.__version=Me.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function de(B,P,oe,Pe,Me,Ne){let ze=r.convert(oe.format,oe.colorSpace),Se=r.convert(oe.type),be=y(oe.internalFormat,ze,Se,oe.normalized,oe.colorSpace),Ue=n.get(P),K=n.get(oe);if(K.__renderTarget=P,!Ue.__hasExternalTextures){let we=Math.max(1,P.width>>Ne),ve=Math.max(1,P.height>>Ne);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,Ne,be,we,ve,P.depth,0,ze,Se,null):t.texImage2D(Me,Ne,be,we,ve,0,ze,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ye(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,Me,K.__webglTexture,0,We(P)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,Me,K.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(B,P,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let Pe=P.depthTexture,Me=Pe&&Pe.isDepthTexture?Pe.type:null,Ne=_(P.stencilBuffer,Me),ze=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(P),Ne,P.width,P.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(P),Ne,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,B)}else{let Pe=P.textures;for(let Me=0;Me<Pe.length;Me++){let Ne=Pe[Me],ze=r.convert(Ne.format,Ne.colorSpace),Se=r.convert(Ne.type),be=y(Ne.internalFormat,ze,Se,Ne.normalized,Ne.colorSpace);ye(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(P),be,P.width,P.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(P),be,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,be,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(B,P,oe){let Pe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(P.depthTexture);Me.__renderTarget=P;let Ne=Pe?P.depthTexture.image[0]:P.depthTexture.image;(!Me.__webglTexture||Ne.width!==P.width||Ne.height!==P.height)&&(Ne.width=P.width,Ne.height=P.height,P.depthTexture.needsUpdate=!0),Pe?J(P.depthTexture,0):ue(P.depthTexture,0);let ze=Me.__webglTexture,Se=We(P),be=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,Ue=P.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===rs)ye(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,be,ze,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,be,ze,0);else if(P.depthTexture.format===_s)ye(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,be,ze,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,be,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(B){let P=n.get(B),oe=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let Pe=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Pe){let Me=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Pe.removeEventListener("dispose",Me)};Pe.addEventListener("dispose",Me),P.__depthDisposeCallback=Me}P.__boundDepthTexture=Pe}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(oe)for(let Pe=0;Pe<6;Pe++)q(P.__webglFramebuffer[Pe],B,Pe);else B.texture.mipmaps.length>0?q(P.__webglFramebuffer[0],B,0):q(P.__webglFramebuffer,B,0);else if(oe){P.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Pe]),P.__webglDepthbuffer[Pe]===void 0)P.__webglDepthbuffer[Pe]=i.createRenderbuffer(),ge(P.__webglDepthbuffer[Pe],B,!1);else{let Me=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=P.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Ne)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ge(P.__webglDepthbuffer,B,!1);else{let Me=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(B,P,oe){let Pe=n.get(B);P!==void 0&&de(Pe.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&ee(B)}function Ae(B){let P=B.texture,oe=n.get(B),Pe=n.get(P);B.addEventListener("dispose",D),R(B);let Me=B.textures,Ne=B.isWebGLCubeRenderTarget===!0,ze=Me.length>1;if(ze||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=P.version,o.memory.textures++),Ne){oe.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(P.mipmaps.length>0){oe.__webglFramebuffer[Se]=[];for(let be=0;be<P.mipmaps.length;be++)oe.__webglFramebuffer[Se][be]=i.createFramebuffer()}else oe.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(P.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Se=0;Se<P.mipmaps.length;Se++)oe.__webglFramebuffer[Se]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Se=0,be=Me.length;Se<be;Se++){let Ue=n.get(Me[Se]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ye(B)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Se=0;Se<Me.length;Se++){let be=Me[Se];oe.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se]);let Ue=r.convert(be.format,be.colorSpace),K=r.convert(be.type),we=y(be.internalFormat,Ue,K,be.normalized,be.colorSpace,B.isXRRenderTarget===!0),ve=We(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,we,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(oe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),re(i.TEXTURE_CUBE_MAP,P);for(let Se=0;Se<6;Se++)if(P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)de(oe.__webglFramebuffer[Se][be],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,be);else de(oe.__webglFramebuffer[Se],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);S(P)?M(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let Se=0,be=Me.length;Se<be;Se++){let Ue=Me[Se],K=n.get(Ue),we=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(we=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,K.__webglTexture),re(we,Ue),de(oe.__webglFramebuffer,B,Ue,i.COLOR_ATTACHMENT0+Se,we,0),S(Ue)&&M(we)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Se=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,Pe.__webglTexture),re(Se,P),P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)de(oe.__webglFramebuffer[be],B,P,i.COLOR_ATTACHMENT0,Se,be);else de(oe.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,Se,0);S(P)?M(Se):P.mipmaps.length>0&&i.texParameteri(Se,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&ee(B)}function k(B){let P=B.textures;for(let oe=0,Pe=P.length;oe<Pe;oe++){let Me=P[oe];if(S(Me)&&Me.mipmapsAutoUpdate===!0){let Ne=b(B),ze=n.get(Me).__webglTexture;t.bindTexture(Ne,ze),M(Ne),t.unbindTexture()}}}let qe=[];function _e(B){if(B.samples>0){if(ye(B)===!1){let P=B.textures,oe=B.width,Pe=B.height,Me=i.COLOR_BUFFER_BIT,Ne=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(B),Se=P.length>1;if(Se)for(let Ue=0;Ue<P.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ue=0;Ue<P.length;Ue++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);let K=n.get(P[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,oe,Pe,0,0,oe,Pe,Me,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+Ue),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&qe.push(Ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ue=0;Ue<P.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);let K=n.get(P[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function We(B){return Math.min(s.maxSamples,B.samples)}function ye(B){let P=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function St(B){let P=o.render.frame;u.get(B)!==P&&(u.set(B,P),B.update())}function Ke(B,P){let oe=B.colorSpace,Pe=B.format,Me=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||oe!==kn&&oe!==Si&&(bt.getTransfer(oe)===Bt?(Pe!==Cn||Me!==Zn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",oe)),P}function at(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=G,this.setTextureUnits=Q,this.setTexture2D=ue,this.setTexture2DArray=fe,this.setTexture3D=$,this.setTextureCube=J,this.rebindTextures=pe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ye,this.dispose=I}function Zy(i,e){function t(n,s=Si){let r,o=bt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===ju)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ef)return i.RGB;if(n===Cn)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Gi)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Zl||n===jl||n===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Ql||n===ec||n===tc||n===nc||n===xa||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Ql)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===fc||n===hc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===yc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===_a||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:jy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Af,m={},v=t.getContextAttributes(),S=null,M=null,b=[],y=[],_=new Te,T=null,R=null,w=new Qt;w.viewport=new Ct;let C=new Qt;C.viewport=new Ct;let D=[w,C],A=new Bl,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ue=b[V];return ue===void 0&&(ue=new Hr,b[V]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(V){let ue=b[V];return ue===void 0&&(ue=new Hr,b[V]=ue),ue.getGripSpace()},this.getHand=function(V){let ue=b[V];return ue===void 0&&(ue=new Hr,b[V]=ue),ue.getHandSpace()};function L(V){let ue=y.indexOf(V.inputSource);if(ue===-1)return;let fe=b[ue];fe!==void 0&&(fe.update(V.inputSource,V.frame,c||o),fe.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let V=0;V<b.length;V++){let ue=y[V];ue!==null&&(y[V]=null,b[V].disconnect(ue))}E=null,I=null,g.reset();for(let V in m)delete m[V];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,M=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,$=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?_s:rs,$=v.stencil?ur:Mi);let Z={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Z),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new _n(h.textureWidth,h.textureHeight,{format:Cn,type:Zn,depthTexture:new ls(h.textureWidth,h.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _n(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(V){for(let ue=0;ue<V.removed.length;ue++){let fe=V.removed[ue],$=y.indexOf(fe);$>=0&&(y[$]=null,b[$].disconnect(fe))}for(let ue=0;ue<V.added.length;ue++){let fe=V.added[ue],$=y.indexOf(fe);if($===-1){for(let Z=0;Z<b.length;Z++)if(Z>=y.length){y.push(fe),$=Z;break}else if(y[Z]===null){y[Z]=fe,$=Z;break}if($===-1)break}let J=b[$];J&&J.connect(fe)}}function U(V,ue){ue===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ue.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ue=V.near,fe=V.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),A.near=C.near=w.near=ue,A.far=C.far=w.far=fe,(E!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),E=A.near,I=A.far),A.layers.mask=V.layers.mask|6,w.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let $=V.parent,J=A.cameras;U(A,$);for(let Z=0;Z<J.length;Z++)U(J[Z],$);A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),z(V,A,$)};function z(V,ue,fe){fe===null?V.matrix.copy(ue.matrixWorld):(V.matrix.copy(fe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ue.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ue.projectionMatrix),V.projectionMatrixInverse.copy(ue.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=er*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(V){return m[V]};let G=null;function Q(V,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let $=!1;fe.length!==A.cameras.length&&(A.cameras.length=0,$=!0);for(let le=0;le<fe.length;le++){let re=fe[le],W=null;if(d!==null)W=d.getViewport(re);else{let ne=f.getViewSubImage(h,re);W=ne.viewport,le===0&&(e.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(M))}let X=D[le];X===void 0&&(X=new Qt,X.layers.enable(le),X.viewport=new Ct,D[le]=X),X.matrix.fromArray(re.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(re.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(W.x,W.y,W.width,W.height),le===0&&(A.matrix.copy(X.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),$===!0&&A.cameras.push(X)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let le=f.getDepthInformation(fe[0]);le&&le.isValid&&le.texture&&g.init(le,s.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let le=0;le<fe.length;le++){let re=fe[le].camera;if(re){let W=m[re];W||(W=new Zo,m[re]=W);let X=f.getCameraImage(re);W.sourceTexture=X}}}}for(let fe=0;fe<b.length;fe++){let $=y[fe],J=b[fe];$!==null&&J!==void 0&&J.update($,ue,c||o)}G&&G(V,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Y=new Pp;Y.setAnimationLoop(Q),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}},$y=new Ze,Gp=new mt;Gp.set(-1,0,0,0,1,0,0,0,1);function Qy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,pf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,e,t,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let b=S.program;n.updateUBOMapping(v,b);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){let T=M[y];if(Array.isArray(T))for(let R=0,w=T.length;R<w;R++)u(T[R],y,R,b);else u(T,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,M,b){if(h(v,S,M,b)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let R=0;R<_.length;R++){let w=_[R],C=x(w,!0);f(w,v.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function h(v,S,M,b){let y=v.value,_=S+"_"+M;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let T=b[_],R=!1;for(let w=0;w<y.length;w++)d(y[w],T,w)===!0&&(R=!0);return R}return d(y,b,_)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,b=16;for(let _=0,T=S.length;_<T;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,C=R.length;w<C;w++){let D=R[w],A=Array.isArray(D.value)?D.value:[D.value],E=Array.isArray(S[_])||Array.isArray(D.value),I=M;for(let N=0,H=A.length;N<H;N++){let U=A[N],z=x(U,E),G=M%b,Q=G%z.boundary,Y=G+Q;M+=Q,Y!==0&&b-Y<z.storage&&(M+=b-Y),N===0&&(I=M),M+=z.storage}let L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((M-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function nv(){return Vi===null&&(Vi=new yn(tv,16,16,Ns,un),Vi.name="DFG_LUT",Vi.minFilter=Pt,Vi.magFilter=Pt,Vi.wrapS=oi,Vi.wrapT=oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var co=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([Yl,ql,Xl]),m=new Set([Zn,Mi,oo,ur,Hl,Wl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,y=null,_=[],T=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,D=null,A=null,E=null,I=null;this._outputColorSpace=Ot;let L=0,N=0,H=null,U=-1,z=null,G=new Ct,Q=new Ct,Y=null,V=new it(0),ue=0,fe=t.width,$=t.height,J=1,Z=null,ae=null,le=new Ct(0,0,fe,$),re=new Ct(0,0,fe,$),W=!1,X=new Rn,ne=new Sl,j=!1,ce=!1,de=new Ze,ge=new O,q=new Ct,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Ae(){return H===null?J:1}let k=n;function qe(F,te){return t.getContext(F,te)}let _e,We,ye,St,Ke,at,B,P,oe,Pe,Me,Ne,ze,Se,be,Ue,K,we,ve,Oe,Ce,Ie,et;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),k===null){let te="webgl2";if(k=qe(te,F),k===null)throw qe(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(F){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),dt("WebGLRenderer: "+F.message),F}function ut(){_e=new d_(k),_e.init(),Ce=new Zy(k,_e),We=new n_(k,_e,e,Ce),ye=new Yy(k,_e),We.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),A=k.createFramebuffer(),E=k.createFramebuffer(),I=k.createFramebuffer(),St=new g_(k),Ke=new Dy,at=new Ky(k,_e,ye,Ke,We,Ce,St),B=new h_(w),P=new _g(k),Ie=new e_(k,P),oe=new p_(k,P,St,Ie),Pe=new __(k,oe,P,Ie,St),we=new x_(k,We,at),be=new i_(Ke),Me=new Ly(w,B,_e,We,Ie,be),Ne=new Qy(w,Ke),ze=new Uy,Se=new Gy(_e),K=new Qx(w,B,ye,Pe,p,l),Ue=new qy(w,Pe,We),et=new ev(k,St,We,ye),ve=new t_(k,_e,St),Oe=new m_(k,_e,St),St.programs=Me.programs,w.capabilities=We,w.extensions=_e,w.properties=Ke,w.renderLists=ze,w.shadowMap=Ue,w.state=ye,w.info=St}x!==Zn&&(R=new v_(x,t.width,t.height,a,s,r));let De=new Ef(w,k);this.xr=De,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let F=_e.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=_e.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(F){F!==void 0&&(J=F,this.setSize(fe,$,!1))},this.getSize=function(F){return F.set(fe,$)},this.setSize=function(F,te,xe=!0){if(De.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=F,$=te,t.width=Math.floor(F*J),t.height=Math.floor(te*J),xe===!0&&(t.style.width=F+"px",t.style.height=te+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,F,te)},this.getDrawingBufferSize=function(F){return F.set(fe*J,$*J).floor()},this.setDrawingBufferSize=function(F,te,xe){fe=F,$=te,J=xe,t.width=Math.floor(F*xe),t.height=Math.floor(te*xe),this.setViewport(0,0,F,te)},this.setEffects=function(F){if(x===Zn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let te=0;te<F.length;te++)if(F[te].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(G)},this.getViewport=function(F){return F.copy(le)},this.setViewport=function(F,te,xe,he){F.isVector4?le.set(F.x,F.y,F.z,F.w):le.set(F,te,xe,he),ye.viewport(G.copy(le).multiplyScalar(Ae()).round())},this.getScissor=function(F){return F.copy(re)},this.setScissor=function(F,te,xe,he){F.isVector4?re.set(F.x,F.y,F.z,F.w):re.set(F,te,xe,he),ye.scissor(Q.copy(re).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(F){ye.setScissorTest(W=F)},this.setOpaqueSort=function(F){Z=F},this.setTransparentSort=function(F){ae=F},this.getClearColor=function(F){return F.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(F=!0,te=!0,xe=!0){let he=0;if(F){let me=!1;if(H!==null){let He=H.texture.format;me=g.has(He)}if(me){let He=H.texture.type,Qe=m.has(He),Ge=K.getClearColor(),je=K.getClearAlpha(),st=Ge.r,xt=Ge.g,At=Ge.b;Qe?(v[0]=st,v[1]=xt,v[2]=At,v[3]=je,k.clearBufferuiv(k.COLOR,0,v)):(S[0]=st,S[1]=xt,S[2]=At,S[3]=je,k.clearBufferiv(k.COLOR,0,S))}else he|=k.COLOR_BUFFER_BIT}te&&(he|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(he|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&k.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),D=F},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),K.dispose(),ze.dispose(),Se.dispose(),at.dispose(),Ke.dispose(),B.dispose(),Pe.dispose(),oe.dispose(),Ie.dispose(),et.dispose(),Me.dispose(),De.dispose(),De.removeEventListener("sessionstart",ke),De.removeEventListener("sessionend",Le),$e.stop()};function ot(F){F.preventDefault(),Fo("WebGLRenderer: Context Lost."),C=!0}function ft(){Fo("WebGLRenderer: Context Restored."),C=!1;let F=St.autoReset,te=Ue.enabled,xe=Ue.autoUpdate,he=Ue.needsUpdate,me=Ue.type;ut(),St.autoReset=F,Ue.enabled=te,Ue.autoUpdate=xe,Ue.needsUpdate=he,Ue.type=me}function Ve(F){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Rt(F){let te=F.target;te.removeEventListener("dispose",Rt),Wt(te)}function Wt(F){$n(F),Ke.remove(F)}function $n(F){let te=Ke.get(F).programs;te!==void 0&&(te.forEach(function(xe){Me.releaseProgram(xe)}),F.isShaderMaterial&&Me.releaseShaderCache(F))}this.renderBufferDirect=function(F,te,xe,he,me,He){te===null&&(te=ee);let Qe=me.isMesh&&me.matrixWorld.determinantAffine()<0,Ge=zt(F,te,xe,he,me);ye.setMaterial(he,Qe);let je=xe.index,st=1;if(he.wireframe===!0){if(je=oe.getWireframeAttribute(xe),je===void 0)return;st=2}let xt=xe.drawRange,At=xe.attributes.position,tt=xt.start*st,Et=(xt.start+xt.count)*st;He!==null&&(tt=Math.max(tt,He.start*st),Et=Math.min(Et,(He.start+He.count)*st)),je!==null?(tt=Math.max(tt,0),Et=Math.min(Et,je.count)):At!=null&&(tt=Math.max(tt,0),Et=Math.min(Et,At.count));let dn=Et-tt;if(dn<0||dn===1/0)return;Ie.setup(me,he,Ge,xe,je);let Zt,Xt=ve;if(je!==null&&(Zt=P.get(je),Xt=Oe,Xt.setIndex(Zt)),me.isMesh)he.wireframe===!0?(ye.setLineWidth(he.wireframeLinewidth*Ae()),Xt.setMode(k.LINES)):Xt.setMode(k.TRIANGLES);else if(me.isLine){let In=he.linewidth;In===void 0&&(In=1),ye.setLineWidth(In*Ae()),me.isLineSegments?Xt.setMode(k.LINES):me.isLineLoop?Xt.setMode(k.LINE_LOOP):Xt.setMode(k.LINE_STRIP)}else me.isPoints?Xt.setMode(k.POINTS):me.isSprite&&Xt.setMode(k.TRIANGLES);if(me.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Xt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let In=me._multiDrawStarts,nt=me._multiDrawCounts,On=me._multiDrawCount,Nt=je?P.get(je).bytesPerElement:1,Xs=Ke.get(he).currentProgram.getUniforms();for(let Pn=0;Pn<On;Pn++)Xs.setValue(k,"_gl_DrawID",Pn),Xt.render(In[Pn]/Nt,nt[Pn])}else if(me.isInstancedMesh)Xt.renderInstances(tt,dn,me.count);else if(xe.isInstancedBufferGeometry){let In=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,nt=Math.min(xe.instanceCount,In);Xt.renderInstances(tt,dn,nt)}else Xt.render(tt,dn)};function Ss(F,te,xe,he){D!==null&&F.isNodeMaterial&&D.setObject(he,F),j===!0&&be.setState(F,xe,!1),F.transparent===!0&&F.side===Kt&&F.forceSinglePass===!1?(F.side=Hn,F.needsUpdate=!0,Be(F,te,he),F.side=fi,F.needsUpdate=!0,Be(F,te,he),F.side=Kt):Be(F,te,he)}this.compile=function(F,te,xe=null){xe===null&&(xe=F),D!==null&&D.renderStart(F,te,xe),y=Se.get(xe),y.init(te),T.push(y),xe.traverseVisible(function(me){me.isLight&&me.layers.test(te.layers)&&(y.pushLight(me),me.castShadow&&y.pushShadow(me))}),F!==xe&&F.traverseVisible(function(me){me.isLight&&me.layers.test(te.layers)&&(y.pushLight(me),me.castShadow&&y.pushShadow(me))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),ce=this.localClippingEnabled,j=be.init(this.clippingPlanes,ce),j===!0&&be.setGlobalState(this.clippingPlanes,te),D!==null&&Ue.render(y.state.shadowsArray,xe,te);let he=new Set;return F.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let He=me.material;if(He)if(Array.isArray(He))for(let Qe=0;Qe<He.length;Qe++){let Ge=He[Qe];Ss(Ge,xe,te,me),he.add(Ge)}else Ss(He,xe,te,me),he.add(He)}),y=T.pop(),D!==null&&D.renderEnd(),he},this.compileAsync=function(F,te,xe=null){let he=this.compile(F,te,xe);return new Promise(me=>{function He(){if(he.forEach(function(Qe){let je=Ke.get(Qe).currentProgram;(je===void 0||je.isReady())&&he.delete(Qe)}),he.size===0){me(F);return}setTimeout(He,10)}_e.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Ws=null;function Ee(F){Ws&&Ws(F)}function ke(){$e.stop()}function Le(){$e.start()}let $e=new Pp;$e.setAnimationLoop(Ee),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(F){Ws=F,De.setAnimationLoop(F),F===null?$e.stop():$e.start()},De.addEventListener("sessionstart",ke),De.addEventListener("sessionend",Le),this.render=function(F,te){if(te!==void 0&&te.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(F,te);let xe=De.enabled===!0&&De.isPresenting===!0,he=R!==null&&(H===null||xe)&&R.begin(w,H);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(te),te=De.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,te,H),y=Se.get(F,T.length),y.init(te),y.state.textureUnits=at.getTextureUnits(),T.push(y),de.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?ne.setFromArrayCamera(te):X.setFromProjectionMatrix(de,ai,te.reversedDepth),ce=this.localClippingEnabled,j=be.init(this.clippingPlanes,ce),b=ze.get(F,_.length),b.init(),_.push(b),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let Qe=w.xr.getDepthSensingMesh();Qe!==null&&lt(Qe,te,-1/0,w.sortObjects)}lt(F,te,0,w.sortObjects),b.finish(),D!==null&&D.updateLights(y.state.lightsArray),w.sortObjects===!0&&b.sort(Z,ae),pe=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,pe&&K.addToRenderList(b,F),this.info.autoReset===!0&&this.info.reset(),j===!0&&be.beginShadows();let me=y.state.shadowsArray;if(Ue.render(me,F,te),j===!0&&be.endShadows(),(he&&R.hasRenderPass())===!1){let Qe=b.opaque,Ge=b.transmissive;if(y.setupLights(),te.isArrayCamera){let je=te.cameras;if(Ge.length>0)for(let st=0,xt=je.length;st<xt;st++){let At=je[st];ie(Qe,Ge,F,At)}pe&&K.render(F);for(let st=0,xt=je.length;st<xt;st++){let At=je[st];gt(b,F,At,At.viewport)}}else Ge.length>0&&ie(Qe,Ge,F,te),pe&&K.render(F),gt(b,F,te)}H!==null&&N===0&&(at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H)),he&&R.end(w),F.isScene===!0&&F.onAfterRender(w,F,te),Ie.resetDefaultState(),U=-1,z=null,T.pop(),T.length>0?(y=T[T.length-1],at.setTextureUnits(y.state.textureUnits),j===!0&&be.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function lt(F,te,xe,he){if(F.visible===!1)return;if(F.layers.test(te.layers)){if(F.isGroup)xe=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(te);else if(F.isLight)y.pushLight(F),F.castShadow&&y.pushShadow(F);else if(F.isSprite){let Qe=te.isArrayCamera?ne:X;if(!F.frustumCulled||F.intersectsFrustum(Qe)){he&&q.setFromMatrixPosition(F.matrixWorld).applyMatrix4(de);let Ge=Pe.update(F),je=F.material;je.visible&&b.push(F,Ge,je,xe,q.z,null,te)}}else if(F.isMesh||F.isLine||F.isPoints){let Qe=te.isArrayCamera?ne:X;if(!F.frustumCulled||F.intersectsFrustum(Qe)){let Ge=Pe.update(F),je=F.material;if(he&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),q.copy(F.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),q.copy(Ge.boundingSphere.center)),q.applyMatrix4(F.matrixWorld).applyMatrix4(de)),Array.isArray(je)){let st=Ge.groups;for(let xt=0,At=st.length;xt<At;xt++){let tt=st[xt],Et=je[tt.materialIndex];Et&&Et.visible&&b.push(F,Ge,Et,xe,q.z,tt,te)}}else je.visible&&b.push(F,Ge,je,xe,q.z,null,te)}}}let He=F.children;for(let Qe=0,Ge=He.length;Qe<Ge;Qe++)lt(He[Qe],te,xe,he)}function gt(F,te,xe,he){let{opaque:me,transmissive:He,transparent:Qe}=F;y.setupLightsView(xe),j===!0&&be.setGlobalState(w.clippingPlanes,xe),he&&ye.viewport(G.copy(he)),me.length>0&&se(me,te,xe),He.length>0&&se(He,te,xe),Qe.length>0&&se(Qe,te,xe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ie(F,te,xe,he){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[he.id]===void 0){let tt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[he.id]=new _n(1,1,{generateMipmaps:!0,type:tt?un:Zn,minFilter:Jt,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let He=y.state.transmissionRenderTarget[he.id],Qe=he.viewport||G;He.setSize(Qe.z*w.transmissionResolutionScale,Qe.w*w.transmissionResolutionScale);let Ge=w.getRenderTarget(),je=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(He),w.getClearColor(V),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),pe&&K.render(xe);let xt=w.toneMapping;w.toneMapping=hi;let At=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),y.setupLightsView(he),j===!0&&be.setGlobalState(w.clippingPlanes,he),se(F,xe,he),at.updateMultisampleRenderTarget(He),at.updateRenderTargetMipmap(He),_e.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Et=0,dn=te.length;Et<dn;Et++){let Zt=te[Et],{object:Xt,geometry:In,material:nt,group:On}=Zt;if(nt.side===Kt&&Xt.layers.test(he.layers)){let Nt=nt.side;nt.side=Hn,nt.needsUpdate=!0,Re(Xt,xe,he,In,nt,On),nt.side=Nt,nt.needsUpdate=!0,tt=!0}}tt===!0&&(at.updateMultisampleRenderTarget(He),at.updateRenderTargetMipmap(He))}w.setRenderTarget(Ge,je,st),w.setClearColor(V,ue),At!==void 0&&(he.viewport=At),w.toneMapping=xt}function se(F,te,xe){let he=te.isScene===!0?te.overrideMaterial:null;for(let me=0,He=F.length;me<He;me++){let Qe=F[me],{object:Ge,geometry:je,group:st}=Qe,xt=Qe.material;xt.allowOverride===!0&&he!==null&&(xt=he),Ge.layers.test(xe.layers)&&Re(Ge,te,xe,je,xt,st)}}function Re(F,te,xe,he,me,He){D!==null&&me.isNodeMaterial&&D.setObject(F,me),F.onBeforeRender(w,te,xe,he,me,He),F.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),me.onBeforeRender(w,te,xe,he,F,He),me.transparent===!0&&me.side===Kt&&me.forceSinglePass===!1?(me.side=Hn,me.needsUpdate=!0,w.renderBufferDirect(xe,te,he,me,F,He),me.side=fi,me.needsUpdate=!0,w.renderBufferDirect(xe,te,he,me,F,He),me.side=Kt):w.renderBufferDirect(xe,te,he,me,F,He),F.onAfterRender(w,te,xe,he,me,He)}function Fe(F){let te=0;for(let xe of F)xe.texture!==null&&te++;return te}function Be(F,te,xe){te.isScene!==!0&&(te=ee);let he=Ke.get(F),me=y.state.lights,He=y.state.shadowsArray,Qe=me.state.version,Ge=Me.getParameters(F,me.state,He,te,xe,y.state.lightProbeGridArray),je=Me.getProgramCacheKey(Ge),st=he.programs;he.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?te.environment:null,he.fog=te.fog;let xt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;he.envMap=B.get(F.envMap||he.environment,xt),he.envMapRotation=he.environment!==null&&F.envMap===null?te.environmentRotation:F.envMapRotation,st===void 0&&(F.addEventListener("dispose",Rt),st=new Map,he.programs=st,he.programVariants=new Map);let At=st.get(je);if(At!==void 0){if(he.currentProgram===At&&he.lightsStateVersion===Qe)return xn(F,Ge),At}else Ge.uniforms=Me.getUniforms(F),D!==null&&F.isNodeMaterial&&D.build(F,xe,Ge),F.onBeforeCompile(Ge,w),At=Me.acquireProgram(Ge,je),st.set(je,At),he.uniforms=Ge.uniforms;let tt=he.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(tt.clippingPlanes=be.uniform),xn(F,Ge),he.needsLights=bs(F),he.lightsStateVersion=Qe,he.needsLights&&(tt.ambientLightColor.value=me.state.ambient,tt.lightProbe.value=me.state.probe,tt.sunLights.value=me.state.sun,tt.sunLightShadows.value=me.state.sunShadow,tt.directionalLights.value=me.state.directional,tt.directionalLightShadows.value=me.state.directionalShadow,tt.spotLights.value=me.state.spot,tt.spotLightShadows.value=me.state.spotShadow,tt.rectAreaLights.value=me.state.rectArea,tt.ltc_1.value=me.state.rectAreaLTC1,tt.ltc_2.value=me.state.rectAreaLTC2,tt.pointLights.value=me.state.point,tt.pointLightShadows.value=me.state.pointShadow,tt.hemisphereLights.value=me.state.hemi,tt.sunShadowMatrix.value=me.state.sunShadowMatrix,tt.sunShadowCascade.value=me.state.sunShadowCascade,tt.directionalShadowMatrix.value=me.state.directionalShadowMatrix,tt.spotLightMatrix.value=me.state.spotLightMatrix,tt.spotLightMap.value=me.state.spotLightMap,tt.pointShadowMatrix.value=me.state.pointShadowMatrix),he.numLightProbeGrids=Fe(y.state.lightProbeGridArray),he.currentProgram=At,he.uniformsList=null,At}function Je(F,te,xe,he,me){let He=Ke.get(F),Qe=He.currentProgram.id+","+he+","+me,Ge=He.programVariants.get(Qe);return Ge===void 0?(Ge=Be(F,te,xe),He.programVariants.set(Qe,Ge)):(He.currentProgram=Ge,He.uniformsList=null,He.outputColorSpace=he,He.toneMapping=me),Ge}function ht(F){if(F.uniformsList===null){let te=F.currentProgram.getUniforms();F.uniformsList=lo.seqWithValue(te.seq,F.uniforms)}return F.uniformsList}function xn(F,te){let xe=Ke.get(F);xe.outputColorSpace=te.outputColorSpace,xe.batching=te.batching,xe.batchingColor=te.batchingColor,xe.instancing=te.instancing,xe.instancingColor=te.instancingColor,xe.instancingMorph=te.instancingMorph,xe.skinning=te.skinning,xe.morphTargets=te.morphTargets,xe.morphNormals=te.morphNormals,xe.morphColors=te.morphColors,xe.morphTargetsCount=te.morphTargetsCount,xe.numClippingPlanes=te.numClippingPlanes,xe.numIntersection=te.numClipIntersection,xe.vertexAlphas=te.vertexAlphas,xe.vertexTangents=te.vertexTangents,xe.toneMapping=te.toneMapping}function zt(F,te,xe,he,me){te.isScene!==!0&&(te=ee),at.resetTextureUnits();let He=te.fog,Qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?te.environment:null,Ge=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:bt.workingColorSpace,je=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,st=B.get(he.envMap||Qe,je),xt=he.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,At=!!xe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),tt=!!xe.morphAttributes.position,Et=!!xe.morphAttributes.normal,dn=!!xe.morphAttributes.color,Zt=hi;he.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Zt=w.toneMapping);let Xt=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,In=Xt!==void 0?Xt.length:0,nt=Ke.get(he),On=y.state.lights;if(j===!0&&(ce===!0||F!==z)){let tn=F===z&&he.id===U;be.setState(he,F,tn)}let Nt=!1,Xs=!1;he.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==On.state.version||me.isBatchedMesh&&nt.batching===!1||!me.isBatchedMesh&&nt.batching===!0||me.isBatchedMesh&&nt.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&nt.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&nt.instancing===!1||!me.isInstancedMesh&&nt.instancing===!0||me.isSkinnedMesh&&nt.skinning===!1||!me.isSkinnedMesh&&nt.skinning===!0||me.isInstancedMesh&&nt.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&nt.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&nt.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&nt.instancingMorph===!1&&me.morphTexture!==null||nt.envMap!==st||he.fog===!0&&nt.fog!==He||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==be.numPlanes||nt.numIntersection!==be.numIntersection)||nt.vertexAlphas!==xt||nt.vertexTangents!==At||nt.morphTargets!==tt||nt.morphNormals!==Et||nt.morphColors!==dn||nt.morphTargetsCount!==In||nt.numLightProbeGrids!==Fe(y.state.lightProbeGridArray)?Nt=!0:(nt.outputColorSpace!==Ge||nt.toneMapping!==Zt)&&(Xs=!0):(Nt=!0,nt.__version=he.version);let Pn=nt.currentProgram;(Nt===!0||Xs===!0)&&(Pn=Xs===!0?Je(he,te,me,Ge,Zt):Be(he,te,me),D&&he.isNodeMaterial&&D.onUpdateProgram(he,Pn,nt));let Fa=!1,Ts=!1,qs=!1,It=Pn.getUniforms(),wn=nt.uniforms;if(ye.useProgram(Pn.program)&&(Fa=!0,Ts=!0,qs=!0),he.id!==U&&(U=he.id,Ts=!0),Fa||z!==F){ye.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),It.setValue(k,"projectionMatrix",F.projectionMatrix),It.setValue(k,"viewMatrix",F.matrixWorldInverse);let Sn=It.map.cameraPosition;Sn!==void 0&&Sn.setValue(k,ge.setFromMatrixPosition(F.matrixWorld)),We.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&It.setValue(k,"isOrthographic",F.isOrthographicCamera===!0),z!==F&&(z=F,Ts=!0,qs=!0)}if(nt.needsLights&&(On.state.sunShadowMap.length>0&&It.setValue(k,"sunShadowMap",On.state.sunShadowMap,at),On.state.directionalShadowMap.length>0&&It.setValue(k,"directionalShadowMap",On.state.directionalShadowMap,at),On.state.spotShadowMap.length>0&&It.setValue(k,"spotShadowMap",On.state.spotShadowMap,at),On.state.pointShadowMap.length>0&&It.setValue(k,"pointShadowMap",On.state.pointShadowMap,at)),me.isSkinnedMesh){It.setOptional(k,me,"bindMatrix"),It.setOptional(k,me,"bindMatrixInverse");let tn=me.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),It.setValue(k,"boneTexture",tn.boneTexture,at))}me.isBatchedMesh&&(It.setOptional(k,me,"batchingTexture"),It.setValue(k,"batchingTexture",me._matricesTexture,at),It.setOptional(k,me,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",me._indirectTexture,at),It.setOptional(k,me,"batchingColorTexture"),me._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",me._colorsTexture,at));let gi=xe.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&we.update(me,xe,Pn),(Ts||nt.receiveShadow!==me.receiveShadow)&&(nt.receiveShadow=me.receiveShadow,It.setValue(k,"receiveShadow",me.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&te.environment!==null&&(wn.envMapIntensity.value=te.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=nv()),Ts){if(It.setValue(k,"toneMappingExposure",w.toneMappingExposure),nt.needsLights&&Yn(wn,qs),He&&he.fog===!0&&Ne.refreshFogUniforms(wn,He),Ne.refreshMaterialUniforms(wn,he,J,$,y.state.transmissionRenderTarget[F.id]),nt.needsLights&&nt.numLightProbeGrids>0){let tn=M,Sn=0;for(let ji of y.state.lightProbeGridArray)ji.texture!==null&&(tn.textures[Sn]=ji.texture,tn.min[Sn]=ji.boundingBox.min,tn.max[Sn]=ji.boundingBox.max,tn.resolution[Sn]=ji.resolution,Sn++);for(let ji in tn)tn[ji].length=Sn;wn.probesSH.value=tn.textures,wn.probesMin.value=tn.min,wn.probesMax.value=tn.max,wn.probesResolution.value=tn.resolution}lo.upload(k,ht(nt),wn,at)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(lo.upload(k,ht(nt),wn,at),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&It.setValue(k,"center",me.center),It.setValue(k,"modelViewMatrix",me.modelViewMatrix),It.setValue(k,"normalMatrix",me.normalMatrix),It.setValue(k,"modelMatrix",me.matrixWorld),he.uniformsGroups!==void 0){let tn=he.uniformsGroups;for(let Sn=0,ji=tn.length;Sn<ji;Sn++){let Th=tn[Sn];et.update(Th,Pn),et.bind(Th,Pn)}}return Pn}function Yn(F,te){F.ambientLightColor.needsUpdate=te,F.lightProbe.needsUpdate=te,F.sunLights.needsUpdate=te,F.sunLightShadows.needsUpdate=te,F.directionalLights.needsUpdate=te,F.directionalLightShadows.needsUpdate=te,F.pointLights.needsUpdate=te,F.pointLightShadows.needsUpdate=te,F.spotLights.needsUpdate=te,F.spotLightShadows.needsUpdate=te,F.rectAreaLights.needsUpdate=te,F.hemisphereLights.needsUpdate=te}function bs(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(F,te,xe){let he=Ke.get(F);he.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Ke.get(F.texture).__webglTexture=te,Ke.get(F.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:xe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,te){let xe=Ke.get(F);xe.__webglFramebuffer=te,xe.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(F,te=0,xe=0){H=F,L=te,N=xe;let he=null,me=!1,He=!1;if(F){let Ge=Ke.get(F);if(Ge.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,Ge.__webglFramebuffer),G.copy(F.viewport),Q.copy(F.scissor),Y=F.scissorTest,ye.viewport(G),ye.scissor(Q),ye.setScissorTest(Y),U=-1;return}else if(Ge.__webglFramebuffer===void 0)at.setupRenderTarget(F);else if(Ge.__hasExternalTextures)at.rebindTextures(F,Ke.get(F.texture).__webglTexture,Ke.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let xt=F.depthTexture;if(Ge.__boundDepthTexture!==xt){if(xt!==null&&Ke.has(xt)&&(F.width!==xt.image.width||F.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(F)}}let je=F.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(He=!0);let st=Ke.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(st[te])?he=st[te][xe]:he=st[te],me=!0):F.samples>0&&at.useMultisampledRTT(F)===!1?he=Ke.get(F).__webglMultisampledFramebuffer:Array.isArray(st)?he=st[xe]:he=st,G.copy(F.viewport),Q.copy(F.scissor),Y=F.scissorTest}else G.copy(le).multiplyScalar(J).floor(),Q.copy(re).multiplyScalar(J).floor(),Y=W;if(xe!==0&&(he=A),ye.bindFramebuffer(k.FRAMEBUFFER,he)&&ye.drawBuffers(F,he),ye.viewport(G),ye.scissor(Q),ye.setScissorTest(Y),me){let Ge=Ke.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ge.__webglTexture,xe)}else if(He){let Ge=te;for(let je=0;je<F.textures.length;je++){let st=Ke.get(F.textures[je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+je,st.__webglTexture,xe,Ge)}}else if(F!==null&&xe!==0){let Ge=Ke.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,xe)}U=-1};function vo(F){let te=Ke.get(F);return(te.__readFormat!==F.format||te.__readType!==F.type)&&(te.__readFormat=F.format,te.__readType=F.type,te.__formatReadable=We.textureFormatReadable(F.format),te.__typeReadable=We.textureTypeReadable(F.type)),te}this.readRenderTargetPixels=function(F,te,xe,he,me,He,Qe,Ge=0){if(!(F&&F.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ke.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(je=je[Qe],Array.isArray(je)&&(je=je[0])),je){ye.bindFramebuffer(k.FRAMEBUFFER,je);try{let st=F.textures[Ge],xt=st.format,At=st.type;F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge);let tt=vo(st);if(tt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=F.width-he&&xe>=0&&xe<=F.height-me&&k.readPixels(te,xe,he,me,Ce.convert(xt),Ce.convert(At),He)}finally{let st=H!==null?Ke.get(H).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(F,te,xe,he,me,He,Qe,Ge=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ke.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(je=je[Qe],Array.isArray(je)&&(je=je[0])),je)if(te>=0&&te<=F.width-he&&xe>=0&&xe<=F.height-me){ye.bindFramebuffer(k.FRAMEBUFFER,je);let st=F.textures[Ge],xt=st.format,At=st.type;F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge);let tt=vo(st);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.bufferData(k.PIXEL_PACK_BUFFER,He.byteLength,k.STREAM_READ),k.readPixels(te,xe,he,me,Ce.convert(xt),Ce.convert(At),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let dn=H!==null?Ke.get(H).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,dn);let Zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ep(k,Zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,He),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Et),k.deleteSync(Zt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,te=null,xe=0){let he=Math.pow(2,-xe),me=Math.floor(F.image.width*he),He=Math.floor(F.image.height*he),Qe=te!==null?te.x:0,Ge=te!==null?te.y:0;at.setTexture2D(F,0),k.copyTexSubImage2D(k.TEXTURE_2D,xe,0,0,Qe,Ge,me,He),ye.unbindTexture()},this.copyTextureToTexture=function(F,te,xe=null,he=null,me=0,He=0){let Qe,Ge,je,st,xt,At,tt,Et,dn,Zt=F.isCompressedTexture?F.mipmaps[He]:F.image;if(xe!==null)Qe=xe.max.x-xe.min.x,Ge=xe.max.y-xe.min.y,je=xe.isBox3?xe.max.z-xe.min.z:1,st=xe.min.x,xt=xe.min.y,At=xe.isBox3?xe.min.z:0;else{let It=Math.pow(2,-me);Qe=Math.floor(Zt.width*It),Ge=Math.floor(Zt.height*It),F.isDataArrayTexture?je=Zt.depth:F.isData3DTexture?je=Math.floor(Zt.depth*It):je=1,st=0,xt=0,At=0}he!==null?(tt=he.x,Et=he.y,dn=he.z):(tt=0,Et=0,dn=0);let Xt=Ce.convert(te.format),In=Ce.convert(te.type),nt;te.isData3DTexture?(at.setTexture3D(te,0),nt=k.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(at.setTexture2DArray(te,0),nt=k.TEXTURE_2D_ARRAY):(at.setTexture2D(te,0),nt=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,te.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,te.unpackAlignment);let On=ye.getParameter(k.UNPACK_ROW_LENGTH),Nt=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),Xs=ye.getParameter(k.UNPACK_SKIP_PIXELS),Pn=ye.getParameter(k.UNPACK_SKIP_ROWS),Fa=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,Zt.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Zt.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,st),ye.pixelStorei(k.UNPACK_SKIP_ROWS,xt),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,At);let Ts=F.isDataArrayTexture||F.isData3DTexture,qs=te.isDataArrayTexture||te.isData3DTexture;if(F.isDepthTexture){let It=Ke.get(F),wn=Ke.get(te),gi=Ke.get(It.__renderTarget),tn=Ke.get(wn.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,gi.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Sn=0;Sn<je;Sn++)Ts&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,me,At+Sn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(te).__webglTexture,He,dn+Sn)),k.blitFramebuffer(st,xt,st+Qe,xt+Ge,tt,Et,tt+Qe,Et+Ge,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(me!==0||F.isRenderTargetTexture||Ke.has(F)){let It=Ke.get(F),wn=Ke.get(te);ye.bindFramebuffer(k.READ_FRAMEBUFFER,E),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let gi=0;gi<je;gi++)Ts?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,me,At+gi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,me),qs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wn.__webglTexture,He,dn+gi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wn.__webglTexture,He),me!==0?k.blitFramebuffer(st,xt,st+Qe,xt+Ge,tt,Et,tt+Qe,Et+Ge,k.COLOR_BUFFER_BIT,k.NEAREST):qs?k.copyTexSubImage3D(nt,He,tt,Et,dn+gi,st,xt,Qe,Ge):k.copyTexSubImage2D(nt,He,tt,Et,st,xt,Qe,Ge);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qs?F.isDataTexture||F.isData3DTexture?k.texSubImage3D(nt,He,tt,Et,dn,Qe,Ge,je,Xt,In,Zt.data):te.isCompressedArrayTexture?k.compressedTexSubImage3D(nt,He,tt,Et,dn,Qe,Ge,je,Xt,Zt.data):k.texSubImage3D(nt,He,tt,Et,dn,Qe,Ge,je,Xt,In,Zt):F.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,He,tt,Et,Qe,Ge,Xt,In,Zt.data):F.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,He,tt,Et,Zt.width,Zt.height,Xt,Zt.data):k.texSubImage2D(k.TEXTURE_2D,He,tt,Et,Qe,Ge,Xt,In,Zt);ye.pixelStorei(k.UNPACK_ROW_LENGTH,On),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Xs),ye.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Fa),He===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&k.generateMipmap(nt),ye.unbindTexture()},this.initRenderTarget=function(F){Ke.get(F).__webglFramebuffer===void 0&&at.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?at.setTextureCube(F,0):F.isData3DTexture?at.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?at.setTexture2DArray(F,0):at.setTexture2D(F,0),ye.unbindTexture()},this.resetState=function(){L=0,N=0,H=null,ye.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Rf=new WeakMap;function fo(i,e=!1){let t=i.geometry;if(t.userData.confection)return;t.userData.confection=!0,t.computeBoundingBox();let{position:n,normal:s}=t.attributes;if(e&&Rf.set(t,Float32Array.from({length:Math.ceil(n.count/7)},(u,f)=>n.getX(7*f))),i.material.userData.patron08)return;let r=t.boundingBox.max.y-t.boundingBox.min.y,o=t.boundingBox.max.x-t.boundingBox.min.x;function a(u,f){let h=u/o,d=f/r,p=1-_t.smoothstep(d,-.49,.21),x=_t.smoothstep(Math.abs(h),.14,.29),g=o/r<.85,m=(b,y)=>Math.exp(-b*b/(y*y)),v=d+.235-.23*h-.044*Math.sin(6*h+.3),S=.11+d+.34*Math.abs(h),M=g?.0055*Math.sin(82*v+2*h)*m(d+.28,.166)+.0023*Math.sin(132*v)*m(d+.32,.1):(.0071*Math.sin(39*h+8*d+Math.sin(7*d)*1.6)+.0026*Math.cos(63*h-5*d))*m(d+.06,.452)+(.013*m(v,.034)-.008*m(v-.048,.033))*m(h-.05,.198)+.0048*m(d+.058-.38*h,.027)*m(h-.045,.166)+.0041*Math.sin(69*S)*m(S,.104);return r*(M+p*(.0075*Math.sin(29*h+2.7*d)+.0045*Math.sin(49*h-4*d+.9))+x*Math.exp(-32*(d-.07)**2)*.0053*Math.sin(49*d+18*Math.abs(h)+.5)+.0028*Math.sin(33*d-6*h)*Math.exp(-85*(d+.38)**2))}let l=new O,c=5e-4;for(let u=0;u<n.count;u++){let f=n.getX(u),h=n.getY(u),d=a(f,h);l.fromBufferAttribute(s,u),l.x-=l.z*(a(f+c,h)-d)/c,l.y-=l.z*(a(f,h+c)-d)/c,l.normalize(),s.setXYZ(u,l.x,l.y,l.z),n.setZ(u,n.getZ(u)+d);let p=f/o,x=h/r,g=Math.exp(-((p/.3)**6+(x/.364)**8)),m=x+.235-.23*p-.044*Math.sin(6*p+.3),v=.11+x+.34*Math.abs(p),M=o/r<.85?.006*Math.sin(49*x+7*p+Math.sin(7*p)):.006*Math.sin(33*p+x*9+Math.sin(7*x)*1.8),b=.0065*Math.sin(14*p+1.6*x+1)+.007*Math.exp(-((m/.036)**2));n.setX(u,f+.55*g*o*(.005*Math.sin(x*13+p*6)+.0023*Math.sin(v*52)+.23*d/r)),n.setY(u,h+r*g*(M*.48+b*.42)+r*.0032*Math.sin(31*f+2)*(1-_t.smoothstep(h/r,-.49,-.31)))}n.needsUpdate=s.needsUpdate=!0,t.computeBoundingBox(),t.computeBoundingSphere()}function iv(i,e){let t=e==="tee-noir",n=e==="deb-blanc";i.roughness=.91,i.metalness=0,i.envMapIntensity=.43,i.customProgramCacheKey=()=>"patron08-"+e,i.onBeforeCompile=s=>{s.vertexShader=`varying vec3 maille;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
maille=position;`),s.fragmentShader=`varying vec3 maille;
`+s.fragmentShader.replace("#include <map_fragment>",`
   vec2 qUV=vMapUv;
   bool revers=maille.z<0.;
   vec3 baseCoton=${t?"vec3(.019,.0195,.022)":"vec3(.755,.75,.742)"};
   vec4 boite=${n?"vec4(.155,.342,.344,.498)":t?"revers?vec4(.668,.218,.830,.751):vec4(.199,.231,.301,.339)":"revers?vec4(.671,.23,.826,.737):vec4(.20,.232,.301,.338)"};
   vec2 delta=min(qUV-boite.xy,boite.zw-qUV);
   float depot=smoothstep(.0,.002,min(delta.x,delta.y))*smoothstep(.15,.83,vColor.b);
   if(${n?"revers||":""}abs(maille.z)<.026||abs(maille.x)>${n?".134":".17"}||abs(maille.y)>.236)depot=0.;
   vec2 dx=dFdx(qUV),dy=dFdy(qUV);
   // Quadruple \xE9chantillonnage seulement sur la s\xE9rigraphie.
   vec3 encre=baseCoton;
   if(depot>.0){
    vec2 a=(dx+dy)*.26,b=(dx-dy)*.26;
    vec2 u=dx*.56,v=dy*.56;
    vec3 couleur=sqrt(textureGrad(map,qUV+a,u,v).rgb)+sqrt(textureGrad(map,qUV-a,u,v).rgb)
      +sqrt(textureGrad(map,qUV+b,u,v).rgb)+sqrt(textureGrad(map,qUV-b,u,v).rgb);
    encre=couleur*couleur*.0625;
    encre=mix(encre,baseCoton,${t?"1.-smoothstep(.025,.092,max(encre.r,encre.g))":"smoothstep(.70,.84,min(encre.r,encre.b))"});
   }
   vec3 teinte=mix(baseCoton,encre,depot);
   // Double piq\xFBre li\xE9e au patron. L'ourlet est mesur\xE9 depuis le bord r\xE9el.
   float ourlet=(vColor.g-.10)*.2;
   float couture=min(abs(ourlet-.026),abs(ourlet-.033));
   float fil=1.-smoothstep(.0008,.0014+fwidth(ourlet),couture);
   fil*=(.73+.27*cos(920.*maille.x))*(1.-smoothstep(.004,.012,fwidth(ourlet)));
   float bord=1.;
   if(${n?"false":"true"}&&maille.y>.24){
    vec3 col=vec3(maille.x*.92,(maille.y-.367)*1.12,(maille.z+.008)*1.33);
    float d=length(col);
    float trait=1.-smoothstep(.0007,.002+fwidth(d),abs(d-.102));
    float angle=atan(col.x,col.z);
    float strie=cos(angle*167.)*(1.-smoothstep(.006,.024,fwidth(angle)));
    bord-=.26*trait+.115*(1.-smoothstep(.095,.102,d))*(1.+.8*strie);
    bord+=.048*(1.-smoothstep(.0,.004,abs(d-.097)));
   }
   float occlusion=vColor.r;
   ${n?"":`
    float x=abs(maille.x);
    float sillon=abs(x-.222-.16*(maille.y-.308));
    float coutureEpaule=1.-smoothstep(.00045,.0015+fwidth(sillon),sillon);
    float manche=smoothstep(.103,.225,maille.y)*(1.-smoothstep(.006,.015,fwidth(sillon)));
    bord*=1.-.2*manche*coutureEpaule;
    occlusion*=1.-.12*exp(-abs(x-.201)*62.)*(1.-smoothstep(.081,.24,maille.y))*smoothstep(-.075,.046,maille.y);
   `}
   diffuseColor.rgb=teinte*occlusion*(1.-fil*.24)*bord;
  `).replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`
   vec2 tricot=vec2(maille.x+.33*maille.z,maille.y+.036*maille.x)*385.;
   vec2 pas=fwidth(tricot);
   float fin=1.-smoothstep(.27,.53,max(pas.x,pas.y));
   float fibre=sin(tricot.x*6.283+sin(tricot.y*6.283)*.73)*cos(tricot.y*3.1416);
   outgoingLight*=1.+fibre*.106*fin;
   float rasant=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(.029,.031,.035)*rasant*(.56+.51*max(normal.y,0.))*vColor.r;
   #include <opaque_fragment>`)}}function ho(i){if(i.userData.patron08)return iv(i,i.userData.patron08);i.roughness=.825,i.metalness=.012,i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 maille;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
maille=position;`),e.fragmentShader=`varying vec3 maille;
`+e.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   #ifdef USE_MAP
    vec2 texels=vMapUv*vec2(textureSize(map,0));
    vec2 dx=dFdx(texels),dy=dFdy(texels);
    float empreinte=sqrt(abs(dx.x*dy.y-dx.y*dy.x));
    float loin=smoothstep(2.48,4.42,vViewPosition.z)*smoothstep(1.05,3.8,empreinte);
    vec2 u=dFdx(vMapUv),v=dFdy(vMapUv);
    if(loin>0.){
     // Quatre sous-pixels fixes. M\xE9langer en lumi\xE8re perceptuelle conserve
     // les traits noirs de la s\xE9rigraphie au milieu du coton blanc.
     vec2 a=(u+v)*.25,b=(u-v)*.25;
     vec2 du=u*.51,dv=v*.51;
     vec3 m=sqrt(textureGrad(map,vMapUv+a,du,dv).rgb)
           +sqrt(textureGrad(map,vMapUv-a,du,dv).rgb)
           +sqrt(textureGrad(map,vMapUv+b,du,dv).rgb)
           +sqrt(textureGrad(map,vMapUv-b,du,dv).rgb);
     vec3 base=m*m*.0625*diffuse;
     vec3 fond=textureGrad(map,vMapUv,u*3.1,v*3.1).rgb*diffuse;
     vec3 ecart=(base-fond)/(base+fond+vec3(.11));
     vec3 detail=clamp(ecart*base*1.14,-.145,.115);
     vec3 ton=base*(1.+.15*(1.-smoothstep(.0,.13,max(base.r,max(base.g,base.b)))));
     diffuseColor.rgb=mix(diffuseColor.rgb,clamp(ton+detail,base*.42,vec3(1.)),loin);
    }
   #endif
  `).replace("#include <opaque_fragment>",`
   float peluche=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   vec3 fibre=vec3(.11,.12,.14)+diffuseColor.rgb*.14;
   outgoingLight+=fibre*peluche*(.59+.51*max(normal.y,0.));
   // Coton mat. Les tons clairs conservent le contraste des creux.
   vec2 fil=vec2(maille.x+.31*maille.z,maille.y+.045*maille.x)*245.;
   vec2 df=fwidth(fil);
   float finesse=1.-smoothstep(.24,.57,max(df.x,df.y));
   float trame=sin(fil.x*6.283+sin(fil.y*6.283)*.67)*cos(fil.y*3.1416);
   outgoingLight*=1.+trame*.064*finesse;
   outgoingLight+=vec3(.009,.007,.006)*finesse*(1.+trame);
   #include <opaque_fragment>`)}}function Vp(){let i=105,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=512,s=new Uint8Array(t*n*4);for(let o=0;o<s.length;o+=4)s[o]=128,s[o+1]=128,s[o+2]=255,s[o+3]=255;for(let o=0;o<1967;o++){let a=e()*t,l=e()*n,c=.58+3.26*e()**5,u=1+e()**4*1.29;for(let f=Math.floor(l-c*u);f<=l+c*u;f++)for(let h=Math.floor(a-c);h<=a+c;h++){let d=(h-a)/c,p=(f-l)/(c*u),x=d*d+p*p;if(x>=1)continue;let g=4*((h&t-1)+(f&n-1)*t);s[g]=128+d*101,s[g+1]=128+p*101,s[g+2]=128+Math.sqrt(1-x)*127}}let r=new yn(s,t,n,Cn);return r.generateMipmaps=!0,r.minFilter=Jt,r.magFilter=Pt,r.wrapS=r.wrapT=mn,r.repeat.set(1,2.4),r.anisotropy=4,r.needsUpdate=!0,r}function Hp(i){let e=new Ht({color:11656941,roughness:.198,metalness:.43,transparent:!0,opacity:.088,depthWrite:!1,envMapIntensity:1.75,normalMap:i,normalScale:new Te(.29,.29)});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 st=vNormalMapUv/vec2(1.,2.4);
   float cote=min(st.x,1.-st.x);
   float bruine=1.-smoothstep(.0,.125,min(cote,min(st.y,1.-st.y)*2.));
   float liseret=1.-smoothstep(.0,.003,abs(cote-.016));
   float rase=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   float goutte=length(normal.xy-nonPerturbedNormal.xy);
   outgoingLight+=vec3(.38,.62,.86)*(.63*bruine+1.23*liseret+1.64*goutte);
   diffuseColor.a+=.115*bruine+.11*liseret+.16*rase+.29*goutte;
   #include <opaque_fragment>`)},e}function Pc(i){if(!i.isMesh||!i.material.map||i.material.userData.patron08)return;let e=i.geometry,t=i.material,{position:n,uv:s,color:r}=e.attributes;if(!s||!e.index||e.attributes.bkJoint)return;e.computeBoundingBox();let o=e.boundingBox.getSize(new O),l=o.x/o.y<.85?.105:.084,c=m=>Math.abs(m%.5-.25)<l,u=new Map,f=new Float32Array(n.count).fill(.021),h=new Ut(new Float32Array(3*n.count),3);for(let m=0;m<n.count;m++){if(Math.abs(n.getX(m))<o.x*.195||c(s.getX(m)))continue;let v=n.getX(m)+","+n.getY(m)+","+n.getZ(m);if(!u.has(v)){u.set(v,m);continue}let S=u.get(v),M=s.getX(m)+s.getX(S)-1,b=s.getY(S)-s.getY(m);if(!(Math.abs(M)>.035||Math.abs(b)>.026)&&(h.setXYZ(m,M,b,1),h.setXYZ(S,M,-b,1),f[m]=f[S]=0,r))for(let y=0;y<3;y++){let _=(r.getComponent(m,y)+r.getComponent(S,y))*.5;r.setComponent(m,y,_),r.setComponent(S,y,_)}}r&&(r.needsUpdate=!0);let d=e.index.array;function p(m,v){if(f[m]>=f[v])return;let S=f[m]+Math.hypot(n.getX(m)-n.getX(v),n.getY(m)-n.getY(v),n.getZ(m)-n.getZ(v));S>=f[v]||c(s.getX(v))||c(1-s.getX(v)+h.getX(m))||(f[v]=S,h.setXYZ(v,h.getX(m),h.getY(m),1-S/.021))}for(let m=0;m<4;m++)for(let v=0;v<d.length;v+=3)for(let S=0;S<3;S++){let M=d[v+S],b=d[v+(S+1)%3];p(M,b),p(b,M)}e.setAttribute("bkJoint",h);let x=t.onBeforeCompile,g=t.customProgramCacheKey();t.customProgramCacheKey=()=>g+"-raccord"+l,t.onBeforeCompile=(m,v)=>{x.call(t,m,v),m.vertexShader=`attribute vec3 bkJoint; varying vec3 vJoint;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vJoint=bkJoint;`),m.fragmentShader=`varying vec3 vJoint;
`+m.fragmentShader.replace("#include <color_fragment>",`
   {vec2 oppose=vec2(1.-vMapUv.x,vMapUv.y)+vJoint.xy;
   vec2 distances=abs(fract(2.*vec2(vMapUv.x,oppose.x))-.5)*.5;
   float part=.5*smoothstep(.04,1.,vJoint.z)*smoothstep(${l},${l+.009},min(distances.x,distances.y));
   vec2 dx=dFdx(vMapUv)*vec2(-1.,1.),dy=dFdy(vMapUv)*vec2(-1.,1.);
   if(part>0.)diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*textureGrad(map,oppose,dx,dy).rgb,part);}
   #include <color_fragment>`)},t.needsUpdate=!0}function ii(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Wp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let p=Wp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Wp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ut(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Cf(i,e){if(e===tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===ya){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xp(i){let e=new Map,t=new Map,n=i.clone();return qp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qp(i.children[n],e.children[n],t)}var Xi=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Lc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new eo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jp){try{o[Tt.KHR_BINARY_GLTF]=new Jf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Tt.KHR_MATERIALS_UNLIT:o[f]=new Nf;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[f]=new $f(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[f]=new Qf;break;case Tt.KHR_MESH_QUANTIZATION:o[f]=new eh;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function sv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Df=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new it(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ki(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ps(u),c.distance=f;break;case"spot":c=new la(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nf=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,n){let s=[];e.color=new it(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],kn),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Kf=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Zf=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Lc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},jf=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let x=new Ze,g=new O,m=new Yt,v=new O(1,1,1),S=new as(p.geometry,p.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,x.compose(g,m,v));let M=null;for(let b in l)if(b==="_COLOR_0"){let y=l[b];S.instanceColor=new os(y.array,y.itemSize,y.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let _=S.geometry;M=new ct,M.name=_.name;for(let T in _.attributes)M.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)M.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)M.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),S.geometry=M}let y=l[b];M.setAttribute(b,new os(y.array,y.itemSize,y.normalized))}jt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Jp="glTF",ba=12,Yp={JSON:1313821514,BIN:5130562},Jf=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ba,r=new DataView(e,ba),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Yp.JSON){let c=new Uint8Array(e,ba+o,a);this.content=n.decode(c)}else if(l===Yp.BIN){let c=ba+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=nh[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=nh[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=po[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},a,c,kn,h)})})}},Qf=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},eh=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Dc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,x=p-c,g=-2*d+3*h,m=d-h,v=1-g,S=m-h+f;for(let M=0;M!==a;M++){let b=o[x+M+a],y=o[x+M+l]*u,_=o[p+M+a],T=o[p+M]*u;r[M]=v*b+S*y+g*_+m*T}return r}},rv=new Yt,th=class extends Dc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return rv.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kp={9728:ln,9729:Pt,9984:Gl,9985:ro,9986:cr,9987:Jt},Zp={33071:oi,33648:Fr,10497:mn},If={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ov={CUBICSPLINE:void 0,LINEAR:Qs,STEP:$s},Pf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function av(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function cv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uv(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lf(t.attributes):e=i.indices+":"+Lf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lf(i.targets[n]);return e}function Lf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ih(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hv=new Ze,sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Bi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return dr(r,a,s),Wi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=If[s.type],a=po[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=If[s.type],c=po[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(v);S||(x=new c(a,m*d,s.count*d/u),S=new Xr(x,d/u),t.cache.add(v,S)),g=new qr(S,l,h%d/u,p)}else a===null?x=new c(s.count*l):x=new c(a,h,s.count*l),g=new Ut(x,l,p);if(s.sparse!==void 0){let m=If.SCALAR,v=po[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new v(o[1],S,s.sparse.count*m),y=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new Ut(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,T=b.length;_<T;_++){let R=b[_];if(g.setX(R,y[_*l]),l>=2&&g.setY(R,y[_*l+1]),l>=3&&g.setZ(R,y[_*l+2]),l>=4&&g.setW(R,y[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Kp[h.magFilter]||Pt,u.minFilter=Kp[h.minFilter]||Jt,u.wrapS=Zp[h.wrapS]||mn,u.wrapT=Zp[h.wrapT]||mn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new on(g);m.needsUpdate=!0,d(m)}),t.load(gs.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Wi(h,o),h.userData.mimeType=o.mimeType||fv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zr,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Kr,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ht}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let f=s[Tt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new it(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],kn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Ot)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let u=r.alphaMode||Pf.OPAQUE;if(u===Pf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Pf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let f=r.emissiveFactor;a.emissive=new it().setRGB(f[0],f[1],f[2],kn)}return r.emissiveTexture!==void 0&&o!==En&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Wi(f,r),t.associations.set(f,{materials:e}),r.extensions&&dr(s,f,r),f})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=uv(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=jp(new ct,c,t),c.mode===di.TRIANGLE_STRIP?h=h.then(d=>Cf(d,ya)):c.mode===di.TRIANGLE_FAN&&(h=h.then(d=>Cf(d,ao))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?av(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=o[d],m,v=c[d];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&M?new Vo(x,v):new pt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===di.LINES)m=new Wo(x,v);else if(g.mode===di.LINE_STRIP)m=new tr(x,v);else if(g.mode===di.LINE_LOOP)m=new Xo(x,v);else if(g.mode===di.POINTS)m=new nr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&cv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Wi(m,r),g.extensions&&dr(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&dr(s,f[0],r),f[0];let h=new Dt;r.extensions&&dr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(_t.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new Ze;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ho(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let S=0,M=h.length;S<M;S++){let b=h[S],y=d[S],_=p[S],T=x[S],R=g[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,y,_,T,R);if(w)for(let C=0;C<w.length;C++)m.push(w[C])}let v=new oa(r,void 0,m);return Wi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,hv)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new O().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Yr:c.length>1?u=new Dt:c.length===1?u=c[0]:u=new jt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Wi(u,r),r.extensions&&dr(n,u,r),r.matrix!==void 0){let f=new Ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&dr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Xp(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Nn||h instanceof on)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fs[r.path]===Fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Fs[r.path]){case Fs.weights:u=fs;break;case Fs.rotation:u=hs;break;case Fs.translation:case Fs.scale:u=Ls;break;default:n.itemSize===1?u=fs:u=Ls;break}let f=s.interpolation!==void 0?ov[s.interpolation]:Qs,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+Fs[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ih(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof hs?th:Dc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dv(i,e,t){let n=e.attributes,s=new wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=ih(po[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=ih(po[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=nh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Wi(i,e),dv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lv(i,e.targets,t):i})}function pv(i,e){let t=new Li,n=new Us(e);t.background=new it(.35,.38,.43);for(let[s,r,o,a,l,c]of[[-2,2,2,1.3,4,4],[2,1,1,1,5,2.1],[-2,1,-1,1,3,3],[0,-3,1,5,4,.65]]){let u=new pt(new en(a,l),new En({color:new it(c,c,c)}));u.position.set(s,r,o),u.lookAt(0,0,0),t.add(u)}i.add(new zi(16775927,13751520,.74));for(let[s,r,o,a]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let l=new ki(16776699,a);l.position.set(s,r,o),i.add(l)}try{let s=n.fromScene(t,.04);return i.environment=s.texture,i.environmentIntensity=.38,s}finally{n.dispose();for(let s of t.children)s.geometry.dispose(),s.material.dispose()}}window.viewer=async function(i,e,t,n,s=!1){let r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),h=>h.charCodeAt(0)),{scene:o}=await new Xi().parseAsync(r.buffer,""),a=()=>o.traverse(h=>{if(h.isMesh){h.geometry.dispose();for(let d of[h.material].flat()){for(let p of Object.values(d))p?.isTexture&&(p.image?.close?.(),p.dispose());d.dispose()}}});if(n.aborted){a();return}let l,c,u;function f(){u?.disconnect(),a(),c?.dispose(),l?.dispose()}try{let b=function(){n.aborted||S===i.clientWidth&&M===i.clientHeight||(S=Math.max(2,i.clientWidth),M=Math.max(2,i.clientHeight),l.setPixelRatio(s?2:Math.min(2,Math.max(1.5,devicePixelRatio))),l.setSize(S,M,!1),p.aspect=S/M,s||(p.position.z=Math.max(m.y,m.x/p.aspect)*2.34+.055),p.updateProjectionMatrix(),l.render(d,p))};o.traverse(y=>{y.isMesh&&(fo(y),y.material.map&&(y.material.map.anisotropy=8),ho(y.material))}),o.traverse(Pc);let h=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!h||h.isContextLost())throw Error("WebGL 2 indisponible");l=new co({canvas:i,context:h,alpha:!0,antialias:!0});let d=new Li,p=new Qt(s?22.62:29,1,.02,30),x=new Dt;d.add(x),x.add(o);let g=new wt().setFromObject(o,!0),m=g.getSize(new O);if(o.position.sub(g.getCenter(new O)),s)c=pv(d,l),p.position.z=2.5,x.position.set(0,.019,.079),x.scale.setScalar(.8*.968/Math.max(m.y,m.x));else{d.add(new zi(16775927,12634073,1.67));for(let[y,_,T,R]of[[3,4,4,1.63],[-3,1,1,.85],[1,1,-2,2.1]]){let w=new ki(16777215,R);w.position.set(y,_,T),d.add(w)}}let v=(y,_=0)=>{n.aborted||(x.rotation.set(_-(s?.031:0),y,0,"YXZ"),l.render(d,p))};x.rotation.set(s?-.031:0,t,0,"YXZ");let S=0,M=0;return u=new ResizeObserver(b),u.observe(i),b(),n.addEventListener("abort",f,{once:!0}),v}catch(h){throw f(),h}};var rh=[-1.85,1.85].map(i=>({x:i,z:-3.48,demiX:.43,demiZ:1.22,h:1.38})),wa=rh.map(({x:i,z:e,demiX:t,demiZ:n})=>[i-t-.28,i+t+.28,e-n-.28,e+n+.28]),qi=-1.24,t0=4.46,mr=.81,Ta=-7.19,n0=.69,jn=1e-8,mv=[-2.79,2.79,Ta-1,-5.44];wa.push(mv);var $p=(i,e,t)=>Math.max(e,Math.min(i,t));function i0([i,e,t,n],s,r){return s>i+jn&&s<e-jn&&r>t+jn&&r<n-jn}function Qp(i,e){return e>=Ta-jn&&e<=n0+jn&&Math.abs(i)<=(e>qi+jn?mr:t0)+jn&&!wa.some(t=>i0(t,i,e))}function s0(i,e){e=$p(e,Ta,n0),e>qi&&Math.abs(i)>mr&&Math.abs(i)-mr>e-qi&&(e=qi);let t=e>qi?mr:t0;i=$p(i,-t,t);for(let n of wa)if(i0(n,i,e)){let[s,r,o,a]=n,l=Math.min(i-s,r-i,o<Ta?1/0:e-o,a-e);l===i-s?i=s:l===r-i?i=r:l===e-o?e=o:e=a}return[i,e]}function Os([i,e],[t,n]){if(!Qp(i,e)||!Qp(t,n)||e<=qi!=n<=qi&&Math.abs(i+(t-i)*(qi-e)/(n-e))>mr+jn)return!1;for(let[s,r,o,a]of wa){if(Math.max(i,t)<=s+jn||Math.min(i,t)>=r-jn||Math.max(e,n)<=o+jn||Math.min(e,n)>=a-jn)continue;if(t===i||e===n)return!1;let l=(s-i)/(t-i),c=(r-i)/(t-i),u=(o-e)/(n-e),f=(a-e)/(n-e);if(Math.min(1,Math.max(l,c),Math.max(u,f))>Math.max(0,Math.min(l,c),Math.min(u,f))+jn)return!1}return!0}var pr=[[-mr,qi],[mr,qi],...wa.flatMap(([i,e,t,n])=>t<Ta?[[i,n],[e,n]]:[[i,t],[i,n],[e,t],[e,n]])],Nc=([i,e],[t,n])=>Math.hypot(i-t,e-n),e0=pr.map(i=>pr.map(e=>Os(i,e)?Nc(i,e):1/0));function r0(i,e){if(Os(i,e))return[i,e];let t=pr.length,n=pr.map(c=>Os(i,c)?Nc(i,c):1/0),s=Array(t).fill(-1),r=Array(t).fill(!1),o=1/0,a=-1;for(let c=0;c<t;c++){let u=-1;for(let h=0;h<t;h++)!r[h]&&n[h]<o&&(u===-1||n[h]<n[u])&&(u=h);if(u<0)break;r[u]=!0;let f=n[u]+Nc(pr[u],e);f<o&&Os(pr[u],e)&&(o=f,a=u);for(let h=0;h<t;h++)n[u]+e0[u][h]<n[h]&&(n[h]=n[u]+e0[u][h],s[h]=u)}if(a<0)return null;let l=[e];for(let c=a;c!==-1;c=s[c])l.unshift(pr[c]);return l.unshift(i),l}function o0(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e.at(-1)+Nc(i[n-1],i[n]));let t=e.at(-1);return{longueur:t,position(n){if(n>=1)return i.at(-1);let s=t*n,r=1;for(;r<e.length-1&&e[r]<s;)r++;let o=(s-e[r-1])/(e[r]-e[r-1]||1);return i[r-1].map((a,l)=>a+(i[r][l]-a)*o)}}}var a0=new WeakMap;function l0(i){return i.traverse(e=>{let t=e.isMesh&&a0.get(e.geometry);t&&(e.geometry=t,e.morphTargetInfluences=e.morphTargetDictionary=void 0)}),i}function c0(i,e,t){let n=[],s=0;async function r(o,a){let l=Uint8Array.from(atob(a),_=>_.charCodeAt(0)),c=await new Xi().parseAsync(l.buffer,""),u,f;c.scene.traverse(_=>{_.isMesh&&(u=_)}),o.traverse(_=>{_.isMesh&&(f=_)});let h=u?.geometry.morphAttributes,d=c.animations[0]?.tracks[0],p=f.geometry.attributes.position,x=u?.geometry.attributes.position,g=h?.position?.length;if(!g||h.normal?.length!==g||!d||d.values.length!==d.times.length*g)throw Error("Mouvement incomplet");let m=u?.geometry.index;if(!m||m.array.some(_=>_>=p.count))throw Error("Triangles incomplets");if(f.material.userData.patron08&&u.name!==f.material.userData.patron08||x.count!==p.count)throw Error("Mouvement pr\xE9vu pour un autre mod\xE8le");let v=Rf.get(f.geometry);for(let _=0;_<p.count;_+=7)if(Math.abs((v?.[_/7]??p.getX(_))-x.getX(_))>1e-4)throw Error("Pose de r\xE9f\xE9rence diff\xE9rente");let S=f.geometry,M=new ct;M.setIndex(m);for(let _ in S.attributes)M.setAttribute(_,S.attributes[_]);M.morphAttributes=h,M.morphTargetsRelative=!0,M.userData.confection=!0,M.boundingBox=S.boundingBox.clone().expandByScalar(.06),M.boundingSphere=S.boundingSphere.clone(),M.boundingSphere.radius+=.06;let b=new pt(M,f.material);b.receiveShadow=f.receiveShadow,await t(b);let y=new Qr(d.times,d.values,g,new Float32Array(g));y.settings={endingStart:Or,endingEnd:Or},a0.set(M,S),f.geometry=M,f.updateMorphTargets(),n.push({poids:f.morphTargetInfluences,lecture:y,duree:d.times.at(-1)})}return{get nombre(){return n.length},charger:o=>Promise.allSettled(i.map(async(a,l)=>{o?.[a.modele]&&await r(e[l],o[a.modele])})).then(a=>{for(let l of a)l.status==="rejected"&&console.warn("T-shirt fixe",l.reason?.message);return n.length}),avancer(o,a,l){if(!n.length)return;s=l?Math.max(0,s-o*4):Math.min(1,s+o*.7);let c=.58*s*s*(3-2*s);for(let u of n){let f=u.lecture.evaluate(a*.58%u.duree);for(let h=0;h<f.length;h++)u.poids[h]=f[h]*c}}}}var gv=new Proxy({},{get:(i,e)=>window.BKdata[e+".webp"]}),ah="#d0121a",pi="#100f10",Wn="#f0ebe0",Bs={},oh=new Map;async function u0(){let i=async e=>{let t=new Image;return t.src=e,await t.decode(),t};await Promise.all(["portrait","lettres","paquet","couronne"].map(async e=>{Bs[e]=await i(gv[e])}));for(let e of[pi,Wn]){let t=Vt(1200,600),n=t.getContext("2d");n.drawImage(Bs.lettres,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,1200,600),Bs["lettres"+e]=t}}var zs=i=>Bs[i];function Vt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function $t(i,{srgb:e=!0,rep:t=null,aniso:n=8}={}){let s=new Yo(i);return s.colorSpace=e?Ot:Si,s.anisotropy=n,t&&(s.wrapS=s.wrapT=mn,s.repeat.set(...t)),s}function xv(i){return()=>((i=i*16807%2147483647)-1)/2147483646}function Ti(i,e,t,n,{inverse:s=!1,h:r=n/1.9}={}){let o=s?Wn:pi,a=s?pi:Wn,l=n*.056;i.fillStyle=o,i.fillRect(e,t,n,r),i.fillStyle=a,i.fillRect(e+l,t+l,n-2*l,r-2*l);let c=(n-2*l)*.88,u=(r-2*l)*.88;i.drawImage(Bs["lettres"+o],e+(n-c)/2,t+(r-u)/2,c,u)}function Aa(i,e,t,n){i.drawImage(Bs.portrait,e,t,n,n*1.162)}function f0(i,e,t,n,{inverse:s=!1}={}){i.fillStyle=ah,i.fillRect(e,t,n,n*1.15),i.save(),s&&(i.filter="invert(100%)"),Aa(i,e,t,n),i.restore(),Ti(i,e,t+n*1.14,n,{inverse:s})}function h0(){let i=Vt(1024,595),e=i.getContext("2d");return Ti(e,0,0,1024,{h:595}),$t(i)}var _v=[["Arrogante",80],["Dangereuse",60],["Charismatique",90],["Impr\xE9visible",85],["Addictive",100]];function yv(i,e,t,n,s){i.save(),i.translate(e,t),i.fillStyle=Wn,i.fillRect(0,0,n,s),i.fillStyle=pi,i.textBaseline="alphabetic",i.font=`italic 700 ${n*.17}px "BK"`,i.fillText("COMPOSITION",n*.06,s*.13),i.fillText("BADDIE",n*.06,s*.245),i.font=`700 ${n*.07}px "BK"`,i.fillText("\xAE",n*.47,s*.18),Uc(i,n*.56,s*.165,n*.3,s*.08,pi),i.fillRect(n*.06,s*.28,n*.88,s*.008),i.font=`600 ${n*.096}px "BK"`,_v.forEach(([r,o],a)=>{let l=s*(.36+a*.085);i.textAlign="left",i.fillText(r,n*.06,l),i.textAlign="right",i.fillText(o+" %",n*.94,l),i.textAlign="left";let c=n*.09+i.measureText(r).width,u=n*.78;for(let f=c;f<u;f+=n*.025)i.fillRect(f,l-2,n*.01,2)}),i.fillRect(n*.06,s*.8,n*.88,s*.14),i.fillStyle=Wn,i.font=`italic 700 ${n*.115}px "BK"`,i.fillText("100 % BADDIE",n*.1,s*.9),Uc(i,n*.74,s*.83,n*.16,s*.08,Wn),i.restore()}function Uc(i,e,t,n,s,r,o=4){i.fillStyle=r;let a=n/o;for(let l=0;l<o;l++)i.beginPath(),i.moveTo(e+l*a+s*.5,t),i.lineTo(e+l*a+s*.5+a*.55,t),i.lineTo(e+l*a+a*.55,t+s),i.lineTo(e+l*a,t+s),i.fill()}function vv(i,e,t,n,s){i.fillStyle=Wn,i.fillRect(e,t,n,s),i.fillStyle=pi;let r=xv(42);for(let o=e+n*.07;o<e+n*.93;){let a=1.5+r()*n*.022;i.fillRect(o,t+s*.1,a,s*.8),o+=a+1.5+r()*n*.02}}var Mv={rouge:ah,noir:"#171516",denim:"#5f7f9c",creme:Wn};function d0(){let i=Vt(322,512);return i.getContext("2d").drawImage(Bs.couronne,0,0,322,512),$t(i)}function p0(i){return bv("can"+Sv(i),()=>{let n=Vt(1792,1024),s=n.getContext("2d"),r=Mv[i.fond]||i.fond||ah,o=606;s.fillStyle=r,s.fillRect(0,0,1792,1024),s.fillStyle=pi,s.fillRect(0,o,1792,1024-o),s.textBaseline="alphabetic";let a=448;if(i.image){let c=i._img,u=Math.min(600/c.width,560/c.height);s.drawImage(c,a-c.width*u/2,o-c.height*u,c.width*u,c.height*u)}else s.save(),s.beginPath(),s.rect(0,0,1792,o),s.clip(),Aa(s,a-262,10,524),s.restore();s.fillStyle=Wn,s.fillRect(a-225,o+24,450,250),s.drawImage(Bs["lettres"+pi],a-205,o+40,410,205),s.fillStyle=pi,s.font='600 26px "BK"',s.fillText("\xAE",a+196,o+62);let l=1120;yv(s,l,120,330,460),s.strokeStyle=Wn,s.lineWidth=3,s.strokeRect(l-14,o+20,372,214),s.fillStyle=Wn,s.fillRect(l-8,o+72,360,156),s.font='italic 700 34px "BK"',s.fillText("EFFETS SECONDAIRES*",l+32,o+58),Uc(s,l+290,o+32,56,26,Wn,3),s.beginPath(),s.moveTo(l+18,o+28),s.lineTo(l+2,o+50),s.lineTo(l+11,o+50),s.lineTo(l+6,o+64),s.lineTo(l+22,o+43),s.lineTo(l+13,o+43),s.fill(),s.fillStyle=pi,s.font='600 23px "BK"',["Confiance excessive","Paroles non filtr\xE9es","Absence de remords","Risque d'addiction (\xE9lev\xE9)"].forEach((c,u)=>{s.fillRect(l,o+84+u*25,9,9),s.fillText(c,l+16,o+94+u*25)}),s.fillRect(l+234,o+80,2,94),s.textAlign="center",s.font='700 19px "BK"',["\xC0 CONSOMMER","SANS","MOD\xC9RATION**"].forEach((c,u)=>s.fillText(c,l+294,o+136+u*18)),s.strokeStyle=pi,s.lineWidth=3,s.beginPath(),s.moveTo(l+294,o+82),s.lineTo(l+316,o+116),s.lineTo(l+272,o+116),s.closePath(),s.stroke(),s.fillText("!",l+294,o+112),s.textAlign="left",s.fillRect(l,o+182,344,2),s.font='600 16px "BK"',s.fillText("*Effets observ\xE9s chez les Baddies.",l,o+201),s.fillText("**Selon votre niveau de tol\xE9rance.",l,o+220),s.fillStyle=Wn,s.font='600 42px "BK"',s.fillText("330 ml \u212E",l-8,o+306),vv(s,l+180,o+248,176,92);for(let c of[0,896])s.save(),s.translate(c+(c?60:1682),0),s.fillStyle=Wn,s.fillRect(-46,214,92,476),s.translate(0,690),s.rotate(-Math.PI/2),s.fillStyle=pi,s.textBaseline="middle",s.font='600 84px "BK"',s.fillText("BADDIES KILL",18,6,410),s.font='600 26px "BK"',s.fillText("\xAE",436,-18),s.restore(),s.save(),s.translate(c+(c?60:1682),706),Uc(s,-62,0,92,78,Wn,3),s.restore();return $t(n)})}var Sv=i=>i.id+"|"+i.fond+"|"+i.nom+"|"+(i.court||"")+"|"+(i.image?i.image.length:0);function bv(i,e){return oh.has(i)||oh.set(i,e()),oh.get(i)}function m0(){let i=Vt(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),$t(i)}var Jn=Math.PI,Ca=2*Jn,Fn="#fff8e7",ys="#d60b22",gr="#121014",Ea=(i,e=.49,t=0,n={})=>new Ht({color:i,roughness:e,metalness:t,...n}),_0=()=>Ea(15000281,.235,.73,{envMapIntensity:1.28}),Oc=(i,e=.39)=>Ea(16777215,e,.025,{map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.13});function Ra(i,e,t){let n=Vt(i,e),s=n.getContext("2d");return s.textAlign="center",s.textBaseline="middle",t(s,i,e),$t(n,{aniso:4})}function Xn(i,e,t,n,s,r,o,a="BK"){i.fillStyle=r,i.font=(a==="BK"?"700 ":"500 ")+s+"px "+a,i.fillText(e,t,n,o)}function Bc(i,e,t,n,s){i.fillStyle=s,i.fillRect(e-n,t-n*.31,2*n,n*.62),i.fillRect(e-n*.31,t-n,n*.62,2*n)}function y0(i,e,t,n,s){if(zs("lettres"))Ti(i,e,t,n,{inverse:s});else{let r=s?Fn:gr;Xn(i,"BADDIES",e+n*.5,t+n*.13,n*.29,r,n),Xn(i,"KILL",e+n*.5,t+n*.4,n*.29,r,n)}}function ch(i,e,t){let n=i/2,s=e/2,r=new Gn;return r.moveTo(-n+t,-s),r.lineTo(n-t,-s),r.absarc(n-t,-s+t,t,-Jn/2,0),r.lineTo(n,s-t),r.absarc(n-t,s-t,t,0,Jn/2),r.lineTo(-n+t,s),r.absarc(-n+t,s-t,t,Jn/2,Jn),r.lineTo(-n,-s+t),r.absarc(-n+t,-s+t,t,Jn,Jn*1.5),r}function lh(i,e,t,n){let s=new ci;return s.absarc(e,t,n,0,Ca,!0),i.holes.push(s),i}function Fc(i,e,t){return new ui(i,{depth:e,bevelEnabled:t>0,bevelSize:t,bevelThickness:t,bevelSegments:2,curveSegments:5}).translate(0,0,-e*.5)}function Tv(i,e,t){let n=new sa(i,6),{position:s,uv:r}=n.attributes;for(let o=0;o<s.count;o++)r.setXY(o,s.getX(o)/e+.5,s.getY(o)/t+.5);return n}function g0(i,e,t,n,s){if(i.save(),i.translate(t,n),i.scale(s,s),i.fillStyle=e===0||e===2?ys:gr,i.beginPath(),e===0)i.moveTo(0,-1.15),i.lineTo(.79,0),i.lineTo(0,1.15),i.lineTo(-.79,0);else if(e===1)for(let[r,o]of[[0,-.52],[-.49,.18],[.49,.18]])i.moveTo(r+.51,o),i.arc(r,o,.51,0,Ca);else e===3&&i.scale(1,-1),i.moveTo(0,1.03),i.bezierCurveTo(-.35,.61,-1,.19,-1,-.38),i.bezierCurveTo(-1,-1.03,-.33,-1.19,0,-.59),i.bezierCurveTo(.33,-1.19,1,-1.03,1,-.38),i.bezierCurveTo(1,.19,.35,.61,0,1.03);i.fill(),e%2&&(e===3&&i.scale(1,-1),i.beginPath(),i.moveTo(-.107,.12),i.lineTo(.107,.12),i.quadraticCurveTo(.104,.855,.412,1.066),i.lineTo(-.412,1.066),i.quadraticCurveTo(-.104,.855,-.107,.12),i.fill()),i.restore()}function wv(i){let r=Ra(1152,1072,a=>{for(let l=0;l<6;l++){if(a.save(),a.translate(l%3*384,Math.floor(l/3)*536),a.beginPath(),a.rect(0,0,384,536),a.clip(),a.fillStyle=Fn,a.fillRect(0,0,384,536),l<4){for(let u=0;u<2;u++)a.save(),u&&(a.translate(384,536),a.rotate(Jn)),Xn(a,"A",46,48,72,l%2?gr:ys,55),g0(a,l,46,104,19),a.restore();g0(a,l,192,236,105),l===3&&Xn(a,"BK",192,257,62,Fn,99),Xn(a,"BADDIES KILL",192,396,47,gr,233),Xn(a,"GEN\xC8VE   /   CH",192,439,16,ys,205,"Code");let c=a.createLinearGradient(0,0,384,0);c.addColorStop(0,"#321a133d"),c.addColorStop(.029,"#321a1300"),l<3&&(c.addColorStop(.275,"#321a130d"),c.addColorStop(.43,"#321a135c")),a.fillStyle=c,a.fillRect(0,0,384,536),a.strokeStyle="#a39781",a.lineWidth=2,a.beginPath(),a.roundRect(6,6,372,524,17),a.stroke()}else if(l===4){a.fillStyle=ys,a.fillRect(18,18,348,500),a.strokeStyle=Fn,a.lineWidth=3;for(let c of[29,40])a.strokeRect(c,c,384-c*2,536-c*2);a.save(),a.beginPath(),a.rect(43,43,298,450),a.clip(),a.strokeStyle="#f8bba270",a.lineWidth=2;for(let c=-536;c<920;c+=27)a.beginPath(),a.moveTo(c,0),a.lineTo(c+536,536),a.moveTo(c,0),a.lineTo(c-536,536),a.stroke();a.restore(),y0(a,65,202,254,!0);for(let c of[106,430])Bc(a,192,c,27,Fn)}else for(let c=0;c<50;c++)a.fillStyle=c%3===0?"#9b8a73":"#c3b9a3",a.fillRect(0,c*536/50,384,3);a.restore()}}),o=Oc(r,.64);for(let[a,l,c,u,f,h]of[[4,-.314,-.094,-.08,.54,.145],[0,-.206,.026,.002,.333,.003],[1,-.071,.068,.007,.123,.003],[2,.077,.068,.012,-.1,.003],[3,.222,.025,.017,-.322,.003]]){let d=Fc(ch(.595,.83,.032),h,a===4?.003:0),{position:p,uv:x}=d.attributes,g=d.groups[0].count;for(let m=0;m<p.count;m++){let v=m<g,S=p.getZ(m)<0,M=v?S?4:a:5,b=v?.5+p.getX(m)/.595*(S?-1:1):.5,y=v?.5+p.getY(m)/.83:_t.clamp(.5+p.getZ(m)/h,0,1);x.setXY(m,(M%3*384+3+b*378)/(384*3),1-(Math.floor(M/3)*536+3+(1-y)*530)/(536*2))}i(o,d.rotateZ(f).translate(l,c,u))}}function Av(i){let e=Ra(2048,320,(c,u)=>{c.fillStyle=ys,c.fillRect(0,0,u,160),c.fillStyle="#750819",c.fillRect(0,160,u,160);for(let f of[0,1024,2048]){Xn(c,"BADDIES KILL",f,84,131,Fn,621);for(let h of[-1,1])Bc(c,f+351*h,80,32,Fn);Xn(c,"GEN\xC8VE",f,244,83,"#e58083",307)}for(let f of[512,1536])c.fillStyle=gr,c.fillRect(f-76,35,152,90),Xn(c,"BK",f,83,86,Fn,115)}),t=Oc(e,.73);t.bumpMap=e,t.bumpScale=8e-4;let n=[],s=[],r=[],o=[[.465,-.089],[.472,-.096],[.49,-.096],[.497,-.093],[.5,-.086],[.5,.086],[.497,.093],[.49,.096],[.472,.096],[.465,.089],[.465,.089],[.465,-.089]],a=96;for(let c=0;c<=a;c++){let u=c/a,f=(u-.5)*Ca;for(let h=0;h<o.length;h++){let[d,p]=o[h],x=h>=10;if(n.push(d*Math.sin(f),p,d*.82*Math.cos(f)),s.push(x?1-u:u,(x?.25:.75)+p*2.39),c&&h&&h!==10){let g=n.length/3-1,m=g-o.length;r.push(m-1,g-1,g,m-1,g,m)}}}let l=new ct;l.setAttribute("position",new Xe(n,3)),l.setAttribute("uv",new Xe(s,2)),l.setIndex(r),l.computeVertexNormals(),i(t,l.rotateX(.49).rotateZ(-.126))}function Ev(i){let e=_0(),t=Ea(6119786,.28,.66),n=Ea(12126745,.34,.08);for(let p of[-1,1]){let x=new an(.181,.011,9,58,Ca-.16);i(e,x.rotateZ(.81+p*.23).translate(0,0,p*.0114).rotateY(-.21).translate(0,.307,0));let g=new an(.053,.009,9,32);i(e,g.rotateY(Jn/2+p*.23).translate(p*.065,.089,p*.013))}let s=new Gn;s.moveTo(-.047,.062),s.lineTo(.047,.062),s.lineTo(.083,.017),s.lineTo(.083,-.059),s.lineTo(.036,-.104),s.lineTo(.036,-.155),s.lineTo(.051,-.155),s.lineTo(.051,-.18);for(let[p,x]of[[.031,-.18],[.031,-.221],[.014,-.244],[.031,-.261],[.031,-.289],[.009,-.313],[.031,-.339],[.015,-.36],[.031,-.383],[.031,-.427],[0,-.469],[-.03,-.444],[-.03,-.18],[-.053,-.18],[-.053,-.155],[-.034,-.155],[-.034,-.104],[-.083,-.059],[-.083,.017],[-.047,.062]])s.lineTo(p,x);lh(s,0,0,.026);let r=p=>p.rotateZ(.54).translate(.065,.037,-.023);i(e,r(Fc(s,.021,.005)));for(let p of[-1,1])i(t,r(new kt(.012,.277,.002).translate(-.013,-.296,p*.0156))),i(e,r(new an(.032,.004,6,26).translate(0,0,p*.0156)));let o=.34,a=.554,l=.216,c=p=>p.translate(0,-l,0).rotateZ(-.289).translate(-.065,.037,.021),u=lh(ch(o,a,.067),0,l,.023);i(e,c(Fc(u,.029,.006)));let f=lh(ch(o-.03,a-.03,.055),0,l,.03);i(n,c(Fc(f,.042,.005)));for(let p of[-1,1])i(e,c(new an(.029,.006,8,36).translate(0,l,p*.022)));let h=Ra(320,512,(p,x,g)=>{p.fillStyle=ys,p.fillRect(0,0,x,g),Xn(p,"BADDIES KILL",160,114,42,Fn,248),p.fillStyle=Fn,p.fillRect(39,146,242,4),Xn(p,"BK",160,256,254,Fn,255),p.fillStyle=gr,p.fillRect(0,367,320,92),Xn(p,"GEN\xC8VE",160,412,62,Fn,226),Xn(p,"GEN\xC8VE    \u2022    CH",160,485,17,Fn,245,"Code")}),d=Ra(320,512,(p,x,g)=>{p.fillStyle=ys,p.fillRect(0,0,x,g),Bc(p,160,224,91,Fn),y0(p,54,352,212,!0)});for(let[p,x]of[[1,h],[-1,d]]){let g=Tv(f,o-.03,a-.03);p<0&&g.rotateY(Jn),i(Oc(x,.29),c(g.translate(0,0,.027*p)))}}function Rv(i){let e=_0(),t=Ea(4276292,.43,.46),n=Ra(768,768,a=>{a.translate(384,384),a.fillStyle=Fn,a.fillRect(-384,-384,768,768);function l(u,f,h,d,p){for(let x=0;x<u.length;x++){let g=d*(x/(u.length-1)-.5)*(h?1:-1);a.save(),a.rotate(g),Xn(a,u[x],0,h?-f:f,p,gr,74),a.restore()}}l("BADDIES KILL",315,!0,2.38,110),l("GEN\xC8VE",310,!1,1.35,89);for(let u of[-1,1])Bc(a,u*303,59,39,ys);a.save(),a.beginPath(),a.arc(0,0,248,0,Ca),a.clip(),a.fillStyle=ys,a.fillRect(-249,-249,498,498);let c=zs("portrait");c?a.drawImage(c,-218,-266,436,507):Xn(a,"BK",0,0,317,Fn,365),a.restore()}),s=new Gt(.49,.49,.068,72);i(t,s.rotateX(Jn/2));for(let a of[-.031,.034])i(e,new an(.484,.016,8,72).translate(0,0,a));let r=new Di(1e-4,.478,72,8),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=Math.hypot(o.getX(a),o.getY(a));o.setZ(a,.039+.028*(1-(l/.478)**2))}r.computeVertexNormals(),i(Oc(n,.285),r),i(e,new an(.309,.009,7,64).translate(0,0,.057)),i(e,new Gt(.44,.44,.011,64).rotateX(Jn/2).translate(0,0,-.035)),i(t,new kt(.47,.088,.028).translate(0,.051,-.055));for(let a of[-.198,.198])i(e,new kt(.058,.093,.067).translate(a,.051,-.091));i(e,new Gt(.01,.01,.515,12).rotateZ(Jn/2).translate(0,.051,-.105));for(let a=0;a<3;a++)i(e,new an(.042,.009,6,24).rotateX(Jn/2).translate(-.225,.03+a*.021,-.085))}var x0={cartes:wv,bracelet:Av,cles:Ev,badge:Rv};function v0(i){if(!Object.hasOwn(x0,i))throw new Error("Objet de collection inconnu");let e=new Dt,t=new Map,n=new wt;e.name="Baddies Kill \xB7 "+i,x0[i]((a,l)=>{t.has(a)||t.set(a,[]),t.get(a).push(l)});for(let[a,l]of t){let c=l.length===1?l[0]:ii(l.map(u=>u.index?u.toNonIndexed():u));c.clearGroups(),c.computeBoundingBox(),n.union(c.boundingBox),e.add(new pt(c,a))}let s=n.getCenter(new O),r=n.getSize(new O),o=1/Math.max(r.x,r.y);for(let a of e.children)a.geometry.translate(-s.x,-s.y,-s.z).scale(o,o,o);return e}var{smoothstep:hn,lerp:fn}=_t;function Cv(i){let e=i.index?.array;if(!e||i.attributes.position.count>15800||i.attributes.color?.itemSize===4)return i;let t=new ct,n=["position","normal","uv","color"].filter(u=>i.attributes[u]),s=n.map(u=>i.attributes[u]),r=s.map(u=>Array.from({length:u.count*u.itemSize},(f,h)=>u.getComponent(Math.floor(h/u.itemSize),h%u.itemSize))),o=new Map,a=[],l=s[0].count;function c(u,f){let h=Math.min(u,f)*65536+Math.max(u,f);if(o.has(h))return o.get(h);let d=l++;o.set(h,d);for(let p=0;p<r.length;p++){let x=r[p],g=s[p].itemSize;for(let m=0;m<g;m++)x.push((x[g*u+m]+x[g*f+m])*.5)}return d}for(let u=0;u<e.length;u+=3){let f=e[u],h=e[u+1],d=e[u+2],p=c(f,h),x=c(h,d),g=c(d,f);a.push(f,p,g,p,h,x,g,x,d,p,x,g)}for(let u=0;u<r.length;u++)t.setAttribute(n[u],new Xe(r[u],s[u].itemSize));return t.setIndex(a),t.normalizeNormals(),t}function dh(i,e=!1){let t={value:new Ct(0,0,0,0)};i.traverse(r=>{if(!r.isMesh)return;r.frustumCulled=!1,r.geometry=Cv(r.geometry);let o=r.material=r.material.clone();ho(o),o.side=fi;let a=o.onBeforeCompile;if(o.customProgramCacheKey=()=>"confection-08-"+(o.userData.patron08||"ancien"),o.onBeforeCompile=(l,c)=>{l.uniforms.bkProfondeur||a(l,c),l.uniforms.mouvement=t;let u=`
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
     rabattre(p.x,p.z,n.x,n.z,w*.225,w*.023,m*3.00,1.);
     rabattre(p.x,p.z,n.x,n.z,w*.225,w*.025,clamp(m+.19*sin(m*3.141593),0.,1.)*2.99,-1.);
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
   `;if(l.uniforms.bkProfondeur){l.vertexShader=u+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 nBK=normal;plier(transformed,nBK);`),l.uniforms.patron=s;return}l.vertexShader=u+l.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 drape=position;
     plier(drape,objectNormal);
   `).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=drape;`),l.uniforms.patron=s},e){let l=new $r({depthPacking:nf});l.customProgramCacheKey=()=>"pli-profondeur-09",l.onBeforeCompile=(c,u)=>{c.uniforms.bkProfondeur={value:1},o.onBeforeCompile(c,u)},r.customDepthMaterial=l}Pc(r)});let n=new wt().setFromObject(i,!0).getSize(new O),s={value:new O(n.x,n.y,1)};return{taille:n,preparer(r,o,a){s.value.z=o?-1:1;let l=hn(r,a?.53:.438,.802),c=l*l*(3-2*l),u=Math.acos(2*c-1)/Math.PI;t.value.set(u,1-hn(r,.515,.89),1-hn(r,.614,.905),a?1-hn(r,.446,.641):0)}}}var Iv=[["cartes","cles"],["bracelet","badge"],["cles","bracelet"],["badge","cartes"]];function w0(){let i=["cartes","cles","bracelet","badge"].map(v0),e=new Dt;return e.add(...i),{g:e,choix:i,choisir(t){let n=Iv[t];for(let s=0;s<4;s++)i[s].visible=!1;return n.map(s=>i[["cartes","cles","bracelet","badge"].indexOf(s)])}}}var uh=new O,M0=new Yt,S0=new Yt,b0=new sn,Pv=(i,e,t,n,s)=>s.position.set(i*(1-t*n),e*(1-t*n),t),T0=new O,fh=new O,hh=new O;function A0({objet:i,type:e,piece:t,pli:n,dos:s,duo:r,t:o,angle:a=0,tilt:l=0,profondeur:c=.4}){let u=e==="can",f=e==="case",h=i.root,d=hn(o,.013,.285),p=hn(o,.057,.327),x=hn(o,u?.218:.241,.448),g=hn(o,.38,.609),m=hn(o,.321,.652),v=hn(o,.487,.872);i.animer(d*(1-hn(o,.728,.902)));let S=f?2.91:u?4.7:2.12,M=f?1.95:u?4.13:1.88,b=f?1.067:u?1.38:.761,y=f?-.341:u?-.321:-.305,T=fn(fn(0,f?-.425:u?-.055:0,p),f?.006:u?.31:.292,hn(o,.38,.769)),w=fn(fn(-.006,f?-.039:u?-.283:-.183,p),y,m)-Math.sin(Math.PI*m)*(f?.064:u?.086:.07),C=fn(0,-.139,m);Pv(T,w,C,c,h),h.scale.setScalar(fn(fn(M,S,p),b,m)*(1-C*c));let D=fn(f?.315:u?.169:.117,f?1.098:u?.453:.246,d);h.rotation.set(fn(D,f?.271:u?.106:.119,m)+l*(1-d),fn(fn(-.43,f?-.084:u?-.29:-.16,d),-.265,m)+a*(1-d),fn(fn(f?.053:u?.018:.019,f?.04:u?.101:.067,p),f?.024:u?-.047:-.069,m)),i.ancrage.getWorldPosition(uh),h.parent&&h.parent.worldToLocal(uh);let A=n.taille,E=A.x,I=A.y,L=Math.min(f?.647:u?.686:.637,.76*I/E),N=f?.112:u?.097:.125,H=f?.225:u?.266:.288,U=(W,X,ne,j)=>W.set(X,ne,j).multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).add(uh);U(T0,0,fn(u?-.061:f?.011:-.027,u?.072:f?.084:.132,x),0);let Q=Math.sin(Math.PI*hn(o,.398,.83)),Y=Math.sin(Math.PI*hn(o,.761,.956)),V=fn(.177,.079,v),ue=1-V*c,fe=(u?-.035:f?0:-.029)+Q*(f?.018:u?-.012:-.029),$=hn(o,.672,1),J=Math.sin($*Math.PI*2)*(1-$),Z=N+Q*.014-Y*.009+J*.009;hh.set(fe*ue,Z*ue,V);let ae=fn(f?.708:u?.707:.704,L,v),le=H*h.scale.x;t.visible=!0,t.scale.setScalar(fn(le,ae*ue,g)/I),t.position.copy(T0).lerp(hh,g);let re=hn(o,.351,.598);M0.setFromEuler(b0.set(f?-Math.PI/2:0,s?Math.PI:0,0,"XYZ")).premultiply(h.quaternion),S0.setFromEuler(b0.set(-.031+(f?-.095:.065)*(1-v)+l*v,(s?Math.PI:0)+a*v+(f?.24:-.233)*(1-v)+(f?-.117:.12)*Y,(f?-.11:.106)*(1-v)+(f?.021:-.021)*Y+J*.019,"YXZ")),t.quaternion.copy(M0).slerp(S0,re),n.preparer(o,s,u);for(let W=0;W<2;W++){let X=r[W],ne=W?1:-1,j=o-.047*W,ce=hn(j,.414,.562),de=hn(j,.557,.761),ge=hn(j,.557,.854);if(X.visible=j>.403,!X.visible)continue;let q=X.name.split(" \xB7 ").pop(),ee=q==="bracelet",pe={cartes:.164,bracelet:.171,badge:.13,cles:.17}[q],Ae=f?ne*.339:W?-.012:-.309,k=f?-.344:W?-.355:-.342,qe=Math.sin(Math.PI*ge),_e=Math.sin(Math.PI*hn(j,.84,.945));U(fh,f?ne*.042:u?0:ne*.024,fn(f?-.021:-.033,f?.099:u?.061:.127,ce),0);let We=.15+.067*qe-.082*ge,ye=1-We*c,St=Ae+ne*(f?.091:.046)*qe,Ke=k+(f?.066:-.042)*qe+.008*_e;X.position.copy(fh).lerp(hh.set(St*ye,Ke*ye,We),ge),X.position.z=fn(fh.z,We,de),X.position.y+=Math.sin(Math.PI*de)*(f?.042:-.024);let at=h.scale.x*(u?.025:f?.055:.043);X.scale.setScalar(fn(at,pe*ye,hn(j,.631,.826))),X.rotation.set(fn(f?-.53:.21,ee?.14:-.132,ge)-.185*qe,ne*(.25+.84*qe)*(1-.98*ge)-.142*ge,ne*(.15+.57*(1-ge)-.09*_e))}}var Lv={rouge:["#dc0b20","#ff3548","ROUGE","01"],bleu:["#006acf","#40c9ff","AZUR","02"],violet:["#7c26a3","#e269ff","VIOLET","03"]},E0=[[722,0,148,570],[873,0,148,570],[0,578,356,155],[363,578,356,155],[0,0,356,570],[361,0,356,570]],R0=[[824,0,200,234],[824,247,200,234],[0,503,818,254],[0,763,818,254],[0,0,818,245],[0,251,818,245]];function ks(i,e,t,n=!1,s=0,r=1){let o=new kt(i,e,t),a=o.attributes.uv;for(let l=0;l<6;l++){let[c,u,f,h]=(n?R0:E0)[l];for(let d=0;d<4;d++){let p=l*4+d,x=a.getY(p),g=l===2||l===3?x:s+x*(r-s);a.setXY(p,(c+5+a.getX(p)*(f-10))/1024,1-(u+5+(1-g)*(h-10))/1024)}}return o}function C0(i,e){let t;if(i?.traverse(s=>{s.isMesh&&s.material.map&&(t=s.material.map.image)}),!t)return e;let n=Vt(342,576);return n.getContext("2d").drawImage(t,.673*t.width,.2287*t.height,.1531*t.width,.517*t.height,0,0,n.width,n.height),n}function zc(i,e,t=!1,n=!1){let s=Vt(1024,1024),r=s.getContext("2d"),[o,a,l,c]=Lv[i],u="#f5f0e2",f="#121014",h=n?u:f,d=n?f:u,p=i==="rouge"?"ORIGINAL":"\xC9DITION LIMIT\xC9E",x=(S,M,b,y,_)=>{r.fillStyle=_,r.fillRect(S,M,b,y)};function g(S,M,b,y,_,T,R=!1){r.fillStyle=y,r.font=(R?"500 ":"700 ")+_+"px "+(R?"Code":"BK"),r.fillText(S,M,b,T)}function m(S,M,b,y,_){for(let T=0;T<60;T++)x(S+T*b/60,M,(.25+T*3%5*.12)*b/60,y,_)}x(0,0,1024,1024,o);for(let[S,[M,b,y,_]]of(t?R0:E0).entries()){if(r.save(),r.translate(M,b),r.beginPath(),r.rect(0,0,y,_),r.clip(),x(0,0,y,_,h),S===4&&!t){let T=i!=="rouge",R=_-9-(T?39:10);if(x(0,0,y,_,o),e){let w=R*e.width/e.height*((y-10)/(_-10))*1.585;r.drawImage(e,(y-w)/2,9,w,R)}x(0,0,y,9,o),x(0,_-10,y,10,o),x(0,0,8,_,o),x(y-8,0,8,_,o),x(13,15,73,30,f),g("BK "+c,20,37,u,19,60,!0),x(0,106,y,3,"#0e0a0c88"),x(0,109,y,2,"#fff5"),T&&g(p+"    /    "+c,26,_-13,u,24,y-40)}else!t&&S===5?(x(0,0,y,116,o),g("BADDIES KILL",20,90,u,80,312),x(0,118,y,16,a),g(p,22,182,d,34,314),g("N\xB0 "+c,18,312,d,139,220),x(242,211,89,98,o),g("CH",249,289,u,73,73),g("GEN\xC8VE / "+l,24,357,d,28,300,!0),x(19,378,318,5,d),g("COLLECTION 01",20,431,d,41,302),m(22,456,307,57,d),g("BK   GE   "+c,30,546,d,25,297,!0)):t&&S===2?(x(0,0,y,_,h),x(0,0,214,_,o),x(214,0,604,13,o),x(214,_-13,604,13,o),g("BK",39,189,u,174,134),g("GEN\xC8VE   /   CH",253,83,d,39,525,!0),x(251,106,521,4,d),g("COLLECTION  01",250,196,d,78,526)):t&&S>=2?S===4?(x(0,0,214,_,o),e&&r.drawImage(e,0,0,e.width,e.height*.7,0,0,208,_),x(214,0,604,13,o),x(214,_-13,604,13,o),g(p+"  /  "+c+"   "+l,241,49,d,25,543,!0),g("BADDIES KILL",233,148,d,103,549),x(237,161,543,5,o),g("T-SHIRT  "+(n?"BLANC":"NOIR"),241,220,d,50,341),m(612,179,164,39,d)):(x(0,0,220,_,o),g("BK",21,171,u,163,167),g("GEN\xC8VE",246,81,d,72,525),g("COLLECTION 01    +    "+l,250,138,d,36,519,!0),m(247,164,519,54,d)):t?(x(0,0,y,_,o),g("N\xB0 "+c,12,100,u,86,174),g(l,12,159,u,58,174),x(0,177,y,51,f),g("BK / GE",23,213,u,36,156)):S<2?(x(0,0,y,_,S?o:f),x(0,102,y,7,a),r.translate(0,_),r.rotate(-Math.PI/2),g(S?"BADDIES KILL":l+" / "+c,20,108,u,99,405),g("BK",478,106,S?u:a,84,71)):(x(0,0,y,_,S===2?o:f),g(S===2?"BADDIES KILL":l+" / "+c,16,100,u,81,320),x(15,117,322,10,a));r.restore()}let v=$t(s,{aniso:4});return new Ht({map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.23,roughness:.48,metalness:.035})}var vs={l:.2,h:.317,p:.072},wi={r:.036,h:.15};function Ia(i=16){let{r:e,h:t}=wi,n=u=>u*t,s=new cn([[e*.965,.045],[e,.085],[e,.8],[e*.985,.845],[e*.9,.905],[e*.8,.955]].map(([u,f])=>new Te(u,n(f))),i),r=s.attributes.uv,o=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u),_t.clamp((o.getY(u)/t-.045)/.9,0,1));let a=u=>new cn(u.map(([f,h])=>new Te(f,n(h))),i),l=a([[0,.008],[e*.83,.008],[e*.965,.045]]),c=a([[e*.8,.955],[e*.83,.99],[e*.74,.99],[e*.72,.955],[0,.955]]);return{corps:s,metal:ii([l,c])}}var I0=i=>{let e=p0(i);return new Ht({map:e,roughness:.26,metalness:.42,emissive:16777215,emissiveMap:e,emissiveIntensity:.16,envMapIntensity:.7})};var Gs={l:.364,h:.115,p:.119},Dv={pack:[vs.l,vs.h,vs.p],can:[wi.r*2,wi.h,wi.r*2],case:[Gs.l,Gs.h,Gs.p]},Nv=new O,xr=new O,P0=new li,L0=new O;async function D0({serie:i,produits:e,espace:t,models:n}){let s=[],r=new Map,o=ks(vs.l,vs.h,vs.p),a={},l={},c=await Promise.all(Object.entries(window.BKportraits||{}).map(async([M,b])=>{let y=new Image;return y.src=b,await y.decode(),[M,y]}));for(let[M,b]of c){let y=new on(b);y.colorSpace=Ot,y.needsUpdate=!0,y.anisotropy=4,a[M]=y}for(let M of["rouge","bleu","violet"])l[M]=zc(M,a[M]?.image);let u=l.rouge,f=C0(n[e.findIndex(M=>M.id==="tee-noir")],a.rouge?.image),h=zc("rouge",f),d=ks(Gs.l,Gs.h,Gs.p,!0),p=new Map;function x(M,b,y,_="rouge"){let T=M.replace(/[0-9]+$/,""),R=Number(M.slice(T.length)),w=(T==="can"?t.canettes:t.comptoir)[R],C=b[0].clone();T==="can"&&C.multiply(new Ze().makeTranslation(0,wi.h/2,0));let D=Dv[T],A={uid:M+"-"+s.length,code:M,type:T,style:_,mat:y,matrices:b,matrice:C,produit:e[w],modele:n[w],inv:C.clone().invert(),centre:new O().setFromMatrixPosition(C),box:new wt().setFromCenterAndSize(Nv,new O(...D))};return s.push(A),r.has(M)||r.set(M,[]),r.get(M).push(A),A}function g(M,b,y,_,T,R,w,C="rouge"){let D=b==="pack0"&&C==="rouge"?h:l[C]||u;return x(b,[i(M,o,D,y,_,T,R,R,R,0,w)],D,C)}function m(M,b,y="rouge"){let _=y+b;p.has(_)||p.set(_,zc(y,!b&&y==="rouge"?f:a[y]?.image,!0,!!b));let T=p.get(_);return x("case"+b,[i(M,d,T,0,0,0)],T,y)}function v(M,b,y,_,T){let R=null,w=1/0,C=null,D=1/0;for(let A of r.get(M)||[]){if(T&&A.style!==T)continue;xr.copy(A.centre).project(y);let E=((xr.x-_.x)*y.aspect)**2+(xr.y-_.y)**2;if(xr.z>=-1&&xr.z<=1&&E<w&&Math.abs(xr.x)<=1&&Math.abs(xr.y)<=1&&(R=A,w=E),P0.copy(b).applyMatrix4(A.inv),P0.intersectBox(A.box,L0)){let I=L0.applyMatrix4(A.matrice).distanceToSquared(b.origin);I<D&&(D=I,C=A)}}return C||R}function S(M){let b=e.findIndex(T=>T.id===M);if(b<0)return null;let y=n[b];y.updateWorldMatrix(!0,!1);let _=y.matrixWorld.clone();return{uid:"mur-"+M,type:"mur",style:"collection 01",modele:y,matrice:_,produit:e[b],centre:new O().setFromMatrixPosition(_)}}return{units:s,portraits:a,paquet:g,etui:m,ajouter:x,chercher:v,pack:u,simple:o,portant:S}}var Da=Math.PI/2,Ai=_t.smoothstep;function Yi(i,e=0,t=0,n=0){let s=new Dt;return s.position.set(e,t,n),i.add(s),s}function Ms(i,e,t,n=0,s=0,r=0){let o=new pt(e,t);return o.position.set(n,s,r),i.add(o),o}var La=(i,e=.65,t=0,n={})=>new Ht({color:i,roughness:e,metalness:t,...n});function Gc(i,e){let t=i.getIndex().array;return i.setIndex(e.flatMap(n=>Array.from(t.subarray(6*n,6*n+6)))),i.clearGroups(),i}var kc;function Uv(){if(kc)return kc;let i=345,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t);for(let r=0;r<n.length;r++)n[r]=238+17*e();for(let r=0;r<16384;r++){let o=Math.floor(e()*n.length),a=1+e()**3*6;for(let l=0;l<a;l++)n[(o+l)%n.length]-=10*e()}let s=new yn(n,t,t,Gi);return s.generateMipmaps=!0,s.minFilter=Jt,s.magFilter=Pt,s.wrapS=s.wrapT=mn,s.needsUpdate=!0,kc=La(16777215,.82,.018,{vertexColors:!0,bumpMap:s,bumpScale:.0026,side:Kt}),kc}function Vc(i){let e=[];function t(r,o,a=0){let l=new it(o),c=r.attributes.position,u=r.attributes.uv,f=new Float32Array(c.count*3);for(let h=0;h<c.count;h++){let d=1-a*(1-u.getY(h));f[3*h]=d*l.r,f[3*h+1]=d*l.g,f[3*h+2]=d*l.b}r.setAttribute("color",new Ut(f,3)),e.push(r)}function n(r,o,a,l,c,u,f,h=0,d=0,p=0,x=0){let g=new kt(l,c,u);g.rotateX(d),g.rotateY(p),g.rotateZ(x),g.translate(r,o,a),t(g,f,h)}function s(){Ms(i,ii(e),Uv())}return{ajouterPli:t,panneau:n,terminer:s}}function Fv(i,e){for(let t of[-1,1]){let n=new en(.171,.066,56,11),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=a/.066+.5,c=t>0?1-Ai(Math.abs(o),.034,.067):0,u=Math.sin(o*378+1.6*Math.sin(o*79)+a*35),f=.0013*u+57e-5*Math.cos(782*o+33*a);s.setXYZ(r,o,e-.041+l*(.066-.021*c+u*.0018),t*(.025+l*f))}n.computeVertexNormals(),i.ajouterPli(n,15393749,.55),i.panneau(t*.085,e-.008,0,.002,.066,.052,15064784,.42),i.panneau(t*.089,e+.008,0,.006,.003,.055,13945270,.16)}}function N0(i){let e=new Dt,{l:t,h:n,p:s}=vs,r=.818,o=n*(r-.5),a=n*r,l=n-a,c=Yi(e,0,o,-s/2);Ms(e,Gc(ks(t,a,s,!1,0,r),[0,1,3,4,5]),i.mat,0,-l/2),Ms(c,Gc(ks(t,l,s,!1,r,1),[0,1,2,4,5]),i.mat,0,l/2,s/2);let u=Vc(e),f=Vc(c);for(let d of[-1,1])u.panneau(0,o-.045,d*(s/2-.0028),t-.001,.09,.0047,13418924,.65),u.panneau(d*(t/2-.0048),o-.045,0,.0085,.09,s-.009,13484201,.7),f.panneau(d*(t/2-.003),l/2,s/2,.005,l,s-.001,14800838,.35),f.panneau(0,l/2,s/2+d*(s/2-.002),t-.01,l,.0031,15327181,.16),f.panneau(d*.077,l-.0041,s/2,.034,.0012,s-.009,13813685);u.panneau(0,o-.088,0,.19,.003,.062,6313031),f.panneau(0,l-.002,s/2,t-.011,.003,s-.008,15064523),f.panneau(0,.007,.004,t-.013,.013,.001,12627346,.47),f.panneau(0,.014,.004,t-.013,.001,.0012,15854557),Fv(u,o),u.terminer(),f.terminer();let h=Yi(e,0,.095,0);return{root:e,largeur:t,hauteur:n,ancrage:h,animer(d){c.rotation.x=-2.055*Ai(d,0,.88)+.055*Ai(d,.87,1)}}}function U0(i,e){let t=new Dt,{l:n,h:s,p:r}=Gs,o=Yi(t),a=Yi(t);Ms(o,Gc(ks(n,s,r,!0),[1,2,3,4,5]),i.mat),Ms(a,Gc(ks(n,s,r,!0),[0]),i.mat);let l=Vc(o),c=Vc(a),u=13286823,f=15130059;for(let x of[-1,1]){l.panneau(0,0,x*(r/2-.00145),n-9e-4,s-.001,.0019,u,.56),l.panneau(0,x*(s/2-.00145),0,n-9e-4,.0019,r-.0048,u,.6),c.panneau(0,-.005,x*.053,.354,.092,.0038,f,.21),c.panneau(0,.04061,x*.051,.353,.0024,.004,16183260),c.panneau(0,.032,x*.0507,.35,.013,75e-5,14274237,.2),c.panneau(0,.0254,x*.0503,.349,8e-4,6e-4,u);for(let g of[-.169,.169])c.panneau(g,-.006,x*.0501,.012,.087,.0012,13813685,.32),c.panneau(g,-.006,x*.0493,9e-4,.087,6e-4,12759966)}c.panneau(0,-.0505,0,.357,.005,.109,13682871),c.panneau(-.174,-.005,0,.004,.092,.105,12827042,.36),c.panneau(.179,0,0,.005,s-.006,r-.006,15195594,.22),c.panneau(.1757,.047,0,.0018,.011,.106,13813165,.23);let h=new en(.349,.101,56,22),d=h.attributes.position;for(let x=0;x<d.count;x++){let g=d.getX(x),m=-d.getY(x),v=Math.min(.1745-Math.abs(g),.0505-Math.abs(m)),S=1-Ai(v,0,.018),M=64e-5*Math.sin(171*g+23*m)+31e-5*Math.sin(365*g-165*m);d.setXYZ(x,g,-.0465+M*(1+S)+.002*S,m)}h.computeVertexNormals(),c.ajouterPli(h,f,.18),l.terminer(),c.terminer();let p=Yi(a,.0595,-.003,0);return{root:t,largeur:n,hauteur:s,ancrage:p,animer(x){let g=Ai(x,0,1);o.position.x=-.112*g,a.position.x=.133*g}}}function Ov(i,e,t){let n=new ui(i,{curveSegments:24,depth:e,bevelEnabled:t>0,bevelSegments:2,bevelSize:t,bevelThickness:t});return n.clearGroups(),n.rotateX(-Da),n}function Pa(i,e=80){return new cn(i.map(([t,n])=>new Te(.001*t,.001*n)),e)}function Vs(i,e,t){return new an(i*.001,e*.001,7,80).rotateX(-Da).translate(0,t*.001,0)}function Hs(i,e,...t){let n=ii(t);n.clearGroups(),Ms(i,n,e)}function Bv(){let i=new Gn;i.moveTo(-.0038,6e-4),i.bezierCurveTo(-.007,.0013,-.0086,.0102,-.0091,.0152),i.bezierCurveTo(-.00995,.0235,-.0065,.0267,0,.0267),i.bezierCurveTo(.0065,.0267,.00995,.0235,.0091,.0152),i.bezierCurveTo(.0086,.0102,.007,.0013,.0038,6e-4),i.closePath();let e=new ci;e.absellipse(0,.0169,.00617,.00718,0,Math.PI*2,!1);let t=new ci;return t.absellipse(0,.0056,.00284,.0018,0,Math.PI*2,!1),i.holes.push(e,t),Ov(i,74e-5,39e-5)}function _r(i,e,t,n,s,r=24){return new Gt(.001*i,.001*i,.001*e,r).rotateZ(Da).translate(.001*t,.001*n,.001*s)}function F0(i){let e=new Dt,t=Ia(80),n=-wi.h/2,s=wi.h*.955+n,r=La(12172997,.37,.67),o=La(15000806,.23,.69),a=La(4737361,.37,.62);Ms(e,t.corps,i.mat,0,n,0).rotation.y=-Da;let l=Pa([[0,-71.8],[22,-72.6],[26.8,-73.8],[29.5,-73.8],[30.5,-73.5],[34.74,-68.25]]),c=Pa([[28.8,68.25],[29,68.9],[29.71,70.3],[29.88,71.2],[29.85,72.1],[29.6,72.9],[29.1,73.38],[28.5,73.5],[27.64,73.5],[27.13,73.38],[26.73,72.93],[26.52,72.25],[26.45,70.42],[26.1,70.14],[25.74,69.9],[25.66,69.43]]),u=Pa([[25.66,69.43],[25.67,68.98],[26.5,68.11],[28,67.52],[31.7,60.3],[35.34,50.4],[35.42,-67.35],[30,-71.65],[15,-70],[0,-70]]),f=u.attributes.position,h=[];for(let b=0;b<f.count;b++){let y=.032+.37*Ai(f.getY(b),.029,.07);h.push(.85*y,.93*y,y)}u.setAttribute("color",new Xe(h,3)),Ms(e,u,La(10921901,.53,.42,{vertexColors:!0})),Hs(e,r,c,l),Hs(e,o,Vs(29.72,.14,71.98),Vs(27.91,.09,73.46)),Hs(e,a,Vs(29.64,.15,70.26),Vs(25.97,.265,69.87));let d=Yi(e);d.rotation.y=-.94,Hs(d,o,_r(.89,9,0,73.78,-27.58),_r(1.13,2,-3.45,73.78,-27.58),_r(1.13,2,3.45,73.78,-27.58));let p=Yi(d,0,.07378,-.02758),x=Yi(p,0,-.00285,.02758),g=new kt(.00452,72e-5,.00383).rotateX(.74).translate(0,-.00142,.00161);Hs(p,r,g,_r(1.08,4.76,0,0,0));let m=Pa([[0,-.55],[17.45,-.55],[17.95,-.62],[18.6,-1.03],[19.4,-1.04],[20.1,-.62],[20.6,-.52],[21.5,-.52],[22.75,-.98],[24.46,-.98],[25.4,-.54],[25.69,-.21],[25.56,.04],[25.14,.18],[24.42,-.34],[22.84,-.34],[21.54,.14],[20.48,.14],[19.9,.05],[19.22,-.38],[18.74,-.38],[18,.05],[17.46,.11],[0,.11]]);Hs(x,r,m),Hs(x,o,Vs(25.41,.2,-.01),Vs(20.64,.09,.13),Vs(15.82,.14,-.59),Vs(13.13,.14,-.59),Pa([[0,-1.23],[1.99,-1.19],[2.46,-.83],[2.5,-.49],[2.2,.06],[1.67,.43],[1.32,1.58],[0,1.6]],32).translate(0,0,.0159),_r(.97,7.53,0,1.59,15.9));let v=Yi(x,0,.00159,.0159);Ms(v,Bv(),o);let S=new an(.00749,28e-5,7,48).scale(1,1.091,1).rotateX(-Da).translate(0,77e-5,-.0169);Hs(v,r,S,_r(1.08,1.72,-2.61,0,0),_r(1.08,1.72,2.61,0,0));let M=Yi(e,0,s,0);return{root:e,largeur:wi.r*2,hauteur:wi.h,ancrage:M,animer(b){v.rotation.x=1.025*Ai(b,0,.264)-.936*Ai(b,.31,.89),p.rotation.x=-.088*Ai(b,.115,.22)-2.483*Ai(b,.205,.917)+.062*Ai(b,.905,1)}}}var{smoothstep:O0,lerp:mo}=_t,zv={pack:N0,case:U0,can:F0};function Hc(i,e){let t=new Li,n=new Qt(42,1,.012,70);t.environment=i.scene.environment,t.environmentIntensity=.49,t.add(new zi(16775927,13751520,.74));for(let[w,C,D,A]of[[3,5,4,1.8],[-3,1,2,.56],[-2,3,-2,1.75]]){let E=new ki(16776699,A);E.position.set(w,C,D),t.add(E)}let s=new Dt,r=w0();s.add(r.g),t.add(s);let o=new Map,a=new Map,l=new Map,c,u,f,h,d,p=-1,x=!1,g=!1,m=[],v=new O,S=new Yt,M=new O,b=new Yt,y=new sn;function _(){if(!m.length){let w=p===-1?Math.floor(Math.random()*4):(p+1+Math.floor(Math.random()*3))%4;m.push(w,w^1)}p=m.shift(),d=r.choisir(p),g=!0}async function T(w){window.tissus[w]||await window.script(w);let C=Uint8Array.from(atob(window.tissus[w]),E=>E.charCodeAt(0)),{scene:D}=await new Xi().parseAsync(C.buffer,"");D.traverse(E=>{E.isMesh&&(fo(E),E.material.map&&(E.material.map.anisotropy=8))}),D.position.sub(new wt().setFromObject(D,!0).getCenter(new O));let A=new Dt;A.add(D),a.set(w,{m:A,pli:dh(A)})}let R={scene:t,camera:n,voile:0,haute(w){let C=w.produit.modele||w.produit.id;return l.has(C)||l.set(C,T(C).catch(()=>l.delete(C))),l.get(C)},installer(w){c=w;let C=w.type+"/"+w.style+"/"+w.code;u=null,s.position.set(0,0,0),s.scale.setScalar(1),s.quaternion.identity(),r.g.visible=!1,w.type!=="mur"&&(o.has(C)||o.set(C,zv[w.type](w,i)),u=o.get(C),s.add(u.root),d=r.choisir(0),g=!1,x=!1);let D=w.produit.modele||w.produit.id;if(!a.has(D)&&!a.has(w.modele)){let A=l0(w.modele.clone());A.position.set(0,0,0),A.rotation.set(0,0,0),A.scale.setScalar(1),a.set(w.modele,{m:A,pli:dh(A)})}({m:f,pli:h}=a.get(D)||a.get(w.modele)),s.add(f),R.cadrer()},cadrer(){e.updateMatrixWorld(),n.aspect=e.aspect,n.fov=e.fov,n.updateProjectionMatrix();let w=new Ze().multiplyMatrices(e.matrixWorldInverse,c.matrice);c.type==="can"&&w.multiply(new Ze().makeRotationY(Math.PI*.5)),w.decompose(v,S,M)},rendre({vol:w,geste:C,angle:D,tilt:A,zone:E,sansBoite:I=0}){let L=2*Math.tan(e.fov*Math.PI/360),N=(E.x+E.width*.5)/innerWidth-.5,H=.5-(E.y+E.height*.5)/innerHeight,U=O0(w,0,1),z=c.produit.pose==="dos",G=mo(L,.43,U),Q=G*n.aspect,Y=G*E.height/innerHeight,V=Q*E.width/innerWidth;n.fov=Math.atan(G*.5)*360/Math.PI,n.updateProjectionMatrix();let ue=Math.max(.01,-v.z)*L/G;if(R.voile=U*.995,c.type==="mur"){let $=Math.min(Y*(E.width<E.height?.71:.758)/h.taille.y,V*.839/h.taille.x);f.visible=!0,h.preparer(1,z,!1),f.position.set(mo(v.x/ue,N*Q,U),mo(v.y/ue,H*G+.035*Y,U)+.042*G*Math.sin(U*Math.PI),-1),f.scale.setScalar(mo(M.x/ue,$,U)),b.setFromEuler(y.set(-.04+A,(z?Math.PI:0)+D,0,"YXZ")),f.quaternion.copy(S).slerp(b,U);return}let fe=Math.min(V*.972,Y*.915);if(s.position.set(N*Q,H*G+.022*Y,-1),s.scale.setScalar(fe),s.quaternion.identity(),C===0&&x&&(g=!1,x=!1),!g&&C>.403&&_(),C===1&&(x=!0),r.g.visible=u.root.visible=I<1,A0({objet:u,type:c.type,piece:f,pli:h,dos:z,duo:d,t:C,angle:D,tilt:A,profondeur:fe,haut:1}),I>0){let $=O0(I,0,1);for(let J of[u.root,...d])J.scale.multiplyScalar(Math.max(.001,1-$)),J.position.y-=$*.068;f.position.x*=1-$,f.position.y=mo(f.position.y,.021,$),f.scale.lerp(M.clone().setScalar(.782*(1-f.position.z*fe)/Math.max(h.taille.x,h.taille.y)),$)}if(U<1){let $=u.root,J=M.x/ue/$.scale.x;b.copy($.quaternion).invert().premultiply(S);let Z=v.clone().divideScalar(ue);Z.z=-1,Z.sub($.position.clone().multiplyScalar(J).applyQuaternion(b)),s.quaternion.slerp(b,1-U),s.position.lerp(Z,1-U),s.position.y+=Math.sin(Math.PI*U)*.047*G,s.scale.setScalar(mo(J,fe,U))}},preparer(){f.visible=!0,r.g.visible=!0,r.choix.forEach(w=>w.visible=!0)},ranger(){c&&(r.g.visible=!1,u&&s.remove(u.root),s.remove(f),c=null,R.voile=0)}};return R}function B0(i){let e=new Dt;e.rotation.x=-Math.PI/2;function t(o,a,l){let c=new pt(new Di(o-a,o,48),new En({color:l,transparent:!0,depthWrite:!1}));return c.layers.set(2),e.add(c),c}let n=t(.185,.021,16716838),s=t(.094,.012,16773598),r=0;return e.visible=!1,i.add(e),{placer(o,a){r=0,e.position.set(o,.017,a),e.visible=!0},effacer(){e.visible=!1},avancer(o,a){if(!e.visible)return;if(!a){e.visible=!1;return}r+=o;let l=r*1.25%1;n.scale.setScalar(.7+l*.9),n.material.opacity=1-l,s.material.opacity=.88}}}var kv=new ms(-1,1,1,-1,0,1),ph=class extends ct{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},Gv=new ph,Wc=class{constructor(e){this._mesh=new pt(Gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function z0(i,e,t,n){let s=new _n(1,1,{type:un,samples:n?0:2}),r=()=>new _n(1,1,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=r(),a=r(),l=r(),c=r(),u=new Wc(null),f={value:new Te},h={value:1},d=(y,_)=>new gn({uniforms:y,fragmentShader:_,depthTest:!1,depthWrite:!1,blending:xs,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"}),p=d({src:{value:s.texture}},`
  uniform sampler2D src;varying vec2 v;
  void main(){
   vec3 c=texture2D(src,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float k=smoothstep(.86,1.95,mix(peak,lum,.69));
   gl_FragColor=vec4(min(c,vec3(9.))*k,1.);
  }`),x=d({src:{value:null},stepUV:{value:new Te}},`
  uniform sampler2D src;uniform vec2 stepUV;varying vec2 v;
  void main(){
   vec2 s=stepUV;
   vec3 c=texture2D(src,v).rgb*.25;
   c+=(texture2D(src,v+s).rgb+texture2D(src,v-s).rgb
      +texture2D(src,v+vec2(s.x,-s.y)).rgb+texture2D(src,v+vec2(-s.x,s.y)).rgb)*.1875;
   gl_FragColor=vec4(c,1.);
  }`),g=d({src:{value:s.texture},soft:{value:a.texture},halo:{value:c.texture},pixel:f,reveal:h},`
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
  }`),m=null,v=0,S=d({src:{value:null},intensite:{value:0}},`
  uniform sampler2D src;uniform float intensite;varying vec2 v;
  void main(){
   vec3 col=texture2D(src,v).rgb;
   float lum=dot(col,vec3(.21,.72,.07));
   vec3 assombri=mix(col,vec3(lum),.58)*.039+vec3(.008,.004,.005);
   gl_FragColor=vec4(mix(col,assombri,intensite),1.);
  }`);function M(y,_){u.material=y,i.setRenderTarget(_),u.render(i)}function b(y,_,T,R){x.uniforms.src.value=y.texture,x.uniforms.stepUV.value.set(T/y.width,R/y.height),M(x,_)}return{target:s,reveal:h,setSize(y,_){s.setSize(y,_),f.value.set(1/y,1/_);for(let[T,R]of[[o,2],[a,4],[l,8],[c,8]])T.setSize(Math.ceil(y/R),Math.ceil(_/R))},render(y=null,_=!1){if(y){if(v&&(clearTimeout(v),v=0),!m||_){m||(m=new _n(1,1,{type:un}));let w=Math.min(1,1280/s.width,1080/s.height);m.setSize(Math.round(s.width*w),Math.round(s.height*w)),i.setRenderTarget(m),i.render(e,t),S.uniforms.src.value=m.texture}S.uniforms.intensite.value=y.voile,M(S,s);let R=i.autoClear;i.autoClear=!1,i.clearDepth(),i.render(y.scene,y.camera),i.autoClear=R}else m&&!v&&(v=setTimeout(()=>{m.dispose(),m=null,S.uniforms.src.value=null,v=0},5500)),i.setRenderTarget(s),i.render(e,t);let T=i.autoClear;i.autoClear=!1,M(p,o),b(o,a,1.17,1.05),b(a,l,1.65,1.25),b(l,c,1.75,1.35),M(g,null),i.autoClear=T}}}function k0(i){let e=document.getElementById("regard"),t="bk.rouge.regard",n=0,s={x:1,y:1,gain:1,bords:!i.matches},r=0,o=0;try{let u=JSON.parse(localStorage.getItem(t));if(u){for(let f of["x","y"])u[f]===-1&&(s[f]=-1);u.gain>=.5&&u.gain<=1.8&&(s.gain=Number(u.gain)),typeof u.bords=="boolean"&&(s.bords=u.bords)}}catch{}e.hidden=!1;let a=()=>{try{localStorage.setItem(t,JSON.stringify(s))}catch{}},l=(u,f)=>{let h=Math.max(0,Math.min(1,(Math.abs(u)-f)/(1-f)));return Math.sign(u)*h*h*(3-2*h)},c=()=>{r=o=0,n=0};return{stop:c,parametres:()=>({...s}),modifier(u){c(),Object.assign(s,u),a()},glisser(u,f,h,d){let p=u.pointerType==="touch",x=s.gain*(u.buttons===2?-1:1),g=p?Math.min(.0054,1.28*d*Math.PI/(180*innerHeight)):.0037;return[x*f*g*(p?s.x:1),x*h*g*(p?s.y:1)]},avancer(u,f,h){if(!f||!s.bords){c();return}let d=-l(2*f.x/innerWidth-1,.705)*1.76,p=-l(2*f.y/innerHeight-1,.74)*.81;if(d===0&&p===0){c();return}if(n||(n=performance.now()),performance.now()-n<175)return;let x=1-Math.exp(-u*13);r+=(d-r)*x,o+=(p-o)*x,h(r*u*s.gain,o*u*s.gain)}}}var G0;function Vv(){let i=[[.121,.109,.089,-.077],[.045,.112,.091,-.074],[.016,.144,.082,-.071],[-.007,.205,.068,-.076],[-.019,.271,.048,-.083],[-.045,.279,.057,-.083],[-.088,.266,.069,-.082],[-.164,.242,.091,-.076],[-.245,.232,.111,-.048],[-.339,.234,.141,-.021],[-.445,.222,.145,-.009],[-.585,.194,.118,.004],[-.736,.212,.107,.005],[-.865,.231,.118,.014],[-.972,.248,.111,.032],[-1.03,.257,.131,.028],[-1.047,.25,.13,.028],[-1.058,.229,.114,.028],[-1.059,0,0,.028]],e=[],t=[],n=48;i.forEach(([r,o,a,l],c)=>{for(let u=0;u<n;u++){let f=u*2*Math.PI/n;if(e.push(o*Math.cos(f),r,l+a*Math.sin(f)),!c)continue;let h=(c-1)*n+u,d=(c-1)*n+(u+1)%n;t.push(h,d,h+n,d,d+n,h+n)}});let s=new ct;return s.setAttribute("position",new Xe(e,3)),s.setIndex(t),s.computeVertexNormals(),s}var Hv=new Ht({color:2631471,metalness:.18,roughness:.43});function V0({g:i,tube:e,mesh:t,chrome:n,metal:s,rouge:r},o,a,l){G0??=Vv(),t(i,G0,Hv,0,o,.016,a,a,a);let c=.016-a*.077;e(i,n,0,o+a*.117,c,a*.111,.016),e(i,s,0,o+a*.13,c,a*.096,.013),e(i,r,0,o+a*.102,c,a*.111,.007);let u=o-1.04*a-l;e(i,n,0,l+u/2,.016,.018,u),e(i,s,0,l+.016,.016,a*.242,.032),e(i,n,0,l+.034,.016,a*.224,.007)}async function Wv(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i.src):Uint8Array.from(atob(i.src),l=>l.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate")),n=new Uint8Array(await new Response(t).arrayBuffer()),s=Uint16Array.from({length:256},(l,c)=>zo.toHalfFloat((c/255)**2*6)),r=0;function o(l){let c=[];for(let u=0;u<6;u++){let f=new Uint16Array(l*l*4);for(let h=0;h<f.length;h+=4)f[h]=s[n[r++]],f[h+1]=s[n[r++]],f[h+2]=s[n[r++]],f[h+3]=15360;c.push(new yn(f,l,l,Cn,un))}return c}let a=new ir(o(i.w));a.type=un,a.format=Cn,a.minFilter=Jt,a.magFilter=Pt,a.generateMipmaps=!1;for(let l=1;l<i.count;l++)a.mipmaps.push({image:o(i.w>>l)});if(r!==n.length)throw Error("Sonde incompl\xE8te");return a.isPMREMTexture=!0,a.needsUpdate=!0,a}async function H0(i,e,t){if(window.BKenv&&window.DecompressionStream&&!window.construireSonde)try{return await Wv(window.BKenv)}catch(a){console.warn(a.message)}let n=new hr(128,{type:un}),s=new Ds(.08,26,n);t.mesh.visible=!1,s.position.set(0,1.52,-4.28),s.update(i,e),t.mesh.visible=!0;let r=new Us(i),o=r.fromCubemap(n.texture);if(r.dispose(),n.dispose(),window.construireSonde){let a=o.width,l=o.texture.mipmaps.length,c=i.getContext(),u="",f=0;for(let h=0;h<l;h++)for(let d=0;d<6;d++){let p=a>>h,x=new Float32Array(p*p*4),g=new Uint8Array(p*p*3);i.setRenderTarget(o,d,h),c.readPixels(0,0,p,p,c.RGBA,c.FLOAT,x);for(let m=0,v=0;m<x.length;m+=4,v+=3)for(let S=0;S<3;S++)g[v+S]=Math.min(255,Math.round(255*Math.sqrt(Math.max(0,x[m+S])/6)));for(let m=0;m<g.length;m+=16384)u+=String.fromCharCode(...g.subarray(m,m+16384));f+=g.length}i.setRenderTarget(null),window.sondePrete={w:a,count:l,size:f,src:btoa(u)}}return o.texture}function Lt(i,e,t,n,s,r){i.save(),i.translate(t,n),i.scale(s/256,r/160),i.beginPath(),i.rect(0,0,256,160),i.clip();let o="#fff5d6",a="#14213b",l="#f8b946",c="#ca4334",u="#196f86",f=(v,S,M,b,y)=>{i.fillStyle=y,i.fillRect(v,S,M,b)},h=(v,S,M,b,y,_=0)=>{i.fillStyle=y,i.beginPath(),i.ellipse(v,S,M,b,_,0,2*Math.PI),i.fill()},d=(v,S)=>{i.fillStyle=v,i.fill(new Path2D(S))},p=(v,S,M)=>{i.strokeStyle=v,i.lineWidth=S,i.stroke(new Path2D(M))};function x(v){f(0,109,256,55,v);for(let S=0;S<34;S++)f(S*37%255,110+S*13%49,5+S*7%29,S%3+1,S%4?"#fff5":"#08173756")}function g(v,S,M,b,y){i.save(),i.translate(v,S),i.rotate(b),i.scale(M,M),d(y,"M0 0Q-7 -26 22 -33Q30 -9 0 0"),p("#ffffff99",2,"M2 -2L17 -26"),i.restore()}function m(v,S,M,b,y){f(v,S,M,b,y),f(v-3,S-4,M+6,5,"#862f23");for(let _=0;_<3;_++)for(let T=S+7;T<S+b-6;T+=20){let R=v+M*(_+.48)/3;f(R-7,T,14,12,"#295c59"),f(R-3,T,6,12,o),f(R-5,T+12,10,2,a)}}if(e==="mouette"){f(0,0,256,160,"#7dc1ce"),h(178,49,38,38,o),d("#598da5","M0 76L57 34L73 46L86 39L148 81L201 62L256 44V113H0"),d(o,"M18 62L57 34L73 46L86 39L116 59L86 48L74 57L60 44L45 58L50 49"),d(u,"M0 66L83 94L142 84L158 89L256 67V122H0"),x("#12658a"),d(a,"M21 98H243L214 126H56Z"),d("#f4ba27","M14 93H242L222 114H40Z"),f(44,71,157,24,"#fee060"),f(165,58,47,38,"#f8cb29");for(let v=0;v<7;v++)f(51+v*16,75,12,13,a);for(let v=0;v<2;v++)f(170+v*20,63,16,19,a);f(41,67,124,5,c),f(161,54,55,6,c),f(176,41,3,14,a),d(c,"M177 39L151 43L177 49");for(let v of[65,181])h(v,104,10,10,c),h(v,104,5,5,o);p(o,3,"M4 123L101 131L85 135L190 131M206 128L246 119"),p(a,2,"M31 19Q43 17 46 25Q49 18 61 19M74 8Q79 7 82 12Q86 7 91 8")}else if(e==="jonction"){f(0,0,256,160,"#1b413e"),d("#119ead","M12 -5H86C84 67 183 66 137 165H32Q103 98 50 69Z"),d("#c78c66","M191 -4H258C262 97 164 83 152 165H102C154 91 80 63 191 -4"),p("#94e3d8",4,"M47 -6Q47 27 80 58T66 165M57 123L42 157M100 97L95 122M67 28L93 59"),p("#f2c393",3,"M213 -5Q202 17 148 55T114 115M150 76Q193 62 209 39M167 112L142 152");for(let v=0;v<52;v++){let S=89*v%255,M=73*v%157;(M<50&&Math.abs(S-123)<28-M*.28||S>204&&M>109||S<25&&M>68)&&h(S,M,8,7,v%2?"#62915d":"#3e7954")}i.save(),i.translate(130,105),i.rotate(-.16),f(-150,-7,300,16,o),f(-150,-3,300,6,a);for(let v=-112;v<=112;v+=32)f(v,-3,18,3,l);i.restore()}else if(e==="tram"||e==="carouge"){f(0,0,256,160,"#a8ceca"),h(55,28,21,21,o);for(let v=-1;v<5;v++)m(v*58+9,27+v%3*10,57,104,[l,"#ffb380","#c57054",o,"#f2ad46","#f7a58d"][v+1]);if(f(0,129,256,31,"#964839"),f(0,128,256,6,"#efcf92"),e==="tram"){p(a,2,"M0 3L256 20M75 77L119 12L171 61"),f(23,137,212,5,a),f(0,147,256,3,o);for(let v of[62,175])h(v,127,11,11,a);d(o,"M22 129V80Q22 59 44 59H204L224 81V129Z"),f(23,100,201,30,c),f(33,54,172,7,a);for(let v=0;v<5;v++)f(30+v*25,67,21,27,a);d(a,"M161 67H202L214 93H161Z"),f(169,70,7,23,u),f(174,49,35,20,a),i.fillStyle=o,i.font="900 18px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("12",191,59),f(27,113,196,3,l),h(198,113,8,8,o)}else{for(let v=0;v<4;v++){let S=v*68+12;f(S,73,4,70,a);for(let M=0;M<8;M++)h(S+Math.cos(M*5)*13,71+Math.sin(M*5)*14,16,17,M%2?"#355c42":"#5a8156")}for(let v=0;v<8;v++){let S=53+18*v;d(v%2?o:c,"M"+S+" 96h18l7 16h-19z"),f(S+7,111,18,6,v%2?"#ffe4bf":"#94281b")}}}else if(e==="paquis"||e==="regate")if(f(0,0,256,160,e==="regate"?"#155489":"#e87566"),h(78,66,47,47,e==="regate"?"#f24233":l),d("#522e52","M0 100L73 86L104 92L166 75L178 84L255 65L260 111H0"),x("#1d4d70"),e==="paquis"){d(o,"M165 113L175 37H194L204 113Z"),d("#9e5642","M191 40H194L204 113H197Z"),f(166,33,36,6,a),f(175,14,20,20,a),f(179,17,6,13,o),d(a,"M169 15L184 2L201 15Z");for(let v=0;v<3;v++)f(179,45+v*21,5,10,a);d(a,"M111 116L130 102H168V91H200V106H256V118Z");for(let v=0;v<10;v++)f(51+v*29%41,110+v*5,25-v,2,"#ffc47b")}else for(let[v,S,M]of[[17,117,o],[145,114,l],[63,141,o]])i.save(),i.translate(v,S),v!==63&&i.scale(.64,.64),d(a,"M-12 0H120L102 9H12Z"),d(M,"M0 -6L58 -114L58 -6Z"),d(c,"M63 -6L63 -106L117 -6Z"),p(a,3,"M60 -114V1"),i.restore();else if(e==="marmite"){for(let v=0;v<24;v++)i.save(),i.translate(128,87),i.rotate(v*Math.PI/12),f(-2,-119,4,84,"#ffda9044"),i.restore();p(l,9,"M65 70C10 38 22 107 69 102M190 70C245 38 234 107 189 102"),d("#331415","M62 36H193Q222 138 139 143H113Q34 138 62 36"),d("#773821","M59 46H185Q207 117 155 118H97Q48 114 59 46"),h(128,40,78,16,"#3b1a13"),p(l,3,"M51 46Q128 69 205 46M69 118Q128 147 187 118");for(let v=0;v<6;v++){let S=76+v*21,M=v%2?32:26;g(S,M,.58,-1,"#558253"),h(S,M,14,14,[l,"#d6482c",o][v%3])}d(l,"M93 63H163V90Q164 110 128 121Q93 110 93 90Z"),d("#bb241e","M128 66H160V91Q160 109 128 117Z"),i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.font="700 22px Georgia",i.fillText("1602",128,90)}else if(e==="vigne"){f(0,0,256,160,"#f0ab50"),h(190,36,25,25,o),d("#73433a","M0 14L179 99L257 44V163H0"),d("#52764a","M-5 72Q103 31 266 155V166H0");for(let v=0;v<9;v++)p("#c7b14b",4,"M109 73L"+(v*31-8)+" 167");f(84,39,44,26,o),d("#9b3c23","M77 40L103 27H123L135 40Z"),f(91,48,8,16,a);for(let v=0;v<3;v++)h(130+v*8,49,4,17,"#193d35");for(let v=0;v<10;v++){let S=181+Math.cos(v*4)*(39-v*3),M=74+7*v;h(S,M,14,14,"#482242"),h(S-4,M-4,5,4,"#a06993")}g(173,66,1.3,1,"#295034"),g(177,64,1,-1.7,"#497b44")}else if(e==="poire"||e==="pomme"||e==="prune")for(let v=0;v<3;v++)i.save(),i.translate([68,187,127][v],[92,86,110][v]),i.rotate([-.36,.36,.15][v]),p("#643320",6,"M0 -26Q-11 -64 1 -82"),g(-5,-63,1.1,.8,"#426040"),e==="poire"?d(v===2?"#e7a52f":"#9da843","M0 -58C-27 -58 -16 -35 -36 -13C-59 13 -42 41 1 41C37 41 59 15 37 -13C15 -35 24 -58 0 -58"):h(0,-6,39,46,e==="pomme"?v===2?"#c73c28":"#7b9a44":v===2?"#583157":"#965084"),h(-16,-11,6,13,"#fff6",.4),i.restore();else if(e==="musique"){for(let[v,S,M]of[[93,67,"#d73c3d"],[156,81,"#087663"]])for(let b=5;b>0;b--)h(v,S,15*b,15*b,b%2?M:"#ffdfa7");d(a,"M99 19L184 8V100H175V34L109 45V117H99Z"),h(85,118,25,17,a,-.35),h(160,105,24,17,a,-.35)}else if(e==="horloge"){for(let v=0;v<120;v++){let S=v*2.39,M=7.1*Math.sqrt(v),b=128+M*Math.cos(S),y=80+M*Math.sin(S);h(b,y,9,9,["#ea8a25",o,"#d7423d","#85a046","#ec7288"][v%5])}for(let v=0;v<12;v++)i.save(),i.translate(128,80),i.rotate(v*Math.PI/6),f(-3,-74,6,13,a),i.restore();p(a,7,"M97 56L128 80L177 51"),h(128,80,7,7,o)}i.restore()}var q0=1536,Y0=1024,Xv=[["RIVELAC","#095772","#e9d8a1"],["RIVELAC","#c4a06a","#222d39"],["VESPRAL","#952436","#f8db94"],["VESPRAL","#162239","#e7c476"],["ASTONNE","#095b43","#d2ecbf"],["ASTONNE","#423227","#d5aa5e"],["PR\xC9VAN","#d33323","#ffdc78"],["PR\xC9VAN","#1c5798","#c1effd"],["CAVAGNE","#2a2a2a","#ffdc72"],["CAVAGNE","#d98e2a","#281911"],["NORD 46","#5b90af","#f6f9ff"],["NORD 46","#236064","#d7ecdb"],["BELRIVE","#b9322e","#fff4ce"],["BELRIVE","#815a90","#fcddaf"],["ORMEL","#4d3e2d","#cfa571"],["ORMEL","#102638","#d1dce8"]],W0=[["Agrumes","#ed8816","#ffdf39","Navette","mouette"],["Cerise","#a62149","#ff7389","Carouge","tram"],["Citron","#7dab25","#f1f95a","Jardins","horloge"],["Cassis","#59337d","#c09ef0","Bastions","musique"],["P\xEAche","#ed5542","#ffbc71","La Rade","regate"],["Pomme","#078d72","#ceee51","P\xE9pins","pomme"]],qv=[["MENTHE FORTE","#113994","#6fd7ff"],["CHLOROPHYLLE","#00675b","#9ae839"],["GLACIALE","#2579a0","#99f9f6"],["FRUITS ROUGES","#a72c62","#ffa8ba"],["CITRON VERT","#35832e","#d7f976"],["POLAIRE","#392569","#b1c2ff"]],K0=i=>[192*(i%8),192*(i>>3),128,192],Z0=i=>[192*(i%8)+128,192*(i>>3),64,192],mh=i=>[192*(i%8),384+32*(i>>3),192,32],j0=i=>[192*i,448,192,256],J0=i=>[256*i,704,256,128],go=i=>[512*i,832,512,192],$0=i=>[1152+i%3*128,448+128*(i>=3),128,128];function Yv(i){let e="#fff9e9",t="#171a1f";function n([c,u,f,h],d,p){i.save(),i.translate(c,u),i.beginPath(),i.rect(0,0,f,h),i.clip(),i.fillStyle=d,i.fillRect(0,0,f,h),i.textAlign="center",p?.(),i.restore()}function s(c,u,f,h,d,p,x="BK"){i.font="700 "+d+"px "+x,i.fillStyle=h,i.fillText(c,u,f,p)}function r(c,u,f,h,d){i.fillStyle=d,i.fillRect(c,u,f,h)}function o(c,u,f,h){i.fillStyle=h,i.beginPath(),i.arc(c,u,f,0,Math.PI*2),i.fill()}function a(c,...u){i.fillStyle=c,i.beginPath();for(let f=0;f<u.length;f+=2)i.lineTo(u[f],u[f+1]);i.fill()}function l(c,u){let f=i.createLinearGradient(0,0,c,0);for(let[h,d]of[[0,"#0007"],[.065,"#fff3"],[.12,"#fff0"],[.8,"#fff0"],[.97,"#0003"],[1,"#0007"]])f.addColorStop(h,d);r(0,0,c,u,f)}Xv.forEach(([c,u,f],h)=>{n(K0(h),u,()=>{let d=h>>1;if(d===0||d===5)a(e,0,13,26,34,41,20,78,61,97,32,128,64,128,125,0,125),a(u,0,40,25,48,41,31,78,72,97,43,128,74,128,125,0,125),s(c,64,98,e,34,112);else if(d===1||d===4){r(0,13,128,3,f),r(0,110,128,3,f);for(let p=0;p<40;p++)i.save(),i.translate(64,53),i.rotate(p*Math.PI/20),r(-1,-30,2,16,f),i.restore();o(64,53,21,f),o(64,53,18,u),s(c[0],64,62,f,25,26,"Georgia"),s(c,64,101,f,26,111,"Georgia")}else if(d===2||d===7)r(10,9,108,102,f),r(12,11,104,98,u),r(15,14,98,92,f),r(16,15,96,90,u),s(c[0],64,70,f,66,74,"Georgia"),r(25,75,78,1,f),s(c,64,96,e,18,89,"Georgia");else{r(0,0,128,120,e),r(0,0,128,19,u);for(let p=0;p<4;p++)a(u,12+26*p,60,28+26*p,25,41+26*p,25,25+26*p,60);s(c,64,91,u,31,113),r(0,102,128,18,u)}s(h%2?"S\xC9RIE   II":"S\xC9RIE   I",64,122,e,9,96,"Code"),r(0,31,128,2,"#0005"),r(0,33,128,1,"#fff6"),r(0,126,128,66,t),r(6,132,116,55,e),s("FUMER",64,155,t,23,99,"Arial"),s("TUE",64,179,t,25,97,"Arial"),l(128,192)}),n(Z0(h),u,()=>{r(0,31,64,2,"#0004"),r(0,121,64,71,e);for(let d=7;d<58;d+=3)r(d,129,1+d%2,43,t);s("20",32,106,f,28,40),l(64,192)}),n(mh(h),e,()=>{r(0,0,10,32,u),s(c,56,23,t,20,84);for(let d=104;d<141;d+=3)r(d,7,1+d%2,16,t);s(String(21+h),165,24,t,23,35,"Code")})}),W0.forEach(([c,u,f,h,d],p)=>{n($0(p),[f,"#dc3563","#fdec55","#704997","#ff6329","#7fcc22"][p]),n(j0(p),u,()=>{for(let g=0;g<9;g++){let m=21+70*(g%3)+11*(g%2),v=153+43*(g/3|0)+5*(g%2);o(m-4,v+2,29,"#34184166"),o(m,v,27,f),o(m,v,20,"#ffffff3d"),o(m,v,8,u),o(m-12,v-11,4,"#fffa")}for(let g of[8,239])for(let m=0;m<4;m++)r(0,g+m*3,192,1,"#0005");let x=p===1||p===2||p===5;r(0,19,192,138,x?e:p===4?"#173553":"#2d173f"),Lt(i,d,0,81,192,74),s(h,96,62,x?u:e,43,162,x?"Georgia":"BK"),s("GOMMES AUX FRUITS",96,77,x?t:f,11,152,"Arial"),r(26,165,140,41,e),s(c,96,194,"#311339",31,131),l(192,256)})}),qv.forEach(([c,u,f],h)=>{n(J0(h),u,()=>{h===2||h===3||h===5?(Lt(i,["paquis","tram","jonction"][h===5?2:h-2],7,7,92,114),s(h===2?"P\xC2QUIS":h===3?"N\xB012":"RH\xD4NE",176,68,e,53,134,h===3?"Georgia":"BK"),r(100,79,160,29,f),s(c,176,101,"#091830",19,136,"Arial")):(a(f,0,119,256,65,256,128,0,128),a("#ffffff3c",0,12,175,0,0,38),s(h===4?"ZESTE":"GIVR\xC9",108,78,e,80,170),r(48,88,203,26,f),s(c,152,109,"#101d36",19,179,"Arial"),o(218,41,26,f),s("10",218,49,"#192a38",27,31)),l(256,128)})}),n(go(0),"#2d173f",()=>{for(let c=0;c<6;c++)o(88*c+34,8+c%2*166,35,W0[c][2]);r(0,36,512,102,"#2d173f"),s("CONFISERIE",255,113,e,86,418),s("GOMMES AUX FRUITS",255,147,"#ffde49",21,235,"Arial")}),n(go(1),"#083e6d",()=>{r(0,161,512,31,"#28b2cc"),s("CHEWING-GUM",256,104,e,91,460),s("SANS SUCRES",256,143,"#79effe",31,244,"Arial")}),n(go(2),"#fbede1",()=>{r(0,7,512,11,"#cc2726"),r(0,174,512,11,"#cc2726"),s("BONBONS",256,115,"#b82f34",99,438,"Georgia"),s("AU   D\xC9TAIL",256,159,t,32,249,"Code")})}function X0(i,e,t){let n=[],s=[],r=[],o=[],a=new O,l=new sn,c=new Yt,u=new kt;function f(d,p,x,g,m,v,S,M,b=0,y=0,_=0,T){let{position:R,normal:w,uv:C}=d.attributes,D=n.length/3;c.setFromEuler(l.set(b,y,_));for(let A=0;A<R.count;A++){a.fromBufferAttribute(R,A).set(a.x*v,a.y*S,a.z*M).applyQuaternion(c),n.push(x+a.x,g+a.y,m+a.z),a.fromBufferAttribute(w,A).set(a.x/v,a.y/S,a.z/M).normalize().applyQuaternion(c),s.push(a.x,a.y,a.z);let[E,I,L,N]=T&&A<8?T:p,H=_t.clamp(C.getX(A),0,1);r.push((E+3+H*(L-6))/q0,1-(I+3+(1-C.getY(A))*(N-6))/Y0)}for(let A of d.index.array)o.push(A+D)}function h(){let d=new ct;d.setAttribute("position",new Xe(n,3)),d.setAttribute("normal",new Xe(s,3)),d.setAttribute("uv",new Xe(r,2)),d.setIndex(o),e(i,d,t,0,0,0)}return{ajouter:f,paquet:(...d)=>f(u,...d),poser:h}}function Kv(){let i=new kt(1,1,1,4,8,1),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=.05+Math.pow(Math.max(0,1-4*s*s),.6)*(.58+.42*Math.cos(n*Math.PI));e.setXYZ(t,n*(1+.05*Math.cos(2*Math.PI*s)),s,r*o+.038*Math.cos(16*n+s*4))}return i.computeVertexNormals(),i}function Q0(i,{groupe:e,b:t,pl:n,mesh:s,tube:r,joint:o,black:a,acier:l,inoxNoir:c,inoxClair:u,ombre:f,blanc:h,chrome:d,std:p,print:x}){let g=4589,m=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,v=x(q0,Y0,Yv),S=p(16777215,.48,.03,{map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:.21,envMapIntensity:.46}),M=p(4343114,.58,.2);function b(y,_,T,R,w,C=.104,D=0){y.paquet(K0(_),T,R+C/2,w,.067,C,.03,0,D,0,Z0(_))}for(let y of[-1,1]){let _=e(y*3.53,0,0,0,i),T=X0(_,s,S);t(_,a,0,.074,.305,1.888,.143,.61),t(_,o,0,.542,.343,1.992,.843,.686);for(let R=0;R<4;R++){let w=(R-1.5)*.49;for(let[C,D]of[[.433,.59],[.843,.209]])t(_,M,w,C,.697,.483,D,.034),t(_,a,w,C+D*.34,.715,.147,.027,.019),t(_,u,w,C+D*.34+.008,.729,.158,.012,.02);r(_,d,w+.193,.884,.717,.015,.013,"z"),t(_,o,w+.193,.884,.725,.004,.015,.003)}if(t(_,c,0,.981,.378,2.01,.047,.756),t(_,u,0,1.004,.378,2.01,.012,.753),y<0){n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2);continue}t(_,o,0,1.828,.18,1.992,1.639,.31);for(let R of[-.984,0,.984])t(_,M,R,1.846,.381,.032,1.671,.628),t(_,c,R,1.834,.696,.027,1.637,.009);t(_,c,0,2.663,.38,2.015,.094,.76),t(_,h,0,2.611,.644,1.936,.009,.118);for(let R=0;R<10;R++){let w=1.025+R*.159;t(_,c,0,w,.468,1.967,.013,.342),t(_,a,0,w-.009,.651,1.971,.028,.029),t(_,l,0,w+.005,.651,1.971,.004,.027);for(let C=0;C<8;C++){if(y>0&&C>=4&&R<7)continue;let D=(C-3.5)*.246,A=2*((Math.floor((C+(R%3===0?1:0))/2)+3*Math.floor(R/2)+(y<0?2:4))%8),E=A+ +((R+C)%3===0);T.paquet(mh(E),D-.041,w-.009,.667,.128,.021,.005);for(let I=-1;I<=1;I++){if(m()<.03)continue;let L=I===1&&R%3===1?A+1:E,N=R%4===0?.104:.114,H=.596-.006*m()-(m()<.075?.039:0);b(T,L,D+I*.073,w+.008,H,N,(m()-.5)*.1)}}}T.poser(),n(_,f,0,.009,.55,3.8,1.37,-Math.PI/2)}return y=>{let _=X0(y,s,S),T=p(13425370,.16,.22,{transparent:!0,opacity:.09,depthWrite:!1,envMapIntensity:1.55});for(let Q of[-1,1]){let Y=Q*1.79;t(y,a,Y,.51,.245,.927,.711,.043);for(let fe of[-1,1])t(y,c,Y+fe*.469,.51,.352,.029,.74,.229),t(y,u,Y+fe*.469,.51,.467,.011,.738,.008);for(let fe of[.157,.866])t(y,c,Y,fe,.36,.932,.033,.206),t(y,l,Y,fe,.466,.935,.011,.012);t(y,h,Y,.842,.381,.893,.008,.063);for(let fe=0;fe<4;fe++){let $=.201+fe*.164;t(y,M,Y,$,.348,.907,.014,.154),t(y,o,Y,$,.429,.907,.029,.012);for(let J=0;J<4;J++){let Z=Y+(J-1.5)*.221,ae=(Q<0?[14,5,8,2,6,12,10,3]:[10,4,0,6,12,9,13,1])[(J+3*fe)%8];_.paquet(mh(ae),Z,$,.437,.119,.021,.004);for(let le=-1;le<=1;le++){let re=.388-(le===1&&J===1?.036:m()*.008);b(_,ae,Z+le*.072,$+.008,re,.105,(m()-.5)*.06)}}}n(y,T,Y,.51,.454,.9,.677);let V=Q*.585,ue=-.122;n(y,f,V,1.052,ue,.62,.34,-Math.PI/2);for(let fe=0;fe<2;fe++){let $=1.056+.066*fe,J=ue-fe*.067;t(y,o,V,$,J,.381,.015,.069),t(y,c,V,$+.017,J+.034,.381,.022,.005);for(let Z of[-1,1])t(y,o,V+Z*.187,$-.017,J,.009,.083,.068);for(let Z=0;Z<5;Z++){let ae=Q<0?[3,3,7,5,5,2,2,6,6,6]:[4,4,1,1,7,10,10,11,0,0];b(_,ae[fe*5+Z],V+(Z-2)*.072,$+.008,J,.106,(m()-.5)*.06)}}t(y,o,V,1.13,ue-.105,.38,.16,.01)}let R=-2.185,w=e(R,1.047,.17,0,y),C=Kv();t(w,o,0,.007,0,.404,.014,.361),t(w,M,0,.244,-.173,.398,.48,.017),_.paquet(go(0),R,1.464,.013,.392,.145,.009);for(let Q=0;Q<3;Q++){let Y=.019+Q*.11,V=.115-Q*.111;t(w,a,0,Y,V,.405,.016,.117),t(w,c,0,Y+.024,V+.055,.402,.033,.009);for(let ue of[-1,1])t(w,o,.199*ue,Y+.031,V,.01,.054,.113);for(let ue=0;ue<4;ue++){let fe=(ue-1.5)*.094;for(let $=0;$<2;$++){let J=(m()-.5)*.07;_.ajouter(C,j0((Q*2+(ue>>1))%6),R+fe,1.129+Y,.175+V-.044*$,.085,.147,.041,-.137,J,J*.65)}}}n(w,f,0,.004,.034,.64,.59,-Math.PI/2);let D=1.847,A=1.045,E=.38;t(y,o,D,A+.01,E,.543,.018,.215),t(y,c,D,A+.04,E+.108,.543,.047,.009);for(let Q=0;Q<=6;Q++)t(y,M,D+(Q-3)*.089,A+.041,E,.004,.053,.212);for(let Q=0;Q<5;Q++){let Y=.013+.012*Q;t(y,o,D,A+.013+Y/2,E+.078-.037*Q,.541,Y,.037)}for(let Q=0;Q<6;Q++)for(let Y=0;Y<(Q===4?3:5);Y++)_.paquet(J0(Q),D+(Q-2.5)*.089,A+.048+.012*Y,E+.078-.037*Y,.082,.047,.016,-.53,0,0);_.paquet(go(1),D,A+.031,E+.117,.17,.057,.006),n(y,f,D,1.053,E,.724,.421,-Math.PI/2);let I=2.272,L=1.05,N=.252,H=p(15005437,.105,.2,{transparent:!0,opacity:.18,depthWrite:!1,envMapIntensity:2}),U=[[.008,.001],[.09,.001],[.1,.014],[.1,.218],[.094,.232],[.079,.243],[.079,.256]];s(y,new cn(U.map(Q=>new Te(...Q)),24),H,I,L,N),r(y,u,I,L+.258,N,.085,.023),r(y,d,I,L+.249,N,.087,.006),r(y,c,I,L+.276,N,.022,.018),r(y,d,I,L+.285,N,.027,.007);let z=new Ni(1,8,5);for(let Q=0;Q<6;Q++)for(let[Y,V]of[[.077,13],[.042,7],[0,1]])if(!(Q<5&&Y<.07))for(let ue=0;ue<V;ue++){let fe=(ue+Q%2*.5)*Math.PI*2/V;_.ajouter(z,$0(Math.floor(m()*6)),I+Y*Math.sin(fe),L+.026+Q*.032+(m()-.5)*.007,N+Y*Math.cos(fe),.018,.017,.018)}let G=new Gt(.101,.101,.046,14,1,!0,-.655,1.31);_.ajouter(G,go(2),I,L+.112,N,1,1,1),n(y,f,I,1.052,N,.382,.362,-Math.PI/2),_.poser()}}function Zv(){let i=Vt(640,400),e=i.getContext("2d"),t=$t(i),n=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},s=(o,a,l,c,u)=>{e.fillStyle=u,e.font="500 "+c+"px Code",e.fillText(o,a,l)},r=(o,a)=>{n(0,0,640,400,"#d7e0e0"),n(0,0,640,55,"#163044"),s("CAISSE 01",20,36,23,"white"),s("GEN\xC8VE",516,36,21,"#adcece"),n(14,70,346,175,"#fbfcf9"),s(o?"BADDIES KILL":"EN ATTENTE",32,108,22,"#1b2e35"),n(32,132,309,2,"#ced4d8"),s(o+" ARTICLE"+(o>1?"S":""),32,173,23,"#1b2e35"),n(14,258,346,124,"#234254"),s("TOTAL",31,295,23,"#d5e8eb"),s(o?a:"0 \u20AC",31,357,43,"#fff");for(let l=0;l<12;l++){let c=374+l%3*84,u=70+Math.floor(l/3)*68;n(c,u,77,61,"#f8f8f6"),s("789456123C0,"[l],c+30,u+39,26,"#163044")}n(374,342,245,40,"#227c68"),s("ENCAISSER",437,369,21,"white"),t.needsUpdate=!0};return r(0,""),{map:t,afficherVente:r}}function jv(i,{groupe:e,b:t,pl:n,plaque:s,cible:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,laque:h,rubber:d,print:p,std:x}){let g=e(1.808,1.044,-.004,-.31,i);g.scale.setScalar(.79),t(g,d,0,.009,0,.501,.017,.302),t(g,u,0,.04,0,.527,.053,.331),t(g,h,0,.069,0,.509,.011,.317),o(g,f,0,.098,0,.065,.052),o(g,c,0,.211,0,.049,.204),o(g,l,0,.126,0,.05,.008),o(g,a,0,.313,-.018,.056,.201,"x");let m=e(0,.358,0,0,g);m.rotation.x=-.14,s(m,f,0,0,0,.628,.383,.089,.021),t(m,u,0,0,-.061,.312,.238,.035);for(let M=0;M<9;M++)t(m,f,0,.104-M*.007,-.08,.256,.003,.004);for(let M of[-.282,.282])for(let b of[-.157,.157])o(m,c,M,b,-.049,.005,.006,"z");let v=p(256,256,M=>{M.fillStyle="#24272a",M.fillRect(0,0,256,256),M.strokeStyle="#e3e3da",M.lineWidth=7,M.lineCap="round",M.beginPath(),M.roundRect(38,93,82,69,9),M.stroke(),M.fillStyle="#e3e3da",M.fillRect(38,107,82,12);for(let b=0;b<4;b++)M.beginPath(),M.arc(103,128,40+b*20,-.61,.61),M.stroke()});t(g,u,-.218,.041,.217,.196,.079,.231),o(g,c,-.218,.094,.187,.041,.17,"x");let S=e(-.218,.121,.232,0,g);return S.rotation.x=-1.05,s(S,h,0,0,0,.189,.191,.037,.018),n(S,x(16777215,.48,.12,{map:v}),0,0,.0225,.163,.163),r(S,"cart",0,0,.018,.202,.201,.05,"Passer \xE0 la caisse"),g}function em(i,e){let{groupe:t,b:n,pl:s,plaque:r,tube:o,curve:a,metal:l,chrome:c,acier:u,black:f,joint:h,ink:d,laque:p,rubber:x,inoxClair:g,inoxNoir:m,ombre:v,lit:S,std:M,print:b}=e,y=Math.PI/2,_=t(0,0,0,Math.PI,i),T=jv(i,e),{map:R,afficherVente:w}=Zv(),C=t(-1.454,1.044,.334,-.057,_);n(C,h,0,.012,0,.26,.024,.195),n(C,p,0,.025,0,.235,.009,.176),o(C,l,0,.04,0,.049,.029),o(C,m,0,.126,0,.038,.212),o(C,c,0,.123,0,.039,.006),o(C,u,0,.21,0,.031,.145,"x");let D=t(0,.224,.042,0,C);D.rotation.x=-.367,r(D,f,0,0,0,.387,.25,.037,.014),n(D,p,0,0,.022,.376,.239,.004),s(D,S(16777215,.82,R),0,0,.025,.366,.229),n(D,h,0,0,-.027,.239,.161,.018);for(let U=0;U<9;U++)n(D,f,0,.024+U*.0057,-.037,.19,.003,.004);for(let U of[-.176,.176])for(let z of[-.103,.103])o(D,u,U,z,-.022,.003,.004,"z");let A=t(-1.454,.804,.443,0,_);n(A,f,0,0,0,.568,.181,.091),n(A,p,0,0,.05,.55,.155,.012),n(A,h,0,-.023,.058,.322,.007,.005),n(A,f,0,.041,.059,.239,.038,.006),n(A,g,0,.053,.068,.232,.012,.018),o(A,c,.213,.008,.06,.017,.01,"z"),n(A,f,.213,.008,.066,.004,.017,.003);for(let U of[-.258,.258])for(let z of[-.057,.057])o(A,u,U,z,.058,.004,.004,"z");for(let U=0;U<8;U++){let z=(U-3.5)*.581,G=U===1?.594:.779;if(n(_,d,z,.107+G/2,.416,.571,G,.018),n(_,m,z,G+.005,.431,.164,.028,.021),n(_,g,z,G+.013,.446,.173,.013,.012),U===0||U===7)for(let Q=0;Q<6;Q++)n(_,f,z,.318+Q*.024,.426,.401,.011,.004)}n(_,l,0,.066,.409,4.647,.067,.028),o(_,u,0,.18,.501,.017,4.452,"x");for(let U of[-2.19,0,2.19])o(_,l,U,.18,.46,.014,.092,"z"),o(_,u,U,.18,.428,.033,.009,"z");let E=t(-1.898,1.044,.355,.458,_),I=M(16250089,.9,.01);n(E,x,0,.008,0,.157,.016,.176),n(E,h,0,.075,0,.167,.127,.186),n(E,p,0,.151,-.025,.162,.042,.131,.1),n(E,f,0,.141,.049,.121,.011,.022),n(E,I,0,.189,.064,.082,.107,.002,.29);let L=b(208,256,U=>{U.fillStyle="#f7f4e9",U.fillRect(0,0,208,256),U.fillStyle="#242525",U.textAlign="center",U.font="700 25px BK",U.fillText("BADDIES KILL",104,33),U.font="500 13px Code",U.fillText("GEN\xC8VE",104,53);for(let z=74;z<157;z+=18)U.fillRect(19,z,67+z%5*8,4),U.fillRect(148,z,38,4);for(let z=19;z<188;z+=4)U.fillRect(z,182,1+z*z%7%3,36)});s(E,M(16777215,.9,.01,{map:L}),0,.19,.066,.081,.101,.29),n(E,u,.052,.11,.094,.035,.012,.007);for(let U=0;U<5;U++)n(E,f,.084,.045+U*.01,-.021,.003,.004,.084);let N=t(-1.057,1.033,.316,-.54,_);n(N,h,0,.013,0,.126,.026,.162),n(N,m,0,.029,0,.074,.012,.086),n(N,f,0,.083,0,.043,.144,.049,-.27),n(N,u,0,.098,.021,.027,.039,.017,-.27),n(N,p,0,.173,-.007,.086,.074,.128,.3),n(N,d,0,.155,.056,.076,.056,.009,.3),n(N,g,0,.15,.062,.059,.006,.003,.3);for(let[U,z,G]of[[-1.228,.191,1.033],[-2.098,.214,1.044]])o(_,m,U,G+.002,z,.029,.006),o(_,f,U,G+.006,z,.021,.005);a(_,f,.004,[[-1.017,1.046,.252],[-.988,1.047,.182],[-1.026,1.043,.144],[-1.145,1.043,.161],[-1.22,1.059,.196],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.335,1.057,.308],[-1.292,1.051,.289],[-1.26,1.057,.21],[-1.228,1.038,.191]]),a(_,f,.005,[[-1.934,1.095,.276],[-1.967,1.067,.229],[-2.063,1.052,.199],[-2.098,1.078,.207],[-2.098,1.05,.214]]),n(_,x,-.77,.009,1.012,2.62,.017,.682),s(_,v,-.77,.008,1.012,3.54,.99,-y);let H=t(1.448,0,.795,0,_);return s(H,v,0,.011,0,.85,.85,-y),o(H,f,0,.021,0,.208,.042),o(H,u,0,.064,0,.063,.078),o(H,c,0,.338,0,.026,.5),o(H,f,0,.571,0,.13,.034),o(H,p,0,.622,0,.185,.071),o(H,x,0,.658,0,.174,.018),{afficherVente:w,pos:T}}function tm(i,e,t,n){let s=n,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=Vt(e,t),a=o.getContext("2d"),l=a.createImageData(e,t);for(let c=0;c<t;c++){let u=(r()-.5)*53,f=0;for(let h=0;h<e;h++){let d=4*(c*e+h);f=.96*f+(r()-.5)*16;let p=128;i==="inox"&&(p+=u+f+(r()-.5)*29),i==="toile"&&(p+=31*Math.cos((h+(c%8>3?2:0))*Math.PI*.5)+24*Math.cos((c+(h%8>3?2:0))*Math.PI*.5)+r()*12),i==="gomme"&&(p+=Math.cos((h+c)*Math.PI/6)*43+Math.cos((h-c)*Math.PI/6)*43+r()*11),l.data[d]=l.data[d+1]=l.data[d+2]=p,l.data[d+3]=255}}if(a.putImageData(l,0,0),i==="inox")for(let c=0;c<480;c++){let u=r()*e,f=r()*t;a.strokeStyle=r()<.52?"#fff5":"#0004",a.lineWidth=r()+.17,a.beginPath(),a.moveTo(u,f),a.lineTo(u+r()**4*117,f+(r()-.5)*20),a.stroke()}return $t(o,{srgb:!1,rep:[1,1],aniso:8})}var Jv={B:[.73,"0 0 .594 0 .73 .126 .73 .414 .625 .51 .713 .596 .713 .88 .592 1 0 1",".237 .18 .46 .18 .49 .21 .49 .39 .455 .421 .237 .421",".237 .595 .45 .595 .48 .625 .48 .785 .45 .815 .237 .815"],A:[.78,"0 0 .207 1 .578 1 .78 0 .527 0 .496 .184 .278 .184 .246 0",".301 .36 .472 .36 .385 .853"],D:[.75,"0 0 .575 0 .75 .168 .75 .831 .58 1 0 1",".246 .197 .45 .197 .502 .25 .502 .746 .445 .8 .246 .8"],I:[.247,"0 0 .247 0 .247 1 0 1"],E:[.65,"0 0 .65 0 .65 .2 .245 .2 .245 .41 .58 .41 .58 .60 .245 .60 .245 .8 .642 .8 .642 1 0 1"],S:[.73,"0 .13 .13 0 .596 0 .73 .134 .73 .48 .61 .582 .239 .657 .239 .79 .266 .815 .463 .815 .489 .784 .489 .707 .726 .707 .726 .88 .6 1 .132 1 .005 .88 .005 .54 .126 .44 .493 .36 .493 .214 .465 .183 .266 .183 .237 .213 .237 .297 0 .297"],K:[.78,"0 0 .243 0 .243 .27 .329 .403 .51 0 .781 0 .49 .583 .767 1 .481 1 .243 .597 .243 1 0 1"],L:[.648,"0 0 .648 0 .648 .201 .247 .201 .247 1 0 1"]};function $v(i,e){let t=[],n=0;for(let r of i){if(r===" "){n+=.345;continue}let[o,...a]=Jv[r],l=a.map(u=>{let f=u.split(" ").map(Number),h=[];for(let d=0;d<f.length;d+=2)h.push(new Te(e*(n+f[d]),e*f[d+1]));return h}),c=new Gn(l.shift());c.holes=l.map(u=>new ci(u)),t.push(c),n+=o+.064}let s=new ui(t,{depth:.052,bevelSegments:2,bevelSize:.0032,bevelThickness:.0042,curveSegments:2});return s.center(),s}function nm({groupe:i,b:e,pl:t,mesh:n,cible:s,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ombre:h,produits:d,espace:p,sign:x,print:g,lit:m,std:v,stock:S,couronne:M,reel:b}){let y=Math.PI/2,_=v(1184791,.39,.62),T=v(2763054,.52,.62),R=tm("inox",2048,512,876),w=tm("gomme",768,384,445);w.repeat.set(1.75,1.35);let C=(W,X=.77,ne=.68)=>v(W,ne,X,{roughnessMap:R,bumpMap:R,bumpScale:.00125,envMapIntensity:1.04}),D=C(12501451),A=C(4605513,.73,.77),E=v(1447707,.88,.12,{bumpMap:w,bumpScale:.0026,roughnessMap:w}),I=v(2303274,.47,.29,{bumpMap:R,bumpScale:3e-4}),L=m(16775666,1.36),N=m(16060964,1.75),H=v(16513519,.43,.09,{emissive:16776436,emissiveIntensity:.28}),U=v(13015905,.39,.61),z=v(5841191,.42,.08),G=v(6503467,.58,.02),Q=v(13609586,.41,.53),Y=i(0,0,-8.51),V=(W,X,ne,j,ce,de,ge,q,ee=.02)=>{let pe=de/2-ee,Ae=ge/2-ee,k=new Gn;k.moveTo(-pe,-Ae-ee),k.lineTo(pe,-Ae-ee),k.quadraticCurveTo(pe+ee,-Ae-ee,pe+ee,-Ae),k.lineTo(pe+ee,Ae),k.quadraticCurveTo(pe+ee,Ae+ee,pe,Ae+ee),k.lineTo(-pe,Ae+ee),k.quadraticCurveTo(-pe-ee,Ae+ee,-pe-ee,Ae),k.lineTo(-pe-ee,-Ae),k.quadraticCurveTo(-pe-ee,-Ae-ee,-pe,-Ae-ee);let qe=new ui(k,{depth:q,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:4});qe.translate(0,0,-q/2);let _e=qe.attributes.uv;for(let We=0;We<_e.count;We++)_e.setXY(We,_e.getX(We)/de+.5,_e.getY(We)/ge+.5);return n(W,qe,X,ne,j,ce)},ue=(W,X,ne,j,ce=.012)=>{r(W,u,X,ne,j,ce*1.29,.006,"z"),r(W,D,X,ne,j+.004,ce,.007,"z"),e(W,f,X,ne,j+.008,ce*.26,ce*1.34,.002,0,0,.8)},fe=Q0(Y,{groupe:i,b:e,pl:t,mesh:n,tube:r,joint:f,black:u,acier:c,inoxNoir:A,inoxClair:D,ombre:h,blanc:L,chrome:l,std:v,print:g});e(Y,_,0,1.71,.075,4.99,3.39,.26);for(let W=-49;W<=49;W++){let X=W*.049;e(Y,a,X,1.78,.24,.046,1.91,.068),e(Y,T,X+.019,1.78,.277,.005,1.91,.009)}for(let W of[-1,1])e(Y,G,W*2.444,1.889,.41,.13,2.38,.57),e(Y,Q,W*2.398,1.88,.716,.013,2.36,.063);V(Y,G,0,3.019,.48,5.067,.744,.468,.037),V(Y,Q,0,3.014,.73,5.02,.715,.055,.04),V(Y,z,0,3.014,.766,4.994,.681,.032,.033),V(Y,Q,0,3.014,.789,4.873,.59,.01,.067),V(Y,z,0,3.014,.8,4.85,.567,.01,.062);let $=$v("BADDIES KILL",.399);n(Y,$,[H,U],0,3.028,.834,1.029,.96,.85),e(Y,G,0,3.413,.51,5.143,.053,.686),e(Y,Q,0,3.388,.816,5.109,.011,.036);for(let W of[2.623,1.205])e(Y,A,0,W,.459,4.82,.072,.525),e(Y,Q,0,W,.733,4.85,.016,.035);e(Y,L,0,2.57,.594,4.75,.019,.182);let J=.316,Z=new Set;for(let W=0;W<4;W++){let X=1.262+W*J;for(let ne of[-1,1]){let j=+(ne>0),ce=j?"violet":"bleu",de=ne*(W?1.12:1.36),ge=W?1.45:2;e(Y,A,de,X-.01,.49,ge,.012,.27),e(Y,W?T:A,de,X-.008,.627,ge,.014,.009);let q=W===2?0:W===1&&j===1?9:null;if(W===0||q!==null){let ee=W===0?5:2,pe=W===0?.592:.596+q*.07,Ae=W===0?.388:.38;for(let qe=0;qe<ee;qe++)for(let _e=0;_e<2;_e++){let We=ne*(pe+qe*Ae),ye=i(We,X+.059+.119*_e,.566,0,Y);S.etui(ye,j,qe===4?ce:"rouge")}let k=s(Y,"case"+j,ne*(pe+(ee-1)*Ae/2),X+.124,.62,(ee-1)*Ae+.376,.254,.132);k.userData.etui=!0}if(W>0)for(let ee=0;ee<20;ee++)for(let pe=0;pe<3;pe++){if(q!==null&&ee>=q&&ee<q+11)continue;let Ae=.317,k=.317*Ae,qe=ne*(.448+ee*.07),_e=.588+(b()-.5)*.006,ye=((W===1?ee<(j?4:11):W===2?ee<14:ee>=(j?15:9))?Math.PI:0)+(b()-.5)*.044,St=S.paquet(Y,"pack"+j,qe,X+.002+k*(.5+pe),_e,Ae,ye,ee>=17&&W===2?ce:"rouge");Z.add(St.mat)}if(W===1){let ee=g(512,854,Ae=>f0(Ae,0,0,512,{inverse:!j}));e(Y,_,ne*2.114,2.047,.562,.508,.907,.161),t(Y,m(16777215,.82,ee),ne*2.114,2.047,.658,.47,.784);for(let Ae of[-1,1])e(Y,A,ne*2.114+Ae*.24,2.042,.668,.009,.864,.013);let pe=s(Y,"pack"+j,ne*2.114,2.043,.68,.478,.865,.068);pe.userData.edition=ce}}}for(let W of Z)W.roughness=.77,W.metalness=0,W.envMapIntensity=.38,W.color.setScalar(.81),W.emissiveIntensity=.13;V(Y,_,0,1.895,.6,.66,1.27,.07,.03),V(Y,A,0,1.895,.585,.7,1.31,.06,.035),t(Y,M,0,2.127,.645,.285,.453);let ae=g(512,270,W=>Ti(W,0,0,512,{h:270,inverse:!0}));t(Y,m(16777215,.87,ae),0,1.671,.646,.515,.272);for(let[W,X]of p.comptoir.entries()){let ne=W?1:-1,j=d[X],ce=i(ne*1.372,0,.6,0,Y),de=s(ce,"pack"+W,0,2.032,.02,1.96,.935,.12,j.court,10);de.userData.piece=!0,de.userData.tarif=j.court,de.userData.rank=W}function le(W){e(W,f,0,.51,-.092,4.67,.975,.632),e(W,_,0,.51,.309,2.624,.824,.238),e(W,I,0,.083,.32,4.677,.126,.248),e(W,I,0,.894,.313,4.677,.056,.235),V(W,I,0,.49,.43,2.603,.812,.037,.044);for(let ge=-1;ge<=1;ge++)e(W,_,ge*.85,.5,.443,.841,.748,.023);for(let ge of[-1,1]){e(W,_,ge*2.302,.495,.303,.066,.829,.259),e(W,D,2.302*ge,.496,.442,.068,.769,.052);for(let q of[.15,.814])ue(W,2.302*ge,q,.471,.016)}e(W,G,0,.955,0,4.84,.115,1.109);let X=v(12044247,.47,.77,{map:R,bumpMap:R,roughnessMap:R,bumpScale:.0018,envMapIntensity:1.04});e(W,X,0,1.015,0,4.865,.033,1.116);let ne=(ge,q,ee,pe,Ae=1.034)=>t(W,h,ge,Ae,q,ee,pe,-y);for(let ge of[-1,1]){ne(ge*1.77,.048,1.59,1.46,1.048);for(let q=0;q<5;q++)ne(ge*(1.364+q*.16),ge<0?.224:-.07,.327,.61,1.049),e(W,a,ge*(.959+q*.086),1.032,-.343,.034,.001,.194,0,-.52,0)}for(let ge of[-.985,.985])ne(ge,.03,.8,.52,1.046);ne(1.58,.129,.582,.48,1.052);for(let ge of[-.214,0,.212])ne(ge,-.238,.495,.636,1.05);for(let ge=0;ge<3;ge++){let q=ge-1;e(W,A,q*.21,1.053,-.24,.198,.013,.13),e(W,u,q*.21,1.067,-.178,.187,.014,.006)}for(let ge of[-.526,.535])r(W,D,0,1.012,ge,.021,4.856,"x");for(let ge of[.083,.891,.984])r(W,l,0,ge,.487,.015,4.655,"x");e(W,N,0,.107,.473,4.526,.012,.017);for(let ge of[-1,1]){e(W,_,ge*1.875,1.036,.011,1.038,.009,1.008);for(let q=0;q<15;q++)e(W,a,ge*1.875,1.042,-.438+q*.063,.996,.003,.006)}e(W,E,0,1.037,.018,1.79,.019,.742);for(let ge of[-1,1])e(W,_,0,1.047,.018+ge*.352,1.751,.003,.007),e(W,a,ge*.866,1.049,.016,.006,.003,.704);t(W,x("B A D D I E S   K I L L","#ddd9d2","#151518",.91,7),0,1.048,.292,.409,.056,-y);let j=m(16777215,.93,g(2048,72,(ge,q,ee)=>{ge.fillStyle="#242528",ge.fillRect(0,0,q,ee),ge.fillStyle="#d3d3cc";for(let pe=0;pe<=200;pe++)ge.fillRect(23+10*pe,5,pe%10?1:3,pe%10?pe%5?10:17:23);ge.font="500 23px Code";for(let pe=0;pe<=20;pe++)ge.fillText(String(pe).padStart(2,"0"),13+pe*100,57)}));t(W,j,0,1.033,.475,2.05,.063,-y),e(W,Q,0,.981,.557,4.834,.009,.012),t(W,h,0,.01,.51,8,2.1,-y),fe(W);let{afficherVente:ce,pos:de}=em(W,{groupe:i,b:e,pl:t,plaque:V,cible:s,tube:r,curve:o,metal:a,chrome:l,acier:c,black:u,joint:f,ink:_,laque:I,rubber:E,inoxClair:D,inoxNoir:A,ombre:h,lit:m,std:v,print:g});return{plaque:V,inoxClair:D,led:N,afficherVente:ce,pos:de}}function re(W){let X=.09+.91*W;H.emissiveIntensity=X*.28,N.color.setHex(16060964).multiplyScalar(X*1.75),L.color.setHex(16775666).multiplyScalar(X*1.36),M.color.setHex(13112361).multiplyScalar(X*.78)}return{cadre:Y,comptoir:le,eclairer:re}}function im({scene:i,print:e,std:t,acier:n,joint:s,black:r,b:o,tube:a,solOmbre:l}){let c=159,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=e(1024,1024,S=>{let M="#f0e5c7",b="#17191c",y="#a32230",_=(R,w,C,D,A)=>{S.fillStyle=A,S.fillRect(R,w,C,D)},T=(R,w,C,D,A,E,I="BK")=>{S.font="700 "+D+'px "'+I+'"',S.fillStyle=A,S.textAlign="center",S.fillText(R,w,C,E)};_(0,0,1024,1024,b),_(24,22,976,432,y),_(33,31,958,414,"#292929"),_(39,37,946,402,M),_(42,40,940,396,"#232326"),T("BADDIES KILL",512,284,186,M,834),T("G E N \xC8 V E",512,365,31,M,650,"Arial");for(let R=0;R<1024;R+=5)_(R,0,2,480,"#00000039");for(let R=0;R<69e3;R++)_(u()*1024,u()*474,.8+u()*3,1+u()*3,R%3?"#00000029":"#ffffdd23");for(let R=0;R<4;R++){S.save(),S.translate(R*256,496);let w=["#184840","#9b3527","#16344b","#644026"][R];_(0,0,256,282,w),_(8,8,240,266,M),_(12,12,232,258,w),Lt(S,["vigne","marmite","mouette","tram"][R],19,21,218,139),T(["DU VIGNOBLE","L\u2019ESCALADE","LA RADE","CAROUGE"][R],128,216,51,M,211),T(["SATIGNY","CHOCOLAT","SOUVENIRS","LIGNE 12"][R],128,250,20,M,200,"Arial"),S.restore()}_(0,792,148,232,"#ece8d9"),T("BK   KIOSQUE",74,826,24,b,128);for(let R=0;R<8;R++)_(13,841+R*13,19+u()*53,3,b),_(102,841+R*13,28,3,b);for(let R=12;R<136;R+=4)_(R,967,1+u()*2,32,b);for(let R=0;R<3;R++){let w=160+R*288;_(w,792,288,232,M),_(w+4,796,280,224,b),_(w+7,799,274,218,M),T(["BISCUITS","CONFISERIE","CACAO"][R],w+144,868,56,y,252),T(["CH","BK","72 %"][R],w+144,975,120,b,241)}}),h=[],d=[],p=[];function x(S,M,b,y,_,T,R,w,C,D,A,E){let I=new Ze().makeRotationFromEuler(new sn(T,R,w,"YXZ")).setPosition(S,M,b),L=h.length/3;for(let N=0;N<4;N++){let H=N%2,U=N>>1;h.push(...new O((H-.5)*y,(U-.5)*_,0).applyMatrix4(I).toArray()),d.push((C+2+H*(A-4))/1024,1-(D+2+(1-U)*(E-4))/1024)}p.push(L,L+1,L+2,L+2,L+1,L+3)}let g=Math.PI/2;o(i,r,0,.005,-4.891,1.868,.01,.891),x(0,.011,-4.891,1.85,.871,-g,0,0,0,0,1024,473);for(let[S,M,b]of[[-1.228,-3.22,.47],[3.04,-.951,-.82],[-4.12,-4.62,-.48]])x(S,.0098,M,.071,.122,-g,b,0,0,792,148,232),l(i,S,M,.207,.26);for(let S of[-1,1]){let M=S*1.85;for(let b of[-1,1]){let y=M+b*.445;a(i,n,y,.071,-3.48,.014,2.38,"z");for(let R of[-2.32,-3.48,-4.64])a(i,s,y,.041,R,.019,.069);if(a(i,n,M,.071,-3.48+b*1.215,.014,.85,"x"),b>0)continue;let _=(S>0?2:0)+(b>0?1:0),T=-3.48+b*1.254;o(i,r,M,.858,T,.146,.155,.009),o(i,n,M,.887,T-b*.019,.044,.014,.045),x(M,.858,T+b*.005,.142,.152,0,b>0?0:Math.PI,0,_*256,496,256,282)}for(let b=0;b<3;b++){let y=-2.9-b*.57,_=M-S*.453,T=[.602,.853,1.086][b];o(i,n,_+S*.016,T+.035,y,.06,.008,.024),o(i,s,_,T,y,.009,.076,.094),x(_-S*.005,T,y,.092,.074,0,-S*g,0,160+288*((b+(S>0?1:0))%3),792,288,232)}}let m=new ct;m.setAttribute("position",new Xe(h,3)),m.setAttribute("uv",new Xe(d,2)),m.setIndex(p),m.computeVertexNormals();let v=new pt(m,t(16777215,.91,0,{map:f}));v.layers.set(2),i.add(v)}function sm(i,e){let n=Vt(1536,1536),s=n.getContext("2d"),r=Vt(384,192),o=r.getContext("2d"),a=54304,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;s.fillStyle="#d2cabc",s.fillRect(0,0,1536,1536),s.globalAlpha=.31,s.drawImage(i.image,0,0,1536,1536),s.globalAlpha=1;for(let f=0;f<8;f++)for(let h=-1;h<4;h++){let d=e();if(h===-1)continue;let p=(h+f%2*.5)*384,x=f*192;o.clearRect(0,0,384,192),o.fillStyle=["#85674f22","#90775817","#efe0c92b","#fffae72c","#75583e12"][Math.floor(d*5)],o.fillRect(0,0,384,192);let g=(l()-.5)*.51;for(let m=0;m<8;m++){let v=l()*240-24;o.beginPath(),o.moveTo(0,v);for(let S=1;S<=100;S++)v+=(l()-.5)*4.7+g*4,o.lineTo(S*4,v+Math.sin(S*.13)*5);o.strokeStyle="#8269500c",o.lineWidth=5+l()*9,o.stroke(),o.strokeStyle=m%2?"#7253341c":"#fffbef40",o.lineWidth=.6+l()*1.2,o.stroke()}for(let m=0;m<580;m++){let v=l()*384,S=l()*192,M=.4+l()**4*3.3;o.fillStyle=m%3?"#5d482b3d":"#fffbea73",o.fillRect(v,S,M,.45+l()*.96)}o.lineWidth=1,o.strokeStyle="#f8eedcd9",o.strokeRect(1.7,1.7,380.6,188.6),o.lineWidth=2.7,o.strokeStyle="#5e574c",o.strokeRect(0,0,384,192),s.drawImage(r,p,x),p+384>1536&&s.drawImage(r,p-1536,x)}let c=$t(n,{rep:[1,1]}),u=1/(Math.sqrt(2)*2.4);return c.matrixAutoUpdate=!1,c.matrix.set(12.4*u,8.65*u,0,-12.4*u,8.65*u,0,0,0,1),c}function rm({scene:i,std:e,lit:t,b:n,pl:s,print:r,groupe:o,serie:a,tube:l,sphere:c,metal:u,acier:f,joint:h,black:d,blanc:p,normalMap:x,map:g,reel:m}){let v=Math.PI/2,S=r(512,512,w=>{w.fillStyle="#c9c8c0",w.fillRect(0,0,512,512);for(let C=0;C<44e3;C++)w.fillStyle=C%4?"#5d594e28":"#ffffff81",w.fillRect(m()*512,m()*512,.6+m()*1.7,.7+m()*1.3);w.strokeStyle="#74736e",w.lineWidth=4,w.strokeRect(4,4,504,504),w.strokeStyle="#f9f8f3",w.lineWidth=2,w.strokeRect(1,1,510,510)});S.wrapS=S.wrapT=mn,S.repeat.set(19,14);let M=e(16777215,.91,0,{map:S,emissive:16777215,emissiveMap:S,emissiveIntensity:.026});s(i,M,0,3.478,-4.34,11.78,8.68,v);let b=t(16774632,1.02,r(128,128,w=>{w.fillStyle="#fffef9",w.fillRect(0,0,128,128);for(let C=0;C<9;C++)w.strokeStyle="rgba(103,108,116,"+.39/(C+1)+")",w.lineWidth=2,w.strokeRect(C,C,128-C*2,128-C*2)}));for(let w=-8;w<=8;w+=4)for(let C=1;C<=12;C+=3){let D=w*.62,A=-(C+.5)*.62;n(i,p,D,3.462,A,.605,.022,.605),(C===10||(w/4+(C-1)/3)%2===0)&&s(i,b,D,3.448,A,.583,.583,v)}let y=o(-1.24,3.429,-3.72);n(y,p,0,0,0,1.15,.095,1.15),n(y,h,0,-.05,0,1.094,.012,1.094),n(y,p,0,-.074,0,.92,.05,.92);for(let w of[-1,1])n(y,p,w*.51,-.059,0,.023,.02,1),n(y,p,0,-.059,w*.51,1.05,.02,.023);for(let w=0;w<28;w++)n(y,f,0,-.1,(w-13.5)*.024,.59,.006,.012);n(y,u,.38,-.1,.38,.07,.009,.021);let _=e(4737098,.67,.09,{map:g,normalMap:x,normalScale:new Te(.29,.29)}),T=e(14210507,.87,0,{normalMap:x,normalScale:new Te(.18,.18)});n(i,T,0,1.76,-8.7,12.4,3.55,.13);let R=e(11245184,.46,.43);for(let w of[-1,1]){n(i,_,w*5.88,1.74,-4.31,.16,3.49,8.64),n(i,T,w*5.79,1.736,-.655,.04,3.47,1.31);for(let C=0;C<7;C++)n(i,R,w*5.79,1.737,-1.32-C*1.193,.035,3.47,.019);n(i,u,w*5.75,.068,-4.25,.1,.132,8.5),n(i,u,w*4.86,.068,-8.56,1.85,.132,.093);for(let C of[-1.22,-7.77]){let D=o(w<0&&C===-1.22?-3.48:w*4.66,3.44,C);w<0&&C===-1.22&&(D.position.set(-3.536,3.233,-1.131),l(D,f,0,.126,0,.026,.228),l(D,p,0,.229,0,.081,.035)),l(D,p,0,0,0,.103,.071),a(D,c,d,0,-.036,0,.081,.075,.081),w<0&&C===-1.22?(a(D,c,f,.036,-.08,-.057,.024,.024,.024),a(D,c,d,.046,-.085,-.073,.017,.017,.017)):a(D,c,f,-w*.038,-.078,C<-3?.045:-.045,.019,.019,.019)}}}var gh=Math.PI/2;function Qv(){let i=Vt(2048,1024),e=i.getContext("2d");e.scale(2,2);let t=(o,a,l,c,u)=>{e.fillStyle=u,e.fillRect(o,a,l,c)},n=(o,a,l,c,u,f)=>{e.fillStyle=f,e.font="700 "+c+"px BK",e.textAlign="center",e.fillText(o,a,l,u)},s=(o,a,l,c,u,f=0)=>{e.fillStyle=u,e.beginPath(),e.ellipse(o,a,l,c,f,0,Math.PI*2),e.fill()},r=o=>{let a=e.createLinearGradient(0,0,256,0);return o.forEach((l,c)=>a.addColorStop(c/(o.length-1),l)),a};for(let o=0;o<2;o++){e.save(),e.translate(o*256,0);let a=o?"#0c6953":"#14589b",l=o?"#accebd":"#b8d7e5",c=o?"#769585":"#7893aa";t(0,0,256,512,r([c,l,"#edf6ff","#78939b","#415563",l,"#eef7fb","#748da2","#f9ffff",c,l,"#e1f8fe",c,"#627985",l,"#f1ffff",c]));for(let u=0;u<21;u++){let f=u<7?61+u*18:355+(u-7)*11;t(0,f,256,2,"#20416075"),t(0,f+3,256,2,"#ffffffa6")}for(let u=0;u<70;u++){let f=u*121%256,h=u*89%510;t(f,h,1+u%3*.65,7+u%4*19,u%4?"#fff5":"#25344929")}t(0,0,256,35,a),t(0,33,256,3,"#0e293b");for(let u=0;u<256;u+=5)t(u,13,1.5,20,"#ffffff66");t(0,12,256,1,"#ffffff77"),t(0,36,256,5,a),t(0,182,256,162,"#f6f7ee"),t(0,182,256,6,a),t(0,332,256,12,a),Lt(e,o?"jonction":"regate",0,188,256,49),n(o?"\xC9cume":"Bise",128,278,60,78,a),n(o?"EAU GAZEUSE":"EAU DE SOURCE",128,301,17,78,a),n(o?"JONCTION  \xB7  1,5 L":"LA RADE  \xB7  1,5 L",128,321,13,80,a),t(17,252,11,45,a),n("CH",22,277,10,9,"#fff");for(let u=179;u<236;u+=2)t(u,245,u%4*.33+.36,37,"#263b44");for(let u=0;u<5;u++)t(35,251+u*9,38-u%2*7,2,c);e.restore()}for(let o=0;o<2;o++){e.save(),e.translate(512+o*256,0),t(0,0,256,314,o?"#e3421c":"#f1ae30");for(let a=0;a<256;a+=4)t(a,0,1.3,18,"#fffa"),t(a,298,1.3,15,"#fffa");s(128,104,97,48,"#981d16",-.1),s(128,97,97,48,"#ffe792",-.1),e.save(),e.translate(128,97),e.rotate(-.1),e.font="900 62px Arial",e.textAlign="center",e.fillStyle="#19273b",e.fillText("CRAC",0,22,178),e.restore();for(let a=0;a<4;a++){let l=55+a*43,c=195+11*Math.sin(a*2),u=Math.sin(a*11)*.72;s(l,c+5,47,24,"#854015",u),s(l,c,47,24,"#ffd164",u),s(l-4,c-8,34,11,"#ffe599",u)}n(o?"PAPRIKA":"SEL DES ALPES",128,269,25,200,"#412216"),t(0,0,256,314,r(["#0003","#fff4","#fff0","#fff0","#fff2","#0004"])),e.restore()}t(512,320,512,192,"#c29a6e"),t(520,329,496,174,"#a37d55"),t(522,331,492,170,"#cca375"),n("CRAC",648,439,90,201,"#5d442c"),n("9  \xD7  150 g",648,474,29,180,"#634931"),t(791,364,182,115,"#f2eee1"),n("D\xC9P\xD4T   \u2022   MEYRIN",882,390,21,148,"#2d2925");for(let o=804;o<965;o+=4)t(o,406,1+o%3,51,"#231f18");return $t(i,{aniso:4})}function om(i,e,t=!1){let n=t?[[0,0],[.045,.012],[.045,.235],[.014,.29],[.016,.317],[0,.317]]:[[0,.004],[.036,0],[.044,.01],[.0455,.02],[.043,.031],[.0455,.038],[.0455,.065],[.043,.07],[.045,.074],[.045,.102],[.043,.106],[.043,.205],[.0455,.209],[.0455,.229],[.0435,.234],[.045,.239],[.0425,.25],[.032,.267],[.014,.282],[.014,.288],[.018,.289],[.018,.292],[.014,.2925],[.0156,.295],[.0156,.315],[.0138,.317],[0,.317]],s=new cn(n.map(([a,l])=>new Te(a,l)),e),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),c=n[a%n.length][1];if(!t&&c<.02){let u=Math.cos(10*Math.PI*l);o.setY(a,c+.0034*(1+u))}r.setXY(a,(i+.006+.988*l)*.25,.005+.99*c/.317)}return s}function am(i){let e=new en(1,1,4,4),{position:t,uv:n}=e.attributes;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s);t.setXYZ(s,r*(.92+.32*o*o),o,(1-4*r*r)*(1-4*o*o)*(.5+.046*Math.sin(30*r+11*o))),n.setXY(s,.502+.25*i+.246*n.getX(s),.392+.599*n.getY(s))}return e.computeVertexNormals(),e}function e3(){let i=new kt(.286,.305,.193,12,8,6),{position:e,uv:t,normal:n}=i.attributes;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=r-_t.clamp(r,-.093,.093),c=a-_t.clamp(a,-.0465,.0465),u=_t.smoothstep(o,.062,.157),f=Math.sin(93*r+5*o)*Math.cos(62*a+29*o),h=.0494-.022*u+.0011*f,d=Math.min(1,h/Math.hypot(l,c)),p=n.getY(s)>.1;e.setXYZ(s,r+l*(d-1),o+(o>.146?.0017*f:0),a+c*(d-1)),(p||n.getY(s)<-.1)&&t.setY(s,.34+.43*t.getY(s))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function t3(){let i=new en(.032,.19,1,16),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=-e.getY(t),r=Math.abs(s)/.095,o=.323+.012*(1-r*r)-.051*r**6;e.setXYZ(t,n,o,s*(1-.013*r))}return i.computeVertexNormals(),i.userData.sansReflet=!0,i}function lm({groupe:i,serie:e,std:t,print:n,solOmbre:s,b:r}){let o=t(16777215,.28,.1,{map:Qv(),envMapIntensity:.85}),a=t(11701089,.88),l=t(7820347,.94),c=[0,1].map(b=>{let y=om(b,10);return y.userData.loin=om(b,6,!0),y}),u=t(16777215,.19,.12,{transparent:!0,depthWrite:!1,opacity:.67,envMapIntensity:1.55,map:n(512,512,b=>{b.fillStyle="#def1fb38",b.fillRect(0,0,512,512);for(let y=0;y<56;y++){let _=y*173%512,T=y%2?0:512;b.fillStyle=y%3?"#ffffff8c":"#49749042",b.beginPath(),b.moveTo(_,T),b.lineTo(_+3+y%11,T),b.lineTo((_-256)*.74+256,T+(T?-1:1)*(39+y%6*31)),b.fill()}b.fillStyle="#ffffffc2",b.fillRect(0,388,512,3),b.fillRect(0,462,512,2),b.fillStyle="#15456c",b.fillRect(0,392,512,69),b.fillStyle="#fff",b.font="700 54px BK",b.textAlign="center",b.fillText("6 \xD7 1,5 L",256,444,175);for(let y of[118,394])b.fillStyle="#ffffffbc",b.fillRect(y-13,421,26,8),b.fillRect(y-4,412,8,26)})}),f=t(16777215,.38,.07,{side:Kt,map:n(96,512,b=>{b.fillStyle="#efece6",b.fillRect(0,0,96,512),b.fillStyle="#3873a3",b.fillRect(0,0,4,512),b.fillRect(92,0,4,512);for(let y of[0,461])b.fillRect(0,y,96,51);b.translate(48,256),b.rotate(-gh),b.font="700 51px BK",b.textAlign="center",b.textBaseline="middle",b.fillText("6 \xD7 1,5 L",0,0,216);for(let y of[-145,145])for(let _=0;_<3;_++)b.fillRect(y+8*_,-25,3,50)})}),h=e3(),d=t3(),p=[-1.855,-2.16,-2.473,-3.711,-4.02,-5.57,-5.875,-6.185,-6.5];for(let[b,y]of p.entries()){let _=i(-4.769+.006*Math.cos(b*13.8),0,y,gh+.036*Math.cos(23*b)),T=b<3||b>6?0:1;r(_,a,0,.003,0,.29,.006,.2);for(let R of[-1,1])r(_,a,0,.014,R*.098,.29,.028,.004),r(_,l,0,.028,R*.098,.29,.001,.004),r(_,a,R*.143,.014,0,.004,.028,.192);for(let R=0;R<3;R++)for(let w=0;w<2;w++)e(_,c[T],o,.093*(R-1),.006,(w-.5)*.093,1,1,1,0,Math.PI+.38*Math.cos(21*b+7*R+w)+(b===2&&R===1?1.69:0));e(_,h,u,0,.174,0),e(_,d,f,0,.005,0),s(_,0,0,.66,.48)}let x=i(-5.25,0,-1.05,2.13),g=new en(.414,.15),m=g.attributes.uv;for(let b=0;b<m.count;b++)m.setXY(b,.504+.49*m.getX(b),.005+.365*m.getY(b));r(x,a,0,.134,0,.532,.268,.354),r(x,l,0,.262,0,.534,.004,.356),r(x,a,0,.275,0,.53,.014,.352);for(let b of[-1,1])r(x,a,.262*b,.409,0,.009,.268,.352),r(x,a,0,.355,.171*b,.517,.165,.009),r(x,l,0,.435,.171*b,.517,.003,.01);e(x,g,o,0,.137,.178),e(x,g,o,0,.355,.176);let v=new en(.147,.044),S=t(16777215,.78,0,{map:n(256,80,b=>{b.fillStyle="#ac8052",b.fillRect(0,0,256,80);for(let[y,_]of[[5,"#deb67e"],[0,"#2d2117"]])b.fillStyle=_,b.beginPath(),b.roundRect(10,9+y,236,56,28),b.fill()})});for(let b of[-1,1]){for(let y of[.205,.489])e(x,v,S,.268*b,y,0,1,1,1,0,gh*b);r(x,l,.265*b,.519,0,.006,.003,.352),r(x,a,.262*b,.55,0,.009,.017,.352)}r(x,a,0,.255,.177,.066,.049,.004);let M=[am(0),am(1)];for(let b=0;b<3;b++)for(let y=0;y<3;y++){if(b===0&&y===1)continue;let _=i((y-1)*.164,.413+b*.016,(b-1)*.105,.056*Math.sin(y*3+b),x);_.rotation.x=-.1,_.rotation.z=.057*Math.cos(b+y*6);for(let T of[0,Math.PI])e(_,M[(b+y)%2],o,0,0,0,.16,.245,.093,0,T)}s(x,0,0,1.26,.91)}function n3(i,e,t,n){let s=new kt(1,1,1,5,5,5),r=s.attributes.position,o=s.attributes.normal,a=new O(i/2-n,e/2-n,t/2-n),l=new O,c=new O;for(let u=0;u<r.count;u++){l.fromBufferAttribute(r,u),c.set(Math.sign(l.x),Math.sign(l.y),Math.sign(l.z)).multiply(a);for(let f of["x","y","z"])l[f]=Math.sign(l[f])*Math.max(0,Math.abs(l[f])-.101);l.normalize(),o.setXYZ(u,l.x,l.y,l.z),c.addScaledVector(l,n),r.setXYZ(u,c.x,c.y,c.z)}return s}function cm(i,{bois:e,laiton:t,vert:n,feuille:s}){let{groupe:r,b:o,pl:a,mesh:l,serie:c,tube:u,metal:f,chrome:h,acier:d,alum:p,blanc:x,black:g,joint:m,ombre:v,lit:S,std:M,print:b,cible:y}=i,_=Math.PI/2,T=r(-3.53,0,-8.51),R=M(16773074,.36,.04),w=M(7422252,.51),C=M(1514267,.3,.2),D=S(16770747,1.3),A=M(4662551,.38,.04),E=M(7353390,.48),I=(q,ee,pe,Ae,k,qe,_e,We,ye)=>l(q,n3(qe,_e,We,ye),ee,pe,Ae,k),L=(q,ee=20)=>new cn(q.map(pe=>new Te(...pe)),ee),N=(q,ee,pe,Ae,k,qe=1.015)=>a(q,v,ee,qe,pe,Ae,k,-_),H=b(1024,512,q=>{q.fillStyle="#efe8d5",q.fillRect(0,0,1024,512);for(let ee=0;ee<7;ee++)for(let pe=-1;pe<10;pe++){let Ae=(pe+.5*(ee%2))*102.4,k=ee*73.14;q.fillStyle=["#7b9783","#698e80","#678678","#809786","#749583"][(pe*7+ee*ee+14)%5],q.fillRect(Ae+1,k+1,100,71),q.fillStyle="#ffffff33",q.fillRect(Ae+2,k+2,98,2),q.fillRect(Ae+2,k+2,2,68),q.fillStyle="#0003",q.fillRect(Ae+2,k+68,98,3),q.fillRect(Ae+98,k+2,3,68)}});o(T,w,0,1.827,.005,1.99,1.645,.22),a(T,M(16777215,.32,.01,{map:H,bumpMap:H,bumpScale:.0014}),0,1.487,.116,1.914,.968);for(let q of[-1,1])o(T,e,q*.978,1.816,.362,.057,1.628,.735),o(T,w,q*.978,1.841,.728,.051,1.59,.015);let U=b(1024,256,q=>{q.fillStyle="#ebe3ce",q.fillRect(0,0,1024,256);for(let ee=0;ee<7200;ee++)q.fillStyle=["#59302038","#82614144","#fffeff9c","#c89f8844"][ee%4],q.fillRect((487*ee+.113*ee*ee)%1024,(ee*131+.39*ee*ee)%256,1+ee%3,.6+ee%2)});I(T,M(16777215,.42,0,{map:U}),0,1.003,.39,2.025,.038,.805,.01),o(T,e,0,2.26,.359,1.936,.589,.641),o(T,w,0,1.967,.367,1.969,.043,.66),o(T,t,0,1.982,.701,1.97,.008,.01),o(T,D,0,1.941,.582,1.831,.009,.041),o(T,w,0,2.554,.368,2.025,.047,.737),o(T,e,0,2.596,.356,2.062,.047,.786);let z=b(1536,426,q=>{q.fillStyle="#fff0ce",q.fillRect(0,0,1536,426),q.strokeStyle="#975431",q.lineWidth=4,q.strokeRect(16,16,1504,394),q.lineWidth=1.6,q.strokeRect(24,24,1488,378),q.fillStyle="#8c4732",q.fillRect(788,57,3,312),q.textAlign="center",q.font="700 183px Georgia",q.fillStyle="#53271d",q.fillText("Caf\xE9",400,246,624),q.font="500 33px Code",q.fillText("\xC0  L\u2019 E M P O R T E R",398,333,548);for(let[ee,pe]of["Espresso","Cr\xE8me","Cappuccino","Chocolat chaud"].entries()){let Ae=113+76*ee;q.textAlign="left",q.fillStyle="#3e2920",q.font="bold 46px Georgia",q.fillText(pe,860,Ae,409),q.font="500 42px Code",q.textAlign="right",q.fillText(["2.50","3.20","4.00","4.50"][ee],1440,Ae),ee<3&&(q.fillStyle="#b59575",q.fillRect(860,Ae+22,580,2))}});a(T,M(16777215,.64,0,{map:z,emissive:16777215,emissiveMap:z,emissiveIntensity:.15}),0,2.268,.684,1.806,.504);for(let q=0;q<4;q++){let ee=(q-1.5)*.49;for(let[pe,Ae]of[[.433,.589],[.844,.208]])o(T,e,ee,pe,.714,.482,Ae,.043),o(T,n,ee,pe,.738,.435,Ae-.051,.008),o(T,t,ee,pe+Ae*.29,.75,.154,.013,.019)}let G=r(-.1,1.022,.415,0,T);N(T,-.1,.424,.839,.836,1.023),I(G,n,0,.313,-.05,.435,.591,.454,.042),I(G,C,0,.282,.045,.36,.486,.306,.025),I(G,R,0,.474,.083,.446,.275,.357,.037),I(G,C,0,.478,.264,.408,.225,.026,.013),I(G,d,0,.043,.022,.458,.066,.619,.021),o(G,C,0,.081,.224,.414,.011,.197);for(let q=-13;q<=13;q++)o(G,p,q*.0145,.088,.23,.008,.004,.161);for(let q of[-1,1])u(G,g,q*.176,.01,.256,.024,.021),o(G,R,q*.197,.214,.171,.035,.272,.091),o(G,t,q*.197,.218,.221,.015,.248,.007),u(G,h,q*.016,.275,.247,.009,.035),u(G,m,q*.016,.258,.247,.007,.006),u(G,t,q*.163,.48,.284,.024,.017,"z"),u(G,g,q*.163,.48,.296,.019,.009,"z"),o(G,x,q*.163,.491,.302,.0018,.011,.002);u(G,h,.147,.219,.248,.008,.19),u(G,g,.147,.135,.248,.012,.038),Q();function Q(){I(G,g,0,.327,.218,.163,.104,.125,.02),I(G,h,0,.311,.278,.143,.044,.024,.011),o(G,D,0,.287,.277,.098,.004,.013)}let Y=M(10659737,.24,.14,{transparent:!0,opacity:.39,depthWrite:!1,envMapIntensity:1.68,side:Kt});for(let q of[-1,1]){let ee=q*.105;u(G,g,ee,.619,-.06,.092,.026),c(G,L([[.068,0],[.093,.055],[.093,.133],[.088,.134],[.088,.056],[.064,.002]],24),Y,ee,.626,-.06),c(G,L([[.065,0],[.087,.052],[.087,q<0?.102:.081],[.001,q<0?.102:.081]],20),A,ee,.626,-.06),u(G,C,ee,.764,-.06,.098,.014);for(let pe=0;pe<38;pe++){let Ae=pe*2.399,k=.076-.015*(pe%4);c(G,i.sphere,pe%4?A:w,ee+Math.cos(Ae)*k,.626+(q<0?.102:.081)+Math.sin(Ae*4)*.005,-.06+Math.sin(Ae)*k,.011,.006,.007,.4,Ae,.31)}}let V=L([[.031,0],[.032,.005],[.044,.106],[.045,.108],[.045,.111],[.042,.112],[.041,.106],[.029,.007],[.001,.007]],28),ue=new Gt(.0416,.0372,.036,28,1,!0);function fe(q,ee,pe,Ae,k,qe){c(q,V,qe,ee,pe,Ae),c(q,ue,n,ee,pe+.057,Ae),k&&u(q,qe,ee,pe+.11+k*.004,Ae,.043,k*.008);for(let _e=0;_e<=k;_e++)u(q,R,ee,pe+.11+_e*.008,Ae,.045,.0037);k&&u(q,w,ee,pe+.112+k*.008,Ae,.041,.001)}fe(G,0,.091,.249,0,s);let $=l(G,new Gt(1,1,.0018,24),M(12021811,.32),0,.107,.249);$.scale.set(.029,1,.029);let J=[-1,1].map(q=>l(G,new Gt(.0025,.0018,1,8),M(8405527,.27),q*.016,.228,.247));J.forEach(q=>q.visible=!1);let Z=b(624,350,()=>{}),ae=Z.image.getContext("2d");function le(q){ae.fillStyle="#0b211e",ae.fillRect(0,0,624,350),ae.fillStyle="#fbebca",ae.textAlign="center",ae.font="bold 60px Georgia",ae.fillText("Espresso",312,79),ae.fillRect(242,179,140,6),ae.fillRect(267,105,90,64),ae.strokeStyle="#fbebca",ae.lineWidth=10,ae.beginPath(),ae.arc(359,134,22,-1.57,1.57),ae.stroke(),ae.fillStyle=q===1?"#ca994b":"#f6deb1",ae.fillRect(36,214,552,108),ae.fillStyle="#172321",ae.font="700 50px Arial",ae.fillText(["Servir","En cours\u2026","Pr\xEAt !"][q],312,285),Z.needsUpdate=!0}le(0),a(G,S(16777215,1.04,Z),0,.479,.278,.248,.14),y(G,"cafe",0,.359,.027,.598,.791,.641),y(T,"cafe",0,2.25,.677,1.937,.56,.052);let re=-1;function W(){re>=0||(re=0,le(1))}function X(q,ee){if(re<0)return;re+=q;let pe=re>.22&&re<1.88&&!ee;for(let Ae of J)Ae.visible=pe;$.position.y=ee||re>1.88?.204:.113+Math.min(.091,Math.max(0,re-.22)*.055),$.scale.x=$.scale.z=.029+.011*($.position.y-.107)/.097;for(let Ae of J)pe&&(Ae.scale.y=.255-$.position.y,Ae.position.y=.255-Ae.scale.y/2);re-q<1.88&&re>=1.88&&le(2),re>4.1&&(re=-1,le(0))}for(let q=0;q<3;q++){let ee=-.81+q*.152;o(T,n,ee,1.097,.369,.146,.15,.166),fe(T,ee,1.144,.372,[10,18,14][q],q===1?E:s),o(T,t,ee,1.169,.45,.144,.009,.009),N(T,ee,.42,.297,.3,1.024)}I(T,n,-.74,1.117,.603,.292,.19,.226,.025),I(T,d,-.74,1.211,.604,.289,.011,.223,.005),o(T,g,-.74,1.219,.603,.209,.006,.034);for(let q=0;q<4;q++)o(T,s,-.74,1.25+q*.006,.605,.183,.068,.003,.34-q*.19);u(T,w,-.484,1.088,.614,.062,.131),u(T,t,-.484,1.151,.614,.063,.008);for(let q=0;q<21;q++)o(T,e,-.484+Math.sin(7*q)*.044,1.164+Math.sin(q)*.027,.61+Math.cos(q*13)*.041,.009,.127,.002,0,.72*q,.17*Math.cos(7*q));let ne=L([[.001,0],[.042,.002],[.047,.015],[.047,.209],[.046,.222],[.04,.234],[.023,.248],[.018,.255],[.017,.296],[.001,.296]],24),j=new Gt(.0475,.0475,.132,28,1,!0,-Math.PI,2*Math.PI),ce=[["Vanille","#edcd84",9721627],["Noisette","#b5754b",5713689],["Caramel","#ac4426",7418133]];o(T,e,.527,1.051,.526,.588,.059,.272);for(let q of[-1,1])o(T,w,.527+q*.286,1.108,.526,.017,.108,.272);for(let[q,[ee,pe,Ae]]of ce.entries()){let k=r(.527+(q-1)*.164,1.082,.521,[.13,0,-.17][q],T),qe=b(768,320,_e=>{_e.fillStyle="#fff3d4",_e.fillRect(0,0,768,320),_e.fillStyle=pe,_e.fillRect(0,5,768,12),_e.fillRect(0,298,768,15),_e.fillStyle="#38201a",_e.textAlign="center",_e.font="bold 26px Georgia",_e.fillText("SIROP",384,52),_e.save(),_e.translate(384,121);let We=(ye,St,Ke,at,B,P=0)=>{_e.fillStyle=B,_e.beginPath(),_e.ellipse(ye,St,Ke,at,P,0,Math.PI*2),_e.fill()};if(q===0){We(11,7,9,83,"#432e22",1.03),We(4,17,7,77,"#8a502b",1.11);for(let ye=0;ye<6;ye++)_e.rotate(Math.PI/3),We(0,-29,13,28,"#ecba53"),We(0,-29,10,26,"#fffbea");We(0,0,16,15,"#cb7436")}else if(q===1){We(24,-22,54,23,"#536337",-.52),We(-37,-31,47,19,"#728948",.6);for(let ye of[-25,24])We(ye,13,34,37,"#79351e"),We(ye-4,9,27,34,"#ab5c2a"),We(ye-14,4,5,21,"#d49560",.16),We(ye,40,25,11,"#cc9e68")}else for(let ye=0;ye<3;ye++)_e.save(),_e.translate(ye===2?0:ye*64-31,ye===2?-24:24),_e.rotate(ye*.14-.08),_e.fillStyle="#9e481c",_e.fillRect(-28,-20,59,43),_e.fillStyle="#d77929",_e.fillRect(-28,-20,56,35),_e.fillStyle="#ffc15d",_e.fillRect(-28,-20,56,8),_e.restore();_e.restore(),_e.fillStyle="#391814",_e.font="bold 54px Georgia",_e.fillText(ee,384,235,220),_e.font="500 23px Code",_e.fillText("70 cl",384,278);for(let ye=0;ye<20;ye++)_e.fillRect(602+5*ye,168,ye%4+1,75);for(let ye=0;ye<12;ye++)_e.fillRect(63,41+ye*16,134-ye%4*11,5)});c(k,ne,M(Ae,.16,.11,{envMapIntensity:1.55}),0,0,0),c(k,j,M(16777215,.53,0,{map:qe}),0,.121,0),u(k,m,0,.288,0,.023,.042),u(k,t,0,.27,0,.0235,.005),u(k,R,0,.326,0,.008,.039),o(k,g,0,.349,.029,.022,.013,.087),o(k,g,0,.341,.068,.018,.02,.014),N(T,k.position.x,.521,.177,.177,1.082)}u(T,t,.527,1.123,.646,.006,.59,"x");let de=b(320,442,q=>{q.fillStyle="#e2b681",q.fillRect(0,0,320,442),q.fillStyle="#59311e";for(let ee of[11,422])q.fillRect(7,ee,306,4);q.fillStyle="#fbebca",q.fillRect(27,89,266,267),Lt(q,"jonction",39,109,242,137),q.fillStyle="#2e3529",q.font="bold 47px Georgia",q.fillText("Moka",63,307,198)}),ge=M(16777215,.65,0,{map:de});for(let q of[-1,1]){let ee=q<0?-.652:.568;o(T,e,ee,1.518,.262,.567,.028,.298),o(T,t,ee,1.514,.414,.567,.01,.006);for(let Ae of[-1,1])o(T,t,ee+Ae*.214,1.438,.164,.015,.138,.093);for(let Ae=0;Ae<3;Ae++){let k=ee+(Ae-1)*.157;q<0?(I(T,Ae===1?E:w,k,1.652,.27,.135,.235,.079,.011),a(T,ge,k,1.652,.311,.133,.228),o(T,e,k,1.777,.263,.14,.025,.014)):(u(T,Ae===2?E:n,k,1.636,.27,.063,.208),u(T,t,k,1.749,.27,.064,.019),u(T,w,k,1.767,.27,.019,.017)),N(T,k,.268,.261,.243,1.534)}let pe=r(2.435*q,0,-7.11,q*_);o(pe,e,0,.489,0,1.405,.862,.055),o(pe,n,0,.491,.03,1.32,.741,.01),o(pe,w,0,.937,0,1.457,.038,.078)}return{maj:X,servir:W}}function um(i,e,{bois:t,laiton:n,vert:s,feuille:r}){let{b:o,pl:a,print:l,std:c,verre:u,chrome:f,cible:h}=i,d=[["Belle Rade","regate","#174db2","#ffe383",2],["Tempo","musique","#6d187c","#fca130",5],["Pom\u2019 d\u2019or","pomme","#287145","#ffe685",2],["La Travers\xE9e","mouette","#115f7b","#f78d6a",3],["Terminus","tram","#cf3020","#ffcf4b",2],["Les Vendanges","vigne","#592142","#ffdd8e",5],["Minuit","horloge","#14265b","#e2c784",3],["Escalade","marmite","#9f2938","#ffe5a0",2],["Grand Bain","paquis","#07717f","#ffca7e",2],["Les Quais","jonction","#1c3763","#e4d59b",5],["Duo","poire","#337642","#ffdb5b",2],["Carouge","carouge","#9b3735","#ffe2ab",3],["Rivage","regate","#15479b","#ffca33",2],["Sonate","musique","#78247f","#f3aba3",3]],p=1536,x=[],g=l(p,p,w=>{let C=(E,I,L,N,H)=>{w.fillStyle=H,w.fillRect(E,I,L,N)},D=(E,I,L,N,H,U,z="BK")=>{w.font="bold "+N+"px "+z,w.fillStyle=H,w.fillText(E,I,L,U)},A=(E,I,L,N,H,U,z)=>{let G=w.createLinearGradient(E,I,E+L,I+N);["#889498","#d7dcd9","#a4a8aa","#efefe4","#a3acb0"].forEach((Q,Y)=>G.addColorStop(Y/4,Q)),w.save(),w.translate(E,I);for(let Q=0;Q<U;Q++)for(let Y=0;Y<H;Y++){let V=L/H,ue=N/U,fe=Y*V,$=Q*ue;w.beginPath(),w.roundRect(fe+2,$+2,V-4,ue-4,z?Math.min(V,ue)*.46:4),w.fillStyle=G,w.fill(),w.strokeStyle="#fcf8dd",w.lineWidth=1.5,w.stroke(),w.textAlign="center",D(["?","\u2605","\u2726","7","?"][z],fe+V*.5,$+ue*.75,ue*.65,"#536268",V*.7,"Arial")}w.restore()};d.forEach(([E,I,L,N,H],U)=>{let z=U>=9,G=z?300:512,Q=z?500:336,Y=z?(U-9)*G:U%3*G,V=z?1008:Math.floor(U/3)*Q;x.push([Y+3,V+3,G-6,Q-6]),w.save(),w.translate(Y,V),w.beginPath(),w.rect(0,0,G,Q),w.clip(),C(0,0,G,Q,L),w.save(),w.translate(G*.37,Q*.38);for(let $=0;$<23;$++)w.rotate(Math.PI*2/23),w.fillStyle="#ffedb624",w.beginPath(),w.moveTo(0,0),w.lineTo(620,0),w.lineTo(620,70),w.fill();w.restore(),w.strokeStyle=N,w.lineWidth=4,w.strokeRect(9,9,G-18,Q-18),w.textAlign="left",D("S\xC9RIE   "+(U+11)+"   /   CH",20,32,14,"white",140,"Arial"),w.save(),w.translate(20,99),w.rotate(-.048);let ue=U%3===0?"Georgia":"BK",fe=z?54:74;for(let[$,J]of[[4,"#1b1529"],[1,N],[-1,"#fff9d7"]])D(E,$,$,fe,J,G-(z?92:119),ue);w.restore(),w.fillStyle=N,w.beginPath(),w.arc(G-48,51,z?27:33,0,Math.PI*2),w.fill(),w.textAlign="center",D(H+".\u2013",G-48,65,41,"#201726",49),z?(Lt(w,I,21,119,258,150),A(22,282,256,131,U===11?2:3,2,U%5)):U%3===1?(Lt(w,I,274,114,213,136),A(23,110,239,146,3,3,U%5)):(Lt(w,I,21,113,210,141),A(247,110,242,146,U%2?3:2,U%2?3:2,U%5)),D(U%2?"3 SYMBOLES IDENTIQUES":"GRATTEZ LES CASES",G/2,Q-55,20,N,G-57,"Arial"),C(0,Q-41,G,41,"#faf6e9");for(let $=0;$<31;$++)C(14+$*3,Q-35,$%3+1,26,"#231929");D("SP\xC9CIMEN",G/2,Q-15,16,"#282420",G*.27,"Arial"),D("GE "+(20348+U*713),G-57,Q-15,16,"#1a1b1b",79,"Code"),w.restore()})}),m=[],v=[],S=[],M=c(16777215,.49,.055,{map:g,emissiveMap:g,emissive:16777215,emissiveIntensity:.097}),b=u.clone();b.opacity=.032,b.envMapIntensity=.55,b.roughness=.43;let y=.478;o(e,t,y,1.595,.763,.966,1.165,.14),o(e,s,y,1.513,.832,.931,1.004,.024);for(let w of[-1,1])o(e,n,y+w*.468,1.532,.857,.012,1.015,.072);let _=l(1024,144,w=>{w.fillStyle="#f8edd3",w.fillRect(0,0,1024,144),w.fillStyle="#58301c",w.font="bold 83px Georgia",w.textAlign="center",w.fillText("Billets \xE0 gratter",512,101,937)});a(e,c(16777215,.49,0,{map:_}),y,2.099,.836,.918,.115);function T(w,C,D,A,E){let[I,L,N,H]=x[w],U=m.length/3;o(e,r,C,D,.862,A,E,.029);for(let[z,G]of[[0,0],[1,0],[1,1],[0,1]])m.push(C+(z-.5)*A,D+(G-.5)*E,.878),v.push((I+z*N)/p,1-(L+(1-G)*H)/p);S.push(U,U+1,U+2,U,U+2,U+3),o(e,b,C,D,.882,A+.004,E+.005,.004),o(e,f,C,D-E*.5-.004,.88,.054,.005,.014)}for(let[w,C]of[0,.174,.348,.522,.812].entries()){let D=w===3,A=D?5:4,E=D?.265:.142,I=.919/A,L=1.055+C;o(e,n,y,L-.008,.86,.92,.01,.054);for(let N=0;N<A;N++){let H=y+(N-(A-1)/2)*I;T(D?9+N:[0,1,3,6,5,8,2,4,7,3,0,5,4,2,6,1][(w>3?3:w)*4+N],H,L+E*.5,I-.011,E),N&&o(e,s,H-I/2,L+E*.5,.859,.007,E+.024,.049)}}let R=new ct;R.setAttribute("position",new Xe(m,3)),R.setAttribute("uv",new Xe(v,2)),R.setIndex(S),R.computeVertexNormals(),e.add(new pt(R,M)),h(e,"billets",y,1.59,.866,.961,1.155,.052)}async function i3({print:i,std:e,scene:t}){let[n,s]=await Promise.all(["asphalte","regard"].map(async d=>{let p=new Image;return p.src=window.BKdata[d+".webp"],await p.decode(),p})),r=new Map,o=2048,a=[0,6,1,1,2,2,5,5,3,7,3,1,6,0,5,4,4,7,4,4],l=i(o,o,d=>{let p="#131d23",x="#fff6df",g="#d83125",m="#ffbc42",v="#13473f",S=(D,A,E,I,L)=>{d.fillStyle=L,d.fillRect(D,A,E,I)},M=(D,A,E,I,L,N,H="BK")=>{d.font="700 "+I+'px "'+H+'"',d.fillStyle=L,d.fillText(D,A,E,N)},b=(D,A,E)=>{d.strokeStyle=A,d.lineWidth=E,d.stroke(new Path2D(D))};function y(D,A,E,I,L,N,H){r.set(D,[A+2,E+2,I-4,L-4]),d.save(),d.translate(A,E),d.beginPath(),d.rect(0,0,I,L),d.clip(),S(0,0,I,L,N),H(I,L),d.restore()}function _(D,A){S(D,A,71,35,"white");for(let E=0;E<20;E++)S(D+5+E*3,A+3,E%3?1:2,25,p)}function T(D,A,E,I,L){let N=Math.min(D.width,D.height*I/L),H=N*L/I;d.drawImage(D,(D.width-N)/2,(D.height-H)*.37,N,H,A,E,I,L)}[["La Rive","Les Bains en hiver","paquis","#f5eee1",p],["Le Courrier du lac","La ville \xE0 v\xE9lo","tram","#f7f2e3","#193253"],["Le Matin Sport","La voile change de cap","regate","#ffeece","#a02919"],["TABLES","Les vendanges","vigne","#fae6b6","#77313e"],["MONO","L\u2019heure bleue","horloge",p,x],["\xC9CHOS","La sc\xE8ne locale","musique","#ee583d",p],["LIGNES","Apr\xE8s minuit",n,"#181619","#fdd83f"],["Studio","Rencontre  /  BK",s,"#e6b8bf",p],["week-end","Balades en ville","carouge","#f5e39e",v],["La Jonction","Entre deux eaux","jonction",v,x],["TRAJET","Dernier d\xE9part","tram","#ffc331","#132242"],["PLEIN AIR","Sur les quais","mouette","#116bb7",x]].forEach(([D,A,E,I,L],N)=>y("p"+N,2+N%6*340,2+Math.floor(N/6)*432,336,428,I,()=>{S(12,13,310,2,L);let H=N<3;if(M("N\xBA "+(24+N*3)+"     /     \xC9DITION ROMANDE",14,31,11,L,236,"Arial"),M(H?"3.50":"8.90",279,31,13,L,40,"Arial"),M(D,11,101,H?60:82,L,311,H||N===7?"Georgia":"BK"),H){S(12,111,312,4,L),M(A,13,156,36,p,307,"Georgia"),Lt(d,E,13,170,213,124);for(let z=0;z<4;z++)for(let G=0;G<(z?14:31);G++)S(z?12+(z-1)*77:235,(z?305:171)+G*7,(z?65:86)-G*37%15,G===0?5:3,"#222a30ce")}else typeof E=="string"?Lt(d,E,12,116,312,213):T(E,12,116,312,213),M(A,13,373,40,L,300,N%2?"Georgia":"BK"),M("CULTURE    /    REPORTAGE    /    AGENDA",15,406,10,L,224,"Arial");_(251,383);let U=d.createLinearGradient(0,0,336,0);for(let[z,G]of[[0,"#0006"],[.022,"#fff5"],[.06,"#0001"],[.68,"#fff0"],[.95,"#fff2"],[1,"#0004"]])U.addColorStop(z,G);S(0,0,336,428,U)})),["USB-C","\xC9COUTEURS","PRISE CH","POWER BANK","CARTE SIM","PILES AA","C\xC2BLE 2 M","MICRO SD"].forEach((D,A)=>y("m"+A,2+A*256,866,252,348,A===4?"#fa533b":A%3===0?p:"#f4f3e8",()=>{let E=A===4||A%3===0?x:p,I=[m,g,"#299ca9","#ffc141"][A%4];if(S(0,0,252,12,I),S(104,23,44,7,"#19191c"),M(D,16,85,47,E,222),M(["60 W","ST\xC9R\xC9O","EU  /  CH","5000 mAh","PREPAID","4 \xD7 1.5 V","FAST","64 GB"][A],19,115,20,E,196,"Arial"),A===0||A===6){for(let L=0;L<4;L++)b("M174 165 C16 100 19 307 150 268 C222 247 186 172 149 161 L97 142","#d4d7d2",6),d.translate(2,4);S(64,126,37,29,"#aaa"),S(43,132,22,17,"white"),S(161,134,25,32,"#eee")}else if(A===1)for(let L of[74,164])S(L,165,18,77,p),d.beginPath(),d.ellipse(L+7,168,26,34,.5,0,7),d.fill(),b("M"+(L+9)+" 231q-7 51 "+(126-L)+" 62",p,4);else if(A===4||A===7){S(66,145,118,129,A===4?x:p),S(85,191,78,59,m);for(let L=0;L<4;L++)S(84,193+L*16,80,2,"#966923");S(126,190,2,58,"#966923")}else{for(let L=0;L<(A===5?4:1);L++){let N=A===5?51+L*38:70;S(N,144,A===5?31:115,133,A===2?"#c2cac8":"#373e43"),S(N,144,A===5?31:115,19,A===5?m:"#727e83")}if(A===2)for(let L=0;L<3;L++)S(85+L*33,L===1?184:218,13,15,p);A===3&&M("\u2022\u2022\u2022\u2022",92,195,22,"white",70,"Arial")}S(0,310,252,38,I),M("accessoires",13,337,19,p,140,"Arial"),_(175,312)})),["PRESSE","MOBILE","CHOCOLATS","SOUVENIRS"].forEach((D,A)=>y(D,2+A%3*680,1572+Math.floor(A/3)*152,676,148,[v,"#263554","#74272a",v][A],()=>{S(13,11,650,2,"#fff8"),S(13,134,650,2,"#fff8"),d.textAlign="center",M(D,338,111,106,x,599,"BK")}));for(let D=0;D<4;D++)y("prix"+D,2,1402+D*40,734,38,"#2c3032",()=>{for(let A=0;A<5;A++){let E=a[D*5+A],I=20+A*147;S(I,1,106,36,x),M(["9.90","12.\u2013","6.50","24.\u2013","4.90","5.50","14.\u2013","18.\u2013"][E],I+34,30,31,p,65),M("CHF",I+5,28,12,p,26,"Arial");for(let L=0;L<11;L++)S(I+5+L*2.35,7,L%3?1:2,9,p)}});y("abo",3,1878,1240,166,"#e7e2cc",()=>{M("CARTES PR\xC9PAY\xC9ES     \u2022     RECHARGES",46,113,89,p,1160)})}),c=e(16777215,.52,.025,{map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.235,envMapIntensity:.35}),u=new Map;function f(d,p,x,g,m,v,S,M=0,b=0){let[y,_,T,R]=r.get(p),w=new Ze().makeRotationFromEuler(new sn(M,0,b)).setPosition(x,g,m);d.updateWorldMatrix(!0,!1),w.premultiply(d.matrixWorld);let C=Math.floor(w.elements[12]/1.8);u.has(C)||u.set(C,{p:[],uv:[],i:[]});let{p:D,uv:A,i:E}=u.get(C),I=D.length/3;for(let[L,N]of[[0,0],[1,0],[1,1],[0,1]]){let H=new O((L-.5)*v,(N-.5)*S,0).applyMatrix4(w);D.push(H.x,H.y,H.z),A.push((y+L*T)/o,1-(_+(1-N)*R)/o)}E.push(I,I+1,I+2,I,I+2,I+3)}function h(){for(let{p:d,uv:p,i:x}of u.values()){let g=new ct;g.setAttribute("position",new Xe(d,3)),g.setAttribute("uv",new Xe(p,2)),g.setIndex(x),g.computeVertexNormals(),t.add(new pt(g,c))}}return{plaque:f,finir:h,articles:a}}function s3({std:i,print:e}){let t=3819,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=e(512,512,r=>{r.fillStyle="#bd8151",r.fillRect(0,0,512,512);for(let o=0;o<2250;o++){let a=n()*523-5,l=n()*615-100;r.beginPath(),r.moveTo(a,l),r.bezierCurveTo(a-3,l+22,a+5,l+69,a+1,l+137),r.lineWidth=.25+n()**4*3,r.strokeStyle=n()>.4?"#62341125":"#ffce8f55",r.stroke()}for(let o=0;o<8;o++)r.fillStyle=o%3===0?"#47230c26":"#ffc97918",r.fillRect(o*64,0,64,512),r.fillStyle="#794220ab",r.fillRect(o*64,0,1.3,512)});return i(16777215,.61,.04,{map:s,bumpMap:s,bumpScale:.0018,envMapIntensity:.35})}async function fm(i,e){let{groupe:t,b:n,pl:s,serie:r,tube:o,metal:a,acier:l,chrome:c,alum:u,blanc:f,black:h,joint:d,verre:p,ombre:x,lit:g,std:m,print:v,scene:S}=i,{plaque:M,finir:b,articles:y}=await i3(i),_=s3(i),T=m(14200688,.37,.62),R=m(1327159,.41,.13),w=m(15590087,.8),C=m(6890786,.49),D=g(16770747,1.13),A=Math.PI/2;function E(Y,V,ue,fe,$,J){n(Y,_,0,V,J,fe,$,.064),n(Y,T,0,V,J+.035,fe-.026,$-.019,.007),M(Y,ue,0,V,J+.04,fe-.038,$-.028)}for(let Y of[-1,1]){let V=t(Y*1.85,0,-2.588);n(V,_,0,.661,.02,.846,1.134,.043),n(V,d,0,.126,.153,.844,.062,.309);for(let fe of[-1,1])n(V,_,fe*.408,.65,.146,.032,1.119,.292),n(V,T,fe*.408,.65,.294,.034,1.117,.005),n(V,_,fe*.412,1.239,.146,.022,.172,.291);if(E(V,1.272,Y<0?"PRESSE":"MOBILE",.85,.19,.272),n(V,a,0,1.34,.12,.799,.018,.235),n(V,D,0,1.175,.255,.764,.005,.03),Y<0)for(let fe=0;fe<4;fe++){let $=.161+fe*.246;n(V,R,0,$,.166,.79,.012,.25);for(let J=0;J<3;J++){let Z=(J-1)*.251+.004*Math.sin(fe+J),ae=fe===3?.257:.236,le=fe===3?-.24:-.208,re=t(Z,$+ae*.5+.005,.238-.004*((fe+2*J)%3),0,V);re.rotation.x=le,re.rotation.z=.019*Math.sin(fe*24+J*2),n(re,w,0,0,-.013,.228,ae,.036);for(let W=1;W<=2;W++)n(re,f,-.004*W,.003*W,-.038-.006*W,.225,ae,.005);M(re,"p"+(fe*3+J),0,0,.0056,.228,ae),n(re,l,-.114,0,-.013,.001,ae,.035)}n(V,R,0,$+.012,.284,.789,.033,.02),o(V,T,0,$+.05,.279,.005,.811,"x");for(let J=-1;J<=1;J+=2)o(V,T,J*.126,$+.029,.279,.004,.045);s(V,x,0,$+.009,.205,.994,.251,-A)}else{let fe=v(512,512,$=>{$.fillStyle="#313538",$.fillRect(0,0,512,512);for(let J=0;J<32;J++)for(let Z=0;Z<32;Z++)$.fillStyle="#151719",$.beginPath(),$.arc(8+Z*16,8+J*16,2.1,0,7),$.fill()});s(V,m(16777215,.66,.2,{map:fe}),0,.658,.043,.782,1.013);for(let $=0;$<4;$++){let J=1.108-$*.223;for(let Z=0;Z<5;Z++){let ae=(Z-2)*.15,le=y[$*5+Z],re=le%3===0?d:le===4?C:f;o(V,c,ae,J,.164,.0038,.255,"z"),o(V,c,ae,J+.006,.288,.0038,.016);let W=1+($*13+Z*7)%3;for(let X=0;X<W;X++){let ne=.245-X*.048;n(V,re,ae,J-.077,ne-.015,.117,.17,.029),M(V,"m"+le,ae,J-.077,ne+8e-4,.117,.17),!X&&le!==4&&n(V,p,ae,J-.094,ne+.004,.104,.093,.007)}}n(V,l,0,J+.037,.243,.786,.034,.03),M(V,"prix"+$,0,J+.037,.259,.754,.033)}n(V,d,0,.208,.18,.784,.094,.191),M(V,"abo",0,.208,.277,.764,.084)}for(let fe of[-1,1])n(V,_,fe*.424,.636,-.013,.018,1.086,.072);let ue=t(Y*1.85,0,-3.48,-Y*A);n(ue,_,0,1.114,.412,1.73,.039,.014),n(ue,T,0,1.131,.434,1.734,.005,.009),n(ue,T,.33,.859,.444,.589,.112,.014),M(ue,Y>0?"SOUVENIRS":"CHOCOLATS",.33,.859,.452,.572,.098);for(let fe of[-1,1])n(ue,_,fe*.857,.629,.423,.026,1.11,.025)}let I=t(5.72,0,-4.63,-A);for(let Y of[.12,.78,2.53])n(I,_,0,Y,.912,5.878,.053,.019),n(I,T,0,Y-.025,.923,5.878,.006,.003);for(let Y of[-2.88,-.96,.96,2.88])n(I,_,Y,1.32,.743,.058,2.47,.081);for(let Y=0;Y<48;Y++){let V=(Y-23.5)*.053;n(e,_,V,.504,.462,.049,.743,.014)}for(let Y of[.143,.857])n(e,T,0,Y,.477,2.56,.014,.017);o(e,T,0,.21,.507,.015,2.508,"x");for(let Y of[-1.22,-.41,.41,1.22])o(e,T,Y,.21,.48,.012,.058,"z");for(let Y of[-1,1]){let V=t(2.337*Y,0,0,Y*A,e);n(V,_,0,.5,0,.788,.794,.015),n(V,T,0,.89,.009,.809,.014,.011)}let L={bois:_,laiton:T,vert:R,feuille:w},N=cm(i,L),H=t(3.53,0,-8.51);um(i,H,L),n(H,_,0,2.659,.77,2.017,.09,.037),n(H,T,0,2.61,.775,2.013,.009,.037);let U=t(1.335,1.036,.319,-.13,e);n(U,R,0,.022,0,.226,.018,.226);for(let Y of[-1,1])n(U,T,Y*.108,.039,0,.006,.036,.224);n(U,w,-.006,.044,0,.164,.027,.206);let z=v(256,320,Y=>{Y.fillStyle="#fffae8",Y.fillRect(0,0,256,320),Y.fillStyle="#b72919",Y.font="700 31px BK",Y.fillText("GRILLE   /   01",14,36);for(let V=0;V<10;V++)for(let ue=0;ue<8;ue++)Y.strokeStyle="#c13b23",Y.strokeRect(14+ue*29,52+V*24,21,19),Y.font="13px Arial",Y.fillText(String(V*8+ue+1),17+ue*29,67+V*24)});s(U,m(16777215,.79,0,{map:z}),-.006,.058,0,.164,.206,-A),o(U,h,.09,.037,-.004,.006,.142,"z"),o(U,T,.09,.037,.071,.005,.014,"z");let G=v(384,384,Y=>{Y.fillStyle="#fffae7",Y.fillRect(0,0,384,384),Y.translate(192,192);for(let ue=0;ue<60;ue++)Y.fillStyle="#182328",Y.fillRect(ue%5?-2:-5,-174,ue%5?4:10,ue%5?12:34),Y.rotate(Math.PI/30);let V=new Intl.DateTimeFormat("fr-CH",{timeZone:"Europe/Zurich",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).match(/\d+/g).map(Number);for(let[ue,fe,$,J]of[[(V[0]+V[1]/60)/12,16,104,"#172024"],[V[1]/60,9,147,"#172024"],[.68,4,125,"#ab231a"]])Y.save(),Y.rotate(ue*Math.PI*2),Y.fillStyle=J,Y.fillRect(-fe/2,-$,fe,$+25),Y.restore();Y.beginPath(),Y.arc(0,0,11,0,7),Y.fill()});o(H,a,0,3.142,-.04,.264,.163,"z"),o(H,T,0,3.142,.053,.254,.034,"z");let Q=new cs(.238,48);return r(H,Q,g(16777215,.82,G),0,3.142,.072),b(),N}var si=Math.PI,Tn=si/2;function dm(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function r3(){let i=matchMedia("(pointer:coarse)").matches?1536:2048,e=Vt(i,i),t=e.getContext("2d"),n=i/8,s={},r=dm(194),o="#fffcf0",a="#141f34",l="#ecc47d",c="#d61629",u=(A,E,I)=>{f(A-I/2,E-I/2,I,I,c),f(A-I*.34,E-I*.1,I*.68,I*.2,o),f(A-I*.1,E-I*.34,I*.2,I*.68,o)},f=(A,E,I,L,N)=>{t.fillStyle=N,t.fillRect(A,E,I,L)},h=(A,E,I,L,N,H=0)=>{t.fillStyle=N,t.beginPath(),t.ellipse(A,E,I,L,H,0,si*2),t.fill()},d=(A,...E)=>{t.fillStyle=A,t.beginPath();for(let I=0;I<E.length;I+=2)t.lineTo(E[I],E[I+1]);t.fill()};function p(A,E,I,L=o,N='700 "BK"',H=224,U=128){t.fillStyle=L,t.textAlign="center",t.textBaseline="middle",t.font=N.replace(" "," "+I+"px "),t.fillText(A,U,E,H)}function x(A,E,I,L,...N){let H=t.createLinearGradient(A,E,A+I,E+L);return N.forEach((U,z)=>H.addColorStop(z/(N.length-1),U)),H}let g=0;function m(A,E,I){let L=g%8*n,N=Math.floor(g/8)*n,H=n/268;t.save(),t.beginPath(),t.rect(L,N,n,n),t.clip(),t.translate(L+6*H,N+6*H),t.scale(H,H),f(-6,-6,268,268,E),I&&I(),t.restore(),s[A]=[(L+6*H)/i,1-(N+262*H)/i,256*H/i,256*H/i],g++}m("uni","#fff"),m("tablette","#36373a",()=>{f(-6,-6,268,268,x(0,0,0,256,"#121215","#202023","#292a2c","#353639"))});function v(A,E,I,L,N="100 g"){m("dos"+A,E,()=>{t.translate(0,256),t.rotate(-Tn),f(0,11,256,5,L),f(0,240,256,5,L),p(I,99,81,L,'700 "BK"',156,94),p(N,174,39,L,"700 Arial",154,95),f(192,28,51,200,o);for(let H=196;H<240;H+=3)f(H,42,1+H%2,160,"#292929")})}function S(){for(let A=0;A<2;A++){let E=A?243:1;f(0,E,256,12,"#25092622");for(let I=0;I<256;I+=4)f(I,E,1.3,12,"#fffa");for(let I=0;I<32;I++){let L=r()*256;d(r()<.5?"#fffeef27":"#24091c2a",L,E+6,L+6,E+6,L+17*r()-8,E+(A?-1:1)*r()*55)}}f(0,0,256,256,x(0,0,256,0,"#0003","#fff4","#fff0","#fff0","#fff0","#fff1","#fff0","#fff2","#0004"))}function M(A,E,I){t.save(),t.translate(0,A),d(E,-5,0,29,-26,76,-14,116,-43,139,-48,157,-63,180,-39,188,-43,238,-12,263,-18,270,5,-4,5),d(I,86,-21,116,-43,139,-48,157,-63,180,-39,188,-43,223,-19,187,-37,188,-31,163,-40,173,-19,162,-26,149,-51,149,-32,145,-42,124,-25,132,-39),d(I,-4,3,29,-26,76,-14,35,-18,41,-14,25,-21),t.restore()}function b(A,E,I,L){t.save(),t.translate(A,E),t.rotate(L),t.scale(I,I),f(0,0,57,38,"#331510"),f(0,0,57,31,"#632d18"),d("#bf8151",0,0,57,0,51,5,6,5,6,25,0,31),f(6,5,45,20,x(0,0,13,35,"#b67349","#5b2416")),t.restore()}let y=[["#194c83","Mouette","LAIT SUISSE","mouette"],["#512039","Satigny","RAISINS & NOISETTES","vigne"],["#153c36","JONCTION","MENTHE NOIRE","jonction"],["#901f24","L\u2019Escalade","NOIR 72 %","marmite"],["#f4deb2","LIGNE 12","PRALIN\xC9 CROQUANT","tram"],["#312242","Les P\xE2quis","FLEUR DE SEL","paquis"],["#d28932","MONT-S\xC8VE","BILLET D\u2019OR"]];y.forEach(([A,E,I,L],N)=>m("choc"+N,A,()=>{if(L){let U=N===4?"#a42219":o,z=N===4?a:l,G=N===0||N===4;Lt(t,L,G?-4:7,G?9:67,G?264:242,G?111:105);for(let Q of[5,10])t.strokeStyle=z,t.lineWidth=Q===5?2:1,t.strokeRect(Q,Q,256-2*Q,256-2*Q);N===2?(f(10,11,236,48,"#d7e99d"),p(E,34,32,"#133b30","900 Arial",211)):p(E,G?149:37,N===4?44:38,U,N===4?"900 Arial":"700 Georgia",215),f(35,179,186,1,z),p(I,194,20,U,'700 "BK"',211),p("CHOCOLAT SUISSE    \u2022    100 g",217,12,z,"700 Arial",207),f(0,0,256,256,x(0,0,256,0,"#0004","#fff2","#fff0","#fff0","#fff1","#fff0","#0003"));return}N===6&&f(-6,-6,268,268,x(0,0,290,50,"#723909","#ffc559","#ffeda4","#eca23c","#fff0a7","#a66720"));let H=N===6?"#50240c":o;for(let U of[6,10])t.strokeStyle=N===6?"#7b430e":l,t.lineWidth=U===6?2:1,t.strokeRect(U,U,256-2*U,256-2*U);u(128,24,28),p("MONT-S\xC8VE",58,36,H,"700 Georgia"),p("C H O C O L A T   S U I S S E",78,11,H,"700 Arial"),M(157,N===6?"#8a4817":l,o),f(0,159,256,43,N===6?"#5c240b":"#12060866"),b(58,162,1.22,-.13),b(133,155,1.05,.24),b(100,164,1.15,.06),p(I,218,23,H),p("GEN\xC8VE     \u2022     100 g",237,11,H,"600 Arial"),f(0,0,256,256,x(0,0,256,0,"#0004","#fff4","#fff0","#fff0","#fff1","#fff0","#0003"))})),y.forEach(([A,E],I)=>v("choc"+I,A,E,I===4?a:o));function _(A,E,I){f(-6,-6,268,268,x(0,0,0,212,A,"#ffebc5")),h(178,114,37,37,"#fff2c4"),M(167,E,o);for(let L=-4;L<256;L+=8){let N=7+r()*20;f(L,181-N,8,N,a),L%40===4&&d(a,L-1,182-N,L+4,170-N,L+9,182-N)}f(-4,180,264,80,I);for(let L=0;L<74;L++)f(r()*256,180+76*r(),3+r()*25,r()*2.2,"#fff6");t.fillStyle=o,t.beginPath(),t.moveTo(92,185),t.quadraticCurveTo(95,49,68,71),t.bezierCurveTo(84,46,99,66,95,185),t.fill(),h(93,185,18,3,o),d(a,150,212,190,212,182,217,157,217),d(o,158,210,174,183,174,210),d(o,176,187,185,210,176,210)}m("jour",o,()=>{_("#387ab4","#8098af","#255e8f"),p("GEN\xC8VE",34,48,o,"700 Arial"),p("L E   J E T   D \u2019 E A U",61,12,o,"600 Arial"),t.strokeStyle=o,t.lineWidth=12,t.strokeRect(0,0,256,256)}),[["paquis","LES P\xC2QUIS","LES BAINS   \u2022   \xC0 L\u2019AUBE","#592f49"],["regate","La Rade","R\xC9GATE SUR LE L\xC9MAN","#1a3761"],["carouge","Carouge","LES FA\xC7ADES SARDES","#8f3426"],["jonction","LA JONCTION","RH\xD4NE    /    ARVE","#193d3b"]].forEach(([A,E,I,L],N)=>m("carte"+N,L,()=>{p(E,39,42,o,N===1||N===2?"700 Georgia":"900 Arial",222),Lt(t,A,11,68,234,130),p(I,216,17,o,'700 "BK"',211),t.strokeStyle="#ffedbd",t.lineWidth=7,t.strokeRect(4,4,248,248)})),[["#d83129","PAPRIKA"],["#f5b329","SEL DES ALPES"],["#0a8a82","CR\xC8ME & HERBES"],["#533961","TRUFFE"]].forEach(([A,E],I)=>m("sel"+I,A,()=>{if(I>1){let L=I===2;f(0,12,256,232,L?"#e1ead5":"#3e2844");let N=L?"#124b42":"#fbda8d";if(p(L?"Pleine Terre":"TRUFFE",43,L?34:42,N,L?"700 Georgia":"900 Arial",213),p(L?"PLAINPALAIS":"CROUSTILLES",72,18,N,"700 Arial"),L)for(let H=-4;H<=4;H++)t.save(),t.translate(130,202),t.rotate(H*.19),d(H%2?"#497c49":"#7ca558",-5,0,-13,-73,-6,-58,-13,-91,-7,-82,0,-127,8,-92,14,-99,8,-63,16,-75,5,0),f(-2,-95,4,95,"#f6edd0"),t.restore();else for(let H=0;H<3;H++){let U=75+H*52,z=152+H%2*14;h(U,z+5,50,45,"#26171d"),h(U,z,49,42,"#dbc19b");for(let G=-4;G<=4;G++)t.strokeStyle="#553829",t.lineWidth=5,t.beginPath(),t.moveTo(U-32,z+4*G),t.quadraticCurveTo(U+G*8,z-51+11*G,U+33,z+6*G),t.stroke()}f(9,203,238,32,N),p(L?"CHIPS DE CARDON":"SEL & POIVRE",219,21,L?o:a),S();return}for(let L=0;L<17;L++){let N=L*2*si/17;d("#fff2",127,91,127+Math.cos(N)*212,91+Math.sin(N)*212,127+Math.cos(N+.13)*212,91+Math.sin(N+.13)*212)}h(127,81,91,46,"#922015",-.11),h(127,78,91,45,"#ffea99",-.11),t.save(),t.translate(124,76),t.rotate(-.11),p("CRAC",2,68,a,"900 Arial",185,0),t.restore();for(let L=0;L<5;L++){t.save(),t.translate(55+L*37,169+12*Math.sin(L*3)),t.rotate(-.7+r()*1.8),h(1,5,49,24,"#57140177"),h(0,1,49,23,"#b56218"),h(0,-3,49,23,x(0,-24,0,42,"#e28d22","#fff5a2","#f9b72a","#c76c22"));for(let N=0;N<20;N++)h(74*r()-37,28*r()-18,1,1,"#79230288");t.restore()}f(22,208,212,27,a),p(E,220,21),S()})),[["#ed5478","FRAISE"],["#1593c2","TROPICAL"],["#dda40b","AGRUMES"],["#8e51ab","CASSIS"]].forEach(([A,E],I)=>m("mix"+I,A,()=>{for(let N=0;N<48;N++)h(r()*256,r()*256,r()*14,8,"#fffbdd35");h(127,155,98,63,"#89204799");for(let N=0;N<27;N++){let H=N*2.7,U=Math.sqrt(N/27),z=129+U*88*Math.cos(H),G=158+U*48*Math.sin(H),Q=["#9bd42b","#ffbe22","#d71d48","#fd6319","#ffe789"][N%5];h(z,G+3,17,17,"#46002088"),h(z,G,17,17,Q),h(z-2,G-2,7,6,"#7c260fbb"),h(z-7,G-10,6,2,"#fffa",-.49)}let L=["Loops","Plouf !","Zeste","Nocturne"][I];(I===1||I===3)&&(Lt(t,I===1?"mouette":"musique",15,80,226,104),f(4,177,248,27,I===1?"#004469":"#35153f"),p(I===1?"RIVE \xC0 RIVE":"F\xCATE DE LA MUSIQUE",190,17,o,"700 Arial")),p(L,60,55,"#66152a","900 Arial"),p(L,55,55,o,I===3?"700 Georgia":"900 Arial"),p(E,222,21),S()}));let C=[["#cc4e20","Beurre"],["#273762","Cacao"],["#8f3442","Rissoles"],["#44785a","Galettes"]];C.forEach(([A,E],I)=>m("sable"+I,A,()=>{if(I===2||I===3){f(0,10,256,193,"#fff2cd"),p(I===2?"Rissoles":"LES GALETTES",47,40,A,I===2?"700 Georgia":"900 Arial",227),p(I===2?"POIRE MARLIOZ":"DU MANDEMENT",80,22,a),Lt(t,I===2?"poire":"vigne",0,95,256,106),p(I===2?"P\xC2TE FEUILLET\xC9E":"AUX RAISINS",224,20,o);return}f(11,10,234,236,"#fff8df"),f(14,13,228,230,A),p("Les Sabl\xE9s",45,42,o,"700 Georgia"),p("DE CAROUGE",74,19,l,"600 Arial");for(let L=0;L<3;L++){let N=L*49+71,H=L===1?173:144;h(N,H+7,53,43,"#5d1809"),h(N,H,53,43,"#e99935"),h(N,H-2,49,40,"#ffcf76");for(let U=0;U<27;U++)h(N-32+64*r(),H+54*r()-29,2+r()*4,3,"#673528")}p(E,228,19)})),v("sable0","#fff8df","Sabl\xE9s",a,"Carouge"),s.dossable1=s.dossable0;for(let A of[2,3])v("sable"+A,...C[A],o,A===2?"Marlioz":"Satigny");for(let A=0;A<3;A++)m("mug"+A,[o,c,a][A],()=>{for(let E of[64,192])t.save(),t.translate(E,0),t.scale(.43,1),t.translate(-128,0),A===0&&(Lt(t,"tram",15,39,226,116),p("CAROUGE",184,33,a,"900 Arial")),A===1&&(f(39,94,178,51,o),f(102,34,52,171,o)),A===2&&(Lt(t,"regate",0,34,256,129),p("LA RADE",195,32,o,"700 Georgia")),t.restore()});for(let A=0;A<3;A++)m("heure"+A,[a,"#ecdfc3","#b50e25"][A],()=>{let E=A===1?a:o;t.save(),t.translate(128,128);for(let I=0;I<60;I++){let L=I%5?2:7;f(-L/2,-117,L,L*2.5,E),t.rotate(si/30)}t.restore(),p("L\xC9MAN",77,16,E,"700 Georgia"),p("GEN\xC8VE",90,9,E,"500 Arial");for(let[I,L,N]of[[A===2?0:-si/3,10,61],[A===2?0:si/3,6,96],[A===2?0:si*.78,3,103]])t.save(),t.translate(128,128),t.rotate(I),f(-L*.5,-N,L,N+12,L===3?l:E),t.restore();h(128,128,8,8,l)});m("ecrin","#17171a",()=>{p("L \xC9 M A N",93,67,l,"700 Georgia"),p("G E N \xC8 V E",180,49,l,"700 Arial",124)}),m("bracelet","#232126",()=>{for(let A=0;A<8;A++){f(0,A*32,256,30,x(0,A*32,0,30,"#444","#fff","#878c91","#b5babc","#4e5154"));for(let E of[63,193])f(E,A*32,4,30,"#393840")}}),m("ajours","#33343a",()=>{for(let A=0;A<4;A++)for(let E=0;E<8;E++)f(24+64*A,8+32*E,16,16,"#111015")});for(let A=0;A<2;A++)m("pellicule"+A,A?c:"#1f292f",()=>{A?(Lt(t,"paquis",0,0,256,112),p("P\xC2QUIS",143,39),f(0,168,256,51,"#ffc450"),p("COLOR 400",194,40,a)):(p("36",60,87,"#ffd966"),p("VIEILLE-VILLE",123,37),f(0,153,256,60,"#fbedd1"),p("NOIR & BLANC",183,37,a)),p("135  \u2022  36",237,21)});for(let A=0;A<3;A++)m("guide"+A,["#244747","#773350","#31466a"][A],()=>{if(A!==0){let I=A===2;f(10,10,236,236,I?"#ffdda0":"#b52931"),p(I?"MUSIQUE":"1602",46,52,I?a:o,I?"900 Arial":"700 Georgia",224),Lt(t,I?"musique":"marmite",11,77,234,97),p(I?"AUX BASTIONS":"L\u2019ESCALADE",192,25,I?a:o,"700 Arial",218),p(I?"PROGRAMME    /    JUIN":"HISTOIRE & TRADITIONS",215,14,I?a:l);return}let E=["#98c2ae","#f5b690","#f5d276"][A];f(0,94,256,166,E);for(let I=0;I<90;I++){let L=r()*256,N=94+r()*162;t.save(),t.translate(L,N),t.rotate((r()-.5)*.8),f(-8,0,r()*30,1+r()*3,"#fff9"),t.restore()}d("#3185bc",0,121,147,157,254,141,265,231,141,195,0,140),d(o,154,179,161,146,183,170),d(o,145,176,154,153,149,180),p("EAUX-VIVES",48,45,o,"700 Arial",181,100),p("PLAN DU QUARTIER",77,16,o,"700 Arial",142,88),u(225,29,44)});for(let[A,E,I,L]of[[0,"horloge","JARDIN ANGLAIS","#205e4a"],[1,"musique","BASTIONS","#fff1bd"]])m("fer"+A,L,()=>{let N=A?"#572449":o;for(let H=0;H<4;H++)f(0,12+H*74,256,3,"#edba5655");for(let H of[64,192])Lt(t,E,H-62,33,124,119),p(I,181,24,N,"900 Arial",107,H),p(A?"CACAO":"SABL\xC9S",212,19,N,"700 Georgia",85,H)});if(m("marmite","#4a2017",()=>{f(0,0,256,256,x(0,0,0,256,"#331715","#9a5938","#4b2014","#281510"));for(let A=0;A<4;A++){let E=A*64+32;f(E-5,0,10,256,A%2?"#f0af25":"#bd2422"),f(E-6,0,1,256,l),f(E+5,0,1,256,l)}for(let A of[64,192])d(l,A-24,68,A+24,68,A+24,135,A,167,A-24,135),d("#b72218",A,73,A+22,73,A+22,132,A,162),p("1602",112,52,a,"700 Georgia",38,A)}),[["CHIPS 150 g","3.90"],["ANNEAUX","2.50"],["TABLETTE","4.80"],["BISCUITS","5.20"],["CARTE","1.50"],["MUG","9.90"],["MONTRE","29.90"],["FILM 36","12.50"],["GUIDE","7.50"],["MARMITE","12.90"]].forEach(([A,E],I)=>m("prix"+I,[2,7,9].includes(I)?"#ffdc86":"#fbf8de",()=>{t.scale(1,2.7),p(A,19,18,a,"700 Arial",112,61),p("CHF",20,16,a,"700 Arial",47,151);for(let L=9;L<110;L+=4)f(L,38,1+r()*2,36,a);p(E,55,47,a,'700 "BK"',128,182),f(0,86,256,4,"#c4c0ac")})),g>64)throw Error("Planche des rayons pleine");return{map:$t(e,{aniso:4}),rects:s}}var Ft=(i,e,t,n,s=0,r=0,o=0)=>new Ze().makeRotationFromEuler(new sn(s,r,o,"YXZ")).setPosition(e,t,n).premultiply(i);function o3(i){let e=new kt,t=new en,n=new Gt(.5,.46,1,18,1,!0,-Tn),s=new Gt(.45,.4,1,18,1,!0),r=s.attributes.normal,o=s.index.array;for(let y=0;y<r.array.length;y++)r.array[y]*=-1;for(let y=0;y<o.length;y+=3)[o[y],o[y+2]]=[o[y+2],o[y]];let a=new Di(.45,.5,18),l=new cs(.5,18),c=new an(.026,.006,6,10,si*1.04),u=new Di(.414,.5,20),f=new Gt(.5,.5,1,20),h=new cn([[.001,0],[.049,0],[.075,.029],[.08,.063],[.071,.102],[.08,.113],[.077,.119],[.069,.117],[.049,.101],[.001,.095]].map(y=>new Te(...y)),24,-Tn);for(let y=0;y<h.attributes.uv.count;y++)h.attributes.uv.setY(y,h.attributes.position.getY(y)/.119);let d=new Ni(.5,9,6),p=new cn([[0,-.52],[.115,-.34],[.42,.12],[.45,.32],[.36,.44],[0,.49]].map(y=>new Te(...y)),9),x=new an(.022,.005,5,8,si),g=new Gt(.5,.5,1,12,1,!0,-Tn),m=new en(1,1,4,4),v=m.attributes.position;for(let y=0;y<v.count;y++){let _=v.getX(y),T=v.getY(y),R=1-4*T*T,w=(1-4*_*_)*R*(.523+.044*Math.sin((_+T)*26));v.setXYZ(y,_*(1-.09*R),T-.043*_*_,w)}m.computeVertexNormals();let S=new Map,M=y=>(S.has(y)||S.set(y,new it(y)),S.get(y));function b(){let y=[],_=[],T=[],R=[],w=[],C=new O,D=new O;function A(I,L,N,H,U,z="uni",G=16777215,Q=.84){let Y=y.length/3,V=I.attributes,ue=M(G),fe=i[z],$=I===e&&i["dos"+z];for(let J=0;J<V.position.count;J++){C.fromBufferAttribute(V.position,J);let Z=Q+(1-Q)*(C.y+.5),ae=V.uv.getX(J),le=V.uv.getY(J),[re,W,X,ne]=$&&J<8?$:fe;I===e&&z!=="uni"&&(J<8?$||(ae=J<4?.97-ae*.015:.015+ae*.015):J<12?le=.984-le*.115:J<16&&(le=.125-le*.11)),R.push(re+X*ae,W+ne*le),C.set(C.x*N,C.y*H,C.z*U).applyMatrix4(L),y.push(C.x,C.y,C.z),D.fromBufferAttribute(V.normal,J),D.set(D.x/N,D.y/H,D.z/U).transformDirection(L),_.push(D.x,D.y,D.z),T.push(ue.r*Z,ue.g*Z,ue.b*Z)}for(let J of I.index.array)w.push(Y+J)}function E(I,L){let N=new ct;for(let[U,z]of[["position",y],["normal",_],["uv",R],["color",T]])N.setAttribute(U,new Xe(z,U==="uv"?2:3));N.setIndex(w);let H=new pt(N,L);return I.add(H),H}return{ajouter:A,finir:E}}return{lot:b,bloc:e,plan:t,tasse:n,interieur:s,bord:a,disque:l,anse:c,lunette:u,boitier:f,sachet:m,bidon:g,pot:h,fruit:d,carotte:p,poignee:x}}var a3={sel:0,mix:1,choc:2,pile:2,sable:3,carte:4,mug:5,heure:6,film:7,guide:8,marmite:9,fer:3},l3={sel:.152,mix:.129,choc:.093,pile:.191,sable:.131,carte:.136,mug:.15,heure:.119,film:.052,guide:.105,marmite:.21,fer:.133},c3=[15328727,12984367,2505047];function hm(i,e,t,n){let{groupe:s,cible:r,solOmbre:o}=i,{lot:a,bloc:l,plan:c,tasse:u,interieur:f,bord:h,disque:d,anse:p,lunette:x,boitier:g,sachet:m}=e,{bidon:v,pot:S,fruit:M,carotte:b,poignee:y}=e,_=a(),T=a(),R=_.ajouter,w=dm(n?881:675),C=s(n?1.85:-1.85,0,-3.48),D=new Ze,A=2105638,E=3684928,I=9343384,L=16579056,N=($,J,Z,ae,le,re,W,X=A,ne="uni")=>R(l,Ft($,J,Z,ae),le,re,W,ne,X),H=($,J,Z,ae,le,re,W,X=0,ne=0,j=16777215)=>R(c,Ft($,J,Z,ae,X,ne),le,re,1,W,j);function U($,J){let Z=c3[J];R(u,Ft($,0,.059,0),.099,.118,.099,"mug"+J,16777215,.45),R(f,Ft($,0,.067,0),.099,.102,.099,"uni",L,.18),R(d,Ft($,0,.016,0,-Tn),.08,.08,1,"uni",9867914),R(h,Ft($,0,.118,0,-Tn),.099,.099,1,"uni",L),R(p,Ft($,.05,.059,0,0,0,-si*.52),1,1.28,1,"uni",Z)}function z($,J){N($,0,.024,0,.108,.048,.155,E),N($,0,.046,0,.101,.012,.149,1053207),H($,0,.0521,.038,.084,.05,"ecrin",-Tn);let Z=Ft($,0,.049,-.003,-.45);N(Z,0,.067,-.032,.107,.153,.023,A),N(Z,0,.067,-.018,.094,.141,.009,4078144),T.ajouter(l,Ft(Z,0,.067,-.01),.025,.134,.009,"bracelet",J===2?16371069:L),T.ajouter(g,Ft(Z,0,.067,.002,Tn),.06,.015,.06,"uni",I),T.ajouter(x,Ft(Z,0,.067,.01),.061,.061,1,"uni",J===2?16504459:L),T.ajouter(g,Ft(Z,.031,.067,.001,0,0,Tn),.009,.006,.009,"uni",L),R(d,Ft(Z,0,.067,.0107),.051,.051,1,"heure"+J)}function G($,J,Z,ae,le){let re=Ft($,0,ae*.5+le*.045,0,-.09);R(l,re,Z,ae,le,J,16777215,.52)}function Q($,J,Z,ae){let le=Ft($,0,ae*.5+.002,0,-.04,0,(w()-.5)*.11);for(let re of[0,si])R(m,Ft(le,0,0,0,0,re),Z,ae,.106,J,16777215,.48)}function Y($,J,Z){if(J==="sel"&&Q($,"sel"+Z,Z>1?.136:.154,Z===3?.18:.222),J==="mix"&&Q($,"mix"+Z,.127,Z%2?.164:.188),J==="fer"){let ae=Z?.144:.179;R(v,Ft($,0,ae/2,0),.116,ae,.116,"fer"+Z,16777215,.62);for(let le of[.006,ae-.007])R(g,Ft($,0,le,0),.119,.012,.119,"uni",Z?7351634:14593625);R(d,Ft($,0,ae,0,-Tn),.101,.101,1,"uni",Z?16770732:2379072)}if(J==="marmite"){R(S,$,1,1,1,"marmite");for(let ae of[-1,1])R(y,Ft($,ae*.069,.079,0,0,0,-ae*Tn),1,1,1,"uni",5515803);for(let ae=0;ae<8;ae++){let le=ae===7?0:Math.sin(ae*.898)*.046,re=ae===7?0:Math.cos(ae*.898)*.046,W=ae===0||ae===4||ae===7,X=W?16285986:[0,16509372,12722987,9286472,0,15520107,12265009][ae],ne=Ft($,le,ae===7?.153:W?.138:.125,re,.06*ae,0,W?ae===4?.5:-.72:ae%2?-.31:.4);R(W?b:M,ne,W?.028:.039,W?.054:.04,.035,"uni",X);for(let j of[-1,1])R(M,Ft(ne,j*.005,W?.03:.024,0,0,0,-j*.59),.008,.022,.011,"uni",j>0?4423980:8696894)}}if(J==="choc"){let ae=4+Math.floor(w()*4);for(let le=0;le<ae;le++)G(Ft($,0,0,-le*.024),"choc"+(le&&Z===6?4:Z),.086,.181,.019)}if(J==="pile"){let ae=4+Math.floor(w()*5);for(let le=0;le<ae;le++){let re=Ft($,(w()-.5)*.004,.01+le*.02,(w()-.5)*.01,-Tn,(w()-.5)*.055,Tn);R(l,re,.086,.181,.019,"choc"+Z)}}if(J==="sable"&&G($,"sable"+Z,.128,Z===2?.121:Z===3?.176:.156,Z===2?.081:.069),J==="carte"){let ae=Z?"carte"+(Z-1):"jour";for(let le=2;le>=0;le--){let re=le*.014;le&&N($,0,re*.5,-le*.016,.12,re,.024,A),G(Ft($,(w()-.5)*.005,re,-le*.016),ae,.124,.175,.005)}}if(J==="guide")for(let ae=0;ae<4;ae++)G(Ft($,0,0,-ae*.018),"guide"+Z,.095,.2,.015);if(J==="mug"&&U(Ft($,-.009,0,0,0,(w()-.5)*.49),Z),J==="heure"&&z($,Z),J==="film")for(let ae=0;ae<2+(w()>.32?1:0);ae++)N($,0,.032+ae*.064,0,.05,.064,.043,16777215,"pellicule"+Z)}function V($,J,Z,ae,le,re){let W=Ft($,0,ae,0),X=Z-.015;N(W,0,-.009,X*.5,J,.018,X,E),N(W,0,-.014,X,J,.034,.014,A),N(W,0,.002,X,J,.004,.015,I),N(W,0,-.031,X+.002,J,.005,.015,E);let ne=(J-.026)/le.length;for(let j=0;j<le.length;j++){let[ce,de]=le[j],ge=(j-(le.length-1)/2)*ne,q=Math.max(1,Math.floor(ne/l3[ce])),ee=X-({mug:.072,heure:.09,choc:.06,pile:.075,sable:.065,carte:.06,film:.06,guide:.06,marmite:.105}[ce]||.09),pe=["mug","sable","sel","mix","pile"].includes(ce),Ae=w()*.014;H(W,ge,5e-4,X*.49,ne,X*.95,"tablette",-Tn);for(let qe=0;qe<q;qe++){if(q>2&&qe!==0&&w()<.052&&!re)continue;let _e=ge+(qe-(q-1)*.5)*(ne/q),We=de,ye=ce==="choc"&&de===6&&qe===0||ce==="heure"&&de===2&&qe===1;de===6&&!ye&&(We=4),ce==="heure"&&de===2&&!ye&&(We=qe%2);let St=ye?ce==="heure"?.278:.336:ee-w()*.013-Ae;if(Y(Ft(W,_e,.001,St,0,(w()-.5)*.11),ce,We),pe&&w()>.13){let Ke=St-.122;Y(Ft(W,_e,.001,Ke,0,(w()-.5)*.15),ce,We)}if(ye){let Ke=new O(_e,ce==="heure"?.107:.095,St).applyMatrix4(W);r(C,ce==="heure"?"souvenir2":"souvenir1",Ke.x,Ke.y,Ke.z,ce==="heure"?.146:.119,.222,.177)}}if((ce==="carte"||ce==="choc"||ce==="guide")&&(N(W,ge,.017,X-.029,ne-.011,.036,.009,A),N(W,ge,.036,X-.029,ne-.011,.003,.009,I)),re){let qe=ce==="choc"?.255:ce==="sel"||ce==="pile"||ce==="mug"?.293:.166,_e=ce==="carte"||ce==="guide"?.103:.067;N(W,ge,_e/2,X-qe,ne-.006,_e,.007,E),N(W,ge,_e,X-qe,ne-.006,.003,.009,I);for(let We of[-1,1])N(W,ge+We*(ne-.005)/2,.023,X-qe*.52,.003,.046,qe*.944,E)}let k=ge+ne*.041;N(W,k,-.014,X+.009,.087,.033,.004,E),H(W,k,-.014,X+.0115,.081,.028,"prix"+a3[ce]),j>0&&ae<1.131&&(N(W,ge-ne*.5,.014,X*.57,.003,.026,X*.82,E),N(W,ge-ne*.5,.01,X-.004,.013,.023,.005,I))}}N(D,0,.048,0,.825,.096,2.38,A),N(D,0,.62,0,.035,1.15,1.746,A);for(let $ of[-1,1]){N(D,0,.627,$*.875,.832,1.145,.021,E);for(let J of[-.395,.395])N(D,J,.627,$*.875,.027,1.165,.032,A)}let ue={p:"sel",g:"mix",t:"choc",a:"pile",b:"sable",c:"carte",m:"mug",h:"heure",f:"film",v:"guide",k:"marmite",d:"fer"};function fe($,J,Z,ae,le){let re=Ft(D,Math.sin($)*J,0,Math.cos($)*J,0,$),W=[.126,.386,.642,.895,1.132];for(let X=0;X<5;X++){let ne=le[X].split(" ").map(j=>[ue[j[0]],Number(j[1])]);V(re,Z,ae,W[X],ne,X===4)}for(let X of[-1,1]){let ne=X*(Z/2-.022);N(re,ne,.647,.011,.029,1.119,.024,E);for(let j=0;j<4;j++)H(re,ne,.246+j*.25,.024,.022,.201,"ajours")}}n?(fe(-Tn,.022,1.736,.408,["t1 t0 t2 a3 a5 a4","b0 b2 d1 b3 b2 d0","f0 f1 v0 v1 v2","m1 m0 m2 k0 m0","c0 c1 h2 c2 c4"]),fe(Tn,.022,1.736,.408,["p1 p2 p0 p3 p0","b3 b1 b0 b3 b2","t4 t2 t1 t3 t5 t4","g1 g2 g3 g0 g1","m2 m1 v1 c3 c4"]),fe(si,.889,.85,.331,["p0 p1","b0 b1 b2","g1 g0 g3","t5 t4 t1","c2 c1 c4"])):(fe(Tn,.022,1.736,.408,["p2 p1 p0 p3 p2","p3 p0 p1 p2 p1","g1 g0 g2 g3 g1 g2","b1 d1 b2 b3 d0 b0","t6 t1 a0 k0 t2 t3"]),fe(-Tn,.022,1.736,.408,["b0 b2 b1 b3 b2","p1 p2 p3 p0 p1","b1 b0 b3 b2 b0","g2 g1 g0 g3 g0 g1","p2 p1 d0 p0 d1"]),fe(si,.889,.85,.331,["b3 b0 b2","t5 t4 t2","g3 g0 g2","t1 t2 t3","p0 p1"]));for(let $ of[-.83,0,.83])o(C,0,$,2.18,2.32);_.finir(C,t.carton),n&&T.finir(C,t.inox)}function pm(i){let{map:e,rects:t}=r3(),n=o3(t),s=(o,a)=>new Ht({map:e,vertexColors:!0,roughness:o,metalness:a,envMapIntensity:.46}),r={carton:s(.58,.035),inox:s(.26,.64)};hm(i,n,r,!1),hm(i,n,r,!0)}function mm({reel:i,serie:e}){let t=[["Bise","EAU DE SOURCE","#205f9b","#f1f8fe","#487fc2","regate"],["Aube","TH\xC9 P\xCACHE","#b14a2a","#ffde93","#8e2627","paquis"],["Navette","AGRUMES","#f1a916","#182e50","#feb729","mouette"],["\xC9cume","EAU GAZEUSE","#086957","#deffee","#c4d6db","jonction"],["March\xE9","LIMONADE","#efcb4d","#2d5542","#1d5566","carouge"],["Satigny","JUS DE RAISIN","#571234","#f5e3bc","#271c29","vigne"],["Verger","PUR JUS POMME","#80a436","#fff8c6","#276c3b","pomme"],["Marlioz","NECTAR POIRE","#77411a","#fff2c3","#e3b13e","poire"]],n=Vt(1024,1024),s=n.getContext("2d");for(let[a,[l,c,u,f,h,d]]of t.entries()){s.save(),s.translate(a%4*256,Math.floor(a/4)*512);let p=a===0||a===4,x=a===0||a===3,g=p?"#b4d2df":a===6?"#cc9334":a===7?"#d8ae5b":u;s.fillStyle=g,s.fillRect(0,0,256,512);let m=s.createLinearGradient(0,0,256,0);[0,.15,.23,.27,.39,.45,.53,.6,.77,.89,1].forEach((y,_)=>m.addColorStop(y,_%2?"#ffffff54":"#001a3035")),s.fillStyle=m,s.fillRect(0,0,256,512);for(let y=0;y<52;y++)s.fillStyle=y%4?"#ffffff46":"#16233533",s.fillRect(89*y%256,58+147*y%440,1+y%3*.65,7+y%4*19);s.fillStyle=h,s.fillRect(0,0,256,46);for(let y=0;y<256;y+=5)s.fillStyle="#fff5",s.fillRect(y,3,1,32),s.fillStyle="#131b2744",s.fillRect(y+2,3,1,32);s.fillStyle="#160f1166",s.fillRect(0,39,256,4),s.fillStyle="#fff7",s.fillRect(0,48,256,3),s.fillStyle="#f8fbf62b",s.fillRect(0,55,256,18),s.fillStyle="#14203465",s.fillRect(0,46,256,4),s.fillStyle="#fffee729";for(let y=0;y<20;y++)s.fillRect(y*13,8,2,38);for(let y=0;y<4;y++)s.fillStyle="#ffffff45",s.fillRect(0,392+y*22,256,4),s.fillStyle="#08121738",s.fillRect(0,398+y*22,256,6);s.fillStyle="#ffffff69",s.fillRect(0,94,256,6),s.fillRect(0,124,256,2);let v=a>=5,S=a===2||a===4,M=v?360:S?388:330,b=v?145:S?178:161;s.fillStyle=f,s.fillRect(0,b,256,M-b),s.fillStyle=u,s.fillRect(0,b+4,256,4),s.fillRect(0,M-8,256,4),s.textAlign="center",v?(s.font="700 36px Georgia",s.fillText(l,128,196,100),Lt(s,d,76,205,104,97),s.fillStyle=u,s.fillRect(0,309,256,35),s.fillStyle=f,s.font="700 22px BK",s.fillText(c,128,335,97)):S?(s.font="900 47px Arial",s.fillText(l,128,237,98),Lt(s,d,72,246,112,89),s.font="700 22px BK",s.fillText(c,128,366,93)):(Lt(s,d,65,171,126,69),s.font=x?"700 41px Georgia":"900 48px Arial",s.fillText(l,128,284,99),s.font="700 21px BK",s.fillText(c,128,311,97)),s.fillStyle=u,s.font="500 15px Code",s.fillText("50 cl",215,244,42);for(let y=188;y<238;y+=2)s.fillRect(y,251,y%4*.33+.36,37);for(let y=0;y<7;y++)s.fillRect(23,244+y*9,38-y%2*7,2);s.fillStyle="#10192661",s.fillRect(0,489,256,23),s.restore()}let r=new Ht({map:$t(n,{aniso:4}),roughness:.27,metalness:.18,envMapIntensity:.97,vertexColors:!0}),o=t.map((a,l)=>{let c=[.218,.198,.232,.218,.232,.195,.181,.181][l],u=l===2||l===4?[[.001,0],[.035,.014],[.039,.06],[.037,.53],[.031,.64],[.015,.775],[.014,.91],[.017,.925],[.017,.97],[.001,.97]]:l>=5?[[.001,0],[.041,.018],[.044,.077],[.044,.685],[.041,.75],[.024,.826],[.023,.9],[.026,.916],[.026,.986],[.001,1]]:[[.001,0],[.038,.014],[.041,.068],[.039,.72],[.038,.756],[.018,.851],[.016,.9],[.019,.91],[.019,.99],[.001,1]],f=l===2||l===4,h=l>=5,d=f?.015:h?.023:.016,p=d+.003,x=f?[[.035,.575],[.03,.638],[.024,.683],[.017,.729]]:h?[[.043,.731],[.041,.758],[.033,.795],[.025,.822]]:[[.039,.734],[.038,.763],[.034,.791],[.024,.824]],g=[...u.slice(0,4),...x,[d,.855],[d,.888],[p,.898],[p,.91],[d,.916],[p,.924],[p,.982],[p-.002,.995],[.001,1]];function m(M,b=1){let y=M>6?g:u,_=new cn(y.map(([w,C])=>new Te(w*(C<.85?.87:.92),c*C)),M),T=_.attributes.uv,R=new Float32Array(T.count*3);for(let w=0;w<T.count;w++){let C=y[w%y.length][1],D=b*(C<.025?.48:1);R.fill(D,3*w,3*w+3),T.setXY(w,(l%4+.004+T.getX(w)*.992)/4,1-(Math.floor(l/4)+.003+(1-C)*.994)/2)}return _.setAttribute("color",new Ut(R,3)),_}let v=m(5,.42).rotateY(.41).translate(.013,0,.089),S=ii([m(13),v]);return S.userData.loin=m(5),S});return(a,l,c,u,f)=>e(a,o[f],r,l,c,u,1,1,1,0,Math.PI+(i()-.5)*.238)}var xh={x:2.196,y:2.134,z:-6.392,yaw:2.13,pitch:-.335};function u3(i,{groupe:e,b:t,tube:n,serie:s,sphere:r,mesh:o,cible:a,joint:l,black:c,metal:u,acier:f,alum:h,chrome:d,blanc:p,red:x}){let{x:g,y:m,z:v,yaw:S,pitch:M}=xh;t(i,f,0,.147,-.129,.066,.247,.035);for(let _ of[-.023,.023])t(i,u,_,.15,-.148,.008,.204,.008);t(i,c,0,.247,-.015,.181,.009,.071),t(i,u,0,.262,-.037,.184,.023,.227),t(i,f,0,.243,.027,.184,.045,.016),t(i,l,0,.243,-.057,.184,.043,.018);for(let _ of[-.067,.067])n(i,d,_,.239,.037,.007,.006,"z"),t(i,c,_,.239,.041,.002,.009,.002,0,0,.72),n(i,f,_,.275,-.073,.008,.008);n(i,h,.006,.283,.046,.048,.022),n(i,u,.006,.301,.046,.038,.019),s(i,r,f,.006,.322,.046,.035,.034,.035),n(i,d,.006,.316,.046,.012,.085,"x");let b=e(g,m,v);b.rotation.set(-M,S-Math.PI,0,"YXZ"),n(b,h,0,0,-.091,.066,.136,"z"),n(b,p,0,0,-.077,.067,.098,"z"),n(b,f,0,0,-.154,.061,.018,"z"),n(b,c,0,0,-.019,.062,.015,"z"),n(b,d,0,0,-.016,.036,.009,"z"),n(b,l,0,0,-.01,.032,.011,"z"),n(b,u,0,0,-.006,.026,.008,"z"),s(b,r,c,0,0,-.004,.022,.022,.004),s(b,r,d,-.009,.008,-.001,.004,.004,.0015);for(let _=0;_<8;_++){let T=_*Math.PI/4;n(b,_===6?x:f,Math.cos(T)*.047,Math.sin(T)*.047,-.011,.005,.003,"z")}n(b,l,0,0,-.17,.014,.025,"z");let y=new vi([[-.038,.414,-.032],[-.045,.425,-.128],[0,.381,-.18],[0,.28,-.163],[0,.176,-.157],[0,.094,-.158],[-.05,.013,-.179],[-.107,-.116,-.124],[-.105,-.134,-.088]].map(_=>new O(..._)));o(i,new Ui(y,35,.006,7),c,0,0,0);for(let _ of[.094,.21])t(i,l,0,_,-.149,.074,.013,.031);a(b,"cam04",0,0,-.073,.161,.161,.179)}function f3(i,{b:e,pl:t,mesh:n,tube:s,metal:r,black:o,acier:a,chrome:l,joint:c,ombre:u}){let f=1.044-i.position.y,h=-.326;t(i,u,h,f+.004,-.043,.39,.33,-Math.PI/2),e(i,o,h,f+.005,-.043,.164,.012,.123),e(i,a,h,f+.015,-.043,.156,.013,.117);for(let p of[-.058,.058])for(let x of[-.084,-.002])s(i,l,h+p,f+.023,x,.006,.005),e(i,r,h+p,f+.026,x,.002,.001,.008,0,.7);s(i,r,h,f+.04,-.076,.03,.04),s(i,a,h,f/2,-.076,.021,-f-.044),s(i,r,h,0,-.076,.029,.103),s(i,l,h,.052,-.076,.023,.005);for(let p of[f+.085,-.36,-.069])s(i,c,h,p,-.076,.025,.02);e(i,r,-.282,0,-.109,.112,.049,.036,0,.644),e(i,a,-.119,0,-.142,.238,.047,.03);for(let p of[-.238,0])s(i,c,p,0,-.142,.027,.077),s(i,l,p,.039,-.142,.016,.005);e(i,r,0,0,-.12,.048,.057,.058),e(i,a,0,0,-.096,.133,.133,.016);for(let p of[-.05,.05])for(let x of[-.05,.05])s(i,r,p,x,-.106,.006,.005,"z");for(let p=0;p<20;p++)e(i,c,(p-9.5)*.021,.116,-.09,.013,.021,.003);let d=new vi([[-.094,-.126,-.088],[-.139,-.161,-.14],[-.246,-.136,-.147],[h,-.069,-.101],[h,-.36,-.101],[h,f+.085,-.101],[h+.033,f+.054,-.082],[h+.039,f+.02,-.041]].map(p=>new O(...p)));n(i,new Ui(d,27,.005,6),o,0,0,0),s(i,c,h+.039,f+.022,-.041,.014,.006)}async function gm(i,e){let{groupe:t,b:n,pl:s,metal:r,black:o,acier:a,tube:l,cible:c,lit:u}=i,f=(D,A,E,I,L,N)=>{let H=t(D,A,E,I),U=L*9/16;return n(H,o,0,0,-.015,L+.058,U+.066,.066),n(H,r,0,0,-.06,L*.66,U*.72,.058),n(H,a,0,-U/2-.022,.019,.066,.006,.003),c(H,N,0,0,.022,L+.058,U+.066,.045),H},h=f(-3.74,2.38,-.55,Math.PI-.46,1.63,"tele");for(let D of[-.32,.32])l(h,r,D,.797,-.091,.021,.62);let d=t(-3.43,3.062,-7.31,.46);d.scale.setScalar(.82);let{joint:p,rouge:x,alum:g,sign:m}=i,v=t(0,0,0,0,d);v.rotation.x=.138,n(v,r,0,0,-.218,.976,.687,.418),n(v,o,0,0,-.017,.966,.663,.048),n(v,p,-.069,.013,.008,.794,.604,.032),n(v,a,-.069,.013,.021,.748,.567,.009),n(v,r,-.069,.013,.028,.74,.558,.009),n(v,o,.402,-.047,.015,.128,.471,.014);for(let D=0;D<19;D++)n(v,r,.401,-.243+D*.012,.025,.104,.005,.009);for(let D of[.216,.11])l(v,a,.398,D,.021,.043,.019,"z"),l(v,r,.398,D,.037,.035,.021,"z"),n(v,g,.403,D+.015,.049,.004,.021,.004);n(v,x,.378,-.012,.025,.016,.009,.008),s(v,m("BK    /    ARCHIVES","#efe8d8","#1e2022",1,5),-.066,-.306,.015,.202,.036);let S=t(-.069,.013,.036,0,v);c(v,"retro",0,0,.032,.986,.684,.044),n(v,p,0,-.354,-.211,1.019,.025,.493);for(let D of[-.501,.501])n(v,a,D,-.18,-.22,.014,.366,.076),l(v,r,D,0,-.22,.046,.054,"x"),n(d,r,D,.177,-.216,.026,.354,.058);n(d,a,0,.349,-.216,1.04,.047,.067),l(d,r,0,.431,-.216,.051,.163),n(d,r,0,.494,-.216,.308,.026,.204);let M=.75,b=f(2.305,1.777,-6.437,-1.6,M,"cam04");f3(b,i),u3(b,i);let y=new Rn,_=new Ze,T=null,R=null;async function w(D,A,E,I){let L=await e(E),N=document.createElement("video");N.muted=!0,N.playsInline=!0,N.preload="none",N.loop=!0;let H=new qo(N);H.colorSpace=Ot;let U=u(16777215,I,L),z=E==="retro",G=z?A*.75:A*9/16;z&&(U.customProgramCacheKey=()=>"bk-tube09",U.onBeforeCompile=$=>$.fragmentShader=$.fragmentShader.replace("#include <map_fragment>",`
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
   `)),s(D,U,0,0,.02,A,G);let Q=$=>{U.map!==$&&(U.map=$,U.needsUpdate=!0)};N.onplaying=()=>Q(H),N.onerror=()=>{Q(L),N.dataset.blocked="1"},D.updateWorldMatrix(!0,!1);let Y=new O(0,0,1).transformDirection(D.matrixWorld),V=new O,ue=new O().setFromMatrixPosition(D.matrixWorld),fe=new wt(new O(-A/2,-G/2,.019),new O(A/2,G/2,.021)).applyMatrix4(D.matrixWorld);return{v:N,maj($,J,Z){let ae=y.intersectsBox(fe)&&V.subVectors($.position,ue).dot(Y)>.12;if(J||Z||!ae){N.paused||N.pause(),Z&&Q(L);return}if(N.ended&&(N.currentTime=0),!(!N.paused||N.dataset.blocked)){if(!N.hasAttribute("src")){if(z&&location.protocol==="file:"&&!window.BKretro){!R&&typeof window.script=="function"&&(R=window.script("visite/retro").catch(()=>null));return}location.protocol==="file:"&&!window.BKtele&&!T&&typeof window.script=="function"&&(T=window.script("visite/tele").catch(()=>null));let le=location.protocol==="file:"?z?window.BKretro:window.BKtele?.[E+".mp4"]:"media/films/"+E+".mp4";if(!le)return;N.src=le,N.dataset.film=E}N.play().catch(le=>{le.name!=="AbortError"&&(N.dataset.blocked="1")})}}}}let C=await Promise.all([w(h,1.63,"kiosque",1.35),w(b,M,"surveillance",1.12),w(S,.73,"retro",1.34)]);return{videos:C.map(D=>D.v),maj(D,A,E,I){D.updateMatrixWorld(),y.setFromProjectionMatrix(_.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(let L of C)L.maj(D,E,I)}}}var Ki=class extends kt{constructor(e,t,n,s,r){let o=s*2+5;super(e,t,n,o,o,o);let a=this.attributes.position,l=new O(e/2,t/2,n/2),c=new O,u=c.clone(),f=l.clone().addScalar(-r),h=this.attributes.normal;for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d),u.copy(c);for(let p of["x","y","z"]){let x=Math.abs(c[p]/l[p]),g=5/o;c[p]=Math.sign(c[p])*(x<g?x*f[p]/g:f[p]+r*(x-g)/(1-g))}u.copy(c).clamp(f.clone().negate(),f),c.sub(u).normalize(),h.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,r),a.setXYZ(d,u.x,u.y,u.z)}}};async function xm(i,{print:e,std:t}){let[n,s]=await Promise.all(["asphalte","regard"].map(async x=>{let g=new Image;return g.src=window.BKdata[x+".webp"],await g.decode(),g})),r=1209,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=e(1536,1456,x=>{let g="#f9ebd0",m="#141318",v="#d31a23",S="#6fbbce",M=(_,T,R,w,C)=>{x.fillStyle=C,x.fillRect(_,T,R,w)},b=(_,T,R,w,C,D,A="BK")=>{x.fillStyle=C,x.font="700 "+w+'px "'+A+'"',x.fillText(_,T,R,D)},y=(_,T,R,w,C,D)=>{let A=_.width*C/w;x.drawImage(_,0,(_.height-A)*D,_.width,A,T,R,w,C)};for(let _=0;_<6;_++){x.save(),x.translate(_%3*512,Math.floor(_/3)*728);let T=[v,g,m,g,S,g][_];M(19,22,474,682,T),_===0?(x.drawImage(zs("portrait"),31,38,450,523),M(31,560,450,130,m),b("BADDIES KILL",43,664,116,g,426)):_===1?(b("GEN\xC8VE",41,157,144,m,428),M(43,182,426,5,m),b("BAINS DES P\xC2QUIS",45,234,41,m,418,"Arial"),Lt(x,"paquis",40,268,432,298),b("LA RADE",41,658,90,v,289),b("CH",393,659,66,m,72)):_===2?(y(n,31,34,450,652,.4),b("BADDIES KILL",44,115,83,g,415),b("BK TV     /     GEN\xC8VE     /     01",46,664,21,g,397,"Arial")):_===3?(b("BADDIES KILL",41,135,107,m,430),y(s,40,164,432,402,.37),b("SANS D\xC9TOUR",40,652,86,v,432),b("COLLECTION   01       /       GEN\xC8VE",44,686,20,m,417,"Arial")):_===4?(b("LES NUITS",41,163,130,m,425),b("AUX BASTIONS",43,233,74,m,420),Lt(x,"musique",37,270,438,295),b("MUSIQUE",41,659,84,m,301),b("GE",385,659,65,m,84)):(M(32,38,448,430,v),x.drawImage(zs("couronne"),132,52,248,393),b("OUVERT",44,596,131,m,425),b("BADDIES KILL     /     GEN\xC8VE",44,661,26,m,424,"Arial"));for(let R=0;R<8e3;R++)M(20+o()*469,23+o()*678,1+o()*3,1+o()*2,R%2?"#ffffff16":"#08050319");for(let R of[236,462])M(19,R,474,2,"#14101224"),M(19,R+2,474,2,"#ffffff2c");for(let[R,w,C]of[[62,34,-.37],[450,690,-.44],[456,31,.36],[47,686,.37]])x.save(),x.translate(R,w),x.rotate(C),M(-44,-14,88,28,"#bdac85bb"),M(-42,-13,82,2,"#ebe1ce99"),x.restore();x.restore()}}),l=[],c=[],u=[];function f(x,g,m,v,S,M){let b=l.length/3,y=new Ze().makeRotationZ(M).setPosition(g,m,v);for(let _=0;_<4;_++){let T=_%2,R=_>>1;l.push(...new O((T-.5)*S,(R-.5)*1.422*S,0).applyMatrix4(y).toArray()),c.push((x%3+.006+.988*T)/3,1-(Math.floor(x/3)+.006+.988*(1-R))/2)}u.push(b,b+1,b+2,b+2,b+1,b+3)}f(0,-3.277,1.874,.016,.587,.027),f(1,-4.233,1.577,.015,.696,-.036),f(2,2.994,1.803,.013,.719,-.018),f(4,3.994,1.641,.012,.472,.043),f(3,-.654,1.686,-1.301,.496,-.038),f(5,.567,1.523,-1.302,.318,.041);let h=new ct;h.setAttribute("position",new Xe(l,3)),h.setAttribute("uv",new Xe(c,2)),h.setIndex(u),h.computeVertexNormals();let d=t(16775923,.92,0,{map:a,alphaTest:.47,emissiveMap:a,emissive:16775404,emissiveIntensity:.26}),p=new pt(h,d);p.renderOrder=1,i.add(p)}function _m(i,{b:e,pl:t,mesh:n,tube:s,print:r,std:o,metal:a,chrome:l,acier:c,black:u,joint:f,glace:h,red:d,cible:p,normalMap:x},g){let m=r(1536,288,(T,R,w)=>{let C=T.createLinearGradient(0,0,R,0);for(let[E,I]of[[0,"#080c11"],[.043,"#354152"],[.33,"#20242c"],[.73,"#212731"],[.95,"#323740"],[1,"#080a10"]])C.addColorStop(E,I);T.fillStyle=C,T.fillRect(0,0,R,w),T.save(),T.translate(R/2,w/2),T.fillStyle="#fff5e3",T.font="700 225px BK",T.textAlign="center",T.scale(1084/T.measureText("BADDIES KILL").width,1),T.fillText("BADDIES KILL",0,78),T.restore();let D=34153,A=()=>(D=Math.imul(D,48271)>>>0)/4294967296;for(let E=0;E<1800;E++)T.fillStyle=E%2?"#ffffff0d":"#03030715",T.fillRect(A()*R,A()*w,4+A()**3*119,A()*1.7);for(let E=0;E<w;E+=72)T.fillStyle="#00000573",T.fillRect(0,E,R,3),T.fillStyle="#c2dae43a",T.fillRect(0,E+3,R,2)}),v=o(16777215,.48,.42,{map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.67,envMapIntensity:.55}),S=new en(2.23,.388,1,24),M=S.attributes.position,b=S.attributes.uv,y=[[0,0],[.087,.002],[.14,.008],[.39,.012],[.78,.011],[.94,.008]];for(let T=0;T<M.count;T++){let R=Math.floor(T*.5),[w,C]=y[R%6],D=(Math.floor(R/6)+w)/4;M.setY(T,.388*(.5-D)),M.setZ(T,C),b.setY(T,1-D)}S.computeVertexNormals(),n(i,S,v,0,2.638,.125),e(i,u,0,2.65,.011,2.31,.45,.216),e(i,a,0,2.427,.108,2.276,.053,.112),e(i,c,0,2.45,.168,2.22,.012,.018),e(i,f,0,2.395,.12,2.18,.018,.062);let _=o(2631473,.85,.07,{normalMap:x,normalScale:new Te(.29,.29)});e(i,_,0,-.018,-.642,2.32,.044,1.311),e(i,u,0,2.654,-.67,2.35,.544,1.36),e(i,c,0,2.376,-.485,1.69,.019,.212),e(i,h,0,2.363,-.485,1.65,.013,.06),e(i,a,0,1.19,-1.288,.036,2.383,.071);for(let T of[-1,1]){e(i,a,T*1.135,1.43,.094,.076,2.81,.095),e(i,c,T*1.103,1.43,.127,.013,2.81,.026),e(i,f,T*1.09,1.205,.093,.017,2.39,.022);for(let R=0;R<6;R++)s(i,l,T*1.138,.19+R*.466,.145,.009,.009,"z");e(i,a,T*1.16,1.203,-.628,.112,2.408,1.382),e(i,u,T*1.097,.125,-.635,.021,.24,1.32),e(i,u,T*1.066,1.19,-1.284,.09,2.38,.119),e(i,c,T*1.021,1.19,-1.242,.015,2.34,.039),t(i,g,T*.52,1.208,-1.313,1.034,2.318),e(i,a,T*.531,.092,-1.277,1.043,.18,.062),e(i,c,T*.531,.177,-1.242,1.043,.013,.016),e(i,a,T*.531,2.312,-1.277,1.043,.116,.067),e(i,c,T*.531,2.249,-1.24,1.043,.014,.025);for(let R of[.855,1.455])s(i,l,T*.151,R,-1.248,.021,.141,"z");s(i,c,T*.151,1.155,-1.172,.019,.762),s(i,u,T*.151,1.155,-1.172,.02,.5);for(let R of[.895,1.415])s(i,l,T*.151,R,-1.172,.021,.013)}p(i,"door",0,1.197,-1.236,2.18,2.38,.148)}function ym(i,e){let t=new Dt;i.add(t);let n=`
  vec4 auLoin(vec3 p){
   vec4 clip=projectionMatrix*viewMatrix*vec4(p+vec3(101.,-1.6,392.),1.);
   clip.z=.99997*clip.w;
   return clip;
  }`;function s(f,h,d,p=!1){let x=new gn({uniforms:{temps:e},transparent:!0,blending:fa,depthWrite:!1,depthTest:!0,side:Kt,forceSinglePass:!0,vertexShader:`uniform float temps;
`+n+h,fragmentShader:`uniform float temps;
`+d}),g=p?new nr(f,x):new pt(f,x);g.renderOrder=3,g.frustumCulled=!1,g.layers.set(2),t.add(g)}let r=new Gt(2.4,.62,140,12,30,!0);s(r,`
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
  }`);let o=147,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new ct,c=matchMedia("(pointer:coarse)").matches?4600:8900,u=new Float32Array(c*3);for(let f=0;f<c;f++)u.set([a(),a(),a()],f*3);return l.setAttribute("position",new Ut(u,3)),s(l,`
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
  }`,!0),{actualiser(f){t.visible=!!f&&-.249*Math.sin(f.rotation.y)-.969*Math.cos(f.rotation.y)>-.31}}}function h3(){let e=new Uint8Array(1048576);for(let o=0;o<e.length;o+=4)e[o]=e[o+1]=128,e[o+3]=255;let t=879,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(o,a,l,c,u){for(let f=Math.floor(a-c);f<=a+c;f++)for(let h=Math.floor(o-l);h<=o+l;h++){let d=(f-a)/c,p=(h-o)/l*(1+.19*d),x=d*d+p*p;if(x>1)continue;let g=4*((h&511)+512*(f&511)),m=Math.min(1,(1-x)*5)*u;e[g]=128+124*p*m,e[g+1]=128+120*d*m,e[g+2]=Math.min(255,(17+230*Math.max(0,-d*.98+p*.41)**3+70*Math.max(d,0)**5)*m)}}for(let o=0;o<1480;o++){let a=n()*512,l=n()*512,c=.45+n()**5*2.35;if(c>2.34&&n()<.4){let u=12+n()*84;for(let f=2;f<u;f+=1.3)s(a+Math.sin(f*.21)*.65+f*.018,l+f,1.05,1.9,.32*(1-f/u))}s(a,l,c,c*(1.12+n()*.62),.65+n()*.35)}let r=new yn(e,512,512);return r.wrapS=r.wrapT=mn,r.generateMipmaps=!0,r.minFilter=Jt,r.magFilter=Pt,r.needsUpdate=!0,r}function vm(i){let e=new yn(new Uint8Array([3,5,10,255]),1,1);e.needsUpdate=!0;let t={fond:{value:e},facades:{value:e},rue:{value:e},pluie:{value:h3()},temps:{value:0}},n=ym(i,t.temps),s=new gn({uniforms:t,depthWrite:!1,vertexShader:`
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
   }`});async function r(){let a=window.villeBK,l=["fond","facades","rue"];if(!l.every(u=>a?.[u]?.startsWith("data:image/webp;base64,")))throw Error("D\xE9cor incomplet");(await Promise.all(l.map(u=>new Bi().loadAsync(a[u])))).forEach((u,f)=>{u.colorSpace=Ot,t[l[f]].value=u}),e.dispose(),performance.mark("rue")}let o;return{verre:s,chargerVille:()=>o??=r(),step(a,l,c){t.temps.value=l,n.actualiser(c)}}}function d3(){let i=[],e=[],t=[];function n(S,M=1){let b=S.attributes.position,y=[];for(let _=0;_<b.count;_++){let T=typeof M=="function"?M(b.getX(_),b.getY(_),b.getZ(_)):M;y.push(T,T,T)}S.setAttribute("color",new Xe(y,3)),i.push(S)}let s=[-1,1],r=new Ki(1.626,.135,.526,3,.052),o=r.attributes.position;for(let S=0;S<o.count;S++){let M=o.getX(S),b=o.getY(S),y=o.getZ(S);b>0&&o.setY(S,b+.012*(1-(M/.813)**2)*(1-(y/.263)**2))}n(r,(S,M,b)=>(.36+.64*_t.smoothstep(b,-.19,-.068))*(.65+.35*_t.smoothstep(M,-.068,.007))),r.translate(0,.402,.048);let a=14,l=1.568/a,c=a*8,u=[[-.206,.037,0],[-.186,.066,.32],[-.142,.075,1],[0,.068,1],[.151,.058,1],[.181,.055,.92],[.198,.046,.68],[.208,.028,.41],[.211,.008,.18],[.207,-.019,0],[.197,-.037,0],[.17,-.049,0],[-.174,-.049,0],[-.199,-.027,0],[-.206,.037,0]],f=[],h=[],d=[],p=u.length;for(let S=0;S<=c;S++){let M=l*(S/8-a/2),b=Math.pow(Math.abs(M)/.784,6),y=Math.pow(Math.sin(Math.PI*(S%8)/8),.54);for(let _=0;_<p;_++){let[T,R,w]=u[_],C=S*p+_;f.push(M,T+.005*w*y,R+.045*b+.021*w*y),h.push(S/c,1-_/(p-1)),!(S===c||_===p-1)&&d.push(C,C+p,C+1,C+1,C+p,C+p+1)}}for(let S of s){let M=f.length/3,b=S<0?0:c*p;f.push(S*.784,0,.051),h.push(S<0?0:1,.5);for(let y=0;y<p-1;y++){let _=b+y;S<0?d.push(M,_,_+1):d.push(M,_+1,_)}}let x=new ct;x.setIndex(d),x.setAttribute("position",new Xe(f,3)),x.setAttribute("uv",new Xe(h,2)),x.computeVertexNormals(),n(x,(S,M)=>(.52+.48*_t.smoothstep(Math.abs(Math.sin(Math.PI*S/l)),0,.55))*(.29+.71*_t.smoothstep(M,-.19,-.09))),x.rotateX(-.152),x.translate(0,.658,-.209);let g=new Ki(1.64,.442,.132,3,.058),m=g.attributes.position;for(let S=0;S<m.count;S++)m.setZ(S,m.getZ(S)+.045*(m.getX(S)/.784)**6);n(g,.58),g.rotateX(-.152),g.translate(0,.654,-.251);function v(S,M,b,y=32){let _=new vi(b.map(T=>new O(...T)));S.push(new Ui(_,y,M,8,!1))}for(let S of s){let M=.835*S;v(e,.019,[[M,.469,-.226],[M,.559,-.174],[M,.602,-.116],[M,.608,-.054],[M,.605,.155],[M,.586,.213],[M,.526,.232],[M,.379,.232],[M,.329,.2],[M,.318,.13],[M,.318,-.146],[M,.358,-.226],[M,.469,-.226]],48);let b=new Ki(.068,.056,.346,2,.027);n(b,.76),b.translate(M,.613,.023);let y=.597*S;v(e,.026,[[y,.312,-.171],[y,.109,-.187],[y,.051,-.169],[y,.034,-.131],[y,.034,.142],[y,.045,.195],[y,.091,.219],[y,.312,.194]],36),v(t,.0035,[[0,.428,.311],[.35*S,.428,.311],[.72*S,.428,.311],[.761*S,.428,.311],[.781*S,.428,.307],[.798*S,.428,.296],[.809*S,.428,.279],[.813*S,.428,.259],[.813*S,.428,.19],[.813*S,.428,-.168]],60),v(t,.0034,[[0,.87,-.231],[S*.41,.87,-.23],[S*.63,.871,-.217],[S*.739,.873,-.197],[S*.77,.872,-.189],[S*.785,.864,-.168],[S*.786,.833,-.136],[S*.786,.742,-.11],[S*.786,.633,-.09],[S*.786,.454,-.064]],48)}return{sellerie:ii(i),tubes:ii(e),bords:ii(t)}}async function Mm(i){let{groupe:e,b:t,pl:n,serie:s,tube:r,metal:o,acier:a,black:l,ombre:c,sign:u,print:f,std:h,normalMap:d,roughnessMap:p}=i,x=Math.PI/2,g=e(0,0,0,Math.PI),m=vm(i.scene);_m(g,i,m.verre),window.construireSonde&&await m.chargerVille();let v=h(1644315,.44,.75,{normalMap:d,roughnessMap:p}),S=u("BADDIES KILL","#eee6d4","#0a090d",1.22,7);t(g,v,0,3.271,.024,12.46,.695,.366),t(g,l,0,2.936,.069,12.3,.102,.24),t(g,a,0,.006,.02,2.25,.012,.162);for(let C of[-1,1]){t(g,v,C*1.24,1.452,0,.16,2.914,.254);for(let D of[3.69,5.986])t(g,o,C*D,1.407,0,.089,2.893,.22);for(let[D,A]of[[2.5,2.4],[4.808,2.27]])n(g,m.verre,C*D,2.879-2.13/2,0,A,2.13);t(g,v,C*3.604,.393,.059,4.61,.777,.134);for(let D=0;D<12;D++)t(g,a,C*3.604,.073+D*.057,.131,4.61,.006,.026)}await xm(g,i),n(g,S,0,.009,.637,1.85,.352,-x);let M=h(8531243,.43,.018,{vertexColors:!0,normalMap:d,normalScale:new Te(.055,.055),envMapIntensity:.74}),b=h(13135184,.52,.025),y=h(3748917,.35,.49),_=h(13024688,.24,.68),T=d3(),R=new Ki(1.64,.064,.576,2,.027),w=c.clone();w.opacity=.37;for(let C of[-1,1]){let D=e(2.84*C,0,.52,0,g);s(D,T.sellerie,M,0,0,0),s(D,T.tubes,_,0,0,0),s(D,T.bords,b,0,0,0),s(D,R,y,0,.314,.014);for(let A of[-.597,.597]){n(D,c,A,.011,.014,.47,.86,-x);for(let E of[-.113,.146])t(D,l,A,.009,E,.062,.018,.072),r(D,a,A,.282,E,.038,.023)}for(let A of[-.17,.211])r(D,a,0,.306,A,.028,1.66,"x");r(D,_,0,.315,.295,.01,1.57,"x");for(let A of[-.38,0,.38])n(D,w,A,.012,.014,1.82,1.34,-x)}return m}function Sm({groupe:i,b:e,pl:t,mesh:n,cible:s,serie:r,tube:o,metal:a,chrome:l,acier:c,black:u,joint:f,red:h,rouge:d,glace:p,ombre:x,sign:g,print:m,lit:v,std:S,reel:M,normalMap:b}){let y=Math.PI/2,_=Math.PI,R=["S","M","L"].map((Z,ae)=>v(16777215,.94,m(256,96,le=>{le.fillStyle="#efe7d5",le.fillRect(0,0,256,96),le.fillStyle=ae===1?"#151419":"#bd0c1e",le.fillRect(166,0,90,96),Ti(le,9,10,148,{h:76}),le.fillStyle="#fff9eb",le.font="700 75px BK",le.textAlign="center",le.fillText(Z,211,74)}))),w=v(16777215,.91,m(512,256,Z=>Ti(Z,0,0,512,{h:256}))),C=v(16777215,1,m(256,256,(Z,ae,le)=>{Z.fillStyle="#e41224",Z.beginPath();for(let re=0;re<36;re++){let W=re*_/18,X=re%2?109:126;Z.lineTo(128+Math.cos(W)*X,128+Math.sin(W)*X)}Z.fill(),Z.save(),Z.translate(128,128),Z.textAlign="center",Z.fillStyle="#fff4dc",Z.font="700 127px BK",Z.fillText("BK",0,36),Z.font="700 22px BK",Z.fillText("GEN\xC8VE",0,68),Z.restore()}),{alphaTest:.55}),D=["#353438","#eae5da","#fff8e9","#747373"],A=D.map((Z,ae)=>S(Z,.91,.01,{normalMap:b,normalScale:new Te(.16,.16)})),E=D.map((Z,ae)=>S(ae===0?3683642:ae===3?5855329:14273973,.78,.01)),I=v(16777215,.79,m(256,280,(Z,ae,le)=>{Z.fillStyle="#c0101c",Z.fillRect(0,0,ae,le),Aa(Z,12,0,231),Ti(Z,34,170,188,{h:99})})),L=[0,1,2].map(Z=>{let ae=new Ki(.346,.034,.417,3,.0165),le=ae.attributes.position;for(let j=0;j<le.count;j++){let ce=le.getX(j),de=le.getY(j),ge=le.getZ(j),q=1-16*ce*ce,ee=.003*Math.sin(28*ce+12*ge+Z*3)+.0018*Math.sin(93*ce-7*ge+Z)+.0013*Math.sin(172*ce+ge*13);le.setXYZ(j,ce+.0035*Math.sin(ge*30+Z),de+ee+.003*q,ge+.0032*Math.cos(ce*35+Z))}ae.computeVertexNormals();let re=[0,2,3,5,6,8,9,11],W=[0,2,4,7,9,11],X=[];for(let j=0;j<6;j++){let ce=j===2||j===3?re:W;for(let de=1;de<ce.length;de++)for(let ge=1;ge<re.length;ge++){let q=144*j+ce[de-1]*12+re[ge-1],ee=144*j+ce[de]*12+re[ge-1],pe=re[ge]-re[ge-1];X.push(q,ee,q+pe,ee,ee+pe,q+pe)}}ae.setIndex(X),ae.clearGroups();let ne=new Gn;return ne.moveTo(-.147,-.016),ne.lineTo(.147,-.016),ne.quadraticCurveTo(.173,-.016,.173,0),ne.quadraticCurveTo(.173,.016,.147,.016),ne.lineTo(-.147,.016),ne.quadraticCurveTo(-.173,.016,-.173,0),ne.quadraticCurveTo(-.173,-.016,-.147,-.016),ae.userData.loin=new ui(ne,{depth:.393,bevelSize:.003,bevelThickness:.011,bevelSegments:1,curveSegments:2}).translate(0,0,-.1965),ae}),N=new an(1,.128,6,36),H=new cs(1,32);function U(Z,ae,le,re){let W=ae===3?2:3+(le===1?1:0),X=ae===3?1.39:.95;for(let ne=0;ne<W;ne++){let j=ne===W-1,ce=i(re+(M()-.5)*.021,.817+(.037+ne*.063)*X,.038+M()*.014,(M()-.5)*.099,Z);r(ce,L[(ae+le+ne)%3],A[ae],0,.011*X,0,1,X,1),r(ce,L[(1+le+ne)%3],A[ae],0,-.015*X,-.004,.958,.848*X,.947),t(ce,x,0,-.03*X,0,.535,.578,-y),j&&(r(ce,H,E[ae],0,.034*X,-.132,.073,.052,1,-y),t(ce,x,0,.035*X,-.132,.174,.083,-y),t(ce,R[le],0,.038*X,-.153,.041,.016,-y),r(ce,N,E[ae],0,.037*X,-.132,.078,.054,.044,y),t(ce,ae===2?w:I,0,.036*X,.04,.143,ae===2?.077:.155,-y),t(ce,R[le],.096,.038*X,.161,.075,.033,-y),t(ce,R[le],.096,.015*X,.214,.075,.032))}e(Z,a,re,.779,.383,.357,.066,.029),t(Z,R[le],re,.78,.401,.117,.045)}let z=(Z,ae=18)=>new cn(Z.map(le=>new Te(...le)),ae),G=z([[0,0],[.032,0],[.039,.009],[.039,.024],[.037,.029],[.037,.137],[.039,.146],[.037,.165],[.029,.178],[.019,.19],[.013,.216],[.013,.228],[.016,.231],[.016,.239]],14),Q=new Gt(.0379,.0379,.108,16,1,!0),Y=z([[.016,.233],[.018,.233],[.018,.245],[.015,.247],[0,.247]],12);G.userData.loin=z([[.036,0],[.039,.014],[.037,.161],[.016,.194],[.014,.236]],10),Y.userData.loin=z([[.018,.233],[.018,.246],[0,.246]],9),Q.userData.loin=new Gt(.0379,.0379,.108,10,1,!0),N.userData.loin=new an(1,.128,4,16);let ue=[4787480,2712715,2763052].map(Z=>S(Z,.12,.43,{envMapIntensity:1.55,emissive:Z,emissiveIntensity:.21})),fe=["BK","ICE","OZ"].map((Z,ae)=>{let le=m(768,352,(re,W,X)=>{let ne=["#b10a19","#d3eaf4","#191820"][ae],j=ae===1?"#102230":"#fff4db";re.fillStyle=ne,re.fillRect(0,0,W,X),re.fillStyle=j;for(let ce of[6,336])re.fillRect(0,ce,W,7);re.textAlign="center",re.font="700 32px BK",re.fillText("BADDIES KILL",384,52),re.save(),re.translate(384,236),re.font="700 197px BK",re.fillText(Z,0,0,225),re.restore(),re.font="700 27px BK",re.fillText("R O U G E   /   0 1",384,304);for(let ce of[57,579])Aa(re,ce,59,132),Ti(re,ce,209,132,{h:68});re.fillRect(264,268,236,4)});return S(16777215,.36,.19,{map:le,emissiveMap:le,emissive:16777215,emissiveIntensity:.28})});function $(Z,ae,le,re,W){r(Z,G,ue[W],ae,le,re),r(Z,Q,fe[W],ae,le+.084,re,1,1,1,0,_+(M()-.5)*.37),r(Z,Y,[d,l,c][W],ae,le,re),o(Z,[d,p,d][W],ae,le+.201,re,.018,.009),o(Z,l,ae,le+.019,re,.0394,.0024)}function J(Z){let ae=639,le=()=>(ae=Math.imul(ae,1664525)+1013904223>>>0)/4294967296,re=m(512,256,(ee,pe,Ae)=>{let k=ee.createLinearGradient(0,0,0,Ae);k.addColorStop(0,"#472216"),k.addColorStop(.22,"#aa653e"),k.addColorStop(.76,"#773c23"),k.addColorStop(1,"#391e15"),ee.fillStyle=k,ee.fillRect(0,0,pe,Ae);for(let qe=0;qe<640;qe++){let _e=Ae*le(),We=-pe*le()*.45;ee.beginPath(),ee.moveTo(We,_e),ee.bezierCurveTo(150,_e+Math.sin(_e*.08)*10,330,_e+Math.cos(_e*.11)*17,pe,_e+4*le()),ee.lineWidth=.2+le()**3*1.9,ee.strokeStyle=le()>.61?"#fff5b92b":"#250d041e",ee.stroke()}}),W=S(16777215,.42,.04,{map:re,bumpMap:re,bumpScale:.0012}),X=S(13674348,.39,.61),ne=S(15325619,.42,.07),j=m(1200,448,(ee,pe,Ae)=>{let k=(_e,We,ye,St,Ke)=>{ee.fillStyle=Ke,ee.fillRect(_e,We,ye,St)};k(0,0,pe,Ae,"#251f19");for(let _e of[279,914])ee.beginPath(),ee.arc(_e,133,126,0,2*_),ee.fillStyle="#090706",ee.fill();for(let _e=0;_e<150;_e++){k(8*_e,0,3,259,"#c7ab7b"),k(8*_e,0,1.3,259,"#f3d9a8");for(let We=0;We<32;We++)k(8*_e,8*We+4*(_e%2),8,3,"#9b7955")}for(let _e=0;_e<64;_e++)k(0,4*_e,pe,1.3,"#efdaa88a");k(0,260,pe,188,"#211d19"),k(0,262,pe,5,"#c7a364"),k(0,422,pe,3,"#a5895a");let qe=ee.createLinearGradient(0,280,0,414);qe.addColorStop(0,"#30211b"),qe.addColorStop(.58,"#59422b"),qe.addColorStop(1,"#1b140c"),k(211,279,778,131,qe),k(221,336,758,2,"#d7b371"),ee.textAlign="center",ee.font="500 18px Code",ee.fillStyle="#f8c677",ee.fillText("FM",181,333),ee.fillText("AM",181,365),ee.fillText("MHz",1024,333),ee.fillText("kHz",1024,365);for(let _e=0;_e<=100;_e++){let We=232+7.35*_e;k(We,338,_e%5?1:2,_e%5?9:17,"#eed899"),_e%10===0&&(ee.fillText(88+_e/5,We,328),ee.fillText(550+10*_e,We,379))}ee.font="700 18px Georgia",ee.fillStyle="#ffda99";for(let[_e,We]of["LAUSANNE","GEN\xC8VE","SION","MONTREUX","BERNE"].entries())ee.fillText(We,303+_e*148,402);k(774,283,4,126,"#ff4322"),k(776,283,1,126,"#ffe9b9"),k(0,273,pe,22,"#ffffff0d"),k(483,77,234,86,"#ac8c55"),k(486,80,228,80,"#3b261b"),ee.font="italic 53px Georgia",ee.fillStyle="#ffe2a2",ee.fillText("L\xE9man",600,137)}),ce=S(16777215,.59,.07,{map:j,emissiveMap:j,emissive:16777215,emissiveIntensity:.13});r(Z,new Ki(.662,.267,.195,2,.024),W,0,.018,0),e(Z,X,0,.018,.099,.612,.234,.008),e(Z,u,0,.018,.104,.606,.228,.006),t(Z,ce,0,.018,.108,.598,.223),e(Z,X,0,-.001,.109,.6,.003,.003);for(let ee of[-1,1]){e(Z,u,ee*.241,-.121,0,.081,.017,.138);let pe=.257*ee;o(Z,u,pe,-.043,.11,.041,.009,"z"),o(Z,X,pe,-.043,.117,.039,.008,"z"),o(Z,ne,pe,-.043,.131,.034,.023,"z"),o(Z,X,pe,-.043,.143,.025,.004,"z"),o(Z,ne,pe,-.043,.146,.022,.003,"z"),e(Z,f,pe+ee*.009,-.026,.148,.0025,.013,.002,0,0,-ee*.45);for(let Ae of[-.09,.124])o(Z,X,ee*.292,Ae,.109,.003,.002,"z")}e(Z,u,0,-.093,.109,.269,.024,.015);for(let ee=0;ee<7;ee++)e(Z,ne,(ee-3)*.036,-.092,ee===5?.117:.126,.034,.014,.038,-.16);o(Z,X,-.242,.156,-.051,.017,.016);let de=i(-.242,.163,-.051,0,Z);de.rotation.z=-.88,o(de,l,0,.083,0,.005,.166),o(de,c,0,.257,0,.003,.184),o(de,f,0,.35,0,.005,.011);let ge=v(16225597,.32);o(Z,ge,.282,.112,.111,.005,.003,"z");let q=!1;return()=>{let ee=!!window.BKradio?.playing;ee!==q&&(q=ee,ge.color.setHex(16225597).multiplyScalar(ee?1.8:.32),ce.emissiveIntensity=ee?.29:.13)}}return{plier:U,bouteille:$,poste:J,badge:w,embleme:C}}function bm(i,e){let t=[],n=[],s=[],r=new Map,o=new Rn,a=new Ze,l=new O;for(let{geo:u,mat:f,list:h}of e.values()){let d=new as(u,f,h.length);h.forEach((S,M)=>d.setMatrixAt(M,S)),i.add(d),d.computeBoundingBox(),d.computeBoundingSphere();let p=d.boundingBox,x=(u.index?.count||u.attributes.position.count)/3,g=u.userData.loin,m={inst:d,box:p,geo:u,detail:g,mat:f,list:h};for(let S of h)r.set(S,m);let v=p.getSize(l);if(h.length>9&&v.length()>2.2&&x*h.length>1600){let S=new Map;for(let M=0;M<h.length;M++){let b=h[M],y=b.elements,_=Math.floor(y[12]/1.23)+","+Math.floor(y[14]/1.38)+","+Math.floor(y[13]/1.34);S.has(_)||S.set(_,{box:new wt,members:[]});let T=S.get(_);T.box.union(u.boundingBox.clone().applyMatrix4(b)),T.members.push(b)}m.cells=[...S.values()],m.mask=Array(m.cells.length).fill(!0),s.push(m)}else(x*h.length>=100||h.length>=6)&&n.push(m);g&&t.push(m),(v.length()<.255||u.userData.sansReflet)&&d.layers.set(2)}function c(u,f){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let h of n)h.inst.visible=o.intersectsBox(h.box);for(let{inst:h,geo:d,detail:p}of t)h.geometry=f?p:d;for(let h of s){let d=h.inst;if(d.visible=o.intersectsBox(h.box),!d.visible)continue;let p=!!h.dirty;h.dirty=!1;for(let x=0;x<h.cells.length;x++){let g=o.intersectsBox(h.cells[x].box);g!==h.mask[x]&&(p=!0,h.mask[x]=g)}if(p){let x=0;for(let g=0;g<h.cells.length;g++)if(h.mask[g]){let m=h.cells[g].members;for(let v=0;v<m.length;v++)m[v].sorti||d.setMatrixAt(x++,m[v])}d.count=x,d.instanceMatrix.needsUpdate=!0}d.count||(d.visible=!1)}}return c.retrait=(u,f)=>{if(u.type==="mur"){u.modele.visible=!f;return}for(let h of u.matrices){h.sorti=f;let d=r.get(h);if(d.cells){d.dirty=!0;continue}let p=0;for(let x of d.list)x.sorti||d.inst.setMatrixAt(p++,x);d.inst.count=p,d.inst.instanceMatrix.needsUpdate=!0}},c}var xo=1024,_o=2048;function p3(){let i=[],e=(t,n,s,r,o,a,l,c,u,f,h)=>{let d=a?[0,r]:[r,0],p=a?[o,0]:[0,-o];i.push({x:t,y:n,z:s,u:d,v:p,px:l,py:c,nx:u,ny:f,gain:h})};for(let t of[-1,1]){let n=+(t>0);[.126,.386,.642,.895,1.132].forEach((s,r)=>e(t*1.85,s+.00145,-3.646,2.071,.818,!0,n*512,r*130,512,130,.77));for(let s=0;s<3;s++)for(let r=0;r<7;r++)e(-5.261,.3901+r*.269,-2.56-s*1.86-t*.45,.839,.553,!0,(s*2+n)*170,650+54*r,170,54,.96);if(t>0)for(let s=0;s<10;s++)e(t*3.53,1.032+s*.159,-8.042,1.961,.335,!1,n*386,1028+35*s,386,35,.91);for(let s=0;s<4;s++)e(t*(s?1.12:1.36),1.25865+s*.316,-8.02,s?1.44:1.99,.266,!1,n*512,1378+s*37,512,37,.9),e(t*1.79,.2086+s*.164,-5.982,.901,.151,!1,772,1028+(4*n+s)*41,250,41,.93)}i.push({x:0,y:3.474,z:-4.314,u:[11.58,0],v:[0,8.628],normal:[0,-1,0],px:0,py:1536,nx:620,ny:504,gain:.81}),i.push({x:0,y:1.739,z:-8.63,u:[11.58,0],v:[0,0],normal:[0,0,1],px:620,py:1536,nx:404,ny:144,gain:.88});for(let t of[-1,1])i.push({x:5.796*t,y:1.739,z:-4.31,u:[0,t*8.62],v:[0,0],normal:[-t,0,0],px:620,py:t>0?1680:1860,nx:404,ny:180,gain:.84});return i}function m3(i){let e=new Map;return i.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial||!t.material.map||t.material.transparent)return;let n=t.geometry,s=n.attributes.position.count;if(!(!n.index||n.userData.confection||!n.attributes.normal)){if(t.isInstancedMesh){if(!n.userData.loin&&!(n.type==="BoxGeometry"&&n.parameters.width<.4))return}else if(n.type!=="BufferGeometry"||s<500)return;e.has(n)||e.set(n,{g:n,meshes:[]}),e.get(n).meshes.push(t)}}),[...e.values()]}function g3(i,e){let t=new Map,n=xo*_o;for(let{g:s,meshes:r}of i){let o=s.attributes.position.count,a=s.attributes.color;a||(a=new Wr(new Uint8Array(3*o).fill(255),3,!0),s.setAttribute("color",a));let l=0;for(let u=0;u<o;u++){let f=e[n++]/255;l+=f,a.setXYZ(u,a.getX(u)*f,a.getY(u)*f,a.getZ(u)*f)}a.needsUpdate=!0;let c=s.userData.loin;c&&!c.attributes.color&&c.setAttribute("color",new Wr(new Uint8Array(3*c.attributes.position.count).fill(Math.round(255*l/o)),3,!0));for(let u of r){let f=u.material;if(!f.vertexColors){if(!t.has(f)){let h=f.clone();h.vertexColors=!0,t.set(f,h)}u.material=t.get(f)}}}}function x3(i,e,t){let n=new yn(t.subarray(0,xo*_o),xo,_o,Gi);n.magFilter=Pt,n.minFilter=Jt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=[],r=[],o=[];for(let{x:u,y:f,z:h,u:d,v:p,px:x,py:g,nx:m,ny:v,normal:S}of e){let M=s.length/3;for(let[b,y]of[[0,0],[1,0],[1,1],[0,1]])s.push(u+(b-.5)*d[0]+(y-.5)*p[0],f+(S?.[1]===0?(y-.5)*3.478:0),h+(b-.5)*d[1]+(y-.5)*p[1]),r.push((x+2+b*(m-4))/xo,(g+2+y*(v-4))/_o);o.push(M,M+1,M+2,M,M+2,M+3)}let a=new ct;a.setAttribute("position",new Xe(s,3)),a.setAttribute("uv",new Xe(r,2)),a.setIndex(o);let l=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:n}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D atlas;void main(){gl_FragColor=vec4(.003,.003,.004,texture2D(atlas,v).r);}"}),c=new pt(a,l);c.layers.set(2),c.renderOrder=-2,i.add(c)}async function Tm(i,e){if(!window.cuireRayons&&!window.BKombresRayons)return;let t=m3(i),n=p3(),s=t.reduce((o,{g:a})=>o+a.attributes.position.count,xo*_o);window.cuireRayons&&window.cuireRayons({Matrix4:Ze,Matrix3:mt,Vector3:O},i,t,n,xo,_o,s);let r=await e(window.BKombresRayons);r?.length===s&&(g3(t,r),x3(i,n,r))}async function wm(i){if(!i||!window.DecompressionStream)return null;try{let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function _3(){let i=await wm(window.BKombres);if(!i||i.length!==1024*2432)return null;let e=new yn(i,1024,2432,Gi);return e.magFilter=Pt,e.minFilter=Jt,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}async function Am(i,e){let[t]=await Promise.all([_3(),Tm(i,wm)]);if(!t)return;e.occlusion.value=t;let n=(s,r,o,a,l,c,u,f,h,d)=>{let p=new gn({transparent:!0,depthWrite:!1,uniforms:{atlas:{value:t},rect:{value:new O((c+1)/2432,(u-2)/2432,f)},inverse:{value:d?1:0}},vertexShader:"varying vec2 v;uniform float inverse;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,inverse));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec3 rect;uniform sampler2D atlas;
    void main(){float a=texture2D(atlas,vec2(v.x,rect.x+v.y*rect.y)).r;
     gl_FragColor=vec4(.003,.002,.006,pow(a,1.12)*rect.z);}`}),x=new pt(new en(s,r),p);x.position.set(o,a,l),x.rotation.set(d,h,0,"YXZ"),x.renderOrder=2,x.layers.set(2),i.add(x)};n(5,1.25,0,1.053,-6.33,1024,256,.94,0,-Math.PI/2),n(5,2.5,0,2.3,-8.197,1280,512,.83,0,0),n(5.88,2.37,5.639,1.336,-4.63,2048,384,.93,-Math.PI/2,0),n(6,1.5,5.135,.814,-4.63,1792,256,.88,-Math.PI/2,-Math.PI/2)}function Em(i){let e=new ps(16773342,0,1.52,1.5);i.add(e);let t=new Yt,n=new O,s=null;return(r,o,a)=>{if(s&&r!==s&&e.intensity>.004){e.intensity=_t.damp(e.intensity,0,32,a);return}if(r&&s!==r){s=r,e.intensity=0;let c=r.o,{frigo:u}=c.userData;c.getWorldPosition(e.position),c.getWorldQuaternion(t),n.set(u?.24:0,u?.48:.35,u?.55:.76),e.position.add(n.applyQuaternion(t)),e.color.setHex(u?12641023:16773346)}let l=r?o*(r.o.userData.frigo?.115:.39):0;e.intensity=_t.damp(e.intensity,l,r?10:14,a),!r&&e.intensity<.001&&(e.intensity=0)}}var Xc=class{constructor(e,t,n){this.rt=new _n(512,512,{type:un,generateMipmaps:!0,minFilter:Jt,samples:0}),this.cam=new Qt,this.mat4={value:new Ze},this.force={value:1},this.actif=!0,this.q=n,this.epoque=-1,this.centre=new O,this.pose=new Yt,this.angle=-1,this.mobile=matchMedia("(pointer:coarse)").matches,this.mobile||(this.rt.samples=2),this.occlusion={value:null},this.volume=new wt(new O(-5.01,0,-5.76),new O(5.01,.004,.01)),this.clip=new Rn,this.vp=new Ze,t.onBeforeCompile=s=>{s.uniforms.tOcclusion=this.occlusion,s.uniforms.tMiroir={value:this.rt.texture},s.uniforms.mMiroir=this.mat4,s.uniforms.fMiroir=this.force,s.vertexShader=`uniform mat4 mMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMiroir=mMiroir*modelMatrix*vec4(position,1.);vSol=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D tMiroir,tOcclusion;uniform float fMiroir;varying vec4 vMiroir;varying vec3 vSol;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)},this.mesh=new pt(e,t),this.mesh.receiveShadow=!0}actualiser(e,t,n,s){if(!this.visible(e))return this.epoque=-1,!1;let r=t-this.epoque;if(this.epoque>=0){if(!n&&this.recent===!1&&(s||r<.16))return!1;let o=this.centre.distanceToSquared(e.position),a=Math.abs(this.pose.dot(e.quaternion));if(n&&r<(this.mobile?.058:.044)&&a>.9998&&o<.007&&Math.abs(e.fov-this.angle)<2.1)return!1}return this.recent=n,this.epoque=t,this.centre.copy(e.position),this.pose.copy(e.quaternion),this.angle=e.fov,!0}visible(e){return e.updateMatrixWorld(),this.clip.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.clip.intersectsBox(this.volume)}taille(e,t){this.epoque=-1;let n=this.q>1?Math.min(this.mobile?.436:.388,848/e):.33;this.rt.setSize(Math.max(64,e*n|0),Math.max(64,t*n|0))}rendre(e,t,n,s){if(this.force.value=this.actif?1:0,!this.actif||n.position.y<.05)return;let r=this.cam;n.updateMatrixWorld(),r.copy(n,!1),r.layers.set(0);let o=new O().setFromMatrixPosition(n.matrixWorld),a=new O(0,0,-1).transformDirection(n.matrixWorld);r.position.set(o.x,-o.y,o.z),r.up.set(0,1,0),r.lookAt(o.x+a.x,-o.y-a.y,o.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[0]*=.925,r.projectionMatrix.elements[5]*=.925;let l=new zn(new O(0,1,0),-.004).applyMatrix4(r.matrixWorldInverse),c=new Ct(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Ct((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]);this.mat4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),c.multiplyScalar(2/c.dot(f)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,this.trier?.(r,!0);let h=s.map(x=>x.visible);s.forEach(x=>{x.visible=!1}),this.mesh.visible=!1;let d=e.toneMapping,p=e.shadowMap.autoUpdate;e.toneMapping=hi,e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.render(t,r),e.setRenderTarget(null),e.toneMapping=d,e.shadowMap.autoUpdate=p,this.mesh.visible=!0,s.forEach((x,g)=>{x.visible=h[g]})}};var vh=.38,mi=.46,Pm=.12,Zi=1/90,_h=.105,Rm=[[12,20],[8,12],[8,12],[8,12]],Cm=2,yh=3,{clamp:Ua,smoothstep:Im}=_t;function Lm(i=!1,e=!1){let s=Vt(456,552),r=s.getContext("2d"),o="#f0eadc",a="#e01222",l="#100f10",c=552*Pm/mi,u=d=>{r.beginPath(),r.moveTo(d,d),r.lineTo(456-d,d),r.lineTo(456-d,552-c-d*.6),r.lineTo(456/2,552-d*1.1),r.lineTo(d,552-c-d*.6),r.closePath()};r.fillStyle=e?l:o,r.fillRect(0,0,456,552),r.strokeStyle=e?o:l,r.lineWidth=15,u(20),r.stroke();let f=Vt(322,512),h=f.getContext("2d");return h.drawImage(zs("couronne"),0,0,322,512),h.globalCompositeOperation="source-in",h.fillStyle=a,h.fillRect(0,0,322,512),r.drawImage(f,456/2-85,40,170,270),r.fillStyle=e?o:l,r.textAlign="center",r.textBaseline="alphabetic",i?(r.font='700 86px "BK"',r.fillText("BADDIES",456/2,375,366),r.font='700 92px "BK"',r.fillText("KILL",456/2,461),$t(s)):(r.font='700 64px "BK"',r.fillText("COLLECTION",456/2,374,364),r.fillStyle=a,r.font='700 104px "BK"',r.fillText("01",456/2,468),$t(s))}function Mh(i,e){let t=i+1,n=t*(e+1),s=new Float32Array(n*3),r=new Float32Array(n*2),o=[],a=[];for(let x=0;x<=e;x++)for(let g=0;g<=i;g++){let m=x*t+g,v=g/i,S=x/e,M=mi-Pm*Math.abs(2*v-1);s[m*3]=(v-.5)*vh,s[m*3+1]=-S*M,s[m*3+2]=.012*S*Math.sin(v*9+S*2),r[m*2]=v,r[m*2+1]=1-S*M/mi,g<i&&x<e&&o.push(m,m+t,m+1,m+1,m+t,m+t+1)}for(let x=0;x<=e;x++)for(let g=0;g<=i;g++){let m=x*t+g;x&&(a.push([m-t,m,1]),g&&a.push([m-t-1,m,.55]),g<i&&a.push([m-t+1,m,.55])),g&&x&&a.push([m-1,m,1]),x>1&&a.push([m-2*t,m,.07]),g>1&&x&&a.push([m-2,m,.1])}let l=new Uint16Array(a.length),c=new Uint16Array(a.length),u=new Float32Array(a.length),f=new Float32Array(a.length);a.forEach(([x,g,m],v)=>{l[v]=x*3,c[v]=g*3,f[v]=m,u[v]=Math.hypot(s[x*3]-s[g*3],s[x*3+1]-s[g*3+1],s[x*3+2]-s[g*3+2])});let h=new ct,d=new Ut(s.slice(),3),p=new Ut(new Float32Array(n*3),3);return d.setUsage(wc),p.setUsage(wc),h.setAttribute("position",d),h.setAttribute("normal",p),h.setAttribute("uv",new Ut(r,2)),h.setIndex(o),h.boundingSphere=new An(new O(0,-mi/2,0),mi),{nx:i,ny:e,l:t,n,repos:s,geo:h,pos:d,nor:p,A:l,B:c,D:u,R:f,index:Uint16Array.from(o),avant:s.slice()}}function Na({index:i,pos:e,nor:t,n}){let s=e.array,r=t.array;r.fill(0);for(let o=0;o<i.length;o+=3){let a=i[o]*3,l=i[o+1]*3,c=i[o+2]*3,u=s[l]-s[a],f=s[l+1]-s[a+1],h=s[l+2]-s[a+2],d=s[c]-s[a],p=s[c+1]-s[a+1],x=s[c+2]-s[a+2],g=f*x-h*p,m=h*d-u*x,v=u*p-f*d;r[a]+=g,r[a+1]+=m,r[a+2]+=v,r[l]+=g,r[l+1]+=m,r[l+2]+=v,r[c]+=g,r[c+1]+=m,r[c+2]+=v}for(let o=0;o<n*3;o+=3){let a=1/(Math.hypot(r[o],r[o+1],r[o+2])||1);r[o]*=a,r[o+1]*=a,r[o+2]*=a}e.needsUpdate=t.needsUpdate=!0}function Dm(i,e,t){let n=Mh(8,10);Na(n);let s=[!1,!0].map((g,m)=>{let v=new Ht({map:Lm(!0,g),side:Kt,roughness:.89,emissive:16777215,emissiveIntensity:.13});v.emissiveMap=v.map,v.onBeforeCompile=M=>{for(let[b,y]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])M.fragmentShader=M.fragmentShader.replace("#include <"+b+">",yt[b].replaceAll(y,"vec2(gl_FrontFacing?"+y+".x:1.-"+y+".x,"+y+".y)"))},v.customProgramCacheKey=()=>"bk-fanion-1";let S=new as(n.geo,v,m?4:2);return S.layers.set(2),i.add(S),S}),r=new jt,o=new Float32Array(7),a=new Float32Array(7),l=.558,c=new Rn,u=new Ze,f=new wt(new O(-1.88,e.y-mi,e.z-.36),new O(1.88,e.y+.05,e.z+.36)),h=-1,d=!1,p=0;t.angles=()=>Array.from(o),t.poussee=(g,m,v,S)=>{let M=Math.round(g/l)+3;if(M<0||M>6||Math.abs(g-(M-3)*l)>.154||m>0||m<-(M===3?mi:.31)){h=-1;return}(h!==M||S)&&(a[M]=Ua(a[M]-Math.sign(v)*(S?6.6:4.7),-7,7),M!==3&&t.rafale?.(),h=M)},t.satellites=(g,m,v)=>{for(let S=-3;S<=3;S++)if(S){r.position.set(S*l,e.y-.132,e.z);let M=r.position.distanceTo(v.position);if(r.position.project(v),Math.abs(r.position.z)>1)continue;let b=innerHeight*.5*v.projectionMatrix.elements[5]/M;if(Math.abs((r.position.x+1)*innerWidth*.5-g)<.13*b&&Math.abs((1-r.position.y)*innerHeight*.5-m)<.15*b)return M}return 0};let x=(g,m,v=0,S)=>{if(m&&d)return;if(S&&!m&&!c.setFromProjectionMatrix(u.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)).intersectsBox(f)){o.fill(0),a.fill(0),h=-1;return}if(m)o.fill(0),a.fill(0),d=!0;else for(d=!1,p=Math.min(.09,p+v);p>=1/90;){for(let y=0;y<7;y++){let _=(y?o[y-1]-o[y]:0)+(y<6?o[y+1]-o[y]:0);a[y]+=(53*_-(41+3*(y%3))*Math.sin(o[y])-4.15*a[y]+1.66*Math.sin(g*1.37+y*.67))/90}for(let y=0;y<7;y++)o[y]=Ua(o[y]+a[y]/90,-.99,.99);p-=1/90}let M=0,b=0;for(let y=-3;y<=3;y++)if(y){let _=Math.abs(y)%2;r.position.set(y*l,e.y+.012,e.z),r.scale.setScalar(.68),r.rotation.set(o[y+3],0,0),r.updateMatrix(),s[_].setMatrixAt(_?b++:M++,r.matrix)}for(let y of s)y.instanceMatrix.needsUpdate=!0};return x(0,!0),x}function Nm(i,{x:e,y:t,z:n},s){let r=new Ht({map:Lm(),roughness:.84,metalness:0,side:Kt,emissive:16777215,emissiveIntensity:.13});r.emissiveMap=r.map,r.onBeforeCompile=U=>{for(let[z,G]of[["map_fragment","vMapUv"],["emissivemap_fragment","vEmissiveMapUv"]])U.fragmentShader=U.fragmentShader.replace("#include <"+z+">",yt[z].replaceAll(G,"vec2(gl_FrontFacing?"+G+".x:1.-"+G+".x,"+G+".y)"))},r.customProgramCacheKey=()=>"bk-fanion-1";let o=s?1:0,a=Mh(...Rm[o]),l=new pt(a.geo,r);l.position.set(e,t,n),l.layers.set(2),i.add(l),l.updateMatrixWorld(),Na(a);let c=new O(e,t-mi/2,n),u=new An(c,mi*.8),f=new Rn,h=new Ze,d=new O,p=new O,x=new O,g=!1,m=new O,v=new O,S=new O,M=!1,b=0,y=0,_=0,T=1.15,R=!0,w=0,C=0,D=0;function A(U){o=U;let[z,G]=Rm[U];if(a.nx!==z||a.ny!==G){let Q=a,Y=Mh(z,G),V=Q.pos.array,ue=Y.pos.array;for(let fe=0;fe<=G;fe++)for(let $=0;$<=z;$++){let J=$/z*Q.nx,Z=fe/G*Q.ny,ae=Math.min(Q.nx-1,J|0),le=Math.min(Q.ny-1,Z|0),re=J-ae,W=Z-le,X=(le*Q.l+ae)*3,ne=(fe*Y.l+$)*3;for(let j=0;j<3;j++)ue[ne+j]=(V[X+j]*(1-re)+V[X+3+j]*re)*(1-W)+(V[X+Q.l*3+j]*(1-re)+V[X+Q.l*3+3+j]*re)*W}Y.avant.set(ue),a=Y,l.geometry=Y.geo,Q.geo.dispose(),Na(a)}w=C=D=0}function E(){_+=Zi,T*=.988;let U=a.pos.array,z=a.avant,G=a.nor.array,Q=a.n*3,Y=6.2*Zi*Zi,V=.34+.26*Math.sin(_*.83)+.2*Math.sin(_*2.17+1.3),ue=x.x+.3*Math.sin(_*.61)+T*1.1*Math.sin(_*7),fe=x.z-V-T*3.4,$=9*Zi;for(let W=a.l*3;W<Q;W+=3){let X=U[W]-z[W],ne=U[W+1]-z[W+1],j=U[W+2]-z[W+2],ce=.35*Math.sin(U[W]*17+_*3.1)*Math.sin(U[W+1]*11-_*2.3),de=Ua((G[W]*(ue*Zi-X)-G[W+1]*ne+G[W+2]*((fe+ce)*Zi-j))*$,-.004,.004);X=X*.994+G[W]*de,ne=ne*.994+G[W+1]*de-Y,j=j*.994+G[W+2]*de,z[W]=U[W],z[W+1]=U[W+1],z[W+2]=U[W+2],U[W]+=X,U[W+1]+=ne,U[W+2]+=j}if(M&&(b=Math.min(_h,b+_h*Zi/.1)),b){S.copy(m).sub(v).multiplyScalar(.3).clampLength(0,.035),v.add(S);for(let W=a.l*3;W<Q;W+=3){let X=U[W]-v.x,ne=U[W+1]-v.y,j=U[W+2]-v.z,ce=Math.hypot(X,ne,j)||1e-6;if(ce>=b)continue;let de=(b-ce)/ce,ge=X*de,q=ne*de,ee=j*de;U[W]+=ge,U[W+1]+=q,U[W+2]+=ee,z[W]+=ge*.4-S.x*.5,z[W+1]+=q*.4-S.y*.5,z[W+2]+=ee*.4}M||(b=0)}let{A:J,B:Z,D:ae,R:le}=a,re=a.l*3;for(let W=0;W<5;W++)for(let X=0;X<J.length;X++){let ne=J[X],j=Z[X],ce=U[j]-U[ne],de=U[j+1]-U[ne+1],ge=U[j+2]-U[ne+2],q=Math.sqrt(ce*ce+de*de+ge*ge)||1e-6,ee=ne<re,pe=(q-ae[X])/q*le[X]*(ee?1:.5);U[j]-=ce*pe,U[j+1]-=de*pe,U[j+2]-=ge*pe,ee||(U[ne]+=ce*pe,U[ne+1]+=de*pe,U[ne+2]+=ge*pe)}}function I(){let U=a.pos.array,z=a.repos,G=.024*(1+T);for(let Q=0;Q<U.length;Q+=3){let Y=-z[Q+1]/mi;U[Q]=z[Q],U[Q+1]=z[Q+1],U[Q+2]=z[Q+2]+G*Y*(Math.sin(_*1.7+Y*3+z[Q]*6)-.5)}a.avant.set(U)}function L(){a.pos.array.set(a.repos),a.avant.set(a.repos),Na(a),y=0,R=!0}let N=new O;function H(U,z){let G=1e9,Q=-1e9,Y=1e9,V=-1e9;for(let[ue,fe]of[[-.5,0],[.5,0],[-.5,-1],[.5,-1]]){if(N.set(e+ue*vh,t+fe*mi,n).project(U),N.z<-1||N.z>1)return null;let $=(N.x+1)*innerWidth/2,J=(1-N.y)*innerHeight/2;G=Math.min(G,$),Q=Math.max(Q,$),Y=Math.min(Y,J),V=Math.max(V,J)}return{x0:G-z,x1:Q+z,y0:Y-z,y1:V+z}}return{rafale(){R||(T=Math.max(T,.51))},touche(U,z,G,Q=0){if(R)return 0;let Y=this.satellites?.(U,z,G);if(Y)return Y;let V=H(G,0);if(!V)return 0;let ue=Q>6?Ua((54-(V.x1-V.x0))/2,5,Q):Q;return U>=V.x0-ue&&U<=V.x1+ue&&z>=V.y0-ue&&z<=V.y1+ue?c.distanceTo(G.position):0},viser(U,z=!1){let G=U?.direction.z,Q=U&&Math.abs(G)>.08?(n-U.origin.z)/G:-1;if(!(Q>0)){this.poussee?.(9,0,1),M=!1;return}if(this.poussee?.(U.origin.x+Q*U.direction.x-e,U.origin.y+Q*U.direction.y-t,G,z),d.copy(U.origin).addScaledVector(U.direction,Q-_h*.4),d.x-=e,d.y-=t,d.z-=n,Math.abs(d.x)>vh/2+.16||d.y>.1||d.y<-mi-.16){M=!1;return}m.copy(d),M||(v.copy(d),b=0),M=!0},frapper(U){if(this.viser(U,!0),!M||o>=Cm)return;let z=a.pos.array,G=a.avant,Q=Math.sign(U.direction.z);for(let Y=a.l*3;Y<z.length;Y+=3){let V=Math.hypot(z[Y]-m.x,z[Y+1]-m.y),ue=1-Im(V,0,.2);G[Y+2]-=Q*ue*.011}},avancer(U,z,G,Q){if(G||o===yh){R||L(),M=!1;return}if(g&&U>0){d.copy(z.position).sub(p).divideScalar(U),d.y=0;let fe=1-Im(Math.hypot(z.position.x-e,z.position.z-n),.5,2.1);x.lerp(d.clampLength(0,2.6).multiplyScalar(fe*.9),1-Math.exp(-U*6))}if(p.copy(z.position),g=!0,R=!1,z.updateMatrixWorld(),!f.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)).intersectsSphere(u))return;let Y=performance.now();if(y=Math.min(y+U,Zi*8),o===Cm)_+=U,T*=Math.exp(-U),I(),y=0;else for(;y>=Zi;)E(),y-=Zi;if(!Number.isFinite(a.pos.array[a.pos.array.length-1])){A(yh),L();return}if(Na(a),!Q||(w+=performance.now()-Y,C+=U,++D<60))return;let V=w/D,ue=C/D;this.cout=V,w=C=D=0,(V>2.2||V>.9&&ue>.029)&&A(o+1)},cout:0,forcer:U=>A(Ua(U,0,yh)),etat(U){let z=a.pos.array,G=9,Q=-9,Y=9,V=9,ue=-9;for(let fe=0;fe<z.length;fe+=3)G=Math.min(G,z[fe]),Q=Math.max(Q,z[fe]),Y=Math.min(Y,z[fe+1]),V=Math.min(V,z[fe+2]),ue=Math.max(ue,z[fe+2]);return{voisins:this.angles?.(),niveau:o,points:a.n,cout:this.cout,immobile:R,contact:M,boite:[G,Q,Y,V,ue],ecran:H(U,0)}}}}function Um(i){let e=new Set,t=new Map;i.traverse(s=>{if(s.isInstancedMesh)for(let r of[s.material].flat())e.add(r)});let n=s=>{if(!e.has(s)||s.transparent&&s.side===Kt)return s;if(!t.has(s)){let r=new Nn;t.set(s,Object.create(s,{id:{value:r.id},uuid:{value:r.uuid}}))}return t.get(s)};return i.traverse(s=>{!s.isMesh||s.isInstancedMesh||(s.material=Array.isArray(s.material)?s.material.map(n):n(s.material))}),t.size}var Sh=i=>window.BKdata[i];async function y3(i){let e=Sh(i.modele+".glb").split(",")[1],t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),a=>a.charCodeAt(0)),{scene:n}=await new Xi().parseAsync(t.buffer,"");n.traverse(a=>{a.isMesh&&(fo(a,!0),a.material.map&&(a.material.map.anisotropy=8),ho(a.material))});let s=new wt().setFromObject(n,!0),r=s.getSize(new O),o=new Dt;return n.position.sub(s.getCenter(new O)),o.add(n),o.scale.setScalar(Math.min((i.type==="debardeur"?.55:.76)/r.y,1/r.x)),o}var bh=Math.PI,yr=bh/2,qc=O,Fm=(i,e=1)=>new it(i).multiplyScalar(e),qn=(i,e=.45,t=0,n={})=>new Ht({color:i,roughness:e,metalness:t,...n}),Ei=(i,e=1,t=null,n={})=>new En({color:Fm(i,e),map:t,...n}),Yc=(i,e,t)=>{let n=Vt(i,e);return t(n.getContext("2d"),i,e),$t(n)};function yo(i,e="#fff",t="#141617",n=1,s=5){return Ei(16777215,n,Yc(1024,Math.round(1024/s),(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="700 "+Math.round(a*.91)+'px "BK"',r.fillText(i,o/2,a*.45,o*.95)}))}async function Om(i,e,t){let n=412,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=new Li,o=[],a=[],l=new Map,[c,u]=await Promise.all([Promise.all(["diff","nor_gl","rough"].map(Ee=>new Bi().loadAsync(Sh("garage_floor_"+Ee+"_1k.jpg")))),Promise.all(e.map(Ee=>y3(Ee))),u0()]),f=null,h=async Ee=>{let ke=await new Bi().loadAsync(Sh(Ee+".webp"));return ke.colorSpace=Ot,ke.anisotropy=6,ke},d=new kt,p=new en,x=new Gt(1,1,1,16),g=new Ni(1,12,8),m=new an(1,.057,7,30);function v(Ee,ke,Le,$e=0,lt=r){let gt=new Dt;return gt.position.set(Ee,ke,Le),gt.rotation.y=$e,lt.add(gt),gt}function S(Ee,ke,Le,$e,lt,gt,ie=1,se=1,Re=1,Fe=0,Be=0,Je=0){let ht=new pt(ke,Le);return ht.position.set($e,lt,gt),ht.scale.set(ie,se,Re),ht.rotation.set(Fe,Be,Je),Ee.add(ht),ht}function M(Ee,ke,Le,$e,lt,gt,ie=1,se=1,Re=1,Fe=0,Be=0,Je=0){let ht=ke.uuid+(Array.isArray(Le)?Le.map(zt=>zt.uuid).join(":"):Le.uuid);l.has(ht)||l.set(ht,{geo:ke,mat:Le,list:[]});let xn=new Ze().compose(new qc($e,lt,gt),new Yt().setFromEuler(new sn(Fe,Be,Je)),new qc(ie,se,Re));return Ee.updateWorldMatrix(!0,!1),l.get(ht).list.push(xn.premultiply(Ee.matrixWorld)),xn}let b=(Ee,ke,...Le)=>M(Ee,d,ke,...Le),y=(Ee,ke,Le,$e,lt,gt,ie,se=0,Re=0,Fe=0)=>M(Ee,p,ke,Le,$e,lt,gt,ie,1,se,Re,Fe),_=(Ee,ke,Le,$e,lt,gt,ie,se="y")=>M(Ee,x,ke,Le,$e,lt,gt,ie,gt,se==="z"?yr:0,0,se==="x"?yr:0);function T(Ee,ke,Le,$e){let lt=new vi($e.map(gt=>new qc(...gt)));S(Ee,new Ui(lt,Math.max(14,$e.length*3),Le,7,!1),ke,0,0,0)}function R(Ee,ke,Le,$e,lt,gt,ie,se,Re="",Fe=10){let Be=S(Ee,d,Q,Le,$e,lt,gt,ie,se);return o.push({id:ke,o:Be,label:Re,max:Fe}),Be}function w(Ee,ke,Le,$e,lt,gt){let ie=new ps(Ee,ke,gt,1.8);return ie.position.set(Le,$e,lt),r.add(ie),ie}let C=qn(8620433,.27,.87),D=qn(15592941,.16,.94),A=qn(1315864,.54,.19),E=qn(2566187,.3,.76),I=qn(592140,.55),L=qn(12369088,.34,.68),N=qn(15000022),H=qn(13110302,.27,.43),U=Ei(16768938,3),z=Ei(14491174,1.52),G=Ei(15267839,1.33),Q=new En({visible:!1}),Y=qn(10930382,.19,.38,{transparent:!0,opacity:.076,depthWrite:!1,envMapIntensity:1.55,side:Kt}),V=Hp(Vp()),ue=m0(),fe=Ei(0,1,ue,{transparent:!0,depthWrite:!1,opacity:.94});function $(Ee,ke,Le,$e,lt){y(Ee,fe,ke,.008,Le,$e,lt,-yr)}r.background=Fm(461590),r.fog=new Bo(2631731,.015);let[J,Z,ae]=c;J.colorSpace=Ot,c.forEach(Ee=>{Ee.wrapS=Ee.wrapT=mn,Ee.repeat.set(2.5,2),Ee.anisotropy=8});let le=new Xc(new en(12.4,8.65).rotateX(-yr).translate(0,0,-4.32),qn(13748670,.82,.025,{map:sm(J,s),normalMap:Z,roughnessMap:ae,normalScale:new Te(.096,.096),envMapIntensity:.32}),2);r.add(le.mesh);let re={scene:r,groupe:v,b,pl:y,mesh:S,cible:R,serie:M,tube:_,metal:E,chrome:D,acier:C,black:I,joint:A,red:z,rouge:H,glace:G,ombre:fe,sign:yo,print:Yc,lit:Ei,std:qn,map:J,normalMap:Z,roughnessMap:ae,reel:s,solOmbre:$,rond:x,sphere:g,alum:L,blanc:N,verre:Y,arrondi:m};rm(re),pm(re),im(re),lm(re);let W=t.canettes.map((Ee,ke)=>Ei(16777215,.85,Yc(256,72,(Le,$e,lt)=>{Le.fillStyle="#ffedde",Le.fillRect(0,0,$e,lt),Le.fillStyle="#181917";for(let gt=7;gt<99;gt+=4)Le.fillRect(gt,7,1+s()*3,44);Le.font="bold 20px sans-serif",Le.fillText("BK  0"+(ke+1),10,69),Le.fillStyle="#cd0b16",Le.font='700 50px "BK"',Le.fillText("330 ML",113,54,139)}))),X=Ia(16),ne=e.find(Ee=>Ee.type==="debardeur"),j=Ia(9);X.corps.userData.loin=j.corps,X.metal.userData.loin=j.metal,g.userData.loin=new Ni(1,7,5),x.userData.loin=new Gt(1,1,1,8);let ce=I0(ne),de=-bh*.94,ge=V.normalMap.clone();ge.repeat.set(1,1),ge.needsUpdate=!0,ce.normalMap=ge,ce.normalScale=new Te(.37,.37);let q=await D0({serie:M,produits:e,espace:t,models:u}),ee=(Ee,ke,Le,$e,lt,gt,ie)=>{let se=-yr+gt+(s()-.5)*.31;q.ajouter("can"+ie,[M(Ee,X.corps,ce,ke,Le,$e,lt,lt,lt,0,se),M(Ee,X.metal,L,ke,Le,$e,lt,lt,lt)],ce)},pe=Sm(re),Ae=qn(8229786,.44,.3,{emissive:4617347,emissiveIntensity:.39}),k=mm(re),qe=yo("500 ml","#181a20","#e6e5dc",.95,3.55),_e=["EAUX  &  JUS","BADDIES KILL","TH\xC9S  &  SODAS"].map(Ee=>yo(Ee,"#ebe9dd","#19252a",.91,7)),We=qn(592654,.62);for(let Ee=0;Ee<3;Ee++){let ke=v(-5.705,0,-2.56-Ee*1.86,yr);b(ke,E,0,1.31,0,1.85,2.62,.24),b(ke,Ae,0,1.32,.132,1.76,2.12,.035),b(ke,A,0,.16,.39,1.852,.32,.78),b(ke,C,0,2.455,.39,1.852,.3,.78),b(ke,A,0,2.45,.774,1.81,.27,.033),y(ke,_e[Ee],0,2.454,.796,1.15,.161),Ee!==1&&b(ke,z,Ee===0?-.92:.92,1.323,.81,.012,2.53,.014);for(let Le of[.06,2.586])b(ke,z,0,Le,.81,1.85,.012,.014);for(let Le=0;Le<11;Le++)b(ke,We,0,.052+Le*.021,.794,1.74,.013,.028);for(let Le of[-.899,0,.899]){b(ke,E,Le,1.32,.47,.057,2.02,.715),b(ke,C,Le,1.32,.828,.021,1.99,.018);for(let $e of[-1,1])Math.abs(Le+$e*.045)<.9&&b(ke,G,Le+$e*.045,1.32,.682,.016,1.994,.014)}for(let Le of[-1,1]){let $e=.45*Le;y(ke,V,$e,1.326,.81,.834,1.965);for(let lt of[.35,2.29])b(ke,E,$e,lt,.81,.87,.042,.056);_(ke,D,Le*.11,1.38,.898,.016,.65);for(let lt of[1.06,1.7])_(ke,C,Le*.11,lt,.85,.017,.106,"z");for(let lt=0;lt<7;lt++){let gt=.38+lt*.269;b(ke,C,$e,gt,.444,.84,.019,.555),b(ke,A,$e,gt+.012,.727,.838,.031,.018);let ie=Ee===1?lt<2||lt>4:lt!==3&&lt!==(Le>0==(Ee===0)?4:2);for(let se=0;se<3;se++)y(ke,ie?qe:W[Ee],$e+(se-1)*.285,gt+.015,.738,.103,.029);for(let se=0;se<8;se++)for(let Re=0;Re<1;Re++){if(s()<.03)continue;let Fe=$e+(se-3.5)*.099,Be=.63-Re*.104-s()*.012;if(ie){let ht=[[0,3,5,6,7,0,6],[3,0,5,7,2,6,0],[4,2,1,1,4,2,1]][Ee][(lt+(Le>0?2:0)+(se>=5?1:0))%7];k(ke,Fe,gt+.01,Be,ht);continue}ee(ke,Fe,gt+.01,Be,1.29,lt%3===1?de:0,Ee)}}}$(ke,0,.76,4.4,1.3),R(ke,"can"+Ee,0,1.29,.831,1.84,Ee===1?.8:.63,.09,ne.court,8).userData.frigo=!0}let ye=v(5.72,0,-4.63,-yr);b(ye,E,0,1.35,0,5.92,2.7,.1);for(let Ee=0;Ee<27;Ee++)b(ye,C,0,.05+.1*Ee,.06,5.89,.01,.024);let St=5.76/e.length;for(let Ee=0;Ee<=e.length;Ee++){let ke=(Ee-e.length/2)*St;for(let Le of[.18,.75])_(ye,C,ke,1.31,Le,.031,2.62);for(let Le of[.12,.78,2.07,2.55])_(ye,C,ke,Le,.465,.023,.61,"z")}for(let Ee of[.12,.78,2.53])b(ye,A,0,Ee,.465,5.88,.059,.81),b(ye,C,0,Ee,.883,5.88,.03,.044),b(ye,C,0,Ee-.034,.79,5.77,.013,.024);_(ye,D,0,2.16,.54,.022,5.84,"x");let Ke=Ei(16777215,.85,h0(),{transparent:!0});for(let Ee=0;Ee<e.length;Ee++){let ke=(Ee-(e.length-1)/2)*St,Le=e[Ee],$e=v(ke,0,.54,0,ye),lt=u[Ee];lt.rotation.y=Le.pose==="dos"?bh:0,lt.scale.multiplyScalar(1.13);let gt=new wt().setFromObject(lt).getSize(new qc);if(lt.position.set(0,1.99-gt.y/2,.016),$e.add(lt),window.BKombres||y($e,fe,0,1.53,-.42,2.3,1.84),Le.type==="debardeur")V0({g:$e,tube:_,mesh:S,chrome:D,metal:E,rouge:H},1.99,gt.y,.81);else{T($e,D,.006,[[-.032,2.147,0],[-.031,2.176,0],[0,2.19,0],[.031,2.16,0],[.021,2.123,.013],[0,2.083,.022],[0,1.971,.022]]),_($e,C,0,2.005,.022,.011,.036),T($e,E,.011,[[-.249,1.897,.026],[-.215,1.924,.026],[-.134,1.945,.024],[0,1.974,.022],[.134,1.945,.024],[.215,1.924,.026],[.249,1.897,.026]]);for(let se of[-1,1])_($e,A,se*.211,1.912,.027,.013,.043,"x")}let ie=yo((Ee+1).toString().padStart(2,"0")+"    /    "+Le.court.toUpperCase(),"#e5e6db","#0d0e11",1.25,6);y($e,ie,0,2.343,.12,1.334,.211),b($e,U,0,2.215,.125,1.13,.009,.071),b($e,C,0,2.236,.116,1.156,.027,.093);for(let se=0;se<3;se++){let Re=(se-1)*.53;b($e,A,Re,.427,-.05,.391,.5,.525),y($e,Ke,Re,.427,.218,.2,.11),(Le.type!=="debardeur"||se!==1)&&pe.plier($e,["tee-noir","tee-blanc","deb-blanc","veste-jean"].indexOf(Le.modele),se,Re)}$($e,0,.31,3,1.32),R($e,Le.id,0,1.37,.065,1.8,2.25,.44,Le.court,8).userData.rack=!0}let at=q.simple,B=q.pack,P=Ei(16718374,2.1,d0(),{transparent:!0,depthWrite:!1}),oe=nm({stock:q,couronne:P,reel:s,groupe:v,b,pl:y,mesh:S,cible:R,serie:M,curve:T,tube:_,rond:x,metal:E,chrome:D,acier:C,black:I,joint:A,red:z,rouge:H,chaud:U,ombre:fe,produits:e,espace:t,sign:yo,print:Yc,lit:Ei,std:qn}),Pe=await gm(re,h);a.push(...Pe.videos);let Me=v(0,0,-6.33),{plaque:Ne,inoxClair:ze,afficherVente:Se,pos:be}=oe.comptoir(Me);Ne(Me,ze,0,.603,.499,2.502,.406,.048,.045),Ne(Me,qn(4790558,.38),0,.603,.531,2.456,.365,.021,.029);let Ue=yo("COLLECTION   01","#fff1d2","#47191c",.92,8);y(Me,Ue,0,.603,.548,1.6,.2);let K=Vt(512,284),we=$t(K);y(be,Ei(16777215,1.37,we),0,.362,.049,.578,.323,-.14);function ve(Ee,ke){let Le=K.getContext("2d");Le.fillStyle="#021914",Le.fillRect(0,0,512,284),Le.fillStyle="#a1fbe0",Le.font='500 27px "Code"',Le.fillText("BK  /  CAISSE 01",31,52),Le.fillText("-------------------------",31,78),Le.font='700 105px "BK"',Le.fillText(Ee?ke:ke||"BIENVENUE",27,182,460),Le.font='500 27px "Code"',Le.fillText(Ee?Ee+" ARTICLE"+(Ee>1?"S":""):"GEN\xC8VE",31,252),we.needsUpdate=!0,Se(Ee,ke)}ve(0,""),R(Me,"cart",0,.512,.457,2.56,.988,.043),R(be,"cart",0,.352,.071,.7,.43,.075,"Passer \xE0 la caisse");for(let Ee=0;Ee<3;Ee++){let ke=v((Ee-1)*.091,1.112,.064,(Ee-1)*.14,Me),Le=.323;Ee===1?M(ke,at,B,0,0,0,Le,Le,Le):q.paquet(ke,Ee?"pack1":"pack0",0,0,0,Le,0),R(ke,["pack0","sticker","pack1"][Ee],0,0,.008,.088,.127,.057)}for(let Ee of[-1,1]){let ke=v(Ee*.985,1.052,.02,-Ee*.16,Me),Le=.323,$e=.2*Le+.008,lt=.317*Le;b(ke,I,0,-.004,0,.25,.012,.106);for(let se=0;se<3;se++)for(let Re=0;Re<3-se;Re++)q.paquet(ke,Ee<0?"pack0":"pack1",(Re-(2-se)/2)*$e,lt*(se+.5)+.003,(s()-.5)*.01,Le,(s()-.5)*.12);let gt=v(Ee*.426,1.115,.247,-Ee*.075,Me);q.etui(gt,+(Ee>0));let ie=R(gt,"case"+ +(Ee>0),0,0,0,.382,.131,.126,"Cartouche \xB7 "+(Ee>0?"Blanc":"Noir"),6.6);ie.userData.etui=!0,R(ke,Ee<0?"pack0":"pack1",0,.16,0,.235,.32,.108)}let Oe=v(-1.524,1.176,.24,.155,Me),Ce=pe.poste(Oe);w(16772571,1.52,.14,3.17,-3.54,5.94);let Ie={x:0,y:3.413,z:-5.805};_(r,C,0,3.43,Ie.z,.012,3.8,"x");for(let Ee of[-1.85,-.91,0,.91,1.85])_(r,E,Ee,3.455,Ie.z,.007,.055);let et=await fm(re,Me),ut=await Mm(re),De=bm(r,l);le.trier=De;let ot=new zi(13884922,12035744,.49);r.add(ot);for(let Ee of[-1.4,1.4])w(16724016,.022,Ee,.086,-5.698,.93);for(let Ee of[-1,1])w(16772048,2.36,Ee*1.257,2.644,-7.008,3.51),w(Ee<0?16768420:16772057,Ee<0?3.14:2.65,Ee*3.47,2.93,-6.69,4.5),w(13359344,1.62,Ee*2.45,3.18,-1.32,5.26);w(13033215,1.79,-4.13,2.75,-5.76,5.5),w(13033215,1.71,-4.07,2.65,-2.86,4.38),w(16773089,2.84,4.18,2.267,-5.976,4.98),w(16774119,2.75,4.07,2.266,-3.18,4),w(16770758,5.46,.08,2.91,-5.95,4.32),window.cuireBK&&window.cuireBK({Matrix4:Ze,Vector3:O},r),await Am(r,le),performance.mark("geometrie"),r.environment=await H0(i,r,le),r.environmentIntensity=.33;let ft=Em(r),Ve=Nm(r,Ie,matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4);Um(r);let Rt=Dm(r,Ie,Ve),Wt=matchMedia("(prefers-reduced-motion: reduce)"),$n=c0(e,u,async Ee=>{let ke=i.getRenderTarget();i.setRenderTarget(Ss.cible);let Le=i.compileAsync(Ee,Ss.cam,r);i.setRenderTarget(ke),await Le}),Ss={cible:null,cam:null};function Ws(Ee,ke,Le,$e,lt,gt=1,ie=!0){oe.eclairer(gt,ke),ut.step(Ee,ke,Le),$n.avancer(Ee,ke,Wt.matches||$e),Ve.avancer(Ee,Le,Wt.matches||!!navigator.connection?.saveData,ie),Rt(ke,Wt.matches||!!navigator.connection?.saveData,Ee,Le),Ce(ke),et.maj(Ee,Wt.matches),Pe.maj(Le,ke,$e,Wt.matches||!!navigator.connection?.saveData)}return{servir:et.servir,scene:r,sol:le,trier:De,stock:q,tissus:f,focus:o,maj:Ws,afficheur:ve,clips:a,signal:ft,chargerVille:ut.chargerVille,souffle:$n,fanion:Ve,compilation:Ss}}function Bm(){return{produits:[{id:"tee-blanc",nom:"T-shirt blanc",court:"T-shirt blanc",type:"tee",couleur:"#f1efea",fond:"rouge",pose:"dos",prix:null},{id:"tee-noir",nom:"T-shirt noir",court:"T-shirt noir",type:"tee",couleur:"#141315",fond:"noir",pose:"dos",prix:null},{id:"deb-blanc",nom:"D\xE9bardeur blanc",court:"D\xE9bardeur",type:"debardeur",couleur:"#f3f1ec",fond:"rouge",pose:"face",prix:null},{id:"veste-jean",nom:"Veste en jean",court:"Veste en jean",type:"veste",couleur:"#a29d97",fond:"denim",pose:"dos",prix:null}]}}window.creerBoutique=async({canvas:i,plateau:e,stick:t,spots:n,items:s,rayons:r,selectThing:o,highlight:a,help:l,reduced:c,perdu:u,basketState:f,held:h})=>{let d=i.getContext("webgl2");if(!d?.getExtension("EXT_color_buffer_float")&&!d?.getExtension("EXT_color_buffer_half_float"))throw Error("Contexte incompatible avec les reflets");let p=new co({canvas:i,context:d,antialias:!1,powerPreference:"high-performance"});p.shadowMap.enabled=!0,p.shadowMap.type=or,p.toneMapping=ha,p.toneMappingExposure=.97;let x=new Qt(62,1,.038,62);x.rotation.order="YXZ",x.layers.enable(2);let g=new Map(Bm().produits.map(ie=>[ie.id,ie])),m=r.portants.map(ie=>{let se=s.get(ie),Re=g.get(se?.modele||ie);if(!Re)throw Error("Mod\xE8le du portant absent");return{...Re,id:ie,modele:Re.id,court:se?.nom||"Indisponible",prix:se?.prix??0,tarif:se?se.statut==="archive"?"Archive":se.statut==="bientot"?"Bient\xF4t":se.prix+" \u20AC":"Indisponible"}}),v=ie=>ie.map(se=>{let Re=m.findIndex(Fe=>Fe.id===se);if(Re<0)throw Error("Emplacement 3D sans mod\xE8le");return Re}),S={comptoir:v(r.paquets),canettes:v(r.canettes)},M=document.querySelector("#pack-pin"),b=document.querySelector("#cam-pin");b.onclick=()=>o("cam04"),performance.mark("moteur");let y=await Om(p,m,S);if(u())throw Error("Contexte perdu pendant le chargement");performance.mark("monde");let _=B0(y.scene),T=null,R=null,w=null,C={imagesMonde:0,imagesPrise:0,repos:!1,exemplaires:y.stock.units.length,uid:null,appels:0,textures:0,triangles:0,geometries:0};p.info.autoReset=!1;let D=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4,A=z0(p,y.scene,x,D),E=A.target,I=null,L=null,N=null,H=!0,U=0,z=52,G=62,Q=D?89e4:177e4,Y=Q,V=0,ue=0,fe=0,$=0,J=!0,Z=.03,ae=!0;function le(){let ie=innerWidth,se=innerHeight,Re=Math.min(Math.max(1,devicePixelRatio),1.85,Math.sqrt(Y/(ie*se)));p.setSize(Math.round(ie*Re),Math.round(se*Re),!1),A.setSize(i.width,i.height),y.sol.taille(i.width,i.height),x.aspect=ie/se,z=ne(Math.atan(Math.max(.47,.885/x.aspect))*360/Math.PI,50,82),G=Math.max(z,x.aspect>1.45?76:x.aspect<.59?92:65),j.home[5]=x.aspect>1.45?ne((Math.atan(1.195/x.aspect)*360/X-z)/(G-z),.49,1):1,x.fov=_t.lerp(z,G,U),j.counter[1]=-7.61+ne((x.aspect<.82?2.16:2.72)/(x.aspect*Math.tan(z*Math.PI/360)),4.94,5.99);let Fe=ne((1.62-x.aspect)*2.5,0,1);j.counter[3]=-.015-.03*Fe,j.counter[4]=1.88-.064*Fe,j.counter[5]=G<=z?0:ne((61.5-z)/(G-z),0,1),j.home[1]=x.aspect<.87?-.26:-.15,j.home[2]=0,j.cafe[1]=x.aspect<.82?-6.94:-6.61,j.cafe[4]=x.aspect<.82?1.43:1.52,j.billets[1]=x.aspect<.82?-6.43:-6.75;let Be=x.aspect>=1.55,Je=Be?2.62:1.04,ht=Math.max(G,Math.min(116,Math.atan((Be?1.33:.675)/x.aspect)*360/X));j.rack[0]=Je,j.cold[0]=-Je,j.cold[4]=j.rack[4]=Be?1.55:2.28,j.cold[3]=j.rack[3]=Be?-.062:-.147,G===z&&ht>z&&(j.home[5]=0,G=ht),j.cold[5]=j.rack[5]=G===z?1:(ht-z)/(G-z),j.door[2]=X+.246,j.home[3]=x.aspect<.87?-.105:-.09,I?_e():!R&&L&&j[L]&&!ce.length&&pe(j[L]),x.updateProjectionMatrix(),R&&T.cadrer(),ae=!0}addEventListener("resize",()=>{J||le()});let re=x.position,W=x.rotation,X=Math.PI,ne=_t.clamp,j={counter:[0,-3.22,0,-.045,1.816,0],cafe:[-3.63,-6.61,0,-.076,1.52,0],billets:[4.007,-6.75,0,-.046,1.61,0],home:[0,-.15,0,-.09,1.58],cold:[-1,-4.42,X/2,-.057,1.59],rack:[1,-4.63,-X/2,-.059,1.514],door:[1.78,-1.96,X+.246,.084,1.55,0]},ce=[],de=null,ge=null,q=0,ee=0;function pe([ie,se,Re,Fe,Be,Je=1]){U!==Je&&(U=Je,x.fov=_t.lerp(z,G,Je),x.updateProjectionMatrix()),re.set(ie,Be,se),W.set(Fe,Re,0),ae=!0}function Ae(ie,se=!1){let Re=r0([re.x,re.z],ie.slice(0,2));if(!Re)return!1;let Fe=o0(Re),Be=[re.x,re.z,W.y,W.x,re.y,U],Je=ie.slice();Je[5]??=1,Je[2]=Be[2]+Math.atan2(Math.sin(Je[2]-Be[2]),Math.cos(Je[2]-Be[2]));let ht=se?Math.max(.22,Fe.longueur/2.65):ne(.42+Fe.longueur*.141+Math.abs(Je[2]-Be[2])*.095,.49,1.73);return ce=[{from:Be,to:Je,duration:ht,age:0,guide:Fe}],se&&_.placer(Je[0],Je[1]),!0}function k(){ge=null,q=ee=0,t.firstElementChild.style.transform=""}function qe(){Ce=null,Ie=null,ce=[],_.effacer(),de=null,k(),h.clear()}function _e(){let ie=x.aspect<.82;if(I.numero===4){let{x:se,y:Re,z:Fe,yaw:Be,pitch:Je}=xh;re.set(se,Re,Fe),W.set(Je,Be,0),x.fov=ne(Math.atan(.958/x.aspect)*360/X,69,101)}else re.set(-3.48,3.13,-1.22),W.set(ie?-.36:-.39,ie?-.56:-.573,0),x.fov=ie?ne(Math.atan(.431/x.aspect)*360/X,70,91):54;x.updateProjectionMatrix(),ae=!0}function We(ie,se=4){if(ie&&I&&se!==I.numero){I.numero=se,_e(),y.sol.epoque=-1;return}if(ie!==!!I){if(ft.stop(),qe(),Ce=Ie=null,H=!1,ie)I={pose:[re.x,re.z,W.y,W.x,re.y,U],anchor:L,numero:se},L=null,e(!1),M.hidden=!0,_e();else{let Re=I;I=null,L=Re.anchor,pe(Re.pose),a(L),x.fov=_t.lerp(z,G,U),x.updateProjectionMatrix(),y.sol.epoque=-1,ae=!0}y.signal(null,0,1)}}function ye(ie){if(!(I||R)&&Object.hasOwn(j,ie)){if(ft.stop(),qe(),H=!1,Ce=null,Ie=null,L=ie,a(ie),c.matches){pe(j[ie]);return}Ae(j[ie])||(L=null,a(null))}}function St(ie,se){let Re=re.x,Fe=re.z;Os([Re,Fe],[Re+ie,Fe+se])?(re.x+=ie,re.z+=se):(Os([Re,Fe],[Re+ie,Fe])&&(re.x+=ie),Os([re.x,Fe],[re.x,Fe+se])&&(re.z+=se)),ae=!0}let Ke=(...ie)=>Number(ie.some(se=>h.has(se)));function at(ie){let se=q+Ke("d")-Ke("q","a"),Re=ee+Ke("z","w","arrowup")-Ke("s","arrowdown"),Fe=Ke("arrowleft")-Ke("arrowright"),Be=ie*2.15;if((se||Re)&&(re.y>1.82||U>1.01)){let Je=c.matches?1:1-Math.exp(-9*ie);pe([re.x,re.z,W.y,W.x,_t.lerp(re.y,1.58,Je),_t.lerp(U,1,Je)])}if(Fe||se||Re){L&&(L=null,a(null)),H=!1,ce=[],_.effacer(),W.y+=Fe*ie*1.72;let Je=Math.cos(W.y),ht=Math.sin(W.y),xn=Be/Math.max(1,Math.hypot(se,Re));St((se*Je-Re*ht)*xn,(-Re*Je-se*ht)*xn);return}if(!ce.length&&!H&&!de&&!Ie&&!w&&ft.avancer(ie,Ce&&we(Ce.x,Ce.y,6)?null:Ce,ot),ce.length){let Je=ce[0],ht=Math.min(1,(Je.age+=ie)/Je.duration),xn=ht*ht*(3-2*ht),zt=Je.from.map((Yn,bs)=>_t.lerp(Yn,Je.to[bs],xn));[zt[0],zt[1]]=Je.guide.position(xn),ht>=1?(ce.shift(),L&&j[L]?pe(j[L]):pe(zt)):pe(zt)}}let B=new ua,P=new Te,oe=new O,Pe=new zn(new O(0,1,0),0),Me=new li,Ne=new O,ze=new wt(new O(-.5,-.5,-.5),new O(.5,.5,.5));for(let ie of y.focus)ie.o.updateWorldMatrix(!0,!1),ie.inv=ie.o.matrixWorld.clone().invert(),ie.centre=new O().setFromMatrixPosition(ie.o.matrixWorld);let Se=rh.map(({x:ie,z:se,demiX:Re,demiZ:Fe,h:Be})=>new wt(new O(ie-Re,0,se-Fe),new O(ie+Re,Be,se+Fe))),be=new O,Ue=!1;function K(ie,se){B.setFromCamera(P.set(ie/innerWidth*2-1,1-se/innerHeight*2),x);let Re=1/0,Fe=null;for(let Be of y.focus)if(Me.copy(B.ray).applyMatrix4(Be.inv),Me.intersectBox(ze,Ne)){let Je=Ne.applyMatrix4(Be.o.matrixWorld).distanceToSquared(re);Je<Re&&(Re=Je,Fe=Be)}Ue=!1;for(let Be of Se)if(B.ray.intersectBox(Be,be)){let Je=Fe?.id.startsWith("souvenir")?.17:.001;if(be.distanceTo(re)+Je<Math.sqrt(Re))return Ue=!0,null}return Fe&&(Fe.recul=Math.sqrt(Re)),Fe}function we(ie,se,Re=0){let Fe=y.fanion.touche(ie,se,x);if(!(Fe||Re&&y.fanion.touche(ie,se,x,Re)))return!1;let Je=K(ie,se);return!Je||!!Fe&&Fe<Je.recul}function ve(ie,se){return B.setFromCamera(P.set(ie/innerWidth*2-1,1-se/innerHeight*2),x),B.ray}for(let ie of y.focus)if(ie.label&&!ie.id.startsWith("film")){let se=document.createElement("button");if(se.dataset.id=ie.id,se.hidden=!0,se.textContent=ie.id==="door"?"\u2197":"+",ie.o.userData.piece){se.className="tarif",se.dataset.p=ie.id,se.textContent=ie.o.userData.tarif;let Fe=document.createElement("i");Fe.textContent="+",se.append(Fe)}(ie.o.userData.rack||ie.o.userData.frigo)&&(se.className="article-3d",se.setAttribute("title",ie.label));let Re=document.createElement("span");Re.textContent=ie.label,se.append(Re),se.setAttribute("aria-label",ie.label+(ie.o.userData.piece?", voir le paquet":"")),se.onclick=()=>{let Fe=se.getBoundingClientRect();o(ie.id,{x:Fe.x+Fe.width/2,y:Fe.y+Fe.height/2})},n.append(se),ie.el=se}function Oe(){M.hidden=!!I||L!=="counter"||!!ce.length,x.updateMatrixWorld();let ie=[];b.hidden=M.hidden||x.aspect>=.82,b.hidden||(oe.set(2.285,1.777,-6.437).project(x),b.style.top=Math.round((1-oe.y)*innerHeight/2)+"px"),M.hidden||(oe.set(0,.955,-5.76).project(x),M.style.top=Math.round((1-oe.y)*innerHeight/2)+"px"),n.dataset.vue=L||"";for(let se of y.focus)if(se.el){let Re=se.el;if(se.shown=!1,ce.length||se.o.userData.etui||L==="home"||L==="cafe"||L==="billets"||L==="cold"&&!se.o.userData.frigo||L==="counter"&&(se.o.userData.rack||se.o.userData.frigo)||L==="rack"&&!se.o.userData.rack||(oe.copy(se.centre),oe.distanceTo(re)>se.max)||se.id==="cart"&&(x.aspect<.82||se.centre.x<1.7))continue;if(se.o.userData.piece){if(L!=="counter"&&oe.distanceTo(re)>8)continue;oe.y=2.5}else se.o.userData.rack?oe.y-=.29:se.id.startsWith("film")?oe.y+=.49:se.id==="cart"&&oe.set(1.079,.605,-5.858);oe.project(x);let Fe=(oe.x+1)*innerWidth/2,Be=(1-oe.y)*innerHeight/2,Je=se.o.userData.piece?innerWidth<670?33:45:22;if(oe.z>1||oe.z<0||Fe<Je||Fe>innerWidth-Je||Be<(innerHeight<480?52:81)||Be>innerHeight-90||se.o.userData.piece&&L!=="counter"&&(ie.some(ht=>Math.abs(ht.x-Fe)<74&&Math.abs(ht.y-Be)<40)||Math.cos(W.y)<.4)||!se.o.userData.piece&&(ie.some(ht=>Math.abs(ht.x-Fe)<(ht.tag?65:44)&&Math.abs(ht.y-Be)<39)||K(Fe,Be)?.id!==se.id))continue;Re.style.transform="translate3d("+Math.round(Fe)+"px,"+Math.round(Be)+"px,0) translate(-50%,-50%)",se.shown=!0,ie.push({x:Fe,y:Be,tag:se.o.userData.piece})}for(let se of y.focus)se.el&&se.el.hidden===se.shown&&(se.el.hidden=!se.shown)}let Ce=null,Ie=null,et=!1,ut=null,De=y.focus.filter(ie=>{let se=ie.o.userData;return se.piece||se.rack||se.frigo});function ot(ie,se){L&&(L=null,a(null)),H=!1,_.effacer(),ce=[],W.y+=ie,W.x=ne(W.x+se,-1.09,1.07),ae=!0}let ft=k0(c);for(let ie of y.focus)if(ie.el){let se=()=>{Ie=ie,Ce=null},Re=()=>{Ie===ie&&(Ie=null)};ie.el.onpointerenter=se,ie.el.onpointerleave=Re,ie.el.onfocus=se,ie.el.onblur=Re}function Ve(ie){x.updateMatrixWorld();let se=re.z<-4.31&&Math.abs(re.x)<2.33&&Math.cos(W.y)>.69&&W.x>-.845&&W.x<.42&&!ce.length,Re=se&&e.selection(),Fe=Re&&De.find(zt=>zt.o.userData.piece&&zt.id===Re)||Ie||!de&&Ce&&K(Ce.x,Ce.y),Be=null,Je=0,ht=100;if(!ce.length&&!H)for(let zt of De){oe.copy(zt.centre);let Yn=oe.distanceTo(re);if(oe.project(x),oe.z<0||oe.z>1||Math.abs(oe.x)>1.05||Math.abs(oe.y)>1.08)continue;let bs=Fe===zt,vo=zt.o.userData.piece?3.7:zt.o.userData.frigo?2.36:2.08;if(!bs&&(Yn>vo||Math.abs(oe.x)>.72||Math.abs(oe.y)>.77))continue;let F=bs?-1:Math.hypot(oe.x,oe.y*.62)+Yn*.102-(zt===ut?.035:0);F>=ht||!bs&&K((1+oe.x)*innerWidth/2,(1-oe.y)*innerHeight/2)!==zt||(ht=F,Be=zt,Je=bs?1:_t.smoothstep(vo-Yn,0,.92))}ut!==Be&&(ut?.el?.classList.remove("lit"),Be?.el?.classList.add("lit"),ut=Be),y.signal(ut,Je,ie);let xn=se;(xn||et!==xn)&&e(xn,ut?.o.userData.piece?ut.id:null),et=xn}i.onpointerdown=ie=>{ie.button!==0&&ie.button!==2||de||(Ce=Ie=null,i.setPointerCapture(ie.pointerId),de={id:ie.pointerId,x:ie.clientX,y:ie.clientY,d:0,button:ie.button},ie.button===0&&!R&&!w&&!I&&we(ie.clientX,ie.clientY,ie.pointerType==="mouse"?0:16)&&(de.tissu=!0,y.fanion.frapper(ve(ie.clientX,ie.clientY))))},i.oncontextmenu=ie=>ie.preventDefault(),i.onpointerleave=()=>{Ce=null},i.onpointermove=ie=>{let se=ie.clientX,Re=ie.clientY;if(!de){Ce=ie.pointerType==="mouse"&&!J&&!ce.length&&!R&&!w?{x:se,y:Re}:null,i.style.cursor=K(se,Re)?"pointer":"grab";return}if(ie.pointerId!==de.id)return;if(de.tissu){de.x=se,de.y=Re;return}let Fe=se-de.x,Be=Re-de.y;de.x=se,de.y=Re,de.d+=Math.abs(Fe)+Math.abs(Be),!(de.d<5)&&ot(...ft.glisser(ie,Fe,Be,x.fov))},i.onpointerup=ie=>{if(!de||de.id!==ie.pointerId)return;if(de.tissu){de=null;return}let se=de.d<5&&de.button===0;if(de=null,!se)return;let Re=K(ie.clientX,ie.clientY);if(Re?.id==="cafe"){re.z>-6.03||Math.abs(re.x+3.63)>.72?ye("cafe"):y.servir();return}if(Re?.id==="billets"){ye("billets");return}if(Re){o(Re.id,{x:ie.clientX,y:ie.clientY,edition:Re.o.userData.edition});return}if(Ue)return;let Fe=B.ray.intersectPlane(Pe,new O);if(Fe&&Fe.distanceTo(re)<12){let[Be,Je]=s0(Fe.x,Fe.z);if(Math.hypot(Be-re.x,Je-re.z)<.06)return;L=null,H=!1,a(null);let ht=[Be,Je,W.y,W.x,1.58,1];c.matches?pe(ht):Ae(ht,!0)}},i.onpointercancel=()=>de=null;function Rt(ie){if(ie.pointerId!==ge)return;let se=t.getBoundingClientRect(),Re=ie.clientX-se.left-se.width/2,Fe=ie.clientY-se.top-se.height/2,Be=se.width*.33,Je=Math.max(Be,Math.hypot(Re,Fe));q=Re/Je,ee=-Fe/Je,t.firstElementChild.style.transform="translate("+q*Be+"px,"+-ee*Be+"px)"}t.onpointerdown=ie=>{ge=ie.pointerId,t.setPointerCapture(ge),Rt(ie)},t.onpointermove=Rt,t.onlostpointercapture=k,addEventListener("blur",qe);function Wt(ie,se){return ie.startsWith("mur:")?y.stock.portant(ie.slice(4)):(x.updateMatrixWorld(),P.set(se?.x!=null?se.x/innerWidth*2-1:0,se?.y!=null?1-se.y/innerHeight*2:0),B.setFromCamera(P,x),y.stock.chercher(ie,B.ray,x,P,se?.edition))}function $n(ie,se,Re){if(R||w||I)return!1;ft.stop(),qe(),Ce=Ie=null,H=!1,e(!1),l("");let Fe=ie.startsWith("mur:")?"rack":ie.startsWith("can")?"cold":"counter";se?.x==null&&(L!==Fe||!Wt(ie,se))&&ye(Fe);let Be=w={code:ie,point:se,animation:Re},Je=ie.startsWith("mur:")?y.stock.portant(ie.slice(4)):y.stock.units.find(ht=>ht.code===ie);return Je&&(T??=Hc(y,x),Be.charge=!0,T.haute(Je).finally(()=>{Be.charge=!1})),!0}function Ss(){let{code:ie,point:se,animation:Re}=w;w=null;let Fe=performance.now(),Be=Wt(ie,se);if(!Be){Re.absent();return}T??=Hc(y,x),T.installer(Be),R={u:Be,animation:Re,debut:Fe},C.uid=Be.uid,C.angle=0,C.depart=Be.centre.toArray(),C.style=Be.style,y.trier.retrait(Be,!0),y.sol.epoque=-1,ae=!0,y.clips.forEach(Je=>Je.pause()),Re.pret(Be.uid,Be.style)}function Ws(){w=null,R?(y.trier.retrait(R.u,!1),T.ranger(),R=null,C.uid=null,y.sol.epoque=-1,ae=!0):ce.length&&(qe(),L=null,a(null),ae=!0),h.clear(),ue=0}let Ee=0,ke=()=>{Ee=performance.now()};for(let ie of["pointermove","pointerdown","keydown","focusin"])addEventListener(ie,ke,{passive:!0});function Le(ie){if(J)return;(!ue||ae||H||de||ge||h.size||ce.length||R||w||I)&&(Ee=ie);let se=ie-Ee>2100,Re=C.repos&&!se;C.repos=se;let Fe=se?c.matches?5:D?15:24:60;if(ue&&!Re&&ie-ue<1e3/Fe-.65){$=requestAnimationFrame(Le);return}let Be=ue&&!Re?ne((ie-ue)/1e3,0,se?.22:.11):1/60;fe+=Be,ue=ie,V++,N===null&&V>1&&(N=ie);let Je=H&&!c.matches?ne((ie-(N??ie))/790,0,1):1;if(H&&Je<1){let zt=(1-Je)**3;re.z=j[L][1]+.23*zt,re.y=j[L][4]-.046*zt,ae=!0}else H&&(H=!1,L&&pe(j[L]));if(A.reveal.value=Je,p.info.reset(),!I&&!R){if(at(Be),!se&&V%90===0&&!ce.length&&!de&&!ge&&!h.size){let zt=Math.min(Q,Math.max(46e4,innerWidth*innerHeight*.61)),Yn=Z>.029?Math.max(zt,Y*.85):Z<.019?Math.min(Q,Y*1.14):Y;Yn!==Y&&(Y=Yn,le())}w&&!w.charge&&!ce.length&&Ss(),!R&&!w&&Ve(Be),_.avancer(Be,!!ce.length)}if(R){let zt=R.animation.update(Be);if(R&&zt){let Yn=ae;Yn&&(y.sol.actualiser(x,fe,!0,!0),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),ae=!1),(Yn||zt.change)&&(C.imagesPrise++,C.angle=zt.angle,T.rendre(zt),A.render(T,Yn),$e(),R.debut!==null&&(C.premiereImage={cpuMs:Math.round((performance.now()-R.debut)*10)/10,appels:C.appels,programmes:C.programmes},R.debut=null)),$=requestAnimationFrame(Le);return}}let ht=de?.tissu?de:!de&&!Ie&&Ce;y.fanion.viser(ht&&!I?ve(ht.x,ht.y):null),y.maj(Be,c.matches?0:fe,x,!!I||navigator.connection?.saveData||Je<.7,!1,.45+.55*Je,!se),V===1&&performance.mark("avantSol");let xn=y.sol.actualiser(x,fe,ae,c.matches);xn&&y.sol.rendre(p,y.scene,x,[]),(xn||ae)&&y.trier(x,!1),V===1&&performance.mark("apresSol"),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=V===1,C.imagesMonde++,A.render(),$e(),ae&&(I||Oe(),ae=!1),se||(Z=.9*Z+.1*Be),$=requestAnimationFrame(Le)}function $e(){let{render:ie,memory:se}=p.info;C.programmes=p.info.programs?.length,C.appels=ie.calls,C.triangles=ie.triangles,C.textures=se.textures,C.geometries=se.geometries}function lt(ie){if(ie===J)return;if(J=ie,J){ft.stop(),Ce=Ie=null,cancelAnimationFrame($),w?(de=null,k(),h.clear()):(ce.length&&(L=null,a(null)),qe()),y.clips.forEach(Fe=>Fe.pause());return}ue=0;let[se,Re]=f();y.afficheur(se,se?Re:""),le(),Le(performance.now())}function gt(ie,se=0){le();let Re=j[ie].slice();Re[2]+=se,pe(Re),L=ie,a(ie),H=(ie==="counter"||ie==="home")&&!c.matches}if(p.compileAsync&&!window.construireSonde){let ie=j.counter;pe(ie),x.updateMatrixWorld(),y.scene.updateMatrixWorld(),T=Hc(y,x),T.installer(y.stock.units.find(se=>se.code==="pack0"&&se.style==="rouge")),T.preparer(),p.setRenderTarget(E);try{await Promise.all([p.compileAsync(y.scene,x),p.compileAsync(T.scene,T.camera)])}finally{T.ranger(),p.setRenderTarget(null)}}if(window.cuireCameras&&window.cuireCameras((ie,se,Re,Fe,Be,Je,ht=1.12)=>(re.set(ie,se,Re),x.lookAt(Fe,ht,Be),x.fov=Je,x.updateProjectionMatrix(),x.updateMatrixWorld(),y.maj(0,0,x,!0,!1),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),A.render(),i)),performance.mark("shaders"),u())throw Error("Contexte perdu pendant la compilation");return{start:gt,go:ye,suspend:lt,camera04:We,regard:ft,prendre:$n,reposer:Ws,mesures:()=>({...C,tissus:y.souffle.nombre,fanion:y.fanion.etat(x)}),capturer(ie){if(!I||J)return;let se=x.aspect;function Re(){x.updateMatrixWorld(),y.sol.rendre(p,y.scene,x,[]),y.trier(x,!1),A.render()}try{x.aspect=9/16,_e(),Re(),ie(i)}finally{x.aspect=se,_e(),Re(),y.sol.epoque=-1}},chargerVille:y.chargerVille,fanion:ie=>y.fanion.forcer(ie),balancer:ie=>(y.compilation.cible=E,y.compilation.cam=x,u()?0:y.souffle.charger(ie)),pose:()=>[re.x,re.z,W.y,W.x,re.y,U],finish(){H&&(H=!1,L&&pe(j[L]))}}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
